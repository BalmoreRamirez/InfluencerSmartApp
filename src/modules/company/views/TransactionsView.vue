<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-10">

      <!-- Header -->
      <header class="flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-brand-primary">Wallet</p>
          <h1 class="mt-0.5 text-2xl font-bold tracking-tight text-brand-ink">Historial de transacciones</h1>
        </div>
        <RouterLink
          to="/company/wallet"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-brand-ink shadow-sm transition hover:border-slate-300"
        >
          ← Volver al wallet
        </RouterLink>
      </header>

      <!-- Summary chips -->
      <div class="flex gap-3">
        <div class="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Balance actual</p>
          <p class="mt-1 text-xl font-bold text-brand-ink">${{ balance }} <span class="text-sm font-medium text-slate-400">créditos</span></p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Total comprado</p>
          <p class="mt-1 text-xl font-bold text-emerald-600">+{{ totalPurchased }}</p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Total consumido</p>
          <p class="mt-1 text-xl font-bold text-red-500">{{ totalConsumed }}</p>
        </div>
      </div>

      <!-- Transactions table -->
      <div class="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <!-- Table header -->
        <div class="grid grid-cols-[auto_1fr_auto_auto] gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <span>Tipo</span>
          <span>Descripción</span>
          <span class="text-right">Cantidad</span>
          <span class="text-right">Fecha</span>
        </div>

        <div class="divide-y divide-slate-50">
          <div
            v-for="tx in transactions"
            :key="tx.id"
            class="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 px-6 py-4"
          >
            <!-- Icon -->
            <span
              class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold"
              :class="tx.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'"
            >
              {{ tx.amount > 0 ? '+' : '−' }}
            </span>

            <!-- Description -->
            <div>
              <p class="text-sm font-semibold text-brand-ink">{{ formatType(tx.transaction_type) }}</p>
              <p class="text-xs text-slate-400">ID: {{ tx.id }}</p>
            </div>

            <!-- Amount -->
            <span
              class="text-right text-sm font-bold"
              :class="tx.amount > 0 ? 'text-emerald-600' : 'text-red-500'"
            >
              {{ tx.amount > 0 ? '+' : '' }}{{ tx.amount }} créditos
            </span>

            <!-- Date -->
            <span class="text-right text-xs text-slate-400 whitespace-nowrap">
              {{ formatDate(tx.created_at) }}
            </span>
          </div>

          <div v-if="!transactions.length" class="px-6 py-12 text-center text-sm text-slate-400">
            Sin transacciones registradas aún
          </div>
        </div>
      </div>

    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import CompanyLayout from '../../../layouts/CompanyLayout.vue';
import useWallet from '../../shared/composables/useWallet';

const { balance, transactions, loadWallet, loadTransactions } = useWallet();

const totalPurchased = computed(() =>
  transactions.value.filter((t: any) => t.amount > 0).reduce((sum: number, t: any) => sum + t.amount, 0)
);

const totalConsumed = computed(() =>
  transactions.value.filter((t: any) => t.amount < 0).reduce((sum: number, t: any) => sum + t.amount, 0)
);

const typeLabels: Record<string, string> = {
  purchase:           'Compra de créditos',
  create_campaign:    'Creación de campaña',
  invite_influencer:  'Invitación a influencer',
  highlight_campaign: 'Campaña destacada',
};

const formatType = (type: string) => typeLabels[type] ?? type;

const formatDate = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('es', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
  } catch {
    return iso;
  }
};

onMounted(async () => {
  await loadWallet();
  await loadTransactions();
});
</script>
