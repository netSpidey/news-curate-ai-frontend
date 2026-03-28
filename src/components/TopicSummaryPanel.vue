<script setup lang="ts">
import { computed } from 'vue';

import type { SummaryChartPoint, SummaryTimelinePoint, TopicSummary } from '../types/api';

const props = defineProps<{
  summary: TopicSummary;
}>();

const maxSourceValue = computed(
  () => Math.max(...props.summary.sourceDistribution.map((item) => item.value), 1)
);
const maxKeywordValue = computed(
  () => Math.max(...props.summary.keywordFrequency.map((item) => item.value), 1)
);
const maxTimelineCount = computed(
  () => Math.max(...props.summary.articlesByDay.map((item) => item.count), 1)
);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric'
  }).format(new Date(value));

const sourceWidth = (item: SummaryChartPoint) => `${(item.value / maxSourceValue.value) * 100}%`;
const keywordWidth = (item: SummaryChartPoint) => `${(item.value / maxKeywordValue.value) * 100}%`;
const timelineHeight = (item: SummaryTimelinePoint) =>
  `${Math.max((item.count / maxTimelineCount.value) * 100, item.count > 0 ? 12 : 4)}%`;
</script>

<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-soft backdrop-blur">
    <div class="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-xs uppercase tracking-[0.25em] text-sky-200/80">Topic Summary</p>
        <h2 class="mt-2 text-3xl font-semibold text-white">Top {{ summary.articleCount }} article snapshot</h2>
      </div>
      <div class="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300">
        {{ summary.summaryMode === 'ai' ? 'OpenAI summary' : 'Fallback summary' }} for
        <span class="font-semibold text-white">{{ summary.topic }}</span>
      </div>
    </div>

    <p class="mt-5 max-w-4xl text-sm leading-7 text-slate-200">
      {{ summary.overview }}
    </p>

    <div class="mt-5 grid gap-4 lg:grid-cols-3">
      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Analysis Scope</p>
        <p class="mt-3 text-sm leading-6 text-slate-200">
          Requested article reads: {{ summary.requestedArticleLimit }}
        </p>
        <p class="mt-1 text-sm leading-6 text-slate-200">
          Successfully analyzed: {{ summary.analyzedArticleCount }}
        </p>
        <p class="mt-1 text-sm leading-6 text-slate-400">
          Inaccessible or thin pages: {{ summary.inaccessibleArticleCount }}
        </p>
      </div>

      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4 lg:col-span-2">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Analyzed Articles</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <a
            v-for="article in summary.analyzedArticles"
            :key="article.articleId"
            :href="article.articleUrl"
            target="_blank"
            rel="noreferrer"
            class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200 transition hover:border-sky-300"
          >
            {{ article.sourceName }}
          </a>
        </div>
      </div>
    </div>

    <div class="mt-5 rounded-3xl border border-orange-300/20 bg-orange-400/10 p-5">
      <p class="text-xs uppercase tracking-[0.25em] text-orange-100/80">Simple English Story</p>
      <p class="mt-3 text-sm leading-7 text-orange-50">
        {{ summary.storySummary }}
      </p>
    </div>

    <div class="mt-6 grid gap-4 lg:grid-cols-3">
      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Top Themes</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="theme in summary.topThemes"
            :key="theme"
            class="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-sm text-sky-100"
          >
            {{ theme }}
          </span>
        </div>
      </div>

      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4 lg:col-span-2">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Key Takeaways</p>
        <ul class="mt-3 space-y-3 text-sm leading-6 text-slate-200">
          <li v-for="item in summary.keyTakeaways" :key="item" class="rounded-2xl border border-white/5 bg-white/5 px-3 py-2">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-6 grid gap-4 lg:grid-cols-2">
      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Source Highlights</p>
        <ul class="mt-3 space-y-3 text-sm leading-6 text-slate-200">
          <li v-for="item in summary.sourceHighlights" :key="item" class="rounded-2xl border border-white/5 bg-white/5 px-3 py-2">
            {{ item }}
          </li>
        </ul>
      </div>

      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Risks To Watch</p>
        <ul class="mt-3 space-y-3 text-sm leading-6 text-slate-200">
          <li v-for="item in summary.risksToWatch" :key="item" class="rounded-2xl border border-white/5 bg-white/5 px-3 py-2">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-6 grid gap-4 xl:grid-cols-3">
      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Source Distribution</p>
        <div class="mt-4 space-y-3">
          <div v-for="item in summary.sourceDistribution" :key="item.label">
            <div class="mb-1 flex items-center justify-between text-sm text-slate-200">
              <span>{{ item.label }}</span>
              <span>{{ item.value }}</span>
            </div>
            <div class="h-2 rounded-full bg-white/10">
              <div
                class="h-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
                :style="{ width: sourceWidth(item) }"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Keyword Frequency</p>
        <div class="mt-4 space-y-3">
          <div v-for="item in summary.keywordFrequency" :key="item.label">
            <div class="mb-1 flex items-center justify-between text-sm text-slate-200">
              <span class="capitalize">{{ item.label }}</span>
              <span>{{ item.value }}</span>
            </div>
            <div class="h-2 rounded-full bg-white/10">
              <div
                class="h-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-300"
                :style="{ width: keywordWidth(item) }"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Articles by Day</p>
        <div class="mt-4 flex h-44 items-end gap-2">
          <div
            v-for="item in summary.articlesByDay"
            :key="item.date"
            class="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <div class="w-full rounded-t-xl bg-white/10 p-1">
              <div
                class="w-full rounded-t-lg bg-gradient-to-t from-orange-400 to-sky-400"
                :style="{ height: timelineHeight(item) }"
              />
            </div>
            <span class="text-[10px] uppercase tracking-[0.15em] text-slate-500">
              {{ formatDate(item.date) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
