import express from 'express';
import cors from 'cors';
import logger from './utils/logger';
import healthRouter from './routes/health';
import targetRouter from './routes/target';
import testEventRouter from './routes/test-event';
import errorHandler from './middleware/errorHandler';
import { apiRateLimiter } from './middleware/rateLimiter';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(apiRateLimiter);

// Routes
app.use('/health', healthRouter);
app.use('/target', targetRouter);
app.use('/test-event', testEventRouter);

// Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`API Gateway listening on port ${PORT}`);
}); 