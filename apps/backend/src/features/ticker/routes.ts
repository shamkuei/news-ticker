// Ticker route definitions

import { Router } from 'express';
import { tickerController } from './controller/ticker.controller';

const router = Router();

// Get all ticker items (sorted by priority)
router.get('/', tickerController.getQueue.bind(tickerController));

// Get ticker queue status
router.get('/status', tickerController.getStatus.bind(tickerController));

// Clear all ticker items
router.delete('/', tickerController.clearQueue.bind(tickerController));

export default router;
