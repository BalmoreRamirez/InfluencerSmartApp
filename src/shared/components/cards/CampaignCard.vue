<template>
  <article class="rounded-3xl border border-blue-200/60 bg-gradient-to-br from-blue-50/95 to-indigo-50/90 p-5 shadow-lg backdrop-blur-sm">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-xs font-semibold text-blue-600/80">{{ companyName }}</p>
        <h3 class="text-lg font-semibold text-slate-800">{{ title }}</h3>
        <p class="mt-1 text-sm text-slate-600">{{ objective }}</p>
      </div>
      <span class="rounded-full border border-blue-200/50 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700">{{ status }}</span>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
      <div>
        <p class="text-xs font-semibold text-slate-500">Budget</p>
        <p class="text-base font-semibold text-slate-800">{{ budget }}</p>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-500">Creditos usados</p>
        <p class="text-base font-semibold text-slate-800">{{ creditsUsed }}</p>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
      <RouterLink v-if="detailTo" class="text-blue-600" :to="detailTo">Ver detalle</RouterLink>
      <RouterLink v-if="briefTo" class="text-blue-600" :to="briefTo">Editar brief</RouterLink>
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
