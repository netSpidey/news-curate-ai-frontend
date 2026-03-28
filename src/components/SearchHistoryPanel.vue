<script setup lang="ts">
import { computed } from 'vue';

import type { SearchHistoryItem } from '../types/api';

const props = defineProps<{
  items: SearchHistoryItem[];
  loading: boolean;
}>();

const emit = defineEmits<{
  (event: 'select', item: SearchHistoryItem): void;
}>();

const formatDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));

const hasItems = computed(() => props.items.length > 0);
</script>

<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-5 shadow-soft backdrop-blur">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-xs uppercase tracking-[0.25em] text-sky-200/80">Search History</p>
        <h2 class="mt-2 text-2xl font-semibold text-white">Recent lookups</h2>
      </div>
    </div>

    <div
      v-if="loading"
      class="mt-5 rounded-2xl border border-dashed border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300"
    >
      Loading saved searches...
    </div>

    <div
      v-else-if="!hasItems"
      class="mt-5 rounded-2xl border border-dashed border-white/10 bg-slate-950/60 p-4 text-sm text-slate-400"
    >
      No searches yet. Run your first topic search and it will appear here.
    </div>

    <div v-else class="mt-5 space-y-3">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        class="w-full rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-left transition hover:border-sky-300"
        @click="emit('select', item)"
      >
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="font-medium text-white">{{ item.topic }}</p>
            <p class="mt-1 text-sm text-slate-400">
              {{ item.dateRange.preset === 'last_10_days' ? 'Last 10 days' : item.dateRange.preset === 'last_30_days' ? 'Last 30 days' : 'Custom range' }}
            </p>
          </div>
          <span class="text-xs text-slate-400">{{ item.resultCount }} results</span>
        </div>
        <p class="mt-3 text-xs uppercase tracking-[0.25em] text-slate-500">
          {{ formatDate(item.createdAt) }}
        </p>
      </button>
    </div>
  </section>
</template>
