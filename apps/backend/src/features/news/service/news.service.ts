// News business logic layer

import { NotFoundError } from '../../../../core/errors';
import { newsRepository } from '../repository/news.repository';
import { CreateNewsDto, UpdateNewsDto, NewsQueryParams } from '../model/news.dto';
import { News } from '../model/news.model';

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
    return newsRepository.create(dto);
  }

  async update(id: string, dto: UpdateNewsDto): Promise<News> {
    const existing = await newsRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`News with id "${id}" not found`);
    }
    const updated = await newsRepository.update(id, dto);
    return updated!;
  }

  async delete(id: string): Promise<void> {
    const existing = await newsRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`News with id "${id}" not found`);
    }
    await newsRepository.delete(id);
  }
}

export const newsService = new NewsService();
