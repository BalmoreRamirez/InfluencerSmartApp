<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Crear campaña</p>
        <h1 class="text-3xl font-semibold text-brand-ink">Nueva campaña</h1>
        <p class="text-sm text-slate-600">Define los detalles básicos de tu campaña.</p>
      </header>

      <form class="grid gap-6 rounded-3xl border border-brand-mist bg-white p-8 shadow-sm" @submit.prevent="handleCreate">
        <label class="grid gap-2 text-sm text-slate-600">
          Título
          <input v-model="form.title" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" placeholder="Nombre de la campaña" type="text" />
        </label>

        <label class="grid gap-2 text-sm text-slate-600">
          Objetivo
          <input v-model="form.objective" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" placeholder="Brand awareness, ventas, etc." type="text" />
        </label>

        <div class="grid gap-4 md:grid-cols-2">
          <label class="grid gap-2 text-sm text-slate-600">
            Presupuesto (USD)
            <input v-model.number="form.budget" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" placeholder="1000" type="number" />
          </label>
          <label class="grid gap-2 text-sm text-slate-600">
            Créditos usados
            <input v-model.number="form.credits_used" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" placeholder="10" type="number" />
          </label>
        </div>

        <div class="flex gap-3">
          <Button label="Crear campaña" type="submit" />
          <RouterLink class="p-button p-button-text" to="/company/campaigns">Cancelar</RouterLink>
        </div>

        <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>
      </form>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import Button from 'primevue/button';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';
const api = useApi();
const auth = useAuth();

const router = useRouter();
const form = ref({ title: '', objective: '', budget: 0, credits_used: 0 });
const error = ref<string | null>(null);

const getCompanyId = () => {
  try {
    const user = JSON.parse(localStorage.getItem('session.user') || 'null');
    return user?.company_id || 'company-1';
  } catch (e) {
    return 'company-1';
  }
};

const handleCreate = async () => {
  error.value = null;
  const companyId = getCompanyId();
  const payload = { title: form.value.title, objective: form.value.objective, budget: form.value.budget, credits_used: form.value.credits_used };
  const res = await api.createCampaign(companyId, payload);
  if (res && res.success) {
    router.push('/company/campaigns');
    return;
  }
  error.value = res?.error || 'Error al crear campaña';
};
</script>
