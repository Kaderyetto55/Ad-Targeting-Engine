import { Router, Request, Response, NextFunction } from 'express';
import { CampaignMatcher } from '../services/CampaignMatcher';
import logger from '../../../../shared/utils/logger';

const router = Router();

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, userProfile, context } = req.body;
    if (!userId && !userProfile) {
      return res.status(400).json({ error: 'userId or userProfile is required' });
    }
    const result = await CampaignMatcher.match({ userId, userProfile, context });
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Error in /match');
    next(err);
  }
});

export default router; 