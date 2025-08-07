# Ad Targeting Engine - Complete Project Documentation

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Service Components](#service-components)
5. [Data Flow](#data-flow)
6. [Frontend Application](#frontend-application)
7. [Backend Services](#backend-services)
8. [Database Design](#database-design)
9. [API Endpoints](#api-endpoints)
10. [Real-time Features](#real-time-features)
11. [Deployment & Infrastructure](#deployment--infrastructure)
12. [Testing & Monitoring](#testing--monitoring)
13. [Development Setup](#development-setup)
14. [Usage Examples](#usage-examples)

## 🎯 Project Overview

The **Ad Targeting Engine** is a real-time advertising platform designed for streaming platforms and gaming content. It processes user events, builds dynamic user profiles, and matches users with relevant ad campaigns in real-time. The system is built as a microservices architecture with event-driven communication and real-time WebSocket updates.

### Key Features

- **Real-time Event Processing**: Processes user events (stream views, ad clicks, follows, chat messages) in real-time
- **Dynamic User Profiling**: Builds and maintains user interest profiles based on behavior
- **Intelligent Ad Targeting**: Matches users with relevant ad campaigns using multiple criteria
- **Live Dashboard**: Real-time visualization of events and system health
- **Scalable Architecture**: Microservices design with Redis for event streaming
- **WebSocket Integration**: Real-time updates to frontend applications

## 🏗️ System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Frontend     │    │   API Gateway   │    │ User Profile    │
│   (React/TS)    │◄──►│   (Express)     │◄──►│   Service       │
│   Port: 5173    │    │   Port: 3000    │    │   Port: 4001    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       ▼                       ▼
         │              ┌─────────────────┐    ┌─────────────────┐
         │              │     Redis       │    │   PostgreSQL    │
         │              │   (Streams)     │    │   (Profiles)    │
         │              │   Port: 6379    │    │   Port: 5432    │
         └──────────────►└─────────────────┘    └─────────────────┘
                        │
                        ▼
              ┌─────────────────┐    ┌─────────────────┐
              │   WS Gateway    │    │  Targeting      │
              │  (Socket.io)    │    │   Engine        │
              │   Port: 4010    │    │   Port: 4002    │
              └─────────────────┘    └─────────────────┘
```

### Architecture Principles

- **Event-Driven**: Uses Redis Streams for reliable event processing
- **Microservices**: Each service has a single responsibility
- **Real-time**: WebSocket connections for live updates
- **Scalable**: Services can be scaled independently
- **Fault-Tolerant**: Health checks and error handling throughout

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **Socket.io Client** for real-time updates
- **Vite** for build tooling
- **pnpm** for package management

### Backend Services
- **Node.js** with TypeScript
- **Express.js** for HTTP servers
- **Socket.io** for WebSocket connections
- **Redis** for event streaming and caching
- **PostgreSQL** for persistent data storage

### Infrastructure
- **Docker** for containerization
- **Docker Compose** for orchestration
- **pnpm Workspaces** for monorepo management

## 🔧 Service Components

### 1. Frontend Application (`frontend/`)

A React-based dashboard providing real-time visualization of the ad targeting system.

**Key Components:**
- `App.tsx`: Main application with routing and theme management
- `LiveEventChart.tsx`: Real-time event visualization
- `LiveEventsFeed.tsx`: Live event stream display
- `EventFeedFilter.tsx`: Event filtering controls
- `TestEventButton.tsx`: Manual event testing
- `Sidebar.tsx`: Navigation component

**Pages:**
- **Dashboard**: Main real-time monitoring view
- **Campaigns**: Ad campaign management
- **Analytics**: Performance analytics
- **System Health**: Service monitoring

### 2. API Gateway (`services/api-gateway/`)

The main entry point for external API requests, handling routing and orchestration.

**Key Features:**
- Request validation and rate limiting
- Service orchestration
- Error handling and logging
- CORS configuration

**Routes:**
- `/health`: Service health checks
- `/target`: Ad targeting requests
- `/test-event`: Event injection for testing

### 3. User Profile Service (`services/user-profile-service/`)

Processes user events and maintains dynamic user profiles.

**Key Features:**
- Real-time event processing via Redis Streams
- Dynamic user profile building
- Interest scoring and decay algorithms
- Behavior pattern analysis

**Event Types Handled:**
- `stream_view`: User watching streams
- `ad_click`: User clicking ads
- `channel_follow`: User following channels
- `chat_message`: User sending chat messages

### 4. Targeting Engine (`services/targeting-engine/`)

Matches user profiles with relevant ad campaigns.

**Key Features:**
- Multi-criteria campaign matching
- Scoring algorithms
- Budget management
- Real-time campaign selection

**Targeting Criteria:**
- Demographics (age, location, language)
- Interests (gaming, categories, streamers)
- Geographic targeting
- Device type targeting
- Time-based scheduling

### 5. WebSocket Gateway (`services/ws-gateway/`)

Provides real-time communication between backend services and frontend.

**Key Features:**
- WebSocket connection management
- Event broadcasting
- Client state management
- Real-time updates

### 6. Shared Components (`shared/`)

Common utilities and types used across services.

**Components:**
- `types/index.ts`: Shared TypeScript interfaces
- `utils/logger.ts`: Logging utilities
- `utils/errors.ts`: Error handling utilities

## 🔄 Data Flow

### 1. Event Processing Pipeline

```
User Action → Frontend → API Gateway → Redis Stream → User Profile Service → Database
     ↓
WebSocket Gateway → Frontend (Real-time Update)
```

### 2. Ad Targeting Pipeline

```
User Profile → Targeting Engine → Campaign Matching → API Gateway → Frontend
```

### 3. Real-time Updates

```
User Profile Service → Redis → WebSocket Gateway → Frontend
```

## 📊 Data Models

### UserEvent Interface
```typescript
interface UserEvent {
  userId: string;
  sessionId: string;
  eventType: 'stream_view' | 'ad_click' | 'channel_follow' | 'chat_message';
  streamMetadata: {
    category: string;
    gameTitle?: string;
    streamerId: string;
    viewerCount: number;
  };
  timestamp: number;
  geoLocation: string;
  deviceInfo: {
    type: 'mobile' | 'desktop' | 'tv';
    os: string;
    browser?: string;
  };
}
```

### UserProfile Interface
```typescript
interface UserProfile {
  userId: string;
  interests: {
    gaming: Record<string, number>;
    categories: Record<string, number>;
    streamers: Record<string, number>;
  };
  demographics: {
    ageRange?: string;
    location: string;
    language: string;
    timezone: string;
  };
  behaviorPatterns: {
    activeHours: number[];
    sessionDuration: number;
    engagementRate: number;
  };
  segments: string[];
  lastActivity: number;
  adHistory: AdInteraction[];
}
```

### AdCampaign Interface
```typescript
interface AdCampaign {
  id: string;
  name: string;
  advertiser: string;
  creative: {
    imageUrl: string;
    videoUrl?: string;
    ctaText: string;
    landingPageUrl: string;
  };
  targeting: {
    demographics: TargetingCriteria;
    interests: string[];
    geoLocations: string[];
    deviceTypes: DeviceType[];
    timeScheduling: TimeSlot[];
  };
  budget: {
    daily: number;
    total: number;
    bidAmount: number;
  };
  performance: CampaignMetrics;
  status: 'active' | 'paused' | 'completed';
}
```

## 🚀 Development Setup

### Prerequisites
- Node.js 18+
- Docker and Docker Compose
- pnpm package manager

### Quick Start

1. **Clone and Install Dependencies**
```bash
git clone <repository>
cd ad-targeting-engine
pnpm install
```

2. **Start Backend Services**
```bash
docker-compose up -d
```

3. **Start Frontend**
```bash
cd frontend
pnpm run dev
```

4. **Access the Application**
- Frontend: http://localhost:5173
- API Gateway: http://localhost:3000
- User Profile Service: http://localhost:4001
- WebSocket Gateway: http://localhost:4010
- Targeting Engine: http://localhost:4002

### Service Ports

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 5173 | React development server |
| API Gateway | 3000 | REST API endpoints |
| User Profile Service | 4001 | User profile processing |
| WebSocket Gateway | 4010 | WebSocket server |
| Targeting Engine | 4002 | Ad targeting logic |
| Redis | 6379 | Message broker |
| PostgreSQL | 5432 | User profiles database |

## 🧪 Testing

### Automated Testing
```bash
# Run the complete test pipeline
./test-pipeline.sh
```

### Manual Testing
1. Open the frontend dashboard
2. Click "Send Test Event" button
3. Watch the event appear in the live feed
4. Monitor service logs for processing

### Test Event Structure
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

## 📈 Monitoring & Health Checks

### Service Health Endpoints
- API Gateway: `GET /health`
- User Profile Service: `GET /health`
- WebSocket Gateway: `GET /health`
- Targeting Engine: `GET /health`

### Logging
All services use structured logging with Pino:
```bash
# View all service logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f user-profile-service
```

### Redis Monitoring
```bash
# Connect to Redis CLI
docker exec -it ad_redis redis-cli

# Monitor streams
XREAD COUNT 10 STREAMS user_events 0
```

## 🔧 Configuration

### Environment Variables

**API Gateway**
- `PORT`: Service port (default: 3000)
- `REDIS_HOST`: Redis host
- `REDIS_PORT`: Redis port

**User Profile Service**
- `PORT`: Service port (default: 4001)
- `POSTGRES_HOST`: PostgreSQL host
- `POSTGRES_PORT`: PostgreSQL port
- `POSTGRES_USER`: Database user
- `POSTGRES_PASSWORD`: Database password
- `POSTGRES_DB`: Database name
- `REDIS_HOST`: Redis host
- `REDIS_PORT`: Redis port

**WebSocket Gateway**
- `PORT`: Service port (default: 4010)
- `REDIS_HOST`: Redis host
- `REDIS_PORT`: Redis port

**Targeting Engine**
- `PORT`: Service port (default: 4002)

## 🚀 Deployment

### Docker Compose Deployment
```bash
# Production deployment
docker-compose -f docker-compose.yml up -d

# Test deployment
docker-compose -f docker-compose.test.yml up -d
```

### Environment-Specific Configurations
- `docker-compose.yml`: Production configuration
- `docker-compose.test.yml`: Testing configuration with additional services

## 🔍 Troubleshooting

### Common Issues

1. **Services Not Starting**
   - Check Docker logs: `docker-compose logs`
   - Verify port availability: `lsof -i :3000,4001,4010,6379,5432`
   - Ensure Docker is running

2. **Frontend Not Connecting**
   - Check WebSocket connection in browser console
   - Verify WS Gateway is running: `curl http://localhost:4010/health`
   - Check CORS configuration

3. **Events Not Processing**
   - Check Redis stream: `docker exec -it ad_redis redis-cli XREAD COUNT 5 STREAMS user_events 0`
   - Verify User Profile Service logs
   - Check database connectivity

### Debug Commands
```bash
# Check service health
curl http://localhost:3000/health
curl http://localhost:4001/health
curl http://localhost:4010/health
curl http://localhost:4002/health

# View Redis streams
docker exec -it ad_redis redis-cli XREAD COUNT 10 STREAMS user_events 0

# Check database
docker exec -it ad_postgres psql -U postgres -d ad_targeting -c "SELECT * FROM user_profiles LIMIT 5;"
```

## 🔮 Future Enhancements

### Planned Features
1. **Advanced Analytics**: Real-time performance metrics and A/B testing
2. **Machine Learning**: Predictive user behavior modeling
3. **Campaign Management**: Full CRUD operations for ad campaigns
4. **Multi-tenancy**: Support for multiple advertisers
5. **Advanced Targeting**: Lookalike audiences and retargeting
6. **Performance Optimization**: Caching layers and query optimization
7. **Security**: Authentication, authorization, and data encryption
8. **Monitoring**: Prometheus metrics and Grafana dashboards

### Scalability Improvements
1. **Horizontal Scaling**: Load balancing across service instances
2. **Database Sharding**: Partition user profiles by region/segment
3. **Event Processing**: Apache Kafka for high-throughput event streaming
4. **Caching**: Redis clusters for improved performance
5. **CDN Integration**: Global content delivery for ad creatives

## 📚 Additional Resources

- [TEST_SCENARIO.md](./TEST_SCENARIO.md): Detailed testing guide
- [test-pipeline.sh](./test-pipeline.sh): Automated testing script
- [manual-test.sh](./manual-test.sh): Manual testing utilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Ad Targeting Engine** - Real-time advertising platform for streaming and gaming content. 