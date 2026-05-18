<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">

      <!-- Header -->
      <header class="flex items-center justify-between gap-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-brand-primary">Panel de control</p>
          <h1 class="mt-0.5 text-2xl font-bold tracking-tight text-brand-ink">{{ companyName }}</h1>
        </div>
        <RouterLink
          to="/company/campaigns/create"
          class="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-primary/90 active:scale-[0.98]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nueva campaña
        </RouterLink>
      </header>

      <!-- KPI cards -->
      <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-brand-primary" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Wallet</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-primary">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">${{ walletBalance }}</p>
          <p class="mt-1 text-xs text-slate-400">Saldo disponible</p>
        </div>

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-violet-500" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Campañas</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-500">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ campaignSummary.total }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ campaignSummary.active }} activas · {{ campaignSummary.draft }} borradores</p>
        </div>

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-amber-400" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Invitaciones</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ invitationSummary.total }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ invitationSummary.pending }} pendientes · {{ invitationSummary.accepted }} aceptadas</p>
        </div>

        <div class="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div class="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-emerald-400" />
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Conversaciones</p>
            <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </span>
          </div>
          <p class="mt-3 text-3xl font-bold tracking-tight text-brand-ink">{{ conversationSummary.total }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ conversationSummary.lastMessageAt || 'Sin actividad' }}</p>
        </div>

      </section>

      <!-- Main grid -->
      <section class="grid gap-6 xl:grid-cols-3">

        <!-- Campaign table -->
        <div class="rounded-2xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
          <div class="flex items-center justify-between px-6 py-4">
            <div>
              <h2 class="font-semibold text-brand-ink">Pipeline de campañas</h2>
              <p class="mt-0.5 text-xs text-slate-400">Estado actual de tus campañas</p>
            </div>
            <RouterLink class="text-xs font-semibold text-brand-primary transition hover:opacity-70" to="/company/campaigns">
              Ver todas →
            </RouterLink>
          </div>

          <!-- Table header -->
          <div class="grid grid-cols-[1fr_76px_68px_68px_88px_76px] items-center gap-2 border-y border-slate-100 bg-slate-50/70 px-6 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <span>Campaña</span>
            <span class="text-center">Brief</span>
            <span class="text-right">Créditos</span>
            <span class="text-right">Invitados</span>
            <span class="text-center">Estado</span>
            <span />
          </div>

          <!-- Rows -->
          <div class="divide-y divide-slate-50">
            <div
              v-for="campaign in campaigns"
              :key="campaign.id"
              class="grid grid-cols-[1fr_76px_68px_68px_88px_76px] items-center gap-2 px-6 py-4 transition hover:bg-slate-50/60"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span
                  class="h-8 w-[3px] flex-shrink-0 rounded-full"
                  :class="campaign.status === 'active' ? 'bg-emerald-400' : 'bg-slate-200'"
                />
                <div class="min-w-0">
                  <p class="truncate text-sm font-semibold text-brand-ink">{{ campaign.title }}</p>
                  <p class="truncate text-xs text-slate-400">{{ campaign.objective }}</p>
                </div>
              </div>

              <div class="flex justify-center">
                <span
                  class="inline-flex items-center gap-1 text-xs font-medium"
                  :class="campaign.hasBrief ? 'text-emerald-600' : 'text-slate-400'"
                >
                  <svg v-if="campaign.hasBrief" class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                  {{ campaign.hasBrief ? 'Listo' : 'Pendiente' }}
                </span>
              </div>

              <p class="text-right text-sm font-semibold text-brand-ink">{{ campaign.credits_used }}</p>
              <p class="text-right text-sm font-semibold text-brand-ink">{{ campaign.invites }}</p>

              <div class="flex justify-center">
                <span
                  class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  :class="campaign.status === 'active'
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60'
                    : 'bg-slate-100 text-slate-500'"
                >
                  {{ campaign.status === 'active' ? 'Activa' : campaign.status === 'draft' ? 'Borrador' : campaign.status }}
                </span>
              </div>

              <div class="flex justify-end gap-3 text-xs font-semibold text-brand-primary">
                <RouterLink :to="`/company/campaigns/${campaign.id}`" class="transition hover:opacity-70">Detalle</RouterLink>
                <RouterLink :to="`/company/campaigns/${campaign.id}/brief`" class="transition hover:opacity-70">Brief</RouterLink>
              </div>
            </div>

            <div v-if="!campaigns.length" class="px-6 py-12 text-center text-sm text-slate-400">
              Sin campañas aún —
              <RouterLink class="font-semibold text-brand-primary" to="/company/campaigns/create">crea tu primera campaña</RouterLink>
            </div>
          </div>
        </div>

        <!-- Right column -->
        <div class="flex flex-col gap-4">

          <!-- Credits card -->
          <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Balance</p>
                <p class="mt-1 text-2xl font-bold tracking-tight text-brand-ink">
                  ${{ walletBalance }}
                  <span class="text-sm font-medium text-slate-400">créditos</span>
                </p>
              </div>
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </span>
            </div>
            <div class="my-4 h-px bg-slate-100" />
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Añadir créditos</p>
            <div class="mt-2 flex gap-2">
              <InputText v-model="purchaseAmount" type="number" placeholder="Cantidad" class="flex-1" />
              <Button label="Comprar" @click="handlePurchase" />
            </div>
            <p v-if="lastTx" class="mt-2.5 text-xs text-slate-400">
              Última:
              <span class="font-medium text-slate-600">{{ lastTx.transaction_type }} · {{ lastTx.amount }} créditos</span>
            </p>
          </div>

          <!-- Activity feed -->
          <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <p class="font-semibold text-brand-ink">Actividad reciente</p>
              <RouterLink class="text-xs font-semibold text-brand-primary transition hover:opacity-70" to="/company/wallet/transactions">
                Ver todo →
              </RouterLink>
            </div>
            <ul class="mt-4 space-y-0">
              <li v-for="(item, idx) in activityFeed" :key="item.key" class="flex gap-3">
                <div class="flex flex-col items-center">
                  <span
                    class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-white"
                    :class="item.title.startsWith('Transacción') ? 'bg-amber-400' : item.title.startsWith('Invitación') ? 'bg-brand-primary' : 'bg-violet-500'"
                  >
                    <!-- Transaction icon -->
                    <svg v-if="item.title.startsWith('Transacción')" class="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clip-rule="evenodd" />
                    </svg>
                    <!-- Invitation icon -->
                    <svg v-else-if="item.title.startsWith('Invitación')" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <!-- Campaign icon -->
                    <svg v-else class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                    </svg>
                  </span>
                  <span v-if="idx < activityFeed.length - 1" class="mt-1 w-px flex-1 bg-slate-100" style="min-height:20px" />
                </div>
                <div class="pb-4 min-w-0">
                  <p class="text-sm font-medium leading-snug text-brand-ink">{{ item.title }}</p>
                  <p class="mt-0.5 truncate text-xs text-slate-400">{{ item.detail }}</p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Metrics -->
          <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p class="font-semibold text-brand-ink">Métricas de rendimiento</p>
            <div class="mt-4 grid grid-cols-2 gap-3">
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Reach</p>
                <p class="mt-1.5 text-2xl font-bold tracking-tight text-brand-ink">{{ metricSummary.reach.toLocaleString() }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Clicks</p>
                <p class="mt-1.5 text-2xl font-bold tracking-tight text-brand-ink">{{ metricSummary.clicks.toLocaleString() }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Conversiones</p>
                <p class="mt-1.5 text-2xl font-bold tracking-tight text-brand-ink">{{ metricSummary.conversions.toLocaleString() }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 px-4 py-3">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Conv. Rate</p>
                <p class="mt-1.5 text-2xl font-bold tracking-tight text-brand-ink">{{ metricSummary.conversionRate }}%</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

const api = useApi();
const auth = useAuth();

const walletBalance = ref(0);
const recentTxs = ref<any[]>([]);
const lastTx = ref<any | null>(null);
const purchaseAmount = ref<string>('');

const companyName = ref('Dashboard empresa');
const campaigns = ref<any[]>([]);
const activityFeed = ref<any[]>([]);
const campaignSummary = ref({ total: 0, active: 0, draft: 0 });
const invitationSummary = ref({ total: 0, pending: 0, accepted: 0 });
const conversationSummary = ref({ total: 0, lastMessageAt: '' });
const metricSummary = ref({ reach: 0, clicks: 0, conversions: 0, conversionRate: 0 });

const loadDashboard = async () => {
  const companyId = auth.getCompanyId();
  // @ts-ignore – data.js has no declaration file
  const mod = await import('../../../../data.js');
  const db = mod.default as any;
  (window as any).db = db;

  const company = db.companies.find((item: any) => item.id === companyId);
  companyName.value = company?.name ? `${company.name}` : 'Dashboard empresa';

  const walletRes = await api.getWallet(companyId);
  if (walletRes && walletRes.success) {
    walletBalance.value = walletRes.wallet.balance || 0;
    recentTxs.value = db.wallet_transactions
      .filter((t: any) => t.wallet_id === walletRes.wallet.id)
      .slice(-5)
      .reverse();
    lastTx.value = recentTxs.value[0] || null;
  }

  const companyCampaigns = db.campaigns.filter((item: any) => item.company_id === companyId);
  const invites = db.campaign_influencers.filter((item: any) => companyCampaigns.some((c: any) => c.id === item.campaign_id));
  const conversations = db.conversations.filter((item: any) => invites.some((ci: any) => ci.id === item.campaign_influencer_id));
  const metrics = db.performance_metrics.filter((item: any) => invites.some((ci: any) => ci.id === item.campaign_influencer_id));

  campaigns.value = companyCampaigns.map((campaign: any) => ({
    ...campaign,
    hasBrief: !!db.campaign_briefs.find((brief: any) => brief.campaign_id === campaign.id),
    invites: invites.filter((inv: any) => inv.campaign_id === campaign.id).length
  }));

  campaignSummary.value = {
    total: companyCampaigns.length,
    active: companyCampaigns.filter((c: any) => c.status === 'active').length,
    draft: companyCampaigns.filter((c: any) => c.status === 'draft').length
  };

  invitationSummary.value = {
    total: invites.length,
    pending: invites.filter((i: any) => i.status === 'pending').length,
    accepted: invites.filter((i: any) => i.status === 'accepted').length
  };

  conversationSummary.value = {
    total: conversations.length,
    lastMessageAt: db.messages.length ? db.messages[db.messages.length - 1].created_at : ''
  };

  const reach = metrics.reduce((sum: number, item: any) => sum + (item.reach || 0), 0);
  const clicks = metrics.reduce((sum: number, item: any) => sum + (item.clicks || 0), 0);
  const conversions = metrics.reduce((sum: number, item: any) => sum + (item.conversions || 0), 0);
  metricSummary.value = {
    reach,
    clicks,
    conversions,
    conversionRate: reach > 0 ? Number(((conversions / reach) * 100).toFixed(2)) : 0
  };

  activityFeed.value = [
    ...(recentTxs.value.slice(0, 2).map((tx: any) => ({
      key: tx.id,
      title: `Transacción ${tx.transaction_type}`,
      detail: `${tx.amount} créditos · ${tx.created_at}`
    }))),
    ...(invites.slice(-2).map((invite: any) => ({
      key: invite.id,
      title: `Invitación ${invite.status}`,
      detail: `Campaign ${invite.campaign_id} → Influencer ${invite.influencer_id}`
    }))),
    ...(campaigns.value.slice(-1).map((campaign: any) => ({
      key: campaign.id,
      title: `Campaña ${campaign.status}`,
      detail: `${campaign.title} · brief ${campaign.hasBrief ? 'completo' : 'pendiente'}`
    })))
  ].slice(0, 5);
};

const handlePurchase = async () => {
  const amount = Number(purchaseAmount.value);
  if (!amount || amount <= 0) return;
  const companyId = auth.getCompanyId();
  const res = await api.purchaseCredits(companyId, amount);
  if (res && res.success) {
    walletBalance.value = res.wallet.balance;
    lastTx.value = res.tx;
    recentTxs.value = (window as any).db?.wallet_transactions?.filter((t: any) => t.wallet_id === res.wallet.id).slice(-5).reverse() || [];
    purchaseAmount.value = '';
    await loadDashboard();
  }
};

onMounted(loadDashboard);
</script>
