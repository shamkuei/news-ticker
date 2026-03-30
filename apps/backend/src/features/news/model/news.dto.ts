// Data Transfer Objects for News

import { NewsCategory, NewsPriority } from './news.model';

export interface CreateNewsDto {
  headline: string;
  content: string;
  category: NewsCategory;
  priority?: NewsPriority;
}

export interface UpdateNewsDto {
  headline?: string;
  content?: string;
  category?: NewsCategory;
  priority?: NewsPriority;
  isActive?: boolean;
}

export interface NewsQueryParams {
  category?: NewsCategory;
  priority?: NewsPriority;
  isActive?: boolean;
  search?: string;
}
