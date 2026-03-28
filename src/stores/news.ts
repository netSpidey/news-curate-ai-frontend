import { defineStore } from 'pinia';
import axios from 'axios';

import { fetchSearchHistory, searchNews } from '../services/news.service';
import type { Article, DateRangePreset, SearchHistoryItem, TopicSummary } from '../types/api';

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ??
      error.message ??
      'Something went wrong.'
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong.';
}

export const useNewsStore = defineStore('news', {
  state: () => ({
    topic: '',
    datePreset: 'last_10_days' as DateRangePreset,
    currentSearchId: '' as string,
    currentPage: 1,
    pageSize: 10,
    pagination: {
      page: 1,
      pageSize: 10,
      totalResults: 0,
      hasMore: false
    },
    articles: [] as Article[],
    summary: null as TopicSummary | null,
    searchHistory: [] as SearchHistoryItem[],
    isSearching: false,
    isHistoryLoading: false,
    errorMessage: '' as string
  }),
  actions: {
    async search(page = 1) {
      this.isSearching = true;
      this.errorMessage = '';
      this.currentPage = page;
      this.summary = null;

      try {
        const response = await searchNews({
          topic: this.topic,
          dateRange: {
            preset: this.datePreset
          },
          page,
          pageSize: this.pageSize
        });

        this.currentSearchId = response.searchId;
        this.articles = response.articles;
        this.summary = response.summary;
        this.pagination = response.pagination;
      } catch (error) {
        this.articles = [];
        this.errorMessage = getErrorMessage(error);
      } finally {
        this.isSearching = false;
      }
    },
    async retryLastSearch() {
      await this.search(this.currentPage);
    },
    async loadSearchHistory() {
      this.isHistoryLoading = true;

      try {
        const response = await fetchSearchHistory();
        this.searchHistory = response.searches;
      } catch (error) {
        this.errorMessage = getErrorMessage(error);
      } finally {
        this.isHistoryLoading = false;
      }
    },
    useHistoryItem(item: SearchHistoryItem) {
      this.topic = item.topic;
      this.datePreset = item.dateRange.preset;
      this.currentPage = item.page;
      void this.search(item.page);
    }
  }
});
