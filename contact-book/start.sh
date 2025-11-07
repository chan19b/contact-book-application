#!/bin/bash

# Contact Book - Quick Start Script

echo "🚀 Contact Book - Starting Development Environment"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Check if .env exists in server
if [ ! -f "server/.env" ]; then
    echo "⚠️  server/.env not found. Creating from example..."
    cp server/.env.example server/.env
    echo "📝 Please edit server/.env with your MongoDB connection string"
    echo ""
fi

# Install dependencies if needed
if [ ! -d "server/node_modules" ]; then
    echo "📦 Installing server dependencies..."
    cd server
    npm install
    cd ..
    echo ""
fi

if [ ! -d "client/node_modules" ]; then
    echo "📦 Installing client dependencies..."
    cd client
    npm install
    cd ..
    echo ""
fi

# Start servers
echo "🎯 Starting servers..."
echo ""
echo "Backend will run on: http://localhost:3000"
echo "Frontend will run on: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both servers in parallel
(cd server && npm run start:dev) &
SERVER_PID=$!

sleep 3

(cd client && npm run dev) &
CLIENT_PID=$!

# Handle cleanup on exit
trap "kill $SERVER_PID $CLIENT_PID 2>/dev/null" EXIT

# Wait for both processes
wait
