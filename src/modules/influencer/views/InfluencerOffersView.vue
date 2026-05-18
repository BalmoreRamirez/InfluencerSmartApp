<template>
  <InfluencerLayout>
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12">
      <header class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Ofertas</p>
          <h1 class="text-3xl font-semibold text-brand-ink">Invitaciones y campañas</h1>
          <p class="mt-2 text-sm text-slate-600">Revisa invitaciones, acepta o negocia y abre el chat cuando lo necesites.</p>
        </div>
        <RouterLink class="rounded-full border border-brand-primary px-5 py-2 text-sm font-semibold text-brand-primary" to="/influencer">
          Volver al dashboard
        </RouterLink>
      </header>

      <section class="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div class="rounded-3xl border border-brand-mist bg-white p-5 shadow-sm">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-semibold text-brand-ink">Invitaciones</h2>
              <p class="text-sm text-slate-500">{{ invitations.length }} registros encontrados</p>
            </div>
            <span class="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">Inbox</span>
          </div>

          <div class="mt-5 space-y-3">
            <button
              v-for="invitation in invitations"
              :key="invitation.id"
              type="button"
              class="w-full rounded-2xl border px-4 py-4 text-left transition"
              :class="selectedId === invitation.id ? 'border-brand-primary bg-brand-primary/5' : 'border-brand-mist bg-slate-50'"
              @click="selectedId = invitation.id"
            >
              <p class="font-semibold text-brand-ink">{{ invitation.campaign?.title || 'Campaña sin nombre' }}</p>
              <p class="text-sm text-slate-500">{{ invitation.company?.name || 'Empresa' }} · {{ invitation.status }}</p>
              <p class="mt-1 text-xs text-slate-400">{{ invitation.created_at }}</p>
            </button>
          </div>
        </div>

        <div class="space-y-6">
          <CampaignCard
            v-if="selectedInvitation"
            :title="selectedInvitation.campaign?.title || 'Campaña'"
            :company-name="selectedInvitation.company?.name || 'Empresa'"
            :objective="selectedInvitation.campaign?.objective || 'Objetivo no definido'"
            :status="selectedInvitation.status"
            :budget="selectedInvitation.campaign?.budget || 0"
            :credits-used="selectedInvitation.campaign?.credits_used || 0"
          >
            <template #actions>
              <RouterLink class="text-brand-primary" :to="`/influencer/chat/${selectedInvitation.id}`">Abrir chat</RouterLink>
            </template>
          </CampaignCard>

          <div v-if="selectedInvitation" class="grid gap-4 md:grid-cols-2">
            <InfluencerCard
              :name="profileName"
              :niche="profileNiche"
              :followers="profileFollowers"
              :engagement-rate="profileEngagement"
              :country="profileCountry"
              :city="profileCity"
              :status="profileStatus"
            >
              <template #actions>
                <RouterLink class="text-brand-primary" to="/influencer/profile">Editar perfil</RouterLink>
              </template>
            </InfluencerCard>

            <div class="rounded-3xl border border-brand-mist bg-white p-5 shadow-sm">
              <h3 class="text-lg font-semibold text-brand-ink">Brief resumido</h3>
              <div v-if="selectedInvitation.brief" class="mt-4 space-y-2 text-sm text-slate-600">
                <p><span class="font-semibold text-slate-700">Target:</span> {{ selectedInvitation.brief.target }}</p>
                <p><span class="font-semibold text-slate-700">CTA:</span> {{ selectedInvitation.brief.call_to_action }}</p>
                <p><span class="font-semibold text-slate-700">Deliverables:</span> {{ selectedInvitation.brief.deliverables_description }}</p>
                <p><span class="font-semibold text-slate-700">Restricciones:</span> {{ selectedInvitation.brief.restrictions }}</p>
              </div>
              <div v-else class="mt-4 text-sm text-slate-500">Todavía no existe brief para esta campaña.</div>
            </div>
          </div>

          <div v-if="selectedInvitation" class="rounded-3xl border border-brand-mist bg-white p-5 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="text-lg font-semibold text-brand-ink">Acciones rápidas</h3>
                <p class="text-sm text-slate-500">Cambiar el estado de la invitación y abrir la conversación.</p>
              </div>
              <span class="rounded-full border border-brand-mist px-3 py-1 text-xs font-semibold text-slate-500">{{ selectedInvitation.status }}</span>
            </div>

            <div class="mt-4 flex flex-wrap gap-3">
              <button class="rounded-full bg-brand-success px-4 py-2 text-sm font-semibold text-white" type="button" @click="accept(selectedInvitation.id)">Aceptar</button>
              <button class="rounded-full border border-brand-primary px-4 py-2 text-sm font-semibold text-brand-primary" type="button" @click="negotiate(selectedInvitation.id)">Negociar</button>
              <button class="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold text-brand-accent" type="button" @click="reject(selectedInvitation.id)">Rechazar</button>
              <RouterLink class="rounded-full border border-brand-primary px-4 py-2 text-sm font-semibold text-brand-primary" :to="`/influencer/chat/${selectedInvitation.id}`">Ir al chat</RouterLink>
            </div>
          </div>
        </div>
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
import CampaignCard from '../../../shared/components/cards/CampaignCard.vue';
import InfluencerCard from '../../../shared/components/cards/InfluencerCard.vue';

const api = useApi();
const auth = useAuth();

const invitations = ref<any[]>([]);
const selectedId = ref<string>('');
const profile = ref<any | null>(null);

const profileName = computed(() => profile.value?.full_name || profile.value?.fullName || 'Influencer');
const profileNiche = computed(() => profile.value?.niche || 'Nicho');
const profileFollowers = computed(() => profile.value?.followers || 0);
const profileEngagement = computed(() => profile.value?.engagement_rate ?? profile.value?.engagementRate ?? '0%');
const profileCountry = computed(() => profile.value?.country || '-');
const profileCity = computed(() => profile.value?.city || '-');
const profileStatus = computed(() => (auth.getRole() === 'influencer' ? 'Activo' : 'Invitado'));

const load = async () => {
  const user = auth.getUser();
  const influencerId = user?.influencer_id || 'influencer-1';
  const [offersRes, profileRes] = await Promise.all([api.listCampaignInfluencers(influencerId), api.getInfluencer(influencerId)]);
  if (profileRes?.success) profile.value = profileRes.influencer;
  invitations.value = offersRes?.success ? offersRes.items || [] : [];
  selectedId.value = invitations.value[0]?.id || '';
};

const selectedInvitation = computed(() => invitations.value.find((inv) => inv.id === selectedId.value) || null);

const refresh = async () => {
  await load();
};

const accept = async (id: string) => {
  await api.acceptInvitation(id);
  await refresh();
};

const negotiate = async (id: string) => {
  await api.negotiateInvitation(id);
  await refresh();
};

const reject = async (id: string) => {
  await api.rejectInvitation(id);
  await refresh();
};

onMounted(load);
</script>
