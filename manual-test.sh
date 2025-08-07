#!/bin/bash

echo "🧪 Manual Test for Ad Targeting Engine"
echo "======================================"

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        echo "❌ Port $port is already in use"
        return 1
    else
        echo "✅ Port $port is available"
        return 0
    fi
}

# Check if required ports are available
echo "🔍 Checking port availability..."
check_port 3000 || exit 1
check_port 4000 || exit 1
check_port 4001 || exit 1
check_port 4002 || exit 1
check_port 6379 || exit 1
check_port 5432 || exit 1

echo ""
echo "🚀 Starting services manually..."

# Start Redis
echo "📦 Starting Redis..."
redis-server --daemonize yes --appendonly yes
sleep 2

# Start PostgreSQL
echo "📦 Starting PostgreSQL..."
pg_ctl -D /usr/local/var/postgres start 2>/dev/null || echo "PostgreSQL might already be running"

# Install dependencies for API Gateway
echo "📦 Installing API Gateway dependencies..."
cd services/api-gateway
pnpm install

# Start API Gateway
echo "🚀 Starting API Gateway..."
pnpm run dev &
API_GATEWAY_PID=$!
cd ../..

# Wait for API Gateway to be ready
echo "⏳ Waiting for API Gateway..."
sleep 5

# Test the API endpoint
echo "🧪 Testing API endpoint..."
TEST_RESPONSE=$(curl -s -X POST http://localhost:3000/test-event \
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
  }')

if echo "$TEST_RESPONSE" | grep -q "success.*true"; then
    echo "✅ Test event sent successfully!"
    echo "📊 Response: $TEST_RESPONSE"
else
    echo "❌ Failed to send test event"
    echo "📊 Response: $TEST_RESPONSE"
fi

echo ""
echo "🎉 Manual test completed!"
echo ""
echo "📋 Next steps:"
echo "   1. Open http://localhost:5173 in your browser"
echo "   2. Click the 'Send Test Event' button on the dashboard"
echo "   3. Watch the event appear in the live events feed"
echo ""
echo "🔧 To stop services:"
echo "   kill $API_GATEWAY_PID"
echo "   redis-cli shutdown"
echo "   pg_ctl -D /usr/local/var/postgres stop" 