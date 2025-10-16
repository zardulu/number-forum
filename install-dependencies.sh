#!/bin/bash

echo "📦 Installing dependencies for Calculation Social Network..."
echo ""

# Install backend dependencies
echo "🔧 Installing backend dependencies..."
cd backend
npm install
echo "✅ Backend dependencies installed"
echo ""

# Install frontend dependencies
echo "🎨 Installing frontend dependencies..."
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"
echo ""

cd ..

echo "✅ All dependencies installed!"
echo ""
echo "Next steps:"
echo "  1. Run: ./fix-and-start.sh"
echo "  2. Or: docker-compose up --build"
echo ""
