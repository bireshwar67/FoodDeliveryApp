#!/bin/bash

echo "🍕 Starting Food Delivery App..."
echo "================================"

# Function to kill processes on exit
cleanup() {
    echo "🛑 Shutting down services..."
    kill $(jobs -p) 2>/dev/null
    exit
}

# Set up cleanup on script exit
trap cleanup SIGINT SIGTERM EXIT

# Start Backend
echo "🔧 Starting Backend Server..."
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 5

# Start Frontend
echo "🎨 Starting Frontend..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "🎉 All services started!"
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend API: http://localhost:5002"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for all background processes
wait