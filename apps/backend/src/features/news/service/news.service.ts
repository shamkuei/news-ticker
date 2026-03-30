// News business logic layer

import { NotFoundError } from '../../../../core/errors';
import { newsRepository } from '../repository/news.repository';
import { CreateNewsDto, UpdateNewsDto, NewsQueryParams } from '../model/news.dto';
import { News } from '../model/news.model';
import { eventBus, EventNames } from '../../../../core/event-bus';

export class NewsService {
  async getAll(): Promise<News[]> {
    return newsRepository.findAll();
  }

  async getById(id: string): Promise<News> {
    const news = await newsRepository.findById(id);
    if (!news) {
      throw new NotFoundError(`News with id "${id}" not found`);
    }
    return news;
  }

  async create(dto: CreateNewsDto): Promise<News> {
    const news = await newsRepository.create(dto);

    // Emit event after creation
    eventBus.emit(EventNames.NEWS_CREATED, {
      timestamp: new Date(),
      news: {
        id: news.id,
        headline: news.headline,
        category: news.category,
        priority: news.priority,
      },
    });

    return news;
  }

  async update(id: string, dto: UpdateNewsDto): Promise<News> {
    const existing = await newsRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`News with id "${id}" not found`);
    }
    const updated = await newsRepository.update(id, dto);

    // Emit event after update
    eventBus.emit(EventNames.NEWS_UPDATED, {
      timestamp: new Date(),
      news: {
        id: updated!.id,
        headline: updated!.headline,
        category: updated!.category,
        priority: updated!.priority,
        isActive: updated!.isActive,
      },
    });

    return updated!;
  }

  async delete(id: string): Promise<void> {
    const existing = await newsRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`News with id "${id}" not found`);
    }
    await newsRepository.delete(id);

    // Emit event after deletion
    eventBus.emit(EventNames.NEWS_DELETED, {
      timestamp: new Date(),
      newsId: id,
    });
  }
}

export const newsService = new NewsService();
