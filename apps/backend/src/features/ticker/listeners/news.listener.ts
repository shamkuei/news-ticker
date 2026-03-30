// News event listeners for ticker module

import { eventBus, EventNames } from '../../../core/event-bus';
import { logger } from '../../../core/logger';
import { tickerService } from '../service/ticker.service';
import { newsRepository } from '../../news/repository/news.repository';

export const registerNewsListeners = (): void => {
  // Listen for news creation events - add to ticker queue
  eventBus.on(EventNames.NEWS_CREATED, async (payload) => {
    logger.info('[TICKER] News created, adding to queue...', {
      id: payload.news.id,
      headline: payload.news.headline,
      priority: payload.news.priority,
    });

    // Fetch full news item from repository
    const news = await newsRepository.findById(payload.news.id);
    if (news) {
      tickerService.addToQueue(news);
      logger.info('[TICKER] News added to queue', {
        id: news.id,
        priority: news.priority,
      });
    }
  });

  // Listen for news update events - update in ticker queue
  eventBus.on(EventNames.NEWS_UPDATED, async (payload) => {
    logger.info('[TICKER] News updated, refreshing in queue...', {
      id: payload.news.id,
      headline: payload.news.headline,
      isActive: payload.news.isActive,
    });

    // Fetch full news item from repository
    const news = await newsRepository.findById(payload.news.id);
    if (news) {
      if (news.isActive) {
        tickerService.updateInQueue(news);
        logger.info('[TICKER] News updated in queue', {
          id: news.id,
          priority: news.priority,
        });
      } else {
        // Deactivated news should be removed
        tickerService.removeFromQueue(news.id);
        logger.info('[TICKER] Deactivated news removed from queue', {
          id: news.id,
        });
      }
    }
  });

  // Listen for news deletion events - remove from ticker queue
  eventBus.on(EventNames.NEWS_DELETED, (payload) => {
    logger.info('[TICKER] News deleted, removing from queue...', {
      newsId: payload.newsId,
    });

    const removed = tickerService.removeFromQueue(payload.newsId);
    if (removed) {
      logger.info('[TICKER] News removed from queue', {
        newsId: payload.newsId,
      });
    }
  });

  logger.info('News event listeners registered');
};
