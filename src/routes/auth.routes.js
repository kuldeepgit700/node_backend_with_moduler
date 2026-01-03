import express from 'express';
import { body } from 'express-validator';
import { register, login, refresh, logout } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/register',
  body('name').isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  validate,
  register
);

router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  validate,
  login
);

router.post('/refresh', refresh);
router.post('/logout', logout);

export default router;
