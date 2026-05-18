<template>
  <article class="rounded-3xl border border-rose-200/60 bg-gradient-to-br from-rose-50/95 to-pink-50/90 p-5 shadow-lg backdrop-blur-sm">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-xs font-semibold text-rose-600/80">{{ niche }}</p>
        <h3 class="text-lg font-semibold text-slate-800">{{ name }}</h3>
        <p class="mt-1 text-sm text-slate-600">{{ followers }} seguidores · {{ engagementRate }} engagement</p>
      </div>
      <span class="rounded-full border border-rose-200/50 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700">{{ status }}</span>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
      <div>
        <p class="text-xs font-semibold text-slate-500">Pais</p>
        <p class="text-base font-semibold text-slate-800">{{ country }}</p>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-500">Ciudad</p>
        <p class="text-base font-semibold text-slate-800">{{ city }}</p>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
      <slot name="actions" />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  name: string;
  niche?: string;
  followers?: string | number;
  engagementRate?: string | number;
  country?: string;
  city?: string;
  status?: string;
}>();
</script>
