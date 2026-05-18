<template>
  <InfluencerLayout>
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">

      <!-- Header -->
      <header class="flex items-center justify-between gap-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-brand-success">Panel de control</p>
          <h1 class="mt-0.5 text-2xl font-bold tracking-tight text-brand-ink">{{ influencerName }}</h1>
        </div>
        <RouterLink
          v-if="!profileComplete"
          to="/influencer/profile"
          class="inline-flex items-center gap-2 rounded-xl bg-brand-warn px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-warn/90"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
          Completar perfil
        </RouterLink>
      </header>

      <!-- KPI cards -->
      <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-brand-primary" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Invitaciones</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-primary">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ invitationSummary.total }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ invitationSummary.pending }} pendientes · {{ invitationSummary.negotiating }} negociando</p>
        </div>

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-emerald-400" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Campañas activas</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ invitationSummary.accepted }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ invitationSummary.approvedContent }} contenidos aprobados</p>
        </div>

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-violet-500" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Engagement</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-500">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ metricSummary.engagementRate }}%</p>
          <p class="mt-1 text-xs text-slate-400">Basado en campañas recientes</p>
        </div>

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-amber-400" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Suscripción</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ subscriptionBadge }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ subscriptionText }}</p>
        </div>

      </section>

      <!-- Main grid -->
      <section class="grid gap-6 xl:grid-cols-3">

        <!-- Left: metrics + campaigns -->
        <div class="flex flex-col gap-6 xl:col-span-2">

          <!-- Metric bars -->
          <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between">
              <h2 class="font-semibold text-brand-ink">Métricas de rendimiento</h2>
              <span class="rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-500">
                {{ campaignItems.length }} campañas
              </span>
            </div>
            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              <div v-for="bar in metricBars" :key="bar.label">
                <div class="flex items-center justify-between text-xs">
                  <p class="font-semibold text-slate-500">{{ bar.label }}</p>
                  <p class="font-bold text-brand-ink">{{ bar.display }}</p>
                </div>
                <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    class="h-full rounded-full transition-all duration-700"
                    :class="bar.color"
                    :style="{ width: bar.width }"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Campaigns in progress -->
          <div class="rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div class="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 class="font-semibold text-brand-ink">Campañas en curso</h2>
              <RouterLink class="text-xs font-semibold text-brand-primary transition hover:opacity-70" to="/influencer/offers">
                Ver todas →
              </RouterLink>
            </div>

            <!-- Table header -->
            <div class="grid grid-cols-[1fr_72px_72px_88px_80px] items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-6 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <span>Campaña</span>
              <span class="text-right">Entregas</span>
              <span class="text-right">Clicks</span>
              <span class="text-center">Estado</span>
              <span />
            </div>

            <div class="divide-y divide-slate-50">
              <div
                v-for="item in campaignItems"
                :key="item.id"
                class="grid grid-cols-[1fr_72px_72px_88px_80px] items-center gap-2 px-6 py-4 transition hover:bg-slate-50/60"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <span
                    class="h-8 w-[3px] flex-shrink-0 rounded-full"
                    :class="item.status === 'accepted' ? 'bg-emerald-400' : item.status === 'negotiating' ? 'bg-amber-400' : 'bg-slate-200'"
                  />
                  <div class="min-w-0">
                    <p class="truncate text-sm font-semibold text-brand-ink">{{ item.campaign?.title }}</p>
                    <p class="truncate text-xs text-slate-400">{{ item.company?.name || 'Empresa' }}</p>
                  </div>
                </div>
                <p class="text-right text-sm font-semibold text-brand-ink">{{ item.submissions?.length || 0 }}</p>
                <p class="text-right text-sm font-semibold text-brand-ink">{{ item.metrics?.clicks || 0 }}</p>
                <div class="flex justify-center">
                  <span
                    class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    :class="statusClass(item.status)"
                  >
                    {{ statusLabel(item.status) }}
                  </span>
                </div>
                <div class="flex justify-end">
                  <RouterLink
                    v-if="item.conversation"
                    :to="`/influencer/chat/${item.id}`"
                    class="text-xs font-semibold text-brand-primary transition hover:opacity-70"
                  >
                    Chat →
                  </RouterLink>
                </div>
              </div>

              <div v-if="!campaignItems.length" class="px-6 py-10 text-center text-sm text-slate-400">
                Sin campañas activas aún
              </div>
            </div>
          </div>

        </div>

        <!-- Right column -->
        <div class="flex flex-col gap-4">

          <!-- Profile summary -->
          <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <p class="font-semibold text-brand-ink">Perfil</p>
              <span
                class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                :class="profileComplete ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'"
              >
                {{ profileComplete ? '✓ Completo' : 'Incompleto' }}
              </span>
            </div>

            <div v-if="profileData" class="mt-4 space-y-2">
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Identidad</p>
                <p class="mt-1 text-sm font-medium text-brand-ink">{{ profileData.fullName }}</p>
                <p class="text-xs text-slate-400">{{ profileData.country }} · {{ profileData.city }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Nicho y disponibilidad</p>
                <p class="mt-1 text-sm font-medium text-brand-ink">{{ profileData.niche }}</p>
                <p class="text-xs text-slate-400">{{ profileData.availability }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Cuentas sociales</p>
                <p class="mt-1 text-sm text-slate-600">{{ formatList(profileData.socialAccounts) }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Servicios</p>
                <p class="mt-1 text-sm text-slate-600">{{ formatList(profileData.servicePricing) }}</p>
              </div>
            </div>

            <RouterLink
              to="/influencer/profile"
              class="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-500 transition hover:border-brand-primary hover:text-brand-primary"
            >
              Editar perfil →
            </RouterLink>
          </div>

          <!-- Recent activity -->
          <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <p class="font-semibold text-brand-ink">Actividad reciente</p>
              <RouterLink class="text-xs font-semibold text-brand-primary transition hover:opacity-70" to="/influencer/proposals">
                Ver todo →
              </RouterLink>
            </div>
            <ul class="mt-4 space-y-0">
              <li v-for="(item, idx) in recentActivity" :key="item.key" class="flex gap-3">
                <div class="flex flex-col items-center">
                  <span class="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-success/60" />
                  <span v-if="idx < recentActivity.length - 1" class="mt-1 w-px flex-1 bg-slate-100" style="min-height:16px" />
                </div>
                <div class="pb-3 min-w-0">
                  <p class="text-sm font-medium leading-snug text-brand-ink">{{ item.title }}</p>
                  <p class="mt-0.5 truncate text-xs text-slate-400">{{ item.detail }}</p>
                </div>
              </li>
              <li v-if="!recentActivity.length" class="py-4 text-center text-sm text-slate-400">
                Sin actividad reciente
              </li>
            </ul>
          </div>

          <!-- Quick checklist -->
          <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p class="font-semibold text-brand-ink">Checklist</p>
            <ul class="mt-3 space-y-2.5">
              <li class="flex items-start gap-2.5">
                <span
                  class="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full"
                  :class="profileComplete ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-500'"
                >
                  <svg v-if="profileComplete" class="h-2.5 w-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <svg v-else class="h-2.5 w-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
                  </svg>
                </span>
                <p class="text-xs text-slate-600">Completar perfil con cuentas, nicho y servicios</p>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                  <svg class="h-2.5 w-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
                  </svg>
                </span>
                <p class="text-xs text-slate-600">Revisar invitaciones y negociar a tiempo</p>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-500">
                  <svg class="h-2.5 w-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
                  </svg>
                </span>
                <p class="text-xs text-slate-600">Subir borradores y responder feedback</p>
              </li>
            </ul>
          </div>

        </div>
      </section>

    </div>
  </InfluencerLayout>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import { RouterLink } from 'vue-router';
import InfluencerLayout from '../../../layouts/InfluencerLayout.vue';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

const api  = useApi();
const auth = useAuth();

const profileComplete = useLocalStorage('profile.influencer.complete', false);
const profileData = ref<null | {
  fullName: string; birthDate: string; dui: string; country: string; city: string;
  niche: string; bio: string; socialAccounts: string[]; servicePricing: string[];
  availablePlatforms: string[]; availability: string; profilePhoto: string;
}>(null);

const influencerName    = ref('Dashboard');
const campaignItems     = ref<any[]>([]);
const subscription      = ref<any | null>(null);
const invitationSummary = ref({ total: 0, pending: 0, negotiating: 0, accepted: 0, approvedContent: 0 });
const metricSummary     = ref({ reach: 0, clicks: 0, conversions: 0, engagementRate: 0, closeRate: 0 });
const recentActivity    = ref<any[]>([]);

// ── Metric bars with proper relative scale ────────────────────────────────
const metricBars = computed(() => {
  const { reach, clicks, conversions, closeRate } = metricSummary.value;
  const REACH_REF = 50_000; // reference "good reach"
  return [
    {
      label:   'Alcance total',
      display: reach.toLocaleString(),
      width:   `${Math.min(100, Math.round((reach / REACH_REF) * 100))}%`,
      color:   'bg-brand-primary',
    },
    {
      label:   'Clicks',
      display: clicks.toLocaleString(),
      // clicks as % of reach (click-through rate, max 100%)
      width:   `${reach > 0 ? Math.min(100, Math.round((clicks / reach) * 100 * 5)) : 0}%`,
      color:   'bg-brand-accent',
    },
    {
      label:   'Conversiones',
      display: conversions.toLocaleString(),
      // conversions as % of clicks (conversion rate, amplified for visibility)
      width:   `${clicks > 0 ? Math.min(100, Math.round((conversions / clicks) * 100 * 10)) : 0}%`,
      color:   'bg-brand-success',
    },
    {
      label:   'Tasa de cierre',
      display: `${closeRate}%`,
      width:   `${Math.min(100, closeRate * 10)}%`,
      color:   'bg-brand-warn',
    },
  ];
});

// ── Subscription display ──────────────────────────────────────────────────
const subscriptionBadge = computed(() =>
  subscription.value?.status === 'active' ? subscription.value.plan_name : 'Sin plan'
);
const subscriptionText = computed(() => {
  if (!subscription.value) return 'No hay suscripción';
  const date = new Date(subscription.value.expires_at).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' });
  return `Expira: ${date} · $${subscription.value.price}`;
});

// ── Status helpers ────────────────────────────────────────────────────────
const STATUS_LABELS: Record<string, string> = {
  pending:     'Pendiente',
  negotiating: 'Negociando',
  accepted:    'Aceptada',
  rejected:    'Rechazada',
  draft_submitted:     'En revisión',
  changes_requested:   'Cambios solicitados',
  approved:    'Aprobada',
  published:   'Publicada',
  completed:   'Completada',
};
const statusLabel = (s: string) => STATUS_LABELS[s] ?? s;
const statusClass = (s: string) => {
  if (s === 'accepted' || s === 'approved' || s === 'published' || s === 'completed')
    return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60';
  if (s === 'negotiating')  return 'bg-amber-50 text-amber-700';
  if (s === 'pending')      return 'bg-blue-50 text-blue-600';
  if (s === 'rejected')     return 'bg-red-50 text-red-500';
  return 'bg-slate-100 text-slate-500';
};

// ── Helpers ───────────────────────────────────────────────────────────────
const normalizeList = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map(s => s.trim()).filter(Boolean);
  return [];
};
const isProfileComplete = (data: Record<string, unknown>) =>
  ['fullName','birthDate','dui','country','city','niche','bio','availability','profilePhoto']
    .every(k => String(data[k] ?? '').trim()) &&
  normalizeList(data.socialAccounts).length > 0 &&
  normalizeList(data.servicePricing).length > 0 &&
  normalizeList(data.availablePlatforms).length > 0;

const formatList = (items: string[]) => items.length ? items.join(', ') : '—';

// ── Load ──────────────────────────────────────────────────────────────────
onMounted(() => {
  const stored = localStorage.getItem('profile.influencer.data');
  if (stored) {
    const data = JSON.parse(stored) as Record<string, unknown>;
    profileData.value = {
      fullName: String(data.fullName ?? ''), birthDate: String(data.birthDate ?? ''),
      dui: String(data.dui ?? ''), country: String(data.country ?? ''),
      city: String(data.city ?? ''), niche: String(data.niche ?? ''),
      bio: String(data.bio ?? ''), socialAccounts: normalizeList(data.socialAccounts),
      servicePricing: normalizeList(data.servicePricing),
      availablePlatforms: normalizeList(data.availablePlatforms),
      availability: String(data.availability ?? ''), profilePhoto: String(data.profilePhoto ?? ''),
    };
    profileComplete.value = isProfileComplete(data);
  }

  (async () => {
    const user = auth.getUser();
    const influencerId = user?.influencer_id || 'influencer-1';

    const [influencerRes, subRes, itemsRes, submissionsRes, metricsRes] = await Promise.all([
      api.getInfluencer(influencerId),
      api.getInfluencerSubscription(influencerId),
      api.listCampaignInfluencers(influencerId),
      api.listContentSubmissions(influencerId),
      api.listInfluencerMetrics(influencerId),
    ]);

    if (influencerRes?.success) influencerName.value = influencerRes.influencer?.full_name || 'Influencer';
    if (subRes?.success)        subscription.value   = subRes.subscription;

    const items = itemsRes?.success ? itemsRes.items ?? [] : [];
    campaignItems.value = items;

    invitationSummary.value = {
      total:           items.length,
      pending:         items.filter((i: any) => i.status === 'pending').length,
      negotiating:     items.filter((i: any) => i.status === 'negotiating').length,
      accepted:        items.filter((i: any) => i.status === 'accepted').length,
      approvedContent: items.reduce((n: number, i: any) =>
        n + (i.submissions ?? []).filter((s: any) => s.status === 'approved').length, 0),
    };

    const metrics    = metricsRes?.success ? metricsRes.metrics ?? [] : [];
    const reach      = metrics.reduce((s: number, m: any) => s + (m.reach || 0), 0);
    const clicks     = metrics.reduce((s: number, m: any) => s + (m.clicks || 0), 0);
    const conversions = metrics.reduce((s: number, m: any) => s + (m.conversions || 0), 0);
    metricSummary.value = {
      reach, clicks, conversions,
      engagementRate: reach > 0 ? Number(((clicks / reach) * 100).toFixed(2)) : 0,
      closeRate:      reach > 0 ? Number(((conversions / reach) * 100).toFixed(2)) : 0,
    };

    const submissions = submissionsRes?.success ? submissionsRes.submissions ?? [] : [];
    recentActivity.value = [
      ...items.slice(-3).map((i: any) => ({
        key:    i.id,
        title:  `${i.campaign?.title ?? 'Campaña'} · ${statusLabel(i.status)}`,
        detail: `${i.company?.name ?? 'Empresa'} · ${i.brief?.call_to_action ?? 'Sin CTA aún'}`,
      })),
      ...submissions.slice(-2).map((s: any) => ({
        key:    s.id,
        title:  `Entrega ${statusLabel(s.status)}`,
        detail: s.feedback || 'Sin feedback',
      })),
    ].slice(0, 5);
  })();
});
</script>
