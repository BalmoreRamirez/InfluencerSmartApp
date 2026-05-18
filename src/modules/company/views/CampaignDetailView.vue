<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Campaña</p>
        <h1 class="text-3xl font-semibold text-brand-ink">{{ campaign?.title || 'Cargando...' }}</h1>
        <p class="text-sm text-slate-600">Detalle y brief de la campaña.</p>
      </header>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <p class="text-sm font-semibold text-slate-500">Objetivo</p>
        <p class="mt-2 text-base text-slate-700">{{ campaign?.objective }}</p>
        <div v-if="brief" class="mt-4">
          <p class="text-sm font-semibold text-slate-500">Brief</p>
          <p class="mt-2 text-sm text-slate-600">Target: {{ brief.target }}</p>
          <p class="mt-1 text-sm text-slate-600">CTA: {{ brief.call_to_action }}</p>
          <p class="mt-1 text-sm text-slate-600">Deliverables: {{ brief.deliverables_description }}</p>
          <p class="mt-1 text-sm text-slate-600">Restrictions: {{ brief.restrictions }}</p>
        </div>
      </section>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <p class="text-sm font-semibold text-slate-500">Invitar influencer</p>
        <div class="mt-4 flex flex-col gap-3">
          <select v-model="selectedInfluencer" class="rounded-xl border px-3 py-2 text-sm">
            <option disabled value="">Selecciona un influencer</option>
            <option v-for="inf in influencers" :key="inf.id" :value="inf.id">{{ inf.full_name }} — {{ inf.niche }} — {{ inf.followers }} followers</option>
          </select>
          <div class="flex gap-3">
            <Button label="Invitar" :disabled="!selectedInfluencer" @click="handleInvite" />
            <RouterLink class="p-button p-button-text" to="/company/campaigns">Volver</RouterLink>
          </div>
          <div v-if="inviteResult" class="mt-3 text-sm text-green-700">Invitación enviada: {{ inviteResult.campaign_influencer.id }}</div>
        </div>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import Button from 'primevue/button';
import { RouterLink } from 'vue-router';
import useApi from '../../shared/composables/useApi';
const api = useApi();

const route = useRoute();
const campaignId = route.params.id as string;

const campaign = ref<any | null>(null);
const brief = ref<any | null>(null);
const influencers = ref<any[]>([]);
const selectedInfluencer = ref<string | null>('');
const inviteResult = ref<any | null>(null);

const load = async () => {
  const res = await api.getCampaign(campaignId);
  if (res && res.success) {
    campaign.value = res.campaign;
    brief.value = res.brief;
  }
  const list = await api.listInfluencers();
  if (list && list.success) influencers.value = list.influencers || [];
};

const handleInvite = async () => {
  if (!selectedInfluencer.value) return;
  const res = await api.inviteInfluencer(campaignId, selectedInfluencer.value);
  if (res && res.success) {
    inviteResult.value = res;
  }
};

onMounted(load);
</script>
