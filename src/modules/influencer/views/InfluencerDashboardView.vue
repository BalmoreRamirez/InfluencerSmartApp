<template>
  <InfluencerLayout>
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12">
      <header class="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Panel</p>
          <h1 class="text-3xl font-semibold text-brand-ink">{{ influencerName }} dashboard</h1>
          <p class="mt-2 text-sm text-slate-600">Gestiona invitaciones, campañas activas, contenido y métricas.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink class="rounded-full bg-brand-primary px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20" to="/influencer/profile">
            {{ profileComplete ? 'Perfil completo' : 'Completar perfil' }}
          </RouterLink>
          <RouterLink class="rounded-full border border-brand-primary px-5 py-2 text-sm font-semibold text-brand-primary" to="/influencer/offers">
            Ver invitaciones
          </RouterLink>
          <RouterLink class="rounded-full border border-brand-primary px-5 py-2 text-sm font-semibold text-brand-primary" to="/influencer/proposals">
            Ver propuestas
          </RouterLink>
          <button class="rounded-full border border-brand-accent px-5 py-2 text-sm font-semibold text-brand-accent" type="button" @click="logout">
            Cerrar sesion
          </button>
        </div>
      </header>

      <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Invitaciones</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ invitationSummary.total }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ invitationSummary.pending }} pendientes, {{ invitationSummary.negotiating }} negociando</p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Campañas activas</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ invitationSummary.accepted }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ invitationSummary.approvedContent }} contenidos aprobados</p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Engagement promedio</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ metricSummary.engagementRate }}%</p>
          <p class="mt-2 text-sm text-slate-500">Basado en tus campañas recientes</p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Suscripción</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ subscriptionBadge }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ subscriptionText }}</p>
        </div>
      </section>

      <section class="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div class="rounded-3xl border border-brand-mist bg-white p-6 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold text-brand-ink">Métricas visuales</h2>
              <p class="mt-2 text-sm text-slate-600">Un vistazo rápido a tus campañas y resultados.</p>
            </div>
            <span class="rounded-full border border-brand-mist px-3 py-1 text-xs font-semibold text-slate-500">{{ campaignItems.length }} campañas</span>
          </div>

          <div class="mt-6 grid gap-5 lg:grid-cols-2">
            <div>
              <p class="text-sm font-semibold text-slate-500">Alcance total</p>
              <div class="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full bg-brand-primary" :style="{ width: metricBars.reach }"></div>
              </div>
              <p class="mt-2 text-sm text-slate-700">{{ metricSummary.reach.toLocaleString() }} personas alcanzadas</p>
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-500">Clicks</p>
              <div class="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full bg-brand-accent" :style="{ width: metricBars.clicks }"></div>
              </div>
              <p class="mt-2 text-sm text-slate-700">{{ metricSummary.clicks.toLocaleString() }} clics totales</p>
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-500">Conversiones</p>
              <div class="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full bg-brand-success" :style="{ width: metricBars.conversions }"></div>
              </div>
              <p class="mt-2 text-sm text-slate-700">{{ metricSummary.conversions }} conversiones registradas</p>
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-500">Tasa de cierre</p>
              <div class="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full bg-brand-warn" :style="{ width: metricBars.closeRate }"></div>
              </div>
              <p class="mt-2 text-sm text-slate-700">{{ metricSummary.closeRate }}% promedio de cierre</p>
            </div>
          </div>

          <div class="mt-8">
            <p class="text-sm font-semibold text-slate-500">Campañas en curso</p>
            <div class="mt-4 grid gap-4 md:grid-cols-2">
              <div v-for="item in campaignItems" :key="item.id" class="rounded-2xl border border-brand-mist/70 bg-slate-50 p-4">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <p class="font-semibold text-brand-ink">{{ item.campaign.title }}</p>
                    <p class="text-sm text-slate-500">{{ item.company?.name || 'Empresa' }}</p>
                  </div>
                  <span class="rounded-full px-3 py-1 text-xs font-semibold" :class="statusBadgeClass(item.status)">{{ item.status }}</span>
                </div>

                <div class="mt-4 grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p class="text-slate-500">Entrega</p>
                    <p class="font-semibold text-brand-ink">{{ submissionsCount(item) }}</p>
                  </div>
                  <div>
                    <p class="text-slate-500">Clicks</p>
                    <p class="font-semibold text-brand-ink">{{ item.metrics?.clicks || 0 }}</p>
                  </div>
                  <div>
                    <p class="text-slate-500">Reach</p>
                    <p class="font-semibold text-brand-ink">{{ item.metrics?.reach || 0 }}</p>
                  </div>
                </div>

                <div class="mt-4 flex gap-3 text-sm">
                  <RouterLink class="font-semibold text-brand-primary" to="/influencer/offers">Abrir invitaciones</RouterLink>
                  <RouterLink class="font-semibold text-brand-primary" to="/influencer/proposals">Negociación</RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="rounded-3xl border border-brand-mist bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h2 class="text-lg font-semibold text-brand-ink">Perfil</h2>
                <p class="mt-1 text-sm text-slate-600">Resumen de la información registrada.</p>
              </div>
              <span class="rounded-full border border-brand-mist px-3 py-1 text-xs font-semibold text-slate-500">{{ profileComplete ? 'Completo' : 'Incompleto' }}</span>
            </div>

            <div v-if="profileData" class="mt-6 grid gap-4">
              <div class="rounded-2xl bg-slate-50 p-4">
                <p class="text-xs font-semibold uppercase text-slate-500">Identidad</p>
                <p class="mt-2 text-sm text-slate-700">{{ profileData.fullName }}</p>
                <p class="text-sm text-slate-700">{{ profileData.country }} · {{ profileData.city }}</p>
              </div>
              <div class="rounded-2xl bg-slate-50 p-4">
                <p class="text-xs font-semibold uppercase text-slate-500">Nicho y disponibilidad</p>
                <p class="mt-2 text-sm text-slate-700">{{ profileData.niche }}</p>
                <p class="text-sm text-slate-700">{{ profileData.availability }}</p>
              </div>
              <div class="rounded-2xl bg-slate-50 p-4">
                <p class="text-xs font-semibold uppercase text-slate-500">Cuentas sociales</p>
                <p class="mt-2 text-sm text-slate-700">{{ formatList(profileData.socialAccounts) }}</p>
              </div>
              <div class="rounded-2xl bg-slate-50 p-4">
                <p class="text-xs font-semibold uppercase text-slate-500">Servicios</p>
                <p class="mt-2 text-sm text-slate-700">{{ formatList(profileData.servicePricing) }}</p>
              </div>
            </div>

            <div v-else class="mt-6 text-sm text-slate-600">Aun no hay datos guardados en el perfil.</div>
          </div>

          <div class="rounded-3xl border border-brand-mist bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-lg font-semibold text-brand-ink">Actividad reciente</h2>
              <RouterLink class="text-sm font-semibold text-brand-primary" to="/influencer/proposals">Ver todo</RouterLink>
            </div>
            <ul class="mt-4 space-y-3 text-sm text-slate-600">
              <li v-for="item in recentActivity" :key="item.key" class="rounded-xl bg-slate-50 px-3 py-2">
                <p class="font-medium text-brand-ink">{{ item.title }}</p>
                <p class="text-slate-500">{{ item.detail }}</p>
              </li>
            </ul>
          </div>

          <div class="rounded-3xl border border-brand-mist bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-lg font-semibold text-brand-ink">Checklist rápido</h2>
              <RouterLink class="text-sm font-semibold text-brand-primary" to="/influencer/profile">Editar</RouterLink>
            </div>
            <ul class="mt-4 space-y-3 text-sm text-slate-600">
              <li class="flex items-start gap-3">
                <span class="mt-1 h-2 w-2 rounded-full" :class="profileComplete ? 'bg-brand-success' : 'bg-brand-warn'"></span>
                Completar perfil con cuentas, nicho y servicios.
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-primary"></span>
                Revisar invitaciones nuevas y negociar a tiempo.
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-accent"></span>
                Subir borradores y responder feedback de marca.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </InfluencerLayout>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from "vue";
