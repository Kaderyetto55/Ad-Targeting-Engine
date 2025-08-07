import express from 'express';
import logger from '../../../shared/utils/logger';
import healthRouter from './routes/health';
import errorHandler from './middleware/errorHandler';
import { startUserEventConsumer } from './events/consumer';

const app = express();

app.use(express.json());

// Health check endpoint
app.use('/health', healthRouter);

// Example root route
app.get('/', (_req, res) => {
  res.json({ message: 'User Profile Service is running.' });
});

// Error handling middleware (should be last)
app.use(errorHandler);

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  logger.info(`User Profile Service listening on port ${PORT}`);
  // Start the Redis Stream consumer in the background
  startUserEventConsumer().catch((err) => {
    logger.error({ err }, 'Failed to start user event consumer');
  });
}); 