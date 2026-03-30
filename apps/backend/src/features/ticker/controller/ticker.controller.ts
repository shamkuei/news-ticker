// Ticker HTTP request handlers

import { Request, Response, NextFunction } from 'express';
import { tickerService } from '../service/ticker.service';

export class TickerController {
  /**
   * GET /ticker
   * Get all ticker items sorted by priority
   */
  async getQueue(_req: Request, res: Response, next: NextFunction) {
    try {
      const items = tickerService.getQueue();
      res.json({
        data: items,
        count: items.length,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /ticker/status
   * Get ticker queue statistics
   */
  async getStatus(_req: Request, res: Response, next: NextFunction) {
    try {
      const status = tickerService.getStatus();
      res.json({ data: status });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /ticker
   * Clear all ticker items
   */
  async clearQueue(_req: Request, res: Response, next: NextFunction) {
    try {
      tickerService.clearQueue();
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export const tickerController = new TickerController();
