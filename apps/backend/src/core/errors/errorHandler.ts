// Global error handling middleware

import { Request, Response, NextFunction } from 'express';
import { AppError } from './AppError';
import { logger } from '../logger';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    logger.error(`AppError: ${err.message}`, { statusCode: err.statusCode });
    return res.status(err.statusCode).json({
      error: err.message,
    });
  }

  // Unknown errors
  logger.error(`Unexpected error: ${err.message}`, { stack: err.stack });
  res.status(500).json({
    error: 'Internal server error',
  });
};
