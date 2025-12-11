#!/bin/bash

echo "🚀 Starting Binance Clone Setup..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if MongoDB is running (optional)
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not found. Make sure MongoDB is running or use Docker Compose:"
    echo "   docker-compose up -d"
fi

# Install backend dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..

# Copy .env.example to .env if it doesn't exist
if [ ! -f backend/.env ]; then
    echo ""
    echo "📝 Creating .env file from .env.example..."
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env"
    echo "   ⚠️  Please update MONGODB_URI if using a different MongoDB instance"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Make sure MongoDB is running:"
echo "      docker-compose up -d"
echo "   2. Start the backend (in one terminal):"
echo "      cd backend && npm run dev"
echo "   3. Start the frontend (in another terminal):"
echo "      cd frontend && npm run dev"
echo "   4. Open http://localhost:3000 in your browser"
echo ""
echo "💡 Or use Docker Compose for MongoDB:"
echo "   docker-compose up -d"
echo ""
