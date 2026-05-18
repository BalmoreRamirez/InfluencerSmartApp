<template>
  <div class="space-y-3">
    <div v-for="message in messages" :key="message.id" :class="message.sender_type === 'influencer' ? 'text-right' : 'text-left'">
      <div
        class="inline-block max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-2xl backdrop-blur-md"
        :class="message.sender_type === 'influencer' ? 'bg-brand-primary/80 text-white' : 'bg-white/10 text-slate-100'"
      >
        <p>{{ message.content }}</p>
      </div>
      <p class="mt-1 text-xs text-slate-400">{{ message.created_at }} · {{ message.sender_type }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  messages: any[];
}>();
</script>
