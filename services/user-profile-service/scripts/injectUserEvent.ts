import Redis from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
});

const event = {
  userId: 'test-user',
  sessionId: 'sess-1',
  eventType: 'stream_view',
  streamMetadata: {
    category: 'FPS',
    gameTitle: 'Valorant',
    streamerId: 'streamer-1',
    viewerCount: 1000,
  },
  timestamp: Date.now(),
  geoLocation: 'US',
  deviceInfo: { type: 'desktop', os: 'Windows' },
};

async function main() {
  await redis.xadd(
    'user_events',
    '*',
    ...Object.entries(event).flatMap(([key, value]) => [key, JSON.stringify(value)])
  );
  console.log('Injected test user event:', event);
  process.exit(0);
}

main(); 