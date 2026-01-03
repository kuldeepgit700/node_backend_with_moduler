import express from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middlewares/auth.middleware.js';
import { create, list, update, remove } from '../controllers/task.controller.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = express.Router();

router.use(authenticate);

router.post('/', body('title').isLength({ min: 1 }), validate, create);
router.get('/', list);
router.put('/:id', body('title').optional().isLength({ min: 1 }), validate, update);
router.delete('/:id', remove);

export default router;
