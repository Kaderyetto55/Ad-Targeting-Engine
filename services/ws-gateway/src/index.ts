import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { createRedisSubscriber } from './events/redis';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'ws-gateway' });
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Redis Pub/Sub: forward user_events to all clients
const redisSubscriber = createRedisSubscriber();
redisSubscriber.subscribe('user_events', (err, count) => {
  if (err) {
    console.error('Failed to subscribe to user_events:', err);
  } else {
    console.log(`Subscribed to user_events (${count} channels)`);
  }
});
redisSubscriber.on('message', (channel, message) => {
  if (channel === 'user_events') {
    try {
      const event = JSON.parse(message);
      io.emit('user_event', event);
    } catch (err) {
      console.error('Failed to parse user event:', err);
    }
  }
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`WS Gateway listening on port ${PORT}`);
});
