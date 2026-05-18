<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Transacciones</p>
        <h1 class="text-3xl font-semibold text-brand-ink">Historial de transacciones</h1>
        <p class="text-sm text-slate-600">Registro de compras y consumos de créditos.</p>
      </header>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-slate-600">
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Cantidad</th>
              <th>Detalle</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tx in transactions" :key="tx.id" class="border-t">
              <td class="py-3">{{ tx.created_at }}</td>
              <td>{{ tx.transaction_type }}</td>
              <td>{{ tx.amount }}</td>
              <td>{{ tx.note || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import useWallet from '../../shared/composables/useWallet';

const { wallet, balance, transactions, loadWallet, loadTransactions } = useWallet();

const load = async () => {
  await loadWallet();
  await loadTransactions();
};

onMounted(load);
</script>
