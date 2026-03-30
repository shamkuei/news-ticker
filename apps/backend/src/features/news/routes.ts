// News route definitions

import { Router } from 'express';
import { newsController } from './controller/news.controller';

const router = Router();

router.get('/', newsController.getAll.bind(newsController));
router.get('/:id', newsController.getById.bind(newsController));
router.post('/', newsController.create.bind(newsController));
router.patch('/:id', newsController.update.bind(newsController));
router.delete('/:id', newsController.delete.bind(newsController));

export default router;