import { useLocalStorage } from "@vueuse/core";
import { RouterLink, useRouter } from "vue-router";
import InfluencerLayout from "../../../layouts/InfluencerLayout.vue";
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

const router = useRouter();
const profileComplete = useLocalStorage("profile.influencer.complete", false);
const api = useApi();
const auth = useAuth();

const profileData = ref<null | {
  fullName: string;
  birthDate: string;
  dui: string;
  country: string;
  city: string;
  niche: string;
  bio: string;
  socialAccounts: string[];
  servicePricing: string[];
  availablePlatforms: string[];
  availability: string;
  profilePhoto: string;
}>(null);

const influencerName = ref('Dashboard influencer');
const campaignItems = ref<any[]>([]);
const subscription = ref<any | null>(null);
const invitationSummary = ref({ total: 0, pending: 0, negotiating: 0, accepted: 0, approvedContent: 0 });
const metricSummary = ref({ reach: 0, clicks: 0, conversions: 0, engagementRate: 0, closeRate: 0 });
const recentActivity = ref<any[]>([]);

const metricBars = computed(() => {
  const maxReach = Math.max(metricSummary.value.reach, 1);
  const maxClicks = Math.max(metricSummary.value.clicks, 1);
  const maxConversions = Math.max(metricSummary.value.conversions, 1);
  return {
    reach: `${Math.min(100, Math.round((metricSummary.value.reach / maxReach) * 100))}%`,
    clicks: `${Math.min(100, Math.round((metricSummary.value.clicks / maxClicks) * 100))}%`,
    conversions: `${Math.min(100, Math.round((metricSummary.value.conversions / maxConversions) * 100))}%`,
    closeRate: `${Math.min(100, Math.round(metricSummary.value.closeRate || 0))}%`
  };
});

const subscriptionBadge = computed(() => {
  if (!subscription.value) return 'Sin plan';
  return subscription.value.status === 'active' ? subscription.value.plan_name : subscription.value.status;
});

const subscriptionText = computed(() => {
  if (!subscription.value) return 'No hay suscripción asociada';
  return `Expira: ${subscription.value.expires_at} · $${subscription.value.price}`;
});

