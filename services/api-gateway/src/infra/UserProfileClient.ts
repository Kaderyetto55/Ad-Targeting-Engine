import logger from '../utils/logger';
import { UserProfile } from '../types';
import axios from 'axios';

const USER_PROFILE_SERVICE_URL = process.env.USER_PROFILE_SERVICE_URL || 'http://localhost:4001';

export class UserProfileClient {
  static async getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
      const res = await axios.get(`${USER_PROFILE_SERVICE_URL}/profile/${userId}`);
      return res.data;
    } catch (err) {
      logger.error({ err }, 'Failed to get user profile');
      return null;
    }
  }
} 