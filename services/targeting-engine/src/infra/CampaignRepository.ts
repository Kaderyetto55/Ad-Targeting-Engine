import Redis from 'ioredis';
import { Pool } from 'pg';
import { AdCampaign } from '../../../../shared/types';
import logger from '../../../../shared/utils/logger';

const REDIS_CAMPAIGNS_KEY = 'active_campaigns';

const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
});

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
  user: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  database: process.env.POSTGRES_DB || 'ad_targeting',
});

export class CampaignRepository {
  static async getActiveCampaigns(): Promise<AdCampaign[]> {
    // Try Redis cache first
    try {
      const cached = await redis.get(REDIS_CAMPAIGNS_KEY);
      if (cached) {
        return JSON.parse(cached) as AdCampaign[];
      }
    } catch (err) {
      logger.warn({ err }, 'Redis unavailable, falling back to Postgres');
    }
    // Fallback to Postgres
    const res = await pool.query('SELECT * FROM campaigns WHERE status = $1', ['active']);
    const campaigns: AdCampaign[] = res.rows.map((row) => row.targeting_criteria ? {
      ...row,
      targeting: row.targeting_criteria,
    } : row);
    // Cache in Redis
    try {
      await redis.set(REDIS_CAMPAIGNS_KEY, JSON.stringify(campaigns), 'EX', 60);
    } catch (err) {
      logger.warn({ err }, 'Failed to cache campaigns in Redis');
    }
    return campaigns;
  }
} 