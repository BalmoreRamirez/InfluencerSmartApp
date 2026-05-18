<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10">

      <!-- Header -->
      <header>
        <p class="text-xs font-semibold uppercase tracking-widest text-brand-primary">Finanzas</p>
        <h1 class="mt-0.5 text-2xl font-bold tracking-tight text-brand-ink">Wallet</h1>
      </header>

      <!-- Balance + packages -->
      <div class="grid gap-6 lg:grid-cols-3">

        <!-- Balance card -->
        <div class="relative overflow-hidden rounded-2xl bg-brand-primary p-6 text-white shadow-md">
          <div class="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
          <div class="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-white/5" />
          <p class="relative text-xs font-semibold uppercase tracking-widest text-white/70">Saldo disponible</p>
          <p class="relative mt-2 text-5xl font-bold tracking-tight">${{ balance }}</p>
          <p class="relative mt-1 text-sm text-white/60">créditos</p>
          <div class="relative mt-6 border-t border-white/20 pt-4">
            <p class="text-xs text-white/60">Última transacción</p>
            <p v-if="lastTransaction" class="mt-0.5 truncate text-sm font-medium text-white/90">
              {{ lastTransaction.amount > 0 ? '+' : '' }}{{ lastTransaction.amount }} créditos
              · {{ formatType(lastTransaction.transaction_type) }}
            </p>
            <p v-else class="mt-0.5 text-sm text-white/50">Sin transacciones aún</p>
          </div>
        </div>

        <!-- Credit packages -->
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
          <p class="font-semibold text-brand-ink">Comprar créditos</p>
          <p class="mt-0.5 text-xs text-slate-400">Selecciona un paquete o ingresa una cantidad personalizada</p>

          <div class="mt-4 grid grid-cols-3 gap-3">
            <button
              v-for="pkg in packages"
              :key="pkg.credits"
              @click="selectPackage(pkg)"
              class="relative flex flex-col items-center rounded-xl border-2 px-3 py-4 text-center transition"
              :class="selectedPackage?.credits === pkg.credits
                ? 'border-brand-primary bg-brand-primary/5'
                : 'border-slate-200 hover:border-brand-primary/40 hover:bg-slate-50'"
            >
              <span v-if="pkg.popular" class="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-primary px-2.5 py-0.5 text-[10px] font-bold text-white">Popular</span>
              <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">{{ pkg.name }}</p>
              <p class="mt-1 text-2xl font-bold text-brand-ink">${{ pkg.credits }}</p>
              <p class="text-xs text-slate-400">créditos</p>
            </button>
          </div>

          <div class="mt-4 flex items-center gap-3">
            <div class="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
              <span class="text-xs font-semibold text-slate-400">Personalizado</span>
              <input
                v-model="customAmount"
                type="number"
                min="1"
                placeholder="Cantidad"
                class="flex-1 bg-transparent text-sm font-semibold text-brand-ink outline-none placeholder:text-slate-300"
                @input="selectedPackage = null"
              />
            </div>
            <button
              @click="openPaymentModal"
              :disabled="!pendingAmount"
              class="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Comprar
            </button>
          </div>
        </div>
      </div>

      <!-- Cost breakdown + recent transactions -->
      <div class="grid gap-6 lg:grid-cols-2">

        <!-- Credit cost per action -->
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <p class="font-semibold text-brand-ink">Costo por acción</p>
          <p class="mt-0.5 text-xs text-slate-400">Los créditos se descuentan automáticamente</p>
          <ul class="mt-4 space-y-2">
            <li v-for="action in creditCosts" :key="action.label" class="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <div class="flex items-center gap-3">
                <span class="flex h-7 w-7 items-center justify-center rounded-lg" :class="action.iconBg">
                  <svg class="h-3.5 w-3.5" :class="action.iconColor" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" :d="action.iconPath" />
                  </svg>
                </span>
                <p class="text-sm font-medium text-brand-ink">{{ action.label }}</p>
              </div>
              <span class="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                -{{ action.cost }} créditos
              </span>
            </li>
          </ul>
        </div>

        <!-- Recent transactions -->
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="font-semibold text-brand-ink">Transacciones recientes</p>
              <p class="mt-0.5 text-xs text-slate-400">Últimos movimientos</p>
            </div>
            <RouterLink class="text-xs font-semibold text-brand-primary transition hover:opacity-70" to="/company/wallet/transactions">
              Ver todo →
            </RouterLink>
          </div>
          <ul class="mt-4 divide-y divide-slate-50">
            <li v-for="tx in recentTransactions" :key="tx.id" class="flex items-center justify-between py-3">
              <div class="flex items-center gap-3">
                <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  :class="tx.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'">
                  {{ tx.amount > 0 ? '+' : '−' }}
                </span>
                <div>
                  <p class="text-sm font-medium text-brand-ink">{{ formatType(tx.transaction_type) }}</p>
                  <p class="text-xs text-slate-400">{{ formatDate(tx.created_at) }}</p>
                </div>
              </div>
              <span class="text-sm font-bold" :class="tx.amount > 0 ? 'text-emerald-600' : 'text-red-500'">
                {{ tx.amount > 0 ? '+' : '' }}{{ tx.amount }}
              </span>
            </li>
            <li v-if="!recentTransactions.length" class="py-8 text-center text-sm text-slate-400">
              Sin transacciones aún
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- ── Payment modal ── -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="closeModal">

        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-2"
          enter-to-class="opacity-100 scale-100 translate-y-0"
        >
          <div v-if="modalOpen" class="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">

            <!-- DEV MODE banner -->
            <div class="flex items-center gap-2 bg-amber-50 border-b border-amber-200 px-5 py-2.5">
              <svg class="h-4 w-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
              </svg>
              <p class="text-xs font-semibold text-amber-700">Modo Desarrollo — Las transacciones son simuladas. Usa <code class="rounded bg-amber-100 px-1 font-mono">4242 4242 4242 4242</code> para aprobar.</p>
            </div>

            <!-- Step: form -->
            <div v-if="paymentStep === 'form'" class="p-6">
              <div class="flex items-start justify-between">
                <div>
                  <h2 class="font-bold text-lg text-brand-ink">Pago con tarjeta</h2>
                  <p class="text-xs text-slate-400 mt-0.5">Total a cobrar</p>
                  <p class="text-3xl font-bold text-brand-ink mt-1">${{ pendingAmount }} <span class="text-base font-medium text-slate-400">USD</span></p>
                </div>
                <button @click="closeModal" class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
                  <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>

              <form @submit.prevent="submitPayment" class="mt-6 space-y-4">

                <!-- Card number -->
                <div>
                  <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Número de tarjeta</label>
                  <div class="relative mt-1.5">
                    <input
                      v-model="card.number"
                      @input="formatCardNumber"
                      maxlength="19"
                      placeholder="1234 5678 9012 3456"
                      autocomplete="cc-number"
                      inputmode="numeric"
                      class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-sm font-mono font-semibold text-brand-ink placeholder:font-sans placeholder:font-normal placeholder:text-slate-300 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      :class="cardErrors.number ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''"
                    />
                    <!-- Card brand icon -->
                    <div class="absolute right-3 top-1/2 -translate-y-1/2">
                      <span v-if="cardBrand === 'visa'" class="text-[10px] font-extrabold italic text-blue-700 tracking-wider">VISA</span>
                      <span v-else-if="cardBrand === 'mastercard'" class="flex gap-0.5">
                        <span class="h-5 w-5 rounded-full bg-red-500 opacity-90" />
                        <span class="h-5 w-5 -ml-2.5 rounded-full bg-amber-400 opacity-90" />
                      </span>
                      <svg v-else class="h-5 w-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                      </svg>
                    </div>
                  </div>
                  <p v-if="cardErrors.number" class="mt-1 text-xs text-red-500">{{ cardErrors.number }}</p>
                </div>

                <!-- Cardholder name -->
                <div>
                  <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Nombre en la tarjeta</label>
                  <input
                    v-model="card.name"
                    placeholder="JUAN PÉREZ"
                    autocomplete="cc-name"
                    class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold uppercase text-brand-ink placeholder:normal-case placeholder:font-normal placeholder:text-slate-300 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                    :class="cardErrors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''"
                  />
                  <p v-if="cardErrors.name" class="mt-1 text-xs text-red-500">{{ cardErrors.name }}</p>
                </div>

                <!-- Expiry + CVV -->
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Vencimiento</label>
                    <input
                      v-model="card.expiry"
                      @input="formatExpiry"
                      placeholder="MM/AA"
                      maxlength="5"
                      autocomplete="cc-exp"
                      inputmode="numeric"
                      class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-mono font-semibold text-brand-ink placeholder:font-sans placeholder:font-normal placeholder:text-slate-300 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      :class="cardErrors.expiry ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''"
                    />
                    <p v-if="cardErrors.expiry" class="mt-1 text-xs text-red-500">{{ cardErrors.expiry }}</p>
                  </div>
                  <div>
                    <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">CVV</label>
                    <input
                      v-model="card.cvv"
                      placeholder="123"
                      maxlength="4"
                      autocomplete="cc-csc"
                      inputmode="numeric"
                      type="password"
                      class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-mono font-semibold text-brand-ink placeholder:font-sans placeholder:font-normal placeholder:text-slate-300 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      :class="cardErrors.cvv ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''"
                    />
                    <p v-if="cardErrors.cvv" class="mt-1 text-xs text-red-500">{{ cardErrors.cvv }}</p>
                  </div>
                </div>

                <p v-if="paymentError" class="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  <svg class="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                  </svg>
                  {{ paymentError }}
                </p>

                <button
                  type="submit"
                  class="w-full rounded-xl bg-brand-primary py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-primary/90 active:scale-[0.99]"
                >
                  Pagar ${{ pendingAmount }} USD
                </button>
              </form>

              <p class="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
                Pago simulado — entorno de desarrollo
              </p>
            </div>

            <!-- Step: processing -->
            <div v-else-if="paymentStep === 'processing'" class="flex flex-col items-center justify-center gap-4 px-6 py-16">
              <div class="relative flex h-16 w-16 items-center justify-center">
                <svg class="h-16 w-16 animate-spin text-brand-primary/20" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
                </svg>
                <svg class="absolute h-16 w-16 animate-spin text-brand-primary" style="animation-duration:0.8s" fill="none" viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 0110 10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <svg class="absolute h-7 w-7 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                </svg>
              </div>
              <p class="font-semibold text-brand-ink">Procesando pago…</p>
              <p class="text-xs text-slate-400">Verificando tarjeta con el banco</p>
            </div>

            <!-- Step: success -->
            <div v-else-if="paymentStep === 'success'" class="flex flex-col items-center justify-center gap-4 px-6 py-14">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <svg class="h-8 w-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div class="text-center">
                <p class="font-bold text-lg text-brand-ink">¡Pago exitoso!</p>
                <p class="text-sm text-slate-500 mt-1">Se añadieron <span class="font-bold text-brand-ink">{{ pendingAmount }} créditos</span> a tu wallet.</p>
                <p class="text-xs text-slate-400 mt-0.5">Nuevo saldo: ${{ balance }} créditos</p>
              </div>
              <button
                @click="closeModal"
                class="mt-2 rounded-xl bg-brand-primary px-8 py-2.5 text-sm font-bold text-white transition hover:bg-brand-primary/90"
              >
                Continuar
              </button>
            </div>

          </div>
        </Transition>
      </div>
    </Transition>

  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import CompanyLayout from '../../../layouts/CompanyLayout.vue';
