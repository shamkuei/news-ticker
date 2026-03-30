// Server entry point

import { createApp } from './app';
import { config, logger } from './core';
import { registerNewsListeners } from './features/ticker';

const startServer = async () => {
  // Register event listeners before starting server
  registerNewsListeners();

  const app = createApp();

  app.listen(config.port, () => {
    logger.info(`Server running on port ${config.port} (${config.env} mode)`);
    logger.info(`Health check: http://localhost:${config.port}/health`);
    logger.info(`News API: http://localhost:${config.port}/api/news`);
  });
};

startServer().catch((error) => {
  logger.error('Failed to start server', error);
  process.exit(1);
});
