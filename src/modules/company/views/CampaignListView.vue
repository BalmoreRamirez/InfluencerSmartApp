<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Campañas</p>
        <h1 class="text-3xl font-semibold text-brand-ink">Mis campañas</h1>
        <p class="text-sm text-slate-600">Listado de campañas creadas por tu empresa.</p>
      </header>

      <div class="flex justify-end">
        <RouterLink to="/company/campaigns/create" class="rounded-full bg-brand-primary px-4 py-2 text-white">Crear campaña</RouterLink>
      </div>

      <section class="grid gap-4">
        <div v-if="campaigns.length === 0" class="rounded-2xl border border-brand-mist bg-white p-6 text-sm text-slate-600">
          No hay campañas. Crea una nueva para empezar.
        </div>

        <div v-for="c in campaigns" :key="c.id" class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-lg font-semibold text-brand-ink">{{ c.title }}</p>
              <p class="text-sm text-slate-500">{{ c.objective }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-slate-600">Status: <span class="font-semibold">{{ c.status }}</span></p>
              <p class="text-sm text-slate-600">Créditos usados: {{ c.credits_used }}</p>
              <RouterLink :to="`/company/campaigns/${c.id}`" class="mt-2 inline-block text-brand-primary font-semibold">Ver detalles</RouterLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import { RouterLink } from 'vue-router';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';
const api = useApi();
const auth = useAuth();

const campaigns = ref<any[]>([]);

const getCompanyId = () => {
  try {
    const user = JSON.parse(localStorage.getItem('session.user') || 'null');
    return user?.company_id || 'company-1';
  } catch (e) {
    return 'company-1';
  }
};

const load = async () => {
  const companyId = auth.getCompanyId();
  const res = await api.listCampaigns(companyId);
  if (res && res.success) campaigns.value = res.campaigns || [];
};

onMounted(load);
</script>
