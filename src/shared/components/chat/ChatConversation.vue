<template>
  <div class="grid gap-4 lg:grid-cols-[0.35fr_0.65fr]">
    <aside class="rounded-3xl border border-brand-mist bg-white p-4 shadow-sm">
      <p class="text-sm font-semibold text-slate-500">Conversaciones</p>
      <div class="mt-4 space-y-2">
        <button
          v-for="item in items"
          :key="item.id"
          class="w-full rounded-2xl border px-3 py-3 text-left text-sm transition"
          :class="selectedId === item.id ? 'border-brand-primary bg-brand-primary/5' : 'border-brand-mist bg-slate-50'"
          type="button"
          @click="$emit('select', item.id)"
        >
          <p class="font-semibold text-brand-ink">{{ item.title }}</p>
          <p class="text-xs text-slate-500">{{ item.subtitle }}</p>
        </button>
      </div>
    </aside>

    <section class="rounded-3xl border border-brand-mist bg-white p-5 shadow-sm">
      <header class="border-b border-brand-mist pb-3">
        <p class="text-sm font-semibold text-brand-primary">{{ title }}</p>
        <p class="text-sm text-slate-500">{{ subtitle }}</p>
      </header>

      <div class="py-4">
        <ChatMessageList :messages="messages" />
      </div>

      <div class="border-t border-brand-mist pt-4">
        <ChatComposer placeholder="Escribe un mensaje..." button-label="Enviar" @send="$emit('send', $event)" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ChatMessageList from './ChatMessageList.vue';
import ChatComposer from './ChatComposer.vue';

defineProps<{
  items: { id: string; title: string; subtitle?: string }[];
  selectedId?: string | null;
  title?: string;
  subtitle?: string;
  messages: any[];
}>();

defineEmits<{
  (e: 'select', id: string): void;
  (e: 'send', message: string): void;
}>();
</script>
