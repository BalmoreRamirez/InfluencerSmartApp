<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Wallet</p>
        <h1 class="text-3xl font-semibold text-brand-ink">Saldo y créditos</h1>
        <p class="text-sm text-slate-600">Gestiona el balance de créditos de tu empresa.</p>
      </header>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <p class="text-sm font-semibold text-slate-500">Saldo actual</p>
        <p class="mt-2 text-3xl font-semibold text-brand-ink">${{ balance }}</p>

        <div class="mt-6">
          <p class="text-sm font-semibold text-slate-500">Comprar créditos</p>
          <div class="mt-3 flex items-center gap-3">
            <input v-model.number="amount" type="number" min="1" placeholder="Cantidad" class="rounded-xl border px-3 py-2" />
            <Button label="Comprar" @click="doPurchase" />
            <RouterLink class="ml-3 text-sm text-brand-primary" to="/company/wallet/transactions">Ver transacciones</RouterLink>
          </div>
          <div v-if="message" class="mt-3 text-sm text-green-700">{{ message }}</div>
        </div>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import Button from 'primevue/button';
import { RouterLink } from 'vue-router';
import useWallet from '../../shared/composables/useWallet';

const { balance, transactions, loadWallet, purchase } = useWallet();
const amount = ref<number | null>(null);
const message = ref<string | null>(null);

const load = async () => {
  await loadWallet();
};

const doPurchase = async () => {
  if (!amount.value || amount.value <= 0) return;
  const res = await purchase(amount.value);
  if (res && res.success) {
    message.value = `Compra realizada: ${res.tx.amount} créditos`;
    amount.value = null;
  }
};

onMounted(load);
</script>
