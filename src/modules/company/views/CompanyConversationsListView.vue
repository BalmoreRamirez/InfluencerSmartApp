<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-10">

      <!-- Header -->
      <header>
        <p class="text-xs font-semibold uppercase tracking-widest text-brand-primary">Negociación</p>
        <h1 class="mt-0.5 text-2xl font-bold tracking-tight text-brand-ink">Conversaciones</h1>
      </header>

      <!-- Filter tabs -->
      <div class="flex gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 w-fit">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          @click="activeTab = tab.key"
          class="rounded-lg px-4 py-1.5 text-sm font-semibold transition"
          :class="activeTab === tab.key
            ? 'bg-white text-brand-ink shadow-sm'
            : 'text-slate-400 hover:text-slate-600'"
        >
          {{ tab.label }}
          <span
            v-if="tab.count > 0"
            class="ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold"
            :class="activeTab === tab.key ? 'bg-brand-primary/10 text-brand-primary' : 'bg-slate-200 text-slate-500'"
          >
            {{ tab.count }}
          </span>
        </button>
      </div>

      <!-- Conversation list -->
      <div class="rounded-2xl border border-slate-100 bg-white shadow-sm">

        <!-- Table header -->
        <div class="grid grid-cols-[1fr_140px_120px_100px] items-center gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <span>Conversación</span>
          <span>Último mensaje</span>
          <span class="text-center">Estado</span>
          <span />
        </div>

        <div class="divide-y divide-slate-50">
          <div
            v-for="item in filtered"
            :key="item.ci.id"
            class="grid grid-cols-[1fr_140px_120px_100px] items-center gap-4 px-6 py-4 transition hover:bg-slate-50/60"
          >
            <!-- Campaign + influencer -->
            <div class="flex items-center gap-3 min-w-0">
              <span
                class="h-9 w-[3px] flex-shrink-0 rounded-full"
                :class="statusColor(item.ci.status)"
              />
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-brand-ink">{{ item.campaign?.title }}</p>
                <p class="truncate text-xs text-slate-400">
                  <span class="font-medium text-slate-500">{{ item.influencer?.full_name || 'Influencer' }}</span>
                  · {{ item.influencer?.niche || '' }}
                </p>
              </div>
            </div>

            <!-- Last message -->
            <div class="min-w-0">
              <p v-if="item.lastMessage" class="truncate text-xs text-slate-600">
                {{ item.lastMessage.content }}
              </p>
              <p v-else class="text-xs text-slate-300">Sin mensajes</p>
              <p v-if="item.lastMessage" class="mt-0.5 text-[10px] text-slate-400">
                {{ formatDate(item.lastMessage.created_at) }}
              </p>
            </div>

            <!-- Status badge -->
            <div class="flex justify-center">
              <span
                class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                :class="statusClass(item.ci.status)"
              >
                {{ statusLabel(item.ci.status) }}
              </span>
            </div>

            <!-- Action -->
            <div class="flex justify-end">
              <RouterLink
                :to="`/company/conversation/${item.ci.id}`"
                class="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-primary/90"
              >
                <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
                Abrir
              </RouterLink>
            </div>
          </div>

          <div v-if="!filtered.length" class="px-6 py-14 text-center">
            <svg class="mx-auto h-10 w-10 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
            <p class="mt-3 text-sm font-medium text-slate-400">Sin conversaciones {{ activeTab !== 'all' ? 'en este estado' : '' }}</p>
            <p class="mt-1 text-xs text-slate-300">Invita influencers desde el detalle de una campaña</p>
          </div>
        </div>
      </div>

    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import CompanyLayout from '../../../layouts/CompanyLayout.vue';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

const api  = useApi();
const auth = useAuth();

const items     = ref<any[]>([]);
const activeTab = ref<'all' | 'pending' | 'negotiating' | 'accepted'>('all');

// ── Filters ───────────────────────────────────────────────────────────────
const count = (status: string) => items.value.filter(i => i.ci.status === status).length;

const tabs = computed(() => [
  { key: 'all',         label: 'Todas',       count: items.value.length },
  { key: 'pending',     label: 'Pendientes',  count: count('pending') },
  { key: 'negotiating', label: 'Negociando',  count: count('negotiating') },
  { key: 'accepted',    label: 'Aceptadas',   count: count('accepted') },
]);

const filtered = computed(() =>
  activeTab.value === 'all'
    ? items.value
    : items.value.filter(i => i.ci.status === activeTab.value)
);

// ── Status helpers ────────────────────────────────────────────────────────
const STATUS_LABELS: Record<string, string> = {
  pending:           'Pendiente',
  negotiating:       'Negociando',
  accepted:          'Aceptada',
  rejected:          'Rechazada',
  draft_submitted:   'En revisión',
  changes_requested: 'Con cambios',
  approved:          'Aprobada',
  published:         'Publicada',
  completed:         'Completada',
};
const statusLabel = (s: string) => STATUS_LABELS[s] ?? s;

const statusClass = (s: string) => {
  if (['accepted', 'approved', 'published', 'completed'].includes(s))
    return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60';
  if (s === 'negotiating') return 'bg-amber-50 text-amber-700';
  if (s === 'pending')     return 'bg-blue-50 text-blue-600';
  if (s === 'rejected')    return 'bg-red-50 text-red-500';
  return 'bg-slate-100 text-slate-500';
};

const statusColor = (s: string) => {
  if (['accepted', 'approved', 'published', 'completed'].includes(s)) return 'bg-emerald-400';
  if (s === 'negotiating') return 'bg-amber-400';
  if (s === 'pending')     return 'bg-brand-primary';
  if (s === 'rejected')    return 'bg-red-400';
  return 'bg-slate-200';
};

const formatDate = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('es', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
  } catch { return iso; }
};

// ── Load ──────────────────────────────────────────────────────────────────
onMounted(async () => {
  const companyId = auth.getCompanyId();
  const res = await api.listCompanyConversations(companyId);
  if (res?.success) items.value = res.items ?? [];
});
</script>
