<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Invitar influencer</p>
        <h1 class="text-3xl font-semibold text-brand-ink">Invitar a un influencer a una campaña</h1>
        <p class="text-sm text-slate-600">Selecciona una campaña y un influencer para enviar la invitación.</p>
      </header>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <div class="grid gap-4">
          <label class="grid gap-2 text-sm text-slate-600">
            Campaña
            <select v-model="selectedCampaign" class="rounded-xl border px-3 py-2 text-sm">
              <option disabled value="">Selecciona una campaña</option>
              <option v-for="c in campaigns" :key="c.id" :value="c.id">{{ c.title }} — {{ c.status }}</option>
            </select>
          </label>

          <label class="grid gap-2 text-sm text-slate-600">
            Influencer
            <select v-model="selectedInfluencer" class="rounded-xl border px-3 py-2 text-sm">
              <option disabled value="">Selecciona un influencer</option>
              <option v-for="i in influencers" :key="i.id" :value="i.id">{{ i.full_name }} — {{ i.niche }} — {{ i.followers }} followers</option>
            </select>
          </label>

          <div class="flex gap-3">
            <Button label="Enviar invitación" :disabled="!canInvite" @click="sendInvite" />
            <RouterLink class="p-button p-button-text" to="/company/campaigns">Volver</RouterLink>
          </div>

          <div v-if="result" class="mt-3 text-sm text-green-700">Invitación creada: {{ result.campaign_influencer.id }}</div>
          <div v-if="error" class="mt-3 text-sm text-red-600">{{ error }}</div>
        </div>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import CompanyLayout from '../../../layouts/CompanyLayout.vue';
import Button from 'primevue/button';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

const api = useApi();
const auth = useAuth();
const router = useRouter();

const campaigns = ref<any[]>([]);
const influencers = ref<any[]>([]);
const selectedCampaign = ref<string | null>('');
const selectedInfluencer = ref<string | null>('');
const result = ref<any | null>(null);
const error = ref<string | null>(null);

const canInvite = computed(() => !!selectedCampaign.value && !!selectedInfluencer.value);

const load = async () => {
  const companyId = auth.getCompanyId();
  const cRes = await api.listCampaigns(companyId);
  if (cRes && cRes.success) campaigns.value = cRes.campaigns || [];
  const iRes = await api.listInfluencers();
  if (iRes && iRes.success) influencers.value = iRes.influencers || [];
};

const sendInvite = async () => {
  error.value = null;
  result.value = null;
  if (!selectedCampaign.value || !selectedInfluencer.value) return;
  const res = await api.inviteInfluencer(selectedCampaign.value, selectedInfluencer.value);
  if (res && res.success) {
    result.value = res;
    // redirect to conversation for the created campaign_influencer
    const ciId = res.campaign_influencer.id;
    router.push({ name: 'company-conversation', params: { ciId } });
  } else {
    error.value = res?.error || 'Error al enviar invitación';
  }
};

onMounted(load);
</script>

<style scoped>
.p-button { min-width: 140px }
</style>
