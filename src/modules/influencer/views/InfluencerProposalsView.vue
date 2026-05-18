<template>
  <InfluencerLayout>
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12">
      <header class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Propuestas</p>
          <h1 class="text-3xl font-semibold text-brand-ink">Negociaciones activas</h1>
          <p class="mt-2 text-sm text-slate-600">Las propuestas ahora reflejan invitaciones reales del mock API.</p>
        </div>
        <RouterLink class="rounded-full border border-brand-primary px-5 py-2 text-sm font-semibold text-brand-primary" to="/influencer/offers">
          Ir a ofertas
        </RouterLink>
      </header>

      <section class="flex flex-wrap gap-3 text-xs font-semibold text-slate-500">
        <button class="rounded-full border border-brand-mist px-4 py-2" type="button" @click="selectedStatus = 'all'">Todas</button>
        <button class="rounded-full border border-brand-mist px-4 py-2" type="button" @click="selectedStatus = 'pending'">Pendiente</button>
        <button class="rounded-full border border-brand-mist px-4 py-2" type="button" @click="selectedStatus = 'negotiating'">Negociando</button>
        <button class="rounded-full border border-brand-mist px-4 py-2" type="button" @click="selectedStatus = 'accepted'">Aceptada</button>
        <button class="rounded-full border border-brand-mist px-4 py-2" type="button" @click="selectedStatus = 'rejected'">Rechazada</button>
      </section>

      <section class="grid gap-4">
        <article v-for="proposal in filteredProposals" :key="proposal.id" class="rounded-3xl border border-brand-mist bg-white p-6 shadow-sm">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p class="text-sm font-semibold text-brand-primary">{{ proposal.company }}</p>
              <h2 class="text-xl font-semibold text-brand-ink">{{ proposal.campaign }}</h2>
              <p class="mt-2 text-sm text-slate-600">Entregables: {{ proposal.deliverables }} · Estado actual: {{ proposal.statusLabel }}</p>
            </div>
            <span class="rounded-full border border-brand-mist px-3 py-1 text-xs font-semibold text-slate-500">{{ proposal.createdAt }}</span>
          </div>

          <div class="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
            <div><span class="font-semibold text-slate-700">Brief:</span> {{ proposal.brief }}</div>
            <div><span class="font-semibold text-slate-700">Presupuesto:</span> {{ proposal.budget }}</div>
            <div><span class="font-semibold text-slate-700">Chat:</span> {{ proposal.hasConversation ? 'Disponible' : 'No creado' }}</div>
          </div>

          <div class="mt-6 flex flex-wrap gap-3">
            <button class="rounded-full bg-brand-success px-4 py-2 text-xs font-semibold text-white" type="button" @click="updateStatus(proposal.id, 'accepted')">Aceptar</button>
            <button class="rounded-full border border-brand-primary px-4 py-2 text-xs font-semibold text-brand-primary" type="button" @click="updateStatus(proposal.id, 'negotiating')">Negociar</button>
            <button class="rounded-full border border-brand-accent px-4 py-2 text-xs font-semibold text-brand-accent" type="button" @click="updateStatus(proposal.id, 'rejected')">Rechazar</button>
            <RouterLink v-if="proposal.hasConversation" class="rounded-full border border-brand-primary px-4 py-2 text-xs font-semibold text-brand-primary" :to="`/influencer/chat/${proposal.id}`">Abrir chat</RouterLink>
          </div>
        </article>
      </section>
    </div>
  </InfluencerLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import InfluencerLayout from '../../../layouts/InfluencerLayout.vue';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

type ProposalStatus = 'pending' | 'negotiating' | 'accepted' | 'rejected';
type ProposalFilter = ProposalStatus | 'all';

type ProposalItem = {
  id: string;
  campaign: string;
  company: string;
  brief: string;
  deliverables: string;
  budget: string;
  createdAt: string;
  status: ProposalStatus;
  statusLabel: string;
  hasConversation: boolean;
};

const api = useApi();
const auth = useAuth();

const selectedStatus = ref<ProposalFilter>('all');
const proposals = ref<ProposalItem[]>([]);

const statusLabel: Record<ProposalStatus, string> = {
  pending: 'Pendiente',
  negotiating: 'Negociando',
  accepted: 'Aceptada',
  rejected: 'Rechazada'
};

const load = async () => {
  const user = auth.getUser();
  const influencerId = user?.influencer_id || 'influencer-1';
  const res = await api.listCampaignInfluencers(influencerId);
  const items = res?.success ? res.items || [] : [];

  proposals.value = items.map((item: any) => ({
    id: item.id,
    campaign: item.campaign?.title || 'Campaña sin título',
    company: item.company?.name || 'Empresa',
    brief: item.brief?.call_to_action || item.brief?.target || 'Sin brief todavía',
    deliverables: item.brief?.deliverables_description || 'Pendiente de brief',
    budget: item.campaign?.budget ? `$${item.campaign.budget}` : '$0',
    createdAt: item.created_at ? new Date(item.created_at).toLocaleDateString('es-ES') : '-',
    status: mapStatus(item.status),
    statusLabel: statusLabel[mapStatus(item.status)],
    hasConversation: Boolean(item.conversation)
  }));
};

const mapStatus = (status: string): ProposalStatus => {
  if (status === 'accepted' || status === 'negotiating' || status === 'rejected') return status;
  return 'pending';
};

const filteredProposals = computed(() => {
  if (selectedStatus.value === 'all') return proposals.value;
  return proposals.value.filter((proposal) => proposal.status === selectedStatus.value);
});

const updateStatus = async (id: string, status: ProposalStatus) => {
  if (status === 'pending') return;
  if (status === 'accepted') {
    await api.acceptInvitation(id);
  } else if (status === 'negotiating') {
    await api.negotiateInvitation(id);
  } else {
    await api.rejectInvitation(id);
  }
  await load();
};

onMounted(load);
</script>

