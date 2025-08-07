import { Router, Request, Response, NextFunction } from 'express';
import Redis from 'ioredis';
import logger from '../utils/logger';

const router = Router();

const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
});

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, eventType, streamMetadata, geoLocation, deviceInfo } = req.body;
    
    const testEvent = {
      userId: userId || `test-user-${Date.now()}`,
      sessionId: `sess-${Date.now()}`,
      eventType: eventType || 'stream_view',
      streamMetadata: streamMetadata || {
        category: 'FPS',
        gameTitle: 'Valorant',
        streamerId: 'streamer-1',
        viewerCount: 1000,
      },
      timestamp: Date.now(),
      geoLocation: geoLocation || 'US',
      deviceInfo: deviceInfo || { type: 'desktop', os: 'Windows' },
    };

    // Add event to Redis stream
    await redis.xadd(
      'user_events',
      '*',
      ...Object.entries(testEvent).flatMap(([key, value]) => [key, JSON.stringify(value)])
    );

    logger.info({ testEvent }, 'Test event injected into Redis stream');

    res.json({
      success: true,
      message: 'Test event sent successfully! Check the live events feed to see it appear.',
      event: testEvent,
    });
  } catch (err) {
    logger.error({ err }, 'Error in /test-event');
    res.status(500).json({
      success: false,
      message: 'Failed to send test event',
      error: err instanceof Error ? err.message : 'Unknown error',
    });
  }
});

export default router; 