import useWallet from '../../shared/composables/useWallet';

const { balance, transactions, loadWallet, loadTransactions, processPayment } = useWallet();

// ── Package selection ──────────────────────────────────────────────────────
const packages = [
  { name: 'Básico',     credits: 100,  popular: false },
  { name: 'Pro',        credits: 300,  popular: true  },
  { name: 'Enterprise', credits: 1000, popular: false },
];

const selectedPackage = ref<typeof packages[0] | null>(null);
const customAmount    = ref<string>('');

const pendingAmount = computed(() =>
  selectedPackage.value ? selectedPackage.value.credits : Number(customAmount.value) || 0
);

const selectPackage = (pkg: typeof packages[0]) => {
  selectedPackage.value = pkg;
  customAmount.value = '';
};

// ── Payment modal ──────────────────────────────────────────────────────────
const modalOpen   = ref(false);
const paymentStep = ref<'form' | 'processing' | 'success'>('form');
const paymentError = ref('');

const card = ref({ number: '', name: '', expiry: '', cvv: '' });
const cardErrors = ref({ number: '', name: '', expiry: '', cvv: '' });

const cardBrand = computed(() => {
  const n = card.value.number.replace(/\s/g, '');
  if (/^4/.test(n)) return 'visa';
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return 'mastercard';
  return 'unknown';
});

