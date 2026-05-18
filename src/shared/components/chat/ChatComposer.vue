<template>
  <form class="flex gap-3" @submit.prevent="emitSend">
    <input v-model="draft" class="flex-1 rounded-xl border border-brand-mist px-4 py-3 text-sm focus:border-brand-primary focus:outline-none" :placeholder="placeholder" />
    <Button :label="buttonLabel" type="submit" />
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from 'primevue/button';

const props = defineProps<{
  placeholder?: string;
  buttonLabel?: string;
}>();

const emit = defineEmits<{
  (e: 'send', value: string): void;
}>();

const draft = ref('');

const emitSend = () => {
  if (!draft.value.trim()) return;
  emit('send', draft.value.trim());
  draft.value = '';
};
</script>
