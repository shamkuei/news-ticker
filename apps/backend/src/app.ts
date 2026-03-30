// Express app setup and middleware configuration

import express, { Application } from 'express';
import { errorHandler } from './core/errors';
import { requestLogger } from './shared/middleware';
import newsRoutes from './features/news/routes';
import tickerRoutes from './features/ticker/routes';

export const createApp = (): Application => {
  const app = express();

  // Basic middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Request logging (development)
  app.use(requestLogger);

  // Health check
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Feature routes
  app.use('/api/news', newsRoutes);
  app.use('/api/ticker', tickerRoutes);

  // 404 handler
  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  // Global error handler (must be last)
  app.use(errorHandler);

  return app;
};
