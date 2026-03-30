// News data access layer (in-memory for now, DB later)

import { News } from '../model/news.model';
import { CreateNewsDto, UpdateNewsDto } from '../model/news.dto';

// In-memory storage (will be replaced with DB later)
const newsStore = new Map<string, News>();

export class NewsRepository {
  async findAll(): Promise<News[]> {
    return Array.from(newsStore.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async findById(id: string): Promise<News | null> {
    return newsStore.get(id) ?? null;
  }

  async create(dto: CreateNewsDto): Promise<News> {
    const news: News = {
      id: this.generateId(),
      headline: dto.headline,
      content: dto.content,
      category: dto.category,
      priority: dto.priority ?? 'normal',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    newsStore.set(news.id, news);
    return news;
  }

  async update(id: string, dto: UpdateNewsDto): Promise<News | null> {
    const existing = newsStore.get(id);
    if (!existing) return null;

    const updated: News = {
      ...existing,
      ...dto,
      updatedAt: new Date(),
    };
    newsStore.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return newsStore.delete(id);
  }

  private generateId(): string {
    return `news_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }
}

// Singleton instance
export const newsRepository = new NewsRepository();
