// News domain model

export interface News {
  id: string;
  headline: string;
  content: string;
  category: NewsCategory;
  priority: NewsPriority;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum NewsCategory {
  BREAKING = 'breaking',
  POLITICS = 'politics',
  BUSINESS = 'business',
  TECHNOLOGY = 'technology',
  SPORTS = 'sports',
  ENTERTAINMENT = 'entertainment',
}

export enum NewsPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}
