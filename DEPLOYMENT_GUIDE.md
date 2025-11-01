# Food Delivery App - Deployment & Operations Guide

## 📋 Table of Contents
1. [System Requirements](#system-requirements)
2. [Environment Setup](#environment-setup)
3. [Installation & Configuration](#installation--configuration)
4. [Application Deployment](#application-deployment)
5. [Testing & Validation](#testing--validation)
6. [Production Deployment](#production-deployment)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting](#troubleshooting)

## 🖥 System Requirements

### Development Environment
- **Operating System**: macOS 10.15+, Ubuntu 18.04+, Windows 10+
- **Node.js**: v16.0.0 or higher
- **npm**: v8.0.0 or higher
- **MongoDB**: v5.0 or higher
- **Memory**: 8GB RAM minimum, 16GB recommended
- **Storage**: 10GB free space

### Mobile Development (Optional)
- **Xcode**: 12.0+ (iOS development - macOS only)
- **Android Studio**: 4.0+ (Android development)
- **Java Development Kit**: JDK 11+
- **React Native CLI**: Latest version

## 🔧 Environment Setup

### Automated Setup
```bash
# Clone repository
git clone <repository-url>
cd food-delivery-app

# Run automated setup
chmod +x setup.sh
./setup.sh
```

### Manual Setup

#### 1. Database Configuration
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb/brew/mongodb-community

# Verify MongoDB is running
mongosh --eval "db.adminCommand('ismaster')"
```

#### 2. Backend Configuration
```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your configuration:
# PORT=5002
# MONGODB_URI=mongodb://localhost:27017/fooddelivery
# JWT_SECRET=your_secure_jwt_secret_here
```

#### 3. Frontend Configuration
```bash
cd frontend

# Install dependencies
npm install

# Configure API endpoint (if different from default)
# Update proxy in package.json if needed
```

#### 4. Mobile Configuration (Optional)
```bash
cd mobile

# Install dependencies
npm install
npm install expo

# Install Expo CLI globally
npm install -g @expo/cli

# For React Native CLI (alternative)
npm install -g @react-native-community/cli
```

## 🚀 Application Deployment

### Development Environment

#### Method 1: Single Command Deployment
```bash
# From project root
npm start
```

#### Method 2: Individual Service Deployment
```bash
# Terminal 1 - Backend API
cd backend
npm start

# Terminal 2 - Frontend Web App
cd frontend
npm start

# Terminal 3 - Mobile App (optional)
cd mobile
npx expo start
```

#### Method 3: Using Process Manager
```bash
# Install PM2 globally
npm install -g pm2

# Start all services
pm2 start ecosystem.config.js
```

### Service Endpoints
- **Frontend Web App**: http://localhost:3000
- **Backend API**: http://localhost:5002
- **API Documentation**: http://localhost:5002/api-docs (if implemented)
- **Mobile App**: Expo DevTools interface

## 🧪 Testing & Validation

### Automated Testing
```bash
# Run API tests
npm test

# Run integration tests
node test-app.js
```

### Manual Testing Checklist

#### Backend API Testing
```bash
# Test user registration
curl -X POST http://localhost:5002/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","phone":"1234567890","role":"customer"}'

# Test user login
curl -X POST http://localhost:5002/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test restaurant listing
curl -X GET http://localhost:5002/api/restaurants
```

#### Frontend Testing
1. Navigate to http://localhost:3000
2. Test user registration/login flow
3. Browse restaurants and menus
4. Add items to cart
5. Place test orders
6. Verify order tracking

#### Mobile Testing
1. Start Expo: `cd mobile && npx expo start`
2. Install Expo Go app on mobile device
3. Scan QR code to load app
4. Test all mobile functionality

### Performance Testing
```bash
# Install Apache Bench
brew install httpie

# Test API performance
ab -n 1000 -c 10 http://localhost:5002/api/restaurants

# Monitor resource usage
top -pid $(pgrep node)
```

## 🌐 Production Deployment

### Backend Deployment Options

#### Option 1: Heroku
```bash
# Install Heroku CLI
brew install heroku/brew/heroku

# Login and create app
heroku login
heroku create food-delivery-api

# Configure environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=<your-mongodb-atlas-uri>
heroku config:set JWT_SECRET=<your-production-jwt-secret>

# Deploy
git subtree push --prefix backend heroku main
```

#### Option 2: AWS EC2
```bash
# Launch EC2 instance (Ubuntu 20.04)
# SSH into instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js and MongoDB
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo apt-get install -y mongodb

# Deploy application
git clone <your-repo>
cd food-delivery-app/backend
npm install --production
npm start
```

#### Option 3: Docker Deployment
```dockerfile
# Create Dockerfile in backend/
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5002
CMD ["npm", "start"]
```

```bash
# Build and run
docker build -t food-delivery-api .
docker run -p 5002:5002 -e MONGODB_URI=<uri> food-delivery-api
```

### Frontend Deployment Options

#### Option 1: Netlify
```bash
# Build production version
cd frontend
npm run build

# Deploy to Netlify (drag & drop build folder)
# Or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

#### Option 2: Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel --prod
```

#### Option 3: AWS S3 + CloudFront
```bash
# Build and sync to S3
npm run build
aws s3 sync build/ s3://your-bucket-name --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Mobile App Deployment

#### iOS App Store
```bash
# Build for iOS
cd mobile
npx expo build:ios

# Submit to App Store Connect
npx expo upload:ios
```

#### Google Play Store
```bash
# Build for Android
npx expo build:android

# Submit to Google Play Console
npx expo upload:android
```

## 📊 Monitoring & Maintenance

### Application Monitoring
```bash
# Install monitoring tools
npm install -g pm2
pm2 install pm2-logrotate

# Monitor processes
pm2 monit

# View logs
pm2 logs
```

### Database Monitoring
```bash
# MongoDB status
mongosh --eval "db.serverStatus()"

# Database size
mongosh --eval "db.stats()"

# Active connections
mongosh --eval "db.serverStatus().connections"
```

### Performance Metrics
- **Response Time**: < 200ms for API calls
- **Uptime**: 99.9% availability target
- **Database Queries**: < 100ms average
- **Memory Usage**: < 80% of available RAM
- **CPU Usage**: < 70% average load

### Backup Strategy
```bash
# Database backup
mongodump --db fooddelivery --out /backup/$(date +%Y%m%d)

# Automated backup script
#!/bin/bash
BACKUP_DIR="/backup/$(date +%Y%m%d)"
mkdir -p $BACKUP_DIR
mongodump --db fooddelivery --out $BACKUP_DIR
tar -czf $BACKUP_DIR.tar.gz $BACKUP_DIR
rm -rf $BACKUP_DIR
```

## 🔍 Troubleshooting

### Common Issues

#### MongoDB Connection Issues
```bash
# Check MongoDB status
brew services list | grep mongodb

# Restart MongoDB
brew services restart mongodb/brew/mongodb-community

# Check logs
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

#### Port Conflicts
```bash
# Find process using port
lsof -i :5002

# Kill process
kill -9 <PID>

# Use different port
export PORT=5003
```

#### Memory Issues
```bash
# Check memory usage
free -h

# Clear Node.js cache
npm cache clean --force

# Restart services
pm2 restart all
```

#### Build Failures
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version
npm --version
```

### Log Analysis
```bash
# Backend logs
tail -f backend/logs/app.log

# Frontend build logs
npm run build 2>&1 | tee build.log

# System logs
tail -f /var/log/syslog
```

### Health Checks
```bash
# API health check
curl http://localhost:5002/health

# Database connectivity
mongosh --eval "db.adminCommand('ping')"

# Service status
pm2 status
```

## 📈 Scaling Considerations

### Horizontal Scaling
- Load balancer configuration (Nginx, HAProxy)
- Database replication and sharding
- CDN integration for static assets
- Microservices architecture migration

### Vertical Scaling
- Server resource optimization
- Database indexing strategies
- Caching implementation (Redis)
- Code optimization and profiling

### Security Hardening
- SSL/TLS certificate installation
- API rate limiting implementation
- Input validation and sanitization
- Security headers configuration
- Regular dependency updates

This deployment guide provides comprehensive instructions for setting up, deploying, and maintaining the Food Delivery application in various environments from development to production.