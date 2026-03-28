<script setup lang="ts">
import { computed } from 'vue';

import type { DateRangePreset } from '../types/api';

const props = defineProps<{
  topic: string;
  datePreset: DateRangePreset;
  disabled: boolean;
}>();

const emit = defineEmits<{
  (event: 'update:topic', value: string): void;
  (event: 'update:datePreset', value: DateRangePreset): void;
  (event: 'submit'): void;
}>();

const canSubmit = computed(() => props.topic.trim().length >= 2 && !props.disabled);
</script>

<template>
  <form
    class="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft backdrop-blur lg:grid-cols-[1.7fr_0.7fr_auto]"
    @submit.prevent="emit('submit')"
  >
    <label class="flex flex-col gap-2">
      <span class="text-sm font-medium text-slate-200">News topic</span>
      <input
        :value="topic"
        type="text"
        placeholder="Try electric vehicles, AI, or stock market"
        class="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-sky-400"
        @input="emit('update:topic', ($event.target as HTMLInputElement).value)"
      />
    </label>

    <label class="flex flex-col gap-2">
      <span class="text-sm font-medium text-slate-200">Date range</span>
      <select
        :value="datePreset"
        class="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-sky-400"
        @change="emit('update:datePreset', ($event.target as HTMLSelectElement).value as DateRangePreset)"
      >
        <option value="last_10_days">Last 10 days</option>
        <option value="last_30_days">Last 30 days</option>
      </select>
    </label>

    <button
      type="submit"
      :disabled="!canSubmit"
      class="h-fit self-end rounded-2xl bg-gradient-to-r from-sky-400 to-orange-400 px-5 py-3 font-medium text-slate-950 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {{ disabled ? 'Searching...' : 'Search News' }}
    </button>
  </form>
</template>
