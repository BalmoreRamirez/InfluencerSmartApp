<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Conversación</p>
        <h1 class="text-2xl font-semibold text-brand-ink">Chat de campaña</h1>
      </header>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <div v-if="loading" class="text-sm text-slate-600">Cargando conversación...</div>
        <div v-else>
          <div class="max-h-96 overflow-auto space-y-3">
            <div v-for="m in messages" :key="m.id" :class="m.sender_type === 'company' ? 'text-right' : 'text-left'">
              <div class="inline-block rounded-xl px-4 py-2" :class="m.sender_type === 'company' ? 'bg-brand-primary text-white' : 'bg-slate-100 text-slate-800'">{{ m.content }}</div>
              <div class="text-xs text-slate-400">{{ m.created_at }} — {{ m.sender_type }}</div>
            </div>
          </div>

          <form class="mt-4 flex gap-3" @submit.prevent="send">
            <InputText v-model="input" class="flex-1" />
            <Button label="Enviar" type="submit" />
          </form>
        </div>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';
const api = useApi();
const auth = useAuth();

const route = useRoute();
const campaignInfluencerId = route.params.ciId as string;

const loading = ref(true);
const conversation = ref<any | null>(null);
const messages = ref<any[]>([]);
const input = ref('');

const getCompanyId = () => {
  try {
    const user = JSON.parse(localStorage.getItem('session.user') || 'null');
    return user?.company_id || 'company-1';
  } catch (e) {
    return 'company-1';
  }
};

const load = async () => {
  loading.value = true;
  const res = await api.getConversationByCampaignInfluencer(campaignInfluencerId);
  if (res && res.success) {
    conversation.value = res.conversation;
    messages.value = res.messages || [];
  }
  loading.value = false;
};

const send = async () => {
  if (!input.value || !conversation.value) return;
  const companyId = auth.getCompanyId();
  const res = await api.postMessage(conversation.value.id, companyId, 'company', input.value);
  if (res && res.success) {
    messages.value.push(res.message);
    input.value = '';
  }
};

onMounted(load);
</script>
