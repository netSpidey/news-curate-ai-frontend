export type DateRangePreset = 'last_10_days' | 'last_30_days' | 'custom';

export interface DateRange {
  preset: DateRangePreset;
  from?: string;
  to?: string;
}

export interface Article {
  id: string;
  title: string;
  description: string | null;
  sourceName: string;
  articleUrl: string;
  publishedAt: string;
  imageUrl: string | null;
}

export interface SearchRequest {
  topic: string;
  dateRange: DateRange;
  page: number;
  pageSize: number;
}

export interface SummaryChartPoint {
  label: string;
  value: number;
}

export interface SummaryTimelinePoint {
  date: string;
  count: number;
}

export interface TopicSummary {
  topic: string;
  articleCount: number;
  requestedArticleLimit: number;
  analyzedArticleCount: number;
  inaccessibleArticleCount: number;
  overview: string;
  storySummary: string;
  keyTakeaways: string[];
  topThemes: string[];
  sourceDistribution: SummaryChartPoint[];
  keywordFrequency: SummaryChartPoint[];
  articlesByDay: SummaryTimelinePoint[];
  summaryMode: 'ai' | 'fallback';
  sourceHighlights: string[];
  risksToWatch: string[];
  analyzedArticles: Array<{
    articleId: string;
    title: string;
    articleUrl: string;
    sourceName: string;
  }>;
}

export interface SearchResponse {
  searchId: string;
  articles: Article[];
  summary: TopicSummary;
  pagination: {
    page: number;
    pageSize: number;
    totalResults: number;
    hasMore: boolean;
  };
  appliedDateRange: {
    preset: DateRangePreset;
    from: string;
    to: string;
  };
}

export interface SearchHistoryItem {
  id: string;
  topic: string;
  dateRange: {
    preset: DateRangePreset;
    from: string;
    to: string;
  };
  page: number;
  pageSize: number;
  resultCount: number;
  createdAt: string;
}

export interface SearchHistoryResponse {
  searches: SearchHistoryItem[];
}

export interface GenerateImageRequest {
  articleId: string;
  headline: string;
  searchId?: string;
}

export interface GeneratedImage {
  id: string;
  articleId: string;
  searchId: string | null;
  headline: string;
  prompt: string;
  imageUrl: string;
  status: 'completed' | 'fallback';
  createdAt: string;
  label: 'AI-generated illustration based on headline';
}

export interface GenerateImageResponse {
  generatedImage: GeneratedImage;
}
