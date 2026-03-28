<script setup lang="ts">
import { computed } from 'vue';

import type { Article } from '../types/api';

const props = defineProps<{
  article: Article;
}>();

const fallbackLabel = computed(() => {
  const words = props.article.sourceName.split(' ').filter(Boolean).slice(0, 2);
  return words.map((word) => word[0]?.toUpperCase() ?? '').join('') || 'NT';
});

const publishedDate = computed(() =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(props.article.publishedAt))
);
</script>

<template>
  <article class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-5 shadow-soft backdrop-blur">
    <div class="overflow-hidden rounded-[1.5rem]">
      <img
        v-if="article.imageUrl"
        :src="article.imageUrl"
        :alt="article.title"
        class="h-56 w-full object-cover"
      />
      <div
        v-else
        class="flex h-56 items-center justify-center bg-gradient-to-br from-sky-500/40 via-slate-900 to-orange-500/40"
      >
        <div class="rounded-full border border-white/20 px-6 py-4 text-3xl font-semibold text-white">
          {{ fallbackLabel }}
        </div>
      </div>
    </div>

    <div class="mt-5 flex items-start justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.25em] text-sky-200/80">{{ article.sourceName }}</p>
        <h2 class="mt-2 text-xl font-semibold leading-8 text-white">{{ article.title }}</h2>
      </div>
      <span class="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
        {{ publishedDate }}
      </span>
    </div>

    <p v-if="article.description" class="mt-3 text-sm leading-6 text-slate-300">
      {{ article.description }}
    </p>
    <p v-else class="mt-3 text-sm leading-6 text-slate-500">
      No article description was provided by the news source.
    </p>

    <div class="mt-5 flex flex-wrap gap-3">
      <a
        :href="article.articleUrl"
        target="_blank"
        rel="noreferrer"
        class="rounded-2xl border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-sky-300"
      >
        Open Source Article
      </a>
    </div>
  </article>
</template>
