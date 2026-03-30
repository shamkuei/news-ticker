// Ticker queue management service

import { TickerItem, PRIORITY_ORDER, TickerStatus } from '../model/ticker.model';
import { News, NewsPriority } from '../../news/model/news.model';

// In-memory ticker queue
let tickerQueue: TickerItem[] = [];

export class TickerService {
  /**
   * Add a news item to the ticker queue
   * Automatically sorts by priority
   */
  addToQueue(news: News): void {
    // Check if already in queue (avoid duplicates)
    const exists = tickerQueue.some((item) => item.id === news.id);
    if (exists) {
      return;
    }

    // Only add active news
    if (!news.isActive) {
      return;
    }

    const tickerItem: TickerItem = {
      id: news.id,
      headline: news.headline,
      category: news.category,
      priority: news.priority,
      addedAt: new Date(),
    };

    tickerQueue.push(tickerItem);
    this.sortQueue();
  }

  /**
   * Get all ticker items sorted by priority
   */
  getQueue(): TickerItem[] {
    return [...tickerQueue]; // Return copy to prevent external mutation
  }

  /**
   * Get queue status
   */
  getStatus(): TickerStatus {
    const itemsByPriority: Record<string, number> = {
      urgent: 0,
      high: 0,
      normal: 0,
      low: 0,
    };

    for (const item of tickerQueue) {
      itemsByPriority[item.priority]++;
    }

    return {
      totalItems: tickerQueue.length,
      itemsByPriority,
    };
  }

  /**
   * Remove item from queue
   */
  removeFromQueue(newsId: string): boolean {
    const initialLength = tickerQueue.length;
    tickerQueue = tickerQueue.filter((item) => item.id !== newsId);
    return tickerQueue.length < initialLength;
  }

  /**
   * Update item in queue (for news updates)
   */
  updateInQueue(news: News): void {
    this.removeFromQueue(news.id);
    this.addToQueue(news);
  }

  /**
   * Clear all items from queue
   */
  clearQueue(): void {
    tickerQueue = [];
  }

  /**
   * Sort queue by priority (higher priority first)
   * Within same priority, sort by added time (newer first)
   */
  private sortQueue(): void {
    tickerQueue.sort((a, b) => {
      const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (priorityDiff !== 0) {
        return priorityDiff;
      }
      // Same priority: newer items first
      return b.addedAt.getTime() - a.addedAt.getTime();
    });
  }
}

// Singleton instance
export const tickerService = new TickerService();
