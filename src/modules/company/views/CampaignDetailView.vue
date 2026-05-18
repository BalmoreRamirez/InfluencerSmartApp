<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10">

      <!-- Header -->
      <header class="flex items-center justify-between gap-4">
        <div>
          <RouterLink to="/company/campaigns" class="mb-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-400 transition hover:text-brand-primary">
            ← Campañas
          </RouterLink>
          <h1 class="text-2xl font-bold tracking-tight text-brand-ink">{{ campaign?.title || 'Cargando…' }}</h1>
          <p class="mt-0.5 text-sm text-slate-500">{{ campaign?.objective }}</p>
        </div>
        <div class="flex items-center gap-2">
          <span
            class="rounded-full px-3 py-1 text-xs font-semibold"
            :class="campaign?.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'"
          >
            {{ campaign?.status === 'active' ? 'Activa' : campaign?.status === 'draft' ? 'Borrador' : campaign?.status }}
          </span>
          <RouterLink
            :to="`/company/campaigns/${campaignId}/brief`"
            class="inline-flex items-center gap-1.5 rounded-xl border border-brand-primary/30 bg-brand-primary/5 px-4 py-2 text-sm font-semibold text-brand-primary transition hover:bg-brand-primary/10"
          >
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            {{ brief ? 'Editar brief' : 'Crear brief' }}
          </RouterLink>
        </div>
      </header>

      <!-- Campaign stats -->
      <div class="grid grid-cols-3 gap-4">
        <div class="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Créditos usados</p>
          <p class="mt-1 text-2xl font-bold text-brand-ink">{{ campaign?.credits_used ?? 0 }}</p>
        </div>
        <div class="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Presupuesto</p>
          <p class="mt-1 text-2xl font-bold text-brand-ink">${{ campaign?.budget ?? 0 }}</p>
        </div>
        <div class="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Brief</p>
          <p class="mt-1 text-sm font-semibold" :class="brief ? 'text-emerald-600' : 'text-slate-400'">
            {{ brief ? '✓ Completo' : 'Pendiente' }}
          </p>
        </div>
      </div>

      <!-- Brief preview -->
      <div v-if="brief" class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between">
          <p class="font-semibold text-brand-ink">Brief</p>
          <RouterLink :to="`/company/campaigns/${campaignId}/brief`" class="text-xs font-semibold text-brand-primary hover:opacity-70">
            Editar →
          </RouterLink>
        </div>
        <div class="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div class="rounded-xl bg-slate-50 px-4 py-3">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Target</p>
            <p class="mt-1 text-slate-700">{{ brief.target || '—' }}</p>
          </div>
          <div class="rounded-xl bg-slate-50 px-4 py-3">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Call to action</p>
            <p class="mt-1 text-slate-700">{{ brief.call_to_action || '—' }}</p>
          </div>
          <div class="rounded-xl bg-slate-50 px-4 py-3">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Deliverables</p>
            <p class="mt-1 text-slate-700">{{ brief.deliverables_description || '—' }}</p>
          </div>
          <div class="rounded-xl bg-slate-50 px-4 py-3">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Restricciones</p>
            <p class="mt-1 text-slate-700">{{ brief.restrictions || '—' }}</p>
          </div>
        </div>
      </div>

      <!-- Invite influencer -->
      <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <p class="font-semibold text-brand-ink">Invitar influencer</p>
        <p class="mt-0.5 text-xs text-slate-400">Cada invitación consume 5 créditos y abre una conversación de negociación</p>

        <div class="mt-4 flex gap-3">
          <select
            v-model="selectedInfluencer"
            class="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          >
            <option disabled value="">Selecciona un influencer</option>
            <option v-for="inf in influencers" :key="inf.id" :value="inf.id">
              {{ inf.full_name }} — {{ inf.niche }} — {{ inf.followers?.toLocaleString() }} followers
            </option>
          </select>
          <button
            :disabled="!selectedInfluencer || inviting"
            @click="handleInvite"
            class="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg v-if="inviting" class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            {{ inviting ? 'Enviando…' : 'Invitar' }}
          </button>
        </div>

        <p v-if="inviteError" class="mt-3 text-xs font-medium text-red-500">{{ inviteError }}</p>

        <!-- Success: link to conversation -->
        <div v-if="lastInvite" class="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
          <div class="flex items-center gap-2">
            <svg class="h-4 w-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <p class="text-sm font-medium text-emerald-700">Invitación enviada — conversación abierta</p>
          </div>
          <RouterLink
            :to="`/company/conversation/${lastInvite.campaign_influencer.id}`"
            class="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            Ir al chat →
          </RouterLink>
        </div>
      </div>

    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import CompanyLayout from '../../../layouts/CompanyLayout.vue';
import useApi from '../../shared/composables/useApi';

const api = useApi();
const route = useRoute();
const campaignId = route.params.id as string;

const campaign = ref<any | null>(null);
const brief     = ref<any | null>(null);
const influencers      = ref<any[]>([]);
const selectedInfluencer = ref<string>('');
const inviting    = ref(false);
const inviteError = ref('');
const lastInvite  = ref<any | null>(null);

const load = async () => {
  const res = await api.getCampaign(campaignId);
  if (res?.success) {
    campaign.value = res.campaign;
    brief.value    = res.brief;
  }
  const list = await api.listInfluencers();
  if (list?.success) influencers.value = list.influencers ?? [];
};

const handleInvite = async () => {
  if (!selectedInfluencer.value) return;
  inviting.value    = true;
  inviteError.value = '';
  lastInvite.value  = null;
  const res = await api.inviteInfluencer(campaignId, selectedInfluencer.value);
  inviting.value = false;
  if (res?.success) {
    lastInvite.value     = res;
    selectedInfluencer.value = '';
  } else {
    inviteError.value = 'No se pudo enviar la invitación. Verifica tu saldo de créditos.';
  }
};

onMounted(load);
</script>
