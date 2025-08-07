# Ad Targeting Engine

A real-time advertising targeting system built with microservices architecture, designed for streaming platforms to deliver personalized ads based on user behavior and preferences.

## 🎯 Overview

This project implements a complete ad targeting pipeline that:
- Processes real-time user events from streaming platforms
- Builds and maintains user profiles based on behavior
- Matches users with relevant ad campaigns
- Provides real-time analytics and monitoring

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
   git clone https://github.com/Kaderyetto55/Ad-Tageting-Engine.git
   cd Ad-Tageting-Engine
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

### Automated Test
```bash
./test-pipeline.sh
```

### Manual Test
```bash
./manual-test.sh
```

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

## 📈 Features

- **Real-time Event Processing**: Stream user events through Redis
- **User Profile Building**: Dynamic profile creation based on behavior
- **Ad Targeting**: Intelligent campaign matching
- **Live Dashboard**: Real-time monitoring and analytics
- **WebSocket Integration**: Live updates to frontend
- **Docker Support**: Containerized deployment
- **TypeScript**: Full type safety across services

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
- [API Documentation](docs/api.md)
- [Deployment Guide](docs/deployment.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the test scenarios

---

**Built with ❤️ for real-time advertising targeting**
