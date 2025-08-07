import { Request, Response, NextFunction } from 'express';
import logger from '../../../../shared/utils/logger';
import { AppError } from '../../../../shared/utils/errors';

export default function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    logger.warn({ err }, 'Handled AppError');
    return res.status(err.statusCode).json({
      error: err.message,
      details: err.details,
    });
  }
  logger.error({ err }, 'Unhandled error');
  return res.status(500).json({ error: 'Internal server error' });
} 