<template>
  <article class="rounded-3xl border border-brand-mist bg-white p-5 shadow-sm">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-sm font-semibold text-brand-primary">{{ companyName }}</p>
        <h3 class="text-lg font-semibold text-brand-ink">{{ title }}</h3>
        <p class="mt-1 text-sm text-slate-600">{{ objective }}</p>
      </div>
      <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{{ status }}</span>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
      <div>
        <p class="text-slate-500">Budget</p>
        <p class="font-semibold text-brand-ink">{{ budget }}</p>
      </div>
      <div>
        <p class="text-slate-500">Créditos usados</p>
        <p class="font-semibold text-brand-ink">{{ creditsUsed }}</p>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
      <RouterLink v-if="detailTo" class="text-brand-primary" :to="detailTo">Ver detalle</RouterLink>
      <RouterLink v-if="briefTo" class="text-brand-primary" :to="briefTo">Editar brief</RouterLink>
      <slot name="actions" />
    </div>
  </article>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';

defineProps<{
  title: string;
  companyName?: string;
  objective?: string;
  status?: string;
  budget?: string | number;
  creditsUsed?: string | number;
  detailTo?: string;
  briefTo?: string;
}>();
</script>
