<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';

import AppHeader from '../components/AppHeader.vue';
import ArticleCard from '../components/ArticleCard.vue';
import SearchForm from '../components/SearchForm.vue';
import SearchHistoryPanel from '../components/SearchHistoryPanel.vue';
import StatePanel from '../components/StatePanel.vue';
import TopicSummaryPanel from '../components/TopicSummaryPanel.vue';
import { useNewsStore } from '../stores/news';
import type { DateRangePreset, SearchHistoryItem } from '../types/api';

const newsStore = useNewsStore();

const {
  topic,
  datePreset,
  articles,
  summary,
  searchHistory,
  isSearching,
  isHistoryLoading,
  errorMessage,
  pagination
} = storeToRefs(newsStore);

const onSubmit = async () => {
  await newsStore.search(1);
  await newsStore.loadSearchHistory();
};

const updateTopic = (value: string) => {
  newsStore.topic = value;
};

const updateDatePreset = (value: DateRangePreset) => {
  newsStore.datePreset = value;
};

const onHistorySelect = (item: SearchHistoryItem) => {
  newsStore.useHistoryItem(item);
};

const goToPage = async (page: number) => {
  await newsStore.search(page);
};

onMounted(async () => {
  await newsStore.loadSearchHistory();
});
</script>

<template>
  <main class="min-h-screen bg-hero-grid px-4 py-8 text-white sm:px-6 lg:px-10">
    <div class="mx-auto flex max-w-7xl flex-col gap-6">
      <AppHeader />

      <div class="grid gap-6 xl:grid-cols-[1.6fr_0.7fr]">
        <div class="space-y-6">
          <SearchForm
            :topic="topic"
            :date-preset="datePreset"
            :disabled="isSearching"
            @submit="onSubmit"
            @update:topic="updateTopic"
            @update:date-preset="updateDatePreset"
          />

          <StatePanel
            v-if="errorMessage"
            title="Something went wrong"
            :message="errorMessage"
            tone="error"
            action-label="Retry last search"
            @action="newsStore.retryLastSearch"
          />

          <StatePanel
            v-else-if="isSearching"
            title="Searching news coverage"
            message="Fetching the latest articles and preparing the response cards."
          />

          <StatePanel
            v-else-if="!articles.length"
            title="Ready for a search"
            message="Enter a topic to explore recent coverage, get an automatic summary, and review the latest article cards."
          />

          <section v-else class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-xs uppercase tracking-[0.25em] text-sky-200/80">Results</p>
                <h2 class="mt-2 text-3xl font-semibold text-white">
                  {{ pagination.totalResults }} matching articles
                </h2>
              </div>
              <div class="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-300">
                Page {{ pagination.page }} of
                {{ Math.max(1, Math.ceil(pagination.totalResults / pagination.pageSize)) }}
              </div>
            </div>

            <TopicSummaryPanel v-if="summary" :summary="summary" />

            <div class="grid gap-5">
              <ArticleCard
                v-for="article in articles"
                :key="article.id"
                :article="article"
              />
            </div>

            <div class="flex flex-wrap gap-3">
              <button
                type="button"
                class="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white transition hover:border-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="pagination.page <= 1 || isSearching"
                @click="goToPage(pagination.page - 1)"
              >
                Previous page
              </button>
              <button
                type="button"
                class="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="!pagination.hasMore || isSearching"
                @click="goToPage(pagination.page + 1)"
              >
                Next page
              </button>
            </div>
          </section>
        </div>

        <SearchHistoryPanel
          :items="searchHistory"
          :loading="isHistoryLoading"
          @select="onHistorySelect"
        />
      </div>
    </div>
  </main>
</template>