const normalizeList = (value: unknown) => {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const isProfileComplete = (data: Record<string, unknown>) => {
  return (
    String(data.fullName ?? "").trim() &&
    String(data.birthDate ?? "").trim() &&
    String(data.dui ?? "").trim() &&
    String(data.country ?? "").trim() &&
    String(data.city ?? "").trim() &&
    String(data.niche ?? "").trim() &&
    String(data.bio ?? "").trim() &&
    normalizeList(data.socialAccounts).length > 0 &&
    normalizeList(data.servicePricing).length > 0 &&
    normalizeList(data.availablePlatforms).length > 0 &&
    String(data.availability ?? "").trim() &&
    String(data.profilePhoto ?? "").trim()
  );
};

const formatNumber = (value: number) => value.toLocaleString();

const formatList = (items: string[]) => (items.length ? items.join(', ') : '-');

const statusBadgeClass = (status: string) => {
  if (status === 'accepted') return 'bg-brand-success/10 text-brand-success';
  if (status === 'negotiating') return 'bg-brand-warn/10 text-brand-warn';
  if (status === 'pending') return 'bg-brand-primary/10 text-brand-primary';
  return 'bg-slate-100 text-slate-600';
};

const submissionsCount = (item: any) => item.submissions?.length || 0;

onMounted(() => {
  const stored = localStorage.getItem("profile.influencer.data");
  if (stored) {
    const data = JSON.parse(stored) as Record<string, unknown>;
    profileData.value = {
      fullName: String(data.fullName ?? ""),
      birthDate: String(data.birthDate ?? ""),
      dui: String(data.dui ?? ""),
      country: String(data.country ?? ""),
      city: String(data.city ?? ""),
      niche: String(data.niche ?? ""),
      bio: String(data.bio ?? ""),
      socialAccounts: normalizeList(data.socialAccounts),
      servicePricing: normalizeList(data.servicePricing),
      availablePlatforms: normalizeList(data.availablePlatforms),
      availability: String(data.availability ?? ""),
      profilePhoto: String(data.profilePhoto ?? "")
    };
    profileComplete.value = Boolean(isProfileComplete(data));
    localStorage.setItem("profile.influencer.complete", String(profileComplete.value));
  }

  (async () => {
    const user = auth.getUser();
    const influencerId = user?.influencer_id || 'influencer-1';

    const [influencerRes, subRes, itemsRes, submissionsRes, metricsRes, dbMod] = await Promise.all([
      api.getInfluencer(influencerId),
      api.getInfluencerSubscription(influencerId),
      api.listCampaignInfluencers(influencerId),
      api.listContentSubmissions(influencerId),
      api.listInfluencerMetrics(influencerId),
      import('../../../../data.js')
    ]);

    (window as any).db = dbMod.default;

    if (influencerRes?.success && influencerRes.influencer) {
      influencerName.value = influencerRes.influencer.full_name;
    }
    if (subRes?.success) subscription.value = subRes.subscription;

    const campaignInfluencers = itemsRes?.success ? itemsRes.items || [] : [];
    campaignItems.value = campaignInfluencers;

    invitationSummary.value = {
      total: campaignInfluencers.length,
      pending: campaignInfluencers.filter((item: any) => item.status === 'pending').length,
      negotiating: campaignInfluencers.filter((item: any) => item.status === 'negotiating').length,
      accepted: campaignInfluencers.filter((item: any) => item.status === 'accepted').length,
      approvedContent: campaignInfluencers.reduce((count: number, item: any) => count + (item.submissions || []).filter((s: any) => s.status === 'approved').length, 0)
    };

    const metrics = metricsRes?.success ? metricsRes.metrics || [] : [];
    const reach = metrics.reduce((sum: number, item: any) => sum + (item.reach || 0), 0);
    const clicks = metrics.reduce((sum: number, item: any) => sum + (item.clicks || 0), 0);
    const conversions = metrics.reduce((sum: number, item: any) => sum + (item.conversions || 0), 0);
    metricSummary.value = {
      reach,
      clicks,
      conversions,
      engagementRate: profileData.value?.niche ? Number(((clicks / Math.max(reach, 1)) * 100).toFixed(2)) : 0,
      closeRate: reach > 0 ? Number(((conversions / reach) * 100).toFixed(2)) : 0
    };

    const submissions = submissionsRes?.success ? submissionsRes.submissions || [] : [];
    recentActivity.value = [
      ...campaignInfluencers.slice(-2).map((item: any) => ({
        key: item.id,
        title: `${item.campaign?.title || 'Campaña'} · ${item.status}`,
        detail: `${item.company?.name || 'Empresa'} · ${item.brief?.call_to_action || 'Sin CTA aún'}`
      })),
      ...submissions.slice(-2).map((submission: any) => ({
        key: submission.id,
        title: `Submission ${submission.status}`,
        detail: `${submission.content_url} · ${submission.feedback || 'Sin feedback'}`
      }))
    ].slice(0, 5);
  })();
});

const logout = () => {
  localStorage.removeItem("session.role");
  router.push("/");
};
</script>
