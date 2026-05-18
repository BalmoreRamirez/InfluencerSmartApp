<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12">
      <header class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Brief</p>
        <h1 class="text-3xl font-semibold text-brand-ink">Editor de brief</h1>
        <p class="text-sm text-slate-600">Edita el brief vinculado a la campaña.</p>
      </header>

      <section class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
        <div v-if="loading" class="text-sm text-slate-600">Cargando...</div>

        <form v-else class="grid gap-4">
          <label class="grid gap-2 text-sm text-slate-600">
            Target
            <input v-model="model.target" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" />
          </label>

          <label class="grid gap-2 text-sm text-slate-600">
            Key message
            <input v-model="model.key_message" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" />
          </label>

          <label class="grid gap-2 text-sm text-slate-600">
            Call to action
            <input v-model="model.call_to_action" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" />
          </label>

          <label class="grid gap-2 text-sm text-slate-600">
            Hashtags
            <input v-model="model.hashtags" class="rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" />
          </label>

          <label class="grid gap-2 text-sm text-slate-600">
            Deliverables description
            <textarea v-model="model.deliverables_description" class="min-h-[100px] rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none"></textarea>
          </label>

          <label class="grid gap-2 text-sm text-slate-600">
            Restrictions
            <textarea v-model="model.restrictions" class="min-h-[80px] rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none"></textarea>
          </label>

          <div class="flex gap-3">
            <Button label="Guardar brief" @click.prevent="save" />
            <RouterLink class="p-button p-button-text" :to="`/company/campaigns/${campaignId}`">Volver</RouterLink>
          </div>

          <div v-if="saved" class="mt-3 text-sm text-green-700">Brief guardado correctamente.</div>
        </form>
      </section>
    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import CompanyLayout from "../../../layouts/CompanyLayout.vue";
import Button from 'primevue/button';
import { RouterLink } from 'vue-router';
import useApi from '../../shared/composables/useApi';
const api = useApi();

const route = useRoute();
const campaignId = route.params.id as string;

const loading = ref(true);
const saved = ref(false);
const model = ref<any>({ target: '', key_message: '', call_to_action: '', hashtags: '', deliverables_description: '', restrictions: '' });

const load = async () => {
  loading.value = true;
  const res = await api.getCampaign(campaignId);
  if (res && res.success) {
    if (res.brief) model.value = Object.assign({}, res.brief);
  }
  loading.value = false;
};

const save = async () => {
  const payload = {
    target: model.value.target,
    key_message: model.value.key_message,
    call_to_action: model.value.call_to_action,
    hashtags: model.value.hashtags,
    deliverables_description: model.value.deliverables_description,
    restrictions: model.value.restrictions
  };
  const res = await api.upsertBrief(campaignId, payload);
  if (res && res.success) {
    saved.value = true;
  }
};

onMounted(load);
</script>
