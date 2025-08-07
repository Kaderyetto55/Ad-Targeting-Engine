// logger.ts
import pino from 'pino';

// Use pino-pretty only in development, but avoid static import to prevent type errors
const isDev = process.env.NODE_ENV !== 'production';

const logger = isDev
  ? pino({
      level: process.env.LOG_LEVEL || 'info',
      transport: {
        target: 'pino-pretty',
        options: { colorize: true },
      },
    })
  : pino({
      level: process.env.LOG_LEVEL || 'info',
    });

export default logger; 