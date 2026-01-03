import { AppError } from '../errors/app-error.js';

export default function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      message: err.message,
      code: err.code,
      details: err.details || null
    });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
}
