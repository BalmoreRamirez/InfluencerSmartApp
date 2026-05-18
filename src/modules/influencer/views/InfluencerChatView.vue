<template>
  <InfluencerLayout>
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12">
      <header class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Chat</p>
          <h1 class="text-3xl font-semibold text-brand-ink">Conversaciones activas</h1>
          <p class="mt-2 text-sm text-slate-600">Revisa tus invitaciones y continúa negociando con las marcas.</p>
        </div>
        <RouterLink class="rounded-full border border-brand-primary px-5 py-2 text-sm font-semibold text-brand-primary" to="/influencer/offers">
          Ir a invitaciones
        </RouterLink>
      </header>

      <ChatConversation
        :items="conversationItems"
        :selected-id="selectedId"
        :title="selectedItem?.campaign?.title || 'Selecciona una conversación'"
        :subtitle="selectedItem?.company?.name || 'Sin empresa seleccionada'"
        :messages="messages"
        @select="selectConversation"
        @send="sendMessage"
      />
    </div>
  </InfluencerLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import InfluencerLayout from '../../../layouts/InfluencerLayout.vue';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';
import ChatConversation from '../../../shared/components/chat/ChatConversation.vue';

const api = useApi();
const auth = useAuth();
const route = useRoute();

const campaignItems = ref<any[]>([]);
const messages = ref<any[]>([]);
const selectedId = ref<string>(String(route.params.ciId || ''));

const conversationItems = computed(() =>
  campaignItems.value.map((item) => ({
    id: item.id,
    title: item.campaign?.title || 'Campaña sin título',
    subtitle: `${item.company?.name || 'Empresa'} · ${item.status}`
  }))
);

const selectedItem = computed(() => campaignItems.value.find((item) => item.id === selectedId.value) || null);

const load = async () => {
  const user = auth.getUser();
  const influencerId = user?.influencer_id || 'influencer-1';
  const res = await api.listCampaignInfluencers(influencerId);
  campaignItems.value = res?.success ? res.items || [] : [];
  if (!selectedId.value && campaignItems.value.length) {
    selectedId.value = campaignItems.value[0].id;
  }
  await loadMessages();
};

const loadMessages = async () => {
  if (!selectedId.value) {
    messages.value = [];
    return;
  }
  const selected = selectedItem.value;
  if (!selected?.conversation?.id) {
    messages.value = [];
    return;
  }
  const res = await api.getConversationByCampaignInfluencer(selected.id);
  messages.value = res?.success ? res.messages || [] : [];
};

const selectConversation = async (id: string) => {
  selectedId.value = id;
  await loadMessages();
};

const sendMessage = async (content: string) => {
  const user = auth.getUser();
  const influencerId = user?.influencer_id || 'influencer-1';
  const selected = selectedItem.value;
  if (!selected?.conversation?.id) return;
  const res = await api.postMessage(selected.conversation.id, influencerId, 'influencer', content);
  if (res?.success) {
    await loadMessages();
  }
};

onMounted(load);
</script>
