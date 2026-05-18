<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Panel</p>
        <h1 class="text-3xl font-semibold text-brand-ink">{{ companyName }} dashboard</h1>
        <p class="text-sm text-slate-600">Gestiona campañas, invitaciones, conversaciones y el flujo de créditos.</p>
      </header>

      <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Wallet</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">${{ walletBalance }}</p>
          <p class="mt-2 text-sm text-slate-500">Saldo disponible para acciones premium</p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Campañas</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ campaignSummary.total }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ campaignSummary.active }} activas, {{ campaignSummary.draft }} borradores</p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Invitaciones</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ invitationSummary.total }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ invitationSummary.pending }} pendientes, {{ invitationSummary.accepted }} aceptadas</p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">Conversaciones</p>
          <p class="mt-4 text-3xl font-semibold text-brand-ink">{{ conversationSummary.total }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ conversationSummary.lastMessageAt || 'Sin actividad reciente' }}</p>
        </div>
      </section>

      <section class="grid gap-6 xl:grid-cols-3">
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm xl:col-span-2">
          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-sm font-semibold text-slate-500">Pipeline de campañas</p>
              <h2 class="text-lg font-semibold text-brand-ink">Estado actual</h2>
            </div>
            <RouterLink class="text-sm font-semibold text-brand-primary" to="/company/campaigns">Ver todas</RouterLink>
          </div>

          <div class="mt-6 grid gap-4 md:grid-cols-2">
            <div v-for="campaign in campaigns" :key="campaign.id" class="rounded-2xl border border-brand-mist/80 bg-slate-50 p-4">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="font-semibold text-brand-ink">{{ campaign.title }}</p>
                  <p class="text-sm text-slate-500">{{ campaign.objective }}</p>
                </div>
                <span class="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">{{ campaign.status }}</span>
              </div>
              <div class="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p class="text-slate-500">Créditos</p>
                  <p class="font-semibold text-brand-ink">{{ campaign.credits_used }}</p>
                </div>
                <div>
                  <p class="text-slate-500">Brief</p>
                  <p class="font-semibold text-brand-ink">{{ campaign.hasBrief ? 'Completo' : 'Pendiente' }}</p>
                </div>
                <div>
                  <p class="text-slate-500">Invitados</p>
                  <p class="font-semibold text-brand-ink">{{ campaign.invites }}</p>
                </div>
              </div>
              <div class="mt-4 flex gap-2">
                <RouterLink class="text-sm font-semibold text-brand-primary" :to="`/company/campaigns/${campaign.id}`">Detalle</RouterLink>
                <RouterLink class="text-sm font-semibold text-brand-primary" :to="`/company/campaigns/${campaign.id}/brief`">Brief</RouterLink>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
            <p class="text-sm font-semibold text-slate-500">Créditos</p>
            <div class="mt-4 flex items-center gap-3">
              <InputText v-model="purchaseAmount" type="number" class="w-40" placeholder="50" />
              <Button label="Comprar" @click="handlePurchase" />
            </div>
            <p v-if="lastTx" class="mt-3 text-sm text-slate-600">Última transacción: {{ lastTx.transaction_type }} {{ lastTx.amount }}</p>
          </div>

          <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between">
              <p class="text-sm font-semibold text-slate-500">Actividad reciente</p>
              <RouterLink class="text-sm font-semibold text-brand-primary" to="/company/wallet/transactions">Ver todo</RouterLink>
            </div>
            <ul class="mt-4 space-y-3 text-sm text-slate-600">
              <li v-for="item in activityFeed" :key="item.key" class="rounded-xl bg-slate-50 px-3 py-2">
                <p class="font-medium text-brand-ink">{{ item.title }}</p>
                <p class="text-slate-500">{{ item.detail }}</p>
              </li>
            </ul>
          </div>

          <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
            <p class="text-sm font-semibold text-slate-500">Métricas rápidas</p>
            <div class="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div class="rounded-xl bg-slate-50 p-3">
                <p class="text-slate-500">Reach</p>
                <p class="font-semibold text-brand-ink">{{ metricSummary.reach }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 p-3">
                <p class="text-slate-500">Clicks</p>
                <p class="font-semibold text-brand-ink">{{ metricSummary.clicks }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 p-3">
                <p class="text-slate-500">Conversions</p>
                <p class="font-semibold text-brand-ink">{{ metricSummary.conversions }}</p>
              </div>
              <div class="rounded-xl bg-slate-50 p-3">
                <p class="text-slate-500">Tasa</p>
                <p class="font-semibold text-brand-ink">{{ metricSummary.conversionRate }}%</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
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
const purchaseAmount = ref<number | null>(null);

const companyName = ref('Dashboard empresa');
const campaigns = ref<any[]>([]);
const activityFeed = ref<any[]>([]);
const campaignSummary = ref({ total: 0, active: 0, draft: 0 });
const invitationSummary = ref({ total: 0, pending: 0, accepted: 0 });
const conversationSummary = ref({ total: 0, lastMessageAt: '' });
const metricSummary = ref({ reach: 0, clicks: 0, conversions: 0, conversionRate: 0 });

const loadDashboard = async () => {
  const companyId = auth.getCompanyId();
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
  if (!purchaseAmount.value || purchaseAmount.value <= 0) return;
  const companyId = auth.getCompanyId();
  const res = await api.purchaseCredits(companyId, purchaseAmount.value);
  if (res && res.success) {
    walletBalance.value = res.wallet.balance;
    lastTx.value = res.tx;
    recentTxs.value = (window as any).db?.wallet_transactions?.filter((t: any) => t.wallet_id === res.wallet.id).slice(-5).reverse() || [];
    purchaseAmount.value = null;
    await loadDashboard();
  }
};

onMounted(loadDashboard);
</script>

