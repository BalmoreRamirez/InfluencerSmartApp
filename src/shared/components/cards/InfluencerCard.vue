<template>
  <article class="rounded-3xl border border-brand-mist bg-white p-5 shadow-sm">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-sm font-semibold text-brand-primary">{{ niche }}</p>
        <h3 class="text-lg font-semibold text-brand-ink">{{ name }}</h3>
        <p class="mt-1 text-sm text-slate-600">{{ followers }} seguidores · {{ engagementRate }} engagement</p>
      </div>
      <span class="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">{{ status }}</span>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
      <div>
        <p class="text-slate-500">País</p>
        <p class="font-semibold text-brand-ink">{{ country }}</p>
      </div>
      <div>
        <p class="text-slate-500">Ciudad</p>
        <p class="font-semibold text-brand-ink">{{ city }}</p>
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
