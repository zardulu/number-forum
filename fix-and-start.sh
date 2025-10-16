#!/bin/bash

# Stop and clean everything
echo "📦 Cleaning up old containers..."
docker-compose down -v

# Rebuild with fixes
echo "🏗️  Building containers with fixes..."
docker-compose build --no-cache

# Start services
echo "🚀 Starting services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 15

# Check status
echo ""
echo "📊 Service Status:"
docker-compose ps

echo ""
echo "📝 Backend logs (last 30 lines):"
docker-compose logs --tail=30 backend

echo ""
echo "✅ Setup complete!"
echo ""
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:3001"
echo ""
echo "To view logs: docker-compose logs -f"
echo "To stop: docker-compose down"
