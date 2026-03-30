// Shared Express middleware

import { Request, Response, NextFunction } from 'express';
import { logger } from '../../core/logger';

export const requestLogger = (req: Request, _res: Response, next: NextFunction) => {
  logger.debug(`${req.method} ${req.path}`);
  next();
};