const formatCardNumber = () => {
  const digits = card.value.number.replace(/\D/g, '').slice(0, 16);
  card.value.number = digits.replace(/(.{4})/g, '$1 ').trim();
};

const formatExpiry = () => {
  const digits = card.value.expiry.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    card.value.expiry = `${digits.slice(0, 2)}/${digits.slice(2)}`;
  } else {
    card.value.expiry = digits;
  }
};

const validateCard = () => {
  const e = { number: '', name: '', expiry: '', cvv: '' };
  const digits = card.value.number.replace(/\s/g, '');
  if (digits.length < 13) e.number = 'Ingresa un número de tarjeta válido.';
  if (!card.value.name.trim()) e.name = 'Ingresa el nombre del titular.';
  if (!/^\d{2}\/\d{2}$/.test(card.value.expiry)) e.expiry = 'Formato MM/AA.';
  if (card.value.cvv.length < 3) e.cvv = 'CVV inválido.';
  cardErrors.value = e;
  return !Object.values(e).some(Boolean);
};

const openPaymentModal = () => {
  if (!pendingAmount.value) return;
  card.value = { number: '', name: '', expiry: '', cvv: '' };
  cardErrors.value = { number: '', name: '', expiry: '', cvv: '' };
  paymentError.value = '';
  paymentStep.value = 'form';
  modalOpen.value = true;
};

