<script setup lang="ts">
defineProps<{
  title: string;
  message: string;
  tone?: 'neutral' | 'error';
  actionLabel?: string;
}>();

const emit = defineEmits<{
  (event: 'action'): void;
}>();
</script>

<template>
  <div
    :class="[
      'rounded-[2rem] border p-6 shadow-soft',
      tone === 'error'
        ? 'border-rose-400/30 bg-rose-400/10 text-rose-50'
        : 'border-white/10 bg-slate-900/70 text-slate-200'
    ]"
  >
    <h3 class="text-xl font-semibold">{{ title }}</h3>
    <p class="mt-2 text-sm leading-6 opacity-90">{{ message }}</p>
    <button
      v-if="actionLabel"
      type="button"
      class="mt-4 rounded-2xl bg-white px-4 py-2 text-sm font-medium text-slate-950"
      @click="emit('action')"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>
