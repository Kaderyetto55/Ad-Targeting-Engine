# Ad Targeting Engine

**A learning project that builds a profile from what a viewer does on a streaming site, then picks the ads that fit.** All data is made up.

## 🎯 Overview

- Takes in viewer events, such as watching a stream or clicking an ad
- Builds a profile of interests that fade over time
- Matches a profile with ad campaigns by age, country, interest, device and hour
- Shows events live on a dashboard

**A safety fix worth knowing about:** ads limited by age or country were shown to anyone whose age or country was *unknown*. It is like a door guard who checks ID, but lets in people who say they have none. A test now covers it, and unknown means no ad.

## 🏗️ Architecture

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

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm
- Redis
- PostgreSQL
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kaderyetto55/Ad-Targeting-Engine.git
   cd Ad-Targeting-Engine
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start services**

   **Option A: Manual Setup**
   ```bash
   # Start Redis
   brew services start redis
   
   # Start PostgreSQL
   brew services start postgresql
   
   # Start API Gateway
   cd services/api-gateway && pnpm run dev
   
   # Start Frontend
   cd frontend && pnpm run dev
   ```

   **Option B: Docker Compose**
   ```bash
   docker-compose -f docker-compose.test.yml up -d
   ```

4. **Test the pipeline**
   - Open http://localhost:5173
   - Click "Send Test Event" button
   - Watch events appear in the live feed

## 📊 Services

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 5173 | React dashboard |
| API Gateway | 3000 | REST API endpoints |
| User Profile Service | 4001 | User profile processing |
| WS Gateway | 4000 | WebSocket server |
| Targeting Engine | 4002 | Ad targeting logic |
| Redis | 6379 | Message broker |
| PostgreSQL | 5432 | User profiles database |

## 🧪 Testing

### Unit tests

```bash
pnpm test
```

Nine tests cover the matching rules and the profile scores. They need no Redis or Postgres.

### Scripts for a running system

`./test-pipeline.sh` and `./manual-test.sh` need every service to be running.

### API Testing
```bash
curl -X POST http://localhost:3000/test-event \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test-user-123",
    "eventType": "stream_view",
    "streamMetadata": {
      "category": "FPS",
      "gameTitle": "Valorant",
      "streamerId": "streamer-1",
      "viewerCount": 1000
    },
    "geoLocation": "US",
    "deviceInfo": {"type": "desktop", "os": "Windows"}
  }'
```

## 📁 Project Structure

```
Ad Targeting Engine/
├── frontend/                 # React dashboard
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── pages/          # Page components
│   │   └── App.tsx         # Main app
├── services/
│   ├── api-gateway/        # REST API service
│   ├── user-profile-service/ # User profile processing
│   ├── ws-gateway/         # WebSocket service
│   └── targeting-engine/   # Ad targeting logic
├── shared/                 # Shared utilities
├── docker-compose.test.yml # Docker configuration
├── test-pipeline.sh        # Test automation
└── README.md              # This file
```

## 🔧 Configuration

### Environment Variables

Create `.env` files in each service directory:

**API Gateway**
```env
REDIS_HOST=localhost
REDIS_PORT=6379
PORT=3000
```

**User Profile Service**
```env
REDIS_HOST=localhost
REDIS_PORT=6379
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=ad_targeting
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
PORT=4001
```

**Frontend**
```env
VITE_API_URL=http://localhost:3000
VITE_WS_URL=http://localhost:4000
```

## Limitations

- The unit tests cover two services. The full system has not been run since these changes.
- `pnpm run build` still fails on type errors in the API gateway and the targeting engine, so the Docker images do not build either. `pnpm run dev` works for the targeting engine.
- Matching needs a full profile in the request. Sending only a `userId` returns an error, because that lookup was never built.
- `init.sql` does not create the `campaigns` table, so campaigns must be placed in Redis or the table added by hand.
- Ad hours ignore the day of the week, and budgets are never checked, so a campaign would never stop.
- There is no login and no consent step. A real system that profiles people needs both.

## 🛠️ Development

### Adding New Event Types

1. Update `UserEvent` interface in types
2. Add processing logic in `UserProfileService`
3. Update frontend event filters

### Adding New Services

1. Create service directory in `services/`
2. Add Docker configuration
3. Update docker-compose files
4. Add health check endpoints

## 📚 Documentation

- [Test Scenario Guide](TEST_SCENARIO.md)
- [Project documentation](PROJECT_DOCUMENTATION.md), the original design. It describes more than was built.

Built by Abdoul Kader Camara