const closeModal = () => {
  if (paymentStep.value === 'processing') return; // can't close while processing
  modalOpen.value = false;
};

const submitPayment = async () => {
  if (!validateCard()) return;
  paymentStep.value = 'processing';
  paymentError.value = '';
  const res = await processPayment(pendingAmount.value, card.value);
  if (res && res.success) {
    paymentStep.value = 'success';
    selectedPackage.value = null;
    customAmount.value = '';
  } else {
    paymentStep.value = 'form';
    paymentError.value = (res as any)?.message ?? 'Error al procesar el pago. Intenta de nuevo.';
  }
};

// ── Display helpers ────────────────────────────────────────────────────────
const lastTransaction   = computed(() => transactions.value[0] ?? null);
const recentTransactions = computed(() => transactions.value.slice(0, 6));

const typeLabels: Record<string, string> = {
  purchase:           'Compra de créditos',
  create_campaign:    'Creación de campaña',
  invite_influencer:  'Invitación a influencer',
  highlight_campaign: 'Campaña destacada',
};
const formatType = (type: string) => typeLabels[type] ?? type;

const formatDate = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('es', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
  } catch { return iso; }
};

const creditCosts = [
  { label: 'Crear campaña',       cost: 10, iconBg: 'bg-violet-50',          iconColor: 'text-violet-500', iconPath: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
  { label: 'Invitar influencer',  cost: 5,  iconBg: 'bg-brand-primary/10',   iconColor: 'text-brand-primary', iconPath: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
  { label: 'Destacar campaña',    cost: 15, iconBg: 'bg-amber-50',            iconColor: 'text-amber-500',  iconPath: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
];

onMounted(async () => {
  await loadWallet();
  await loadTransactions();
});
</script>
