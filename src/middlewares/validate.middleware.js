import { validationResult } from 'express-validator';
import { BadRequestError } from '../errors/app-error.js';

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new BadRequestError('Validation failed', { details: errors.array() });
  }
  next();
};
