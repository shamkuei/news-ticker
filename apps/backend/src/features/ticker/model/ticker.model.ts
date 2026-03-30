// Ticker domain model

import { NewsPriority } from '../../news/model/news.model';

// Simplified news item for ticker display
export interface TickerItem {
  id: string;
  headline: string;
  category: string;
  priority: NewsPriority;
  addedAt: Date;
}

// Priority order (lower number = higher priority)
export const PRIORITY_ORDER: Record<NewsPriority, number> = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3,
};

// Ticker queue status
export interface TickerStatus {
  totalItems: number;
  itemsByPriority: Record<string, number>;
}
