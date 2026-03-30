// News HTTP request handlers

import { Request, Response, NextFunction } from 'express';
import { newsService } from '../service/news.service';
import { CreateNewsDto, UpdateNewsDto } from '../model/news.dto';
import { ValidationError } from '../../../../core/errors';

export class NewsController {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const news = await newsService.getAll();
      res.json({ data: news });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const news = await newsService.getById(id);
      res.json({ data: news });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = this.validateCreateDto(req.body);
      const news = await newsService.create(dto);
      res.status(201).json({ data: news });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const dto = this.validateUpdateDto(req.body);
      const news = await newsService.update(id, dto);
      res.json({ data: news });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await newsService.delete(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  private validateCreateDto(body: unknown): CreateNewsDto {
    if (typeof body !== 'object' || body === null) {
      throw new ValidationError('Request body is required');
    }
    const { headline, content, category, priority } = body as Record<string, unknown>;

    if (!headline || typeof headline !== 'string') {
      throw new ValidationError('headline is required and must be a string');
    }
    if (!content || typeof content !== 'string') {
      throw new ValidationError('content is required and must be a string');
    }
    if (!category || typeof category !== 'string') {
      throw new ValidationError('category is required and must be a string');
    }

    return {
      headline,
      content,
      category,
      priority: priority as CreateNewsDto['priority'],
    };
  }

  private validateUpdateDto(body: unknown): UpdateNewsDto {
    if (typeof body !== 'object' || body === null) {
      throw new ValidationError('Request body must be an object');
    }
    return body as UpdateNewsDto;
  }
}

export const newsController = new NewsController();
