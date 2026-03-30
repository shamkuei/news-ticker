// News event listeners for ticker module

import { eventBus, EventNames } from '../../../core/event-bus';
import { logger } from '../../../core/logger';

export const registerNewsListeners = (): void => {
  // Listen for news creation events
  eventBus.on(EventNames.NEWS_CREATED, (payload) => {
    logger.info('[TICKER] News created', {
      id: payload.news.id,
      headline: payload.news.headline,
      priority: payload.news.priority,
    });

    // TODO: Add to ticker queue when implemented
    // tickerQueue.add(payload.news);
  });

  // Listen for news update events
  eventBus.on(EventNames.NEWS_UPDATED, (payload) => {
    logger.info('[TICKER] News updated', {
      id: payload.news.id,
      headline: payload.news.headline,
      isActive: payload.news.isActive,
    });

    // TODO: Update ticker item when implemented
  });

  // Listen for news deletion events
  eventBus.on(EventNames.NEWS_DELETED, (payload) => {
    logger.info('[TICKER] News deleted', {
      newsId: payload.newsId,
    });

    // TODO: Remove from ticker when implemented
  });

  logger.info('News event listeners registered');
};
