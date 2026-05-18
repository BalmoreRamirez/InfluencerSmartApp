import { ref } from 'vue';
import useApi from './useApi';
import useAuth from './useAuth';

// Singleton instance so multiple calls to useWallet() share state
let instance: any = null;

export default function useWallet() {
  if (instance) return instance;

  const api = useApi();
  const auth = useAuth();

  const wallet = ref<any | null>(null);
  const balance = ref<number>(0);
  const transactions = ref<any[]>([]);
  const loading = ref(false);

  const CACHE_KEY_WALLET = 'wallet.cache';
  const CACHE_KEY_TX = 'wallet.transactions.cache';
  const CACHE_TTL = 30 * 1000; // 30 seconds

  // BroadcastChannel for cross-tab sync (fallback to storage event)
  const channelName = 'influencer-wallet';
  let bc: BroadcastChannel | null = null;
  try {
    // eslint-disable-next-line no-undef
    bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(channelName) : null;
  } catch (e) {
    bc = null;
  }

  const loadCache = () => {
    try {
      const raw = localStorage.getItem(CACHE_KEY_WALLET);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (Date.now() - (parsed._ts || 0) > CACHE_TTL) return false;
      wallet.value = parsed.wallet;
      balance.value = parsed.wallet?.balance || 0;
      return true;
    } catch (e) {
      return false;
    }
  };

  const saveCache = () => {
    try {
      const payload = { wallet: wallet.value, _ts: Date.now() };
      localStorage.setItem(CACHE_KEY_WALLET, JSON.stringify(payload));
      // broadcast
      const message = { type: 'wallet-updated', wallet: wallet.value };
      if (bc) bc.postMessage(message);
      else localStorage.setItem('wallet.broadcast', JSON.stringify({ ...message, _ts: Date.now() }));
    } catch (e) {
      // ignore
    }
  };

  const loadTxCache = () => {
    try {
      const raw = localStorage.getItem(CACHE_KEY_TX);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (Date.now() - (parsed._ts || 0) > CACHE_TTL) return false;
      transactions.value = parsed.transactions || [];
      return true;
    } catch (e) {
      return false;
    }
  };

  const saveTxCache = () => {
    try {
      const payload = { transactions: transactions.value, _ts: Date.now() };
      localStorage.setItem(CACHE_KEY_TX, JSON.stringify(payload));
      const message = { type: 'transactions-updated', transactions: transactions.value };
      if (bc) bc.postMessage(message);
      else localStorage.setItem('wallet.tx.broadcast', JSON.stringify({ ...message, _ts: Date.now() }));
    } catch (e) {
      // ignore
    }
  };

  if (bc) {
    bc.onmessage = (ev: any) => {
      const msg = ev.data;
      if (!msg || !msg.type) return;
      if (msg.type === 'wallet-updated') {
        wallet.value = msg.wallet;
        balance.value = msg.wallet?.balance || 0;
      }
      if (msg.type === 'transactions-updated') {
        transactions.value = msg.transactions || [];
      }
    };
  }

  // storage event fallback
  window.addEventListener('storage', (ev) => {
    try {
      if (ev.key === 'wallet.broadcast' && ev.newValue) {
        const msg = JSON.parse(ev.newValue);
        if (msg.type === 'wallet-updated') {
          wallet.value = msg.wallet;
          balance.value = msg.wallet?.balance || 0;
        }
      }
      if (ev.key === 'wallet.tx.broadcast' && ev.newValue) {
        const msg = JSON.parse(ev.newValue);
        if (msg.type === 'transactions-updated') {
          transactions.value = msg.transactions || [];
        }
      }
    } catch (e) {
      // ignore
    }
  });

  const loadWallet = async () => {
    loading.value = true;
    // try cache first
    const fromCache = loadCache();
    if (fromCache) {
      loading.value = false;
      return { success: true, wallet: wallet.value };
    }

    const companyId = auth.getCompanyId();
    const res = await api.getWallet(companyId);
    if (res && res.success) {
      wallet.value = res.wallet;
      balance.value = res.wallet.balance || 0;
      saveCache();
    }
    loading.value = false;
    return res;
  };

  const loadTransactions = async () => {
    // try tx cache
    const fromCache = loadTxCache();
    if (fromCache) return { success: true, transactions: transactions.value };

    if (!wallet.value) await loadWallet();
    if (!wallet.value) return null;
    const res = await api.listTransactions(wallet.value.id);
    if (res && res.success) {
      transactions.value = res.transactions || [];
      saveTxCache();
    }
    return res;
  };

  const purchase = async (amount: number) => {
    const companyId = auth.getCompanyId();
    const res = await api.purchaseCredits(companyId, amount);
    if (res && res.success) {
      wallet.value = res.wallet;
      balance.value = res.wallet.balance;
      const txRes = await api.listTransactions(res.wallet.id);
      if (txRes && txRes.success) transactions.value = txRes.transactions || [];
      saveCache();
      saveTxCache();
    }
    return res;
  };

  const processPayment = async (amount: number, card: { number: string; name: string; expiry: string; cvv: string }) => {
    const companyId = auth.getCompanyId();
    const res = await api.processPayment(companyId, amount, card);
    if (res && res.success) {
      wallet.value = res.wallet;
      balance.value = res.wallet.balance;
      const txRes = await api.listTransactions(res.wallet.id);
      if (txRes && txRes.success) transactions.value = txRes.transactions || [];
      saveCache();
      saveTxCache();
    }
    return res;
  };

  instance = { wallet, balance, transactions, loading, loadWallet, loadTransactions, purchase, processPayment };
  return instance;
}
