#!/bin/bash

echo "🚀 Starting Ad Targeting Engine Test Pipeline"
echo "=============================================="

# Function to check if a service is running
check_service() {
    local service_name=$1
    local port=$2
    local max_attempts=30
    local attempt=1
    
    echo "⏳ Waiting for $service_name to be ready on port $port..."
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s "http://localhost:$port/health" > /dev/null 2>&1; then
            echo "✅ $service_name is ready!"
            return 0
        fi
        
        echo "   Attempt $attempt/$max_attempts..."
        sleep 2
        attempt=$((attempt + 1))
    done
    
    echo "❌ $service_name failed to start after $max_attempts attempts"
    return 1
}

# Start services using docker-compose
echo "📦 Starting backend services..."
docker-compose -f docker-compose.test.yml up -d

# Wait for services to be ready
echo ""
echo "⏳ Waiting for services to be ready..."

check_service "API Gateway" 3000 || exit 1
check_service "User Profile Service" 4001 || exit 1
check_service "WS Gateway" 4000 || exit 1
check_service "Targeting Engine" 4002 || exit 1

echo ""
echo "✅ All backend services are ready!"
echo ""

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
    exit 1
fi

echo ""
echo "🎉 Test pipeline completed successfully!"
echo ""
echo "📋 Next steps:"
echo "   1. Open http://localhost:5173 in your browser"
echo "   2. Click the 'Send Test Event' button on the dashboard"
echo "   3. Watch the event appear in the live events feed"
echo ""
echo "🔧 To stop services: docker-compose -f docker-compose.test.yml down" 