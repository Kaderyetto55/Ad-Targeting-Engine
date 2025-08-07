import logger from '../utils/logger';
import { UserProfile } from '../types';
import axios from 'axios';

const TARGETING_ENGINE_URL = process.env.TARGETING_ENGINE_URL || 'http://localhost:4002';

interface MatchRequest {
  userProfile?: UserProfile;
  context?: Record<string, any>;
}

export class TargetingEngineClient {
  static async match({ userProfile, context }: MatchRequest) {
    try {
      const res = await axios.post(`${TARGETING_ENGINE_URL}/match`, { userProfile, context });
      return res.data;
    } catch (err) {
      logger.error({ err }, 'Failed to call targeting engine');
      throw err;
    }
  }
} 