<template>
  <div class="grid gap-4 lg:grid-cols-[0.35fr_0.65fr]">
    <aside class="rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/95 to-purple-50/90 p-4 shadow-lg backdrop-blur-sm">
      <p class="text-xs font-semibold text-slate-600">Conversaciones</p>
      <div class="mt-4 space-y-2">
        <button
          v-for="item in items"
          :key="item.id"
          class="w-full rounded-2xl border px-3 py-3 text-left text-sm transition"
          :class="selectedId === item.id ? 'border-blue-300/70 bg-blue-100/50' : 'border-indigo-200/30 bg-white/60'"
          type="button"
          @click="$emit('select', item.id)"
        >
          <p class="font-semibold text-slate-800">{{ item.title }}</p>
          <p class="text-xs text-slate-500">{{ item.subtitle }}</p>
        </button>
      </div>
    </aside>

    <section class="rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/95 to-purple-50/90 p-5 shadow-lg backdrop-blur-sm">
      <header class="border-b border-indigo-200/30 pb-3">
        <p class="text-xs font-semibold text-indigo-600">{{ title }}</p>
        <p class="text-sm text-slate-600">{{ subtitle }}</p>
      </header>

      <div class="py-4">
        <ChatMessageList :messages="messages" />
      </div>

      <div class="border-t border-indigo-200/30 pt-4">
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
