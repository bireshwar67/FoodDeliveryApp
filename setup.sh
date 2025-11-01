#!/bin/bash

echo "🍕 Food Delivery App Setup Script"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js is installed: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm is installed: $(npm --version)"

# Check and install MongoDB
echo ""
echo "🗄️ Setting up MongoDB..."
if ! command -v mongod &> /dev/null; then
    echo "📦 Installing MongoDB..."
    brew tap mongodb/brew
    brew install mongodb-community
else
    echo "✅ MongoDB is already installed"
fi

# Start MongoDB service
echo "🚀 Starting MongoDB service..."
brew services start mongodb/brew/mongodb-community
echo "✅ MongoDB service started"

# Setup Backend
echo ""
echo "🔧 Setting up Backend..."
cd backend
npm install
echo "✅ Backend dependencies installed"

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    cp .env .env.example 2>/dev/null || echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/fooddelivery
JWT_SECRET=your_jwt_secret_key_here_$(openssl rand -hex 32)
STRIPE_SECRET_KEY=your_stripe_secret_key_here" > .env
    echo "✅ Backend .env file created"
fi

cd ..

# Setup Frontend
echo ""
echo "🔧 Setting up Frontend..."
cd frontend
npm install
echo "✅ Frontend dependencies installed"
cd ..

# Setup Mobile (optional)
echo ""
read -p "Do you want to setup the mobile app? (y/n): " setup_mobile
if [ "$setup_mobile" = "y" ] || [ "$setup_mobile" = "Y" ]; then
    echo "🔧 Setting up Mobile App..."
    cd mobile
    npm install
    npm install expo
    npm install -g @expo/cli
    echo "✅ Mobile app dependencies installed"
    echo "✅ Expo CLI installed"
    
    if [[ "$OSTYPE" == "darwin"* ]]; then
        echo "📱 For iOS development, run: cd mobile/ios && pod install"
    fi
    
    cd ..
fi

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "To start the application:"
echo "1. MongoDB is already running ✅"
echo "2. Backend: cd backend && npm run dev"
echo "3. Frontend: cd frontend && npm start"
echo "   OR use: npm start (from root directory)"
if [ "$setup_mobile" = "y" ] || [ "$setup_mobile" = "Y" ]; then
    echo "4. Mobile: cd mobile && npm run android (or npm run ios)"
fi
echo ""
echo "📚 Check README.md for detailed instructions"