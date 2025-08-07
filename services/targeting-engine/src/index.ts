import express from 'express';
import logger from '../../../../shared/utils/logger';
import healthRouter from './routes/health';
import matchRouter from './routes/match';
import errorHandler from './middleware/errorHandler';

const app = express();
app.use(express.json());

app.use('/health', healthRouter);
app.use('/match', matchRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Targeting Engine is running.' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  logger.info(`Targeting Engine listening on port ${PORT}`);
}); 