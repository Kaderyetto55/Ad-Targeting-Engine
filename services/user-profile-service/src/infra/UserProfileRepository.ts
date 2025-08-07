import pool from './postgres';
import redis from './redis';
import { UserProfile } from '../../../../shared/types';

const REDIS_PROFILE_PREFIX = 'user_profile:';

export class UserProfileRepository {
  static async getUserProfile(userId: string): Promise<UserProfile | null> {
    // Try Redis cache first
    const cached = await redis.get(REDIS_PROFILE_PREFIX + userId);
    if (cached) {
      return JSON.parse(cached) as UserProfile;
    }
    // Fallback to Postgres
    const res = await pool.query('SELECT profile_data FROM user_profiles WHERE user_id = $1', [userId]);
    if (res.rows.length > 0) {
      const profile = res.rows[0].profile_data as UserProfile;
      // Cache in Redis
      await redis.set(REDIS_PROFILE_PREFIX + userId, JSON.stringify(profile), 'EX', 3600);
      return profile;
    }
    return null;
  }

  static async saveUserProfile(profile: UserProfile): Promise<void> {
    // Save to Postgres (upsert)
    await pool.query(
      `INSERT INTO user_profiles (user_id, profile_data, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (user_id) DO UPDATE SET profile_data = $2, updated_at = NOW()`,
      [profile.userId, profile]
    );
    // Cache in Redis
    await redis.set(REDIS_PROFILE_PREFIX + profile.userId, JSON.stringify(profile), 'EX', 3600);
  }
} 