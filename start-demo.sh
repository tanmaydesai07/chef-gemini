#!/bin/bash

# Chef Gemini + Blinkit Integration Startup Script

echo "🚀 Starting Chef Gemini Hackathon Demo..."
echo ""

# Check if both directories exist
if [ ! -d "frontend/chef-gemini-mobile-app" ]; then
    echo "❌ Error: Chef Gemini app directory not found"
    exit 1
fi

if [ ! -d "Blinkit-Clone/frontend" ]; then
    echo "❌ Error: Blinkit Clone directory not found"
    exit 1
fi

# Function to check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm is not installed"
    exit 1
fi

echo "📦 Installing dependencies..."
echo ""

# Install Chef Gemini dependencies
echo "Installing Chef Gemini dependencies..."
cd frontend/chef-gemini-mobile-app
npm install
cd ../..

# Install Blinkit dependencies
echo "Installing Blinkit Clone dependencies..."
cd Blinkit-Clone/frontend
npm install
cd ../..

echo ""
echo "✅ Dependencies installed!"
echo ""
echo "🎯 Starting both applications..."
echo ""
echo "📱 Chef Gemini will run on: http://localhost:3000"
echo "🛒 Blinkit Clone will run on: http://localhost:5174"
echo ""
echo "⚠️  Make sure you have set GEMINI_API_KEY in frontend/chef-gemini-mobile-app/.env.local"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both apps in parallel
cd frontend/chef-gemini-mobile-app
npm run dev &
PID1=$!

cd ../../Blinkit-Clone/frontend
npm run dev &
PID2=$!

# Wait for both processes
wait $PID1 $PID2
