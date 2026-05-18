<template>
  <CompanyLayout>
    <div class="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10">

      <!-- Header -->
      <header>
        <p class="text-xs font-semibold uppercase tracking-widest text-brand-primary">Configuración</p>
        <h1 class="mt-0.5 text-2xl font-bold tracking-tight text-brand-ink">Perfil de empresa</h1>
      </header>

      <!-- Form card -->
      <div class="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <div class="grid gap-6">

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Nombre de la empresa</label>
              <input
                v-model="form.companyName"
                class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20"
                placeholder="Empresa SA"
                type="text"
              />
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Industria</label>
              <input
                v-model="form.industry"
                class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20"
                placeholder="Retail, fintech, salud"
                type="text"
              />
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Descripción de la marca</label>
            <textarea
              v-model="form.description"
              rows="4"
              class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20 resize-none"
              placeholder="¿Qué hace tu marca y qué tipo de campañas buscas?"
            />
          </div>

          <div class="grid gap-4 sm:grid-cols-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Ubicación</label>
              <input
                v-model="form.location"
                class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20"
                placeholder="Ciudad, país"
                type="text"
              />
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Sitio web</label>
              <input
                v-model="form.website"
                class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20"
                placeholder="https://"
                type="url"
              />
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Tamaño del equipo</label>
              <input
                v-model="form.teamSize"
                class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20"
                placeholder="11-50"
                type="text"
              />
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-400">Contacto principal</label>
            <input
              v-model="form.contactEmail"
              class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20"
              placeholder="marketing@empresa.com"
              type="email"
            />
          </div>

          <!-- Divider -->
          <div class="border-t border-slate-100" />

          <!-- Actions -->
          <div class="flex items-center gap-3">
            <button
              :disabled="saving"
              @click="handleSave"
              class="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg v-if="saving" class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              {{ saving ? 'Guardando…' : 'Guardar cambios' }}
            </button>
            <Transition
              enter-active-class="transition duration-200"
              enter-from-class="opacity-0 translate-x-2"
              enter-to-class="opacity-100 translate-x-0"
              leave-active-class="transition duration-150"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <span v-if="saved" class="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                Cambios guardados
              </span>
            </Transition>
            <span v-if="error" class="text-sm font-medium text-red-500">{{ error }}</span>
          </div>

        </div>
      </div>

    </div>
  </CompanyLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CompanyLayout from '../../../layouts/CompanyLayout.vue';
import useApi from '../../shared/composables/useApi';
import useAuth from '../../shared/composables/useAuth';

const api  = useApi();
const auth = useAuth();

const saving = ref(false);
const saved  = ref(false);
const error  = ref('');

const form = ref({
  companyName:  '',
  industry:     '',
  description:  '',
  location:     '',
  website:      '',
  teamSize:     '',
  contactEmail: '',
});

onMounted(async () => {
  const companyId = auth.getCompanyId();
  const res = await api.getCompany(companyId);
  if (res?.success && res.company) {
    form.value.companyName  = res.company.name         || '';
    form.value.industry     = res.company.industry     || '';
    form.value.description  = res.company.description  || '';
    form.value.location     = res.company.location     || '';
    form.value.website      = res.company.website      || '';
    form.value.teamSize     = res.company.teamSize     || '';
    form.value.contactEmail = res.company.contactEmail || '';
  }
});

const handleSave = async () => {
  saving.value = true;
  error.value  = '';
  saved.value  = false;
  const companyId = auth.getCompanyId();
  const res = await api.updateCompany(companyId, {
    name:         form.value.companyName,
    industry:     form.value.industry,
    description:  form.value.description,
    location:     form.value.location,
    website:      form.value.website,
    teamSize:     form.value.teamSize,
    contactEmail: form.value.contactEmail,
  });
  saving.value = false;
  if (res?.success) {
    saved.value = true;
    setTimeout(() => { saved.value = false; }, 3000);
  } else {
    error.value = 'No se pudo guardar. Intenta de nuevo.';
  }
};
</script>
