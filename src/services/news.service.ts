import { apiClient } from './api';
import type {
  SearchHistoryResponse,
  SearchRequest,
  SearchResponse
} from '../types/api';

export async function searchNews(payload: SearchRequest): Promise<SearchResponse> {
  const { data } = await apiClient.post<SearchResponse>('/api/news/search', payload);
  return data;
}

export async function fetchSearchHistory(): Promise<SearchHistoryResponse> {
  const { data } = await apiClient.get<SearchHistoryResponse>('/api/searches');
  return data;
}
