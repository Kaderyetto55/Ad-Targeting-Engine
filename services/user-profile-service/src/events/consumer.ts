import redis from '../infra/redis';
import logger from '../../../../shared/utils/logger';
import { UserProfileService } from '../services/UserProfileService';
import { UserEvent } from '../../../../shared/types';
import { publishUserEvent } from '../infra/redisPublisher';

const STREAM_NAME = 'user_events';
const GROUP_NAME = 'user_profile_consumers';
const CONSUMER_NAME = `consumer_${process.pid}`;

async function createConsumerGroup() {
  try {
    await redis.xgroup('CREATE', STREAM_NAME, GROUP_NAME, '0', 'MKSTREAM');
    logger.info('Created Redis consumer group');
  } catch (err: any) {
    if (err.message && err.message.includes('BUSYGROUP')) {
      logger.info('Consumer group already exists');
    } else {
      logger.error({ err }, 'Failed to create consumer group');
    }
  }
}

export async function startUserEventConsumer() {
  await createConsumerGroup();
  logger.info('Starting user event consumer');
  while (true) {
    try {
      const res = await redis.xreadgroup(
        'GROUP', GROUP_NAME, CONSUMER_NAME,
        'COUNT', 10,
        'BLOCK', 5000,
        'STREAMS', STREAM_NAME, '>'
      );
      if (Array.isArray(res)) {
        for (const [, messages] of res as [string, [string, string[]][]][]) {
          for (const [id, fields] of messages as [string, string[]][]) {
            const event: Partial<UserEvent> = {};
            for (let i = 0; i < fields.length; i += 2) {
              try {
                event[fields[i] as keyof UserEvent] = JSON.parse(fields[i + 1]);
              } catch {
                (event as any)[fields[i]] = fields[i + 1];
              }
            }
            logger.info({ event }, 'Consumed user event from Redis stream');
            if (
              event.userId &&
              event.sessionId &&
              event.eventType &&
              event.streamMetadata &&
              event.timestamp &&
              event.geoLocation &&
              event.deviceInfo !== undefined && typeof event.deviceInfo === 'object'
            ) {
              try {
                const updatedProfile = await UserProfileService.processUserEvent(event as UserEvent);
                logger.info({ updatedProfile }, 'Updated user profile');
                publishUserEvent(event);
              } catch (err) {
                logger.error({ err, event }, 'Failed to process user event');
              }
            } else {
              logger.warn({ event }, 'Skipped event due to missing required fields');
            }
            await (redis.xack as any)(STREAM_NAME, GROUP_NAME, id);
          }
        }
      }
    } catch (err) {
      logger.error({ err }, 'Error consuming user events');
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
} 