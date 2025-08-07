import { Router, Request, Response, NextFunction } from 'express';
import { TargetingOrchestrator } from '../services/TargetingOrchestrator';
import logger from '../utils/logger';
import { validateTargetRequest } from '../middleware/validateTargetRequest';

const router = Router();

router.post('/', validateTargetRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, userProfile, context } = req.body;
    const result = await TargetingOrchestrator.target({ userId, userProfile, context });
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Error in /target');
    next(err);
  }
});

export default router; 