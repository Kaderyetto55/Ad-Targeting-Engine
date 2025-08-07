# Ad Targeting Engine - Full Test Scenario

This guide will help you run a complete end-to-end test of the Ad Targeting Engine, from backend services to frontend visualization.

## 🎯 What We're Testing

The complete pipeline:
1. **Frontend** → Sends test event via API
2. **API Gateway** → Receives event and injects into Redis stream
3. **User Profile Service** → Consumes event from Redis stream and processes it
4. **WS Gateway** → Publishes processed event to WebSocket clients
5. **Frontend** → Receives real-time event via WebSocket and displays it

## 🚀 Quick Start

### Option 1: Automated Test (Recommended)

```bash
# Run the automated test script
./test-pipeline.sh
```

This script will:
- Start all backend services using Docker Compose
- Wait for services to be ready
- Test the API endpoint
- Provide instructions for frontend testing

### Option 2: Manual Setup

#### 1. Start Backend Services

```bash
# Start all services
docker-compose -f docker-compose.test.yml up -d

# Or start individual services
docker-compose -f docker-compose.test.yml up redis postgres user-profile-service ws-gateway api-gateway targeting-engine -d
```

#### 2. Start Frontend

```bash
cd frontend
pnpm install
pnpm run dev
```

#### 3. Test the Pipeline

1. Open http://localhost:5173 in your browser
2. Navigate to the Dashboard
3. Click the "Send Test Event" button
4. Watch the event appear in the live events feed

## 📊 Service Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Frontend  │    │ API Gateway │    │ User Profile│
│             │◄──►│             │◄──►│   Service   │
│  (React)    │    │  (Express)  │    │  (Express)  │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       │                   │                   │
       │                   ▼                   ▼
       │            ┌─────────────┐    ┌─────────────┐
       │            │    Redis    │    │  PostgreSQL │
       │            │   (Stream)  │    │   (Profiles)│
       └───────────►└─────────────┘    └─────────────┘
                    │
                    ▼
            ┌─────────────┐
            │ WS Gateway  │
            │ (Socket.io) │
            └─────────────┘
```

## 🔧 Service Ports

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 5173 | React development server |
| API Gateway | 3000 | REST API endpoints |
| User Profile Service | 4001 | User profile processing |
| WS Gateway | 4000 | WebSocket server |
| Targeting Engine | 4002 | Ad targeting logic |
| Redis | 6379 | Message broker |
| PostgreSQL | 5432 | User profiles database |

## 🧪 Test Event Structure

When you click "Send Test Event", this event is sent:

```json
{
  "userId": "test-user-1234567890",
  "eventType": "stream_view",
  "streamMetadata": {
    "category": "FPS",
    "gameTitle": "Valorant",
    "streamerId": "streamer-1",
    "viewerCount": 1000
  },
  "geoLocation": "US",
  "deviceInfo": {
    "type": "desktop",
    "os": "Windows"
  }
}
```

## 🔍 Monitoring the Pipeline

### Check Service Health

```bash
# API Gateway
curl http://localhost:3000/health

# User Profile Service
curl http://localhost:4001/health

# WS Gateway
curl http://localhost:4000/health

# Targeting Engine
curl http://localhost:4002/health
```

### View Logs

```bash
# All services
docker-compose -f docker-compose.test.yml logs -f

# Specific service
docker-compose -f docker-compose.test.yml logs -f user-profile-service
```

### Monitor Redis Stream

```bash
# Connect to Redis CLI
docker exec -it ad-targeting-engine-redis-1 redis-cli

# View stream contents
XREAD COUNT 10 STREAMS user_events 0
```

## 🐛 Troubleshooting

### Frontend Not Connecting to WebSocket

1. Check if WS Gateway is running: `curl http://localhost:4000/health`
2. Verify frontend environment variables in browser console
3. Check browser network tab for WebSocket connection

### Test Event Not Appearing

1. Check API Gateway logs: `docker-compose -f docker-compose.test.yml logs api-gateway`
2. Check User Profile Service logs: `docker-compose -f docker-compose.test.yml logs user-profile-service`
3. Verify Redis stream has events: `docker exec -it ad-targeting-engine-redis-1 redis-cli XREAD COUNT 5 STREAMS user_events 0`

### Services Not Starting

1. Check Docker Compose logs: `docker-compose -f docker-compose.test.yml logs`
2. Ensure ports are not in use: `lsof -i :3000,4000,4001,4002,6379,5432`
3. Restart services: `docker-compose -f docker-compose.test.yml restart`

## 🧹 Cleanup

```bash
# Stop all services
docker-compose -f docker-compose.test.yml down

# Remove volumes (will delete data)
docker-compose -f docker-compose.test.yml down -v
```

## 📈 Next Steps

After successful testing, you can:

1. **Add More Event Types**: Modify the test event to include different event types (ad_click, channel_follow, chat_message)
2. **Customize User Profiles**: Add more user data to see how profiles evolve
3. **Scale Services**: Add more instances of services for load testing
4. **Add Analytics**: Implement the analytics page with real data
5. **Add Campaigns**: Create real ad campaigns and targeting rules

## 🎉 Success Criteria

✅ **Test passes when:**
- Frontend loads without errors
- "Send Test Event" button works
- Event appears in live events feed within 5 seconds
- No errors in browser console or service logs
- All services respond to health checks 