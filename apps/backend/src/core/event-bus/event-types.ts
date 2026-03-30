// Type-safe event definitions and payloads

import { News, NewsPriority } from '../../features/news/model/news.model';

// Base event structure
export interface BaseEvent {
  timestamp: Date;
  correlationId?: string;
}

// News-related events
export interface NewsCreatedEvent extends BaseEvent {
  news: {
    id: string;
    headline: string;
    category: string;
    priority: NewsPriority;
  };
}

export interface NewsUpdatedEvent extends BaseEvent {
  news: {
    id: string;
    headline: string;
    category: string;
    priority: NewsPriority;
    isActive: boolean;
  };
}

export interface NewsDeletedEvent extends BaseEvent {
  newsId: string;
}

// Event name constants
export const EventNames = {
  NEWS_CREATED: 'news.created',
  NEWS_UPDATED: 'news.updated',
  NEWS_DELETED: 'news.deleted',
} as const;

// Event map for type-safe emitter
export type EventMap = {
  [EventNames.NEWS_CREATED]: NewsCreatedEvent;
  [EventNames.NEWS_UPDATED]: NewsUpdatedEvent;
  [EventNames.NEWS_DELETED]: NewsDeletedEvent;
};

// Extract event name type
export type EventName = keyof EventMap;
