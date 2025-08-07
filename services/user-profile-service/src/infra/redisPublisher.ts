import Redis from 'ioredis';

const publisher = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
});

export function publishUserEvent(event: object) {
  publisher.publish('user_events', JSON.stringify(event));
} 