import redis from '../infra/redis';
import logger from '../utils/logger';
import { UserEvent } from '../types';

const STREAM_NAME = 'user_events';

export async function publishUserEvent(event: UserEvent): Promise<void> {
  try {
    await redis.xadd(
      STREAM_NAME,
      '*',
      ...Object.entries(event).flatMap(([key, value]) => [key, JSON.stringify(value)])
    );
    logger.info({ event }, 'Published user event to Redis stream');
  } catch (err) {
    logger.error({ err, event }, 'Failed to publish user event');
    throw err;
  }
} 