# Food Delivery App - Detailed Design Document

## 📋 Table of Contents
1. [System Architecture](#system-architecture)
2. [Technology Stack](#technology-stack)
3. [Database Design](#database-design)
4. [API Design](#api-design)
5. [Frontend Architecture](#frontend-architecture)
6. [Mobile App Architecture](#mobile-app-architecture)
7. [Authentication & Security](#authentication--security)
8. [File Structure](#file-structure)
9. [Usage Guide](#usage-guide)

## 🏗 System Architecture

### High-Level Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Web     │    │  React Native   │    │   Admin Panel   │
│   Frontend      │    │  Mobile App     │    │   (Future)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   REST API      │
                    │  (Node.js +     │
                    │   Express)      │
                    └─────────────────┘
                                 │
                    ┌─────────────────┐
                    │   MongoDB       │
                    │   Database      │
                    └─────────────────┘
```

### Component Interaction Flow
```
User Action → Frontend/Mobile → API Request → Authentication → 
Business Logic → Database → Response → Frontend/Mobile → UI Update
```

## 🛠 Technology Stack

### Backend Technologies

#### **Node.js**
- **Purpose**: Server-side JavaScript runtime
- **Why Used**: 
  - Non-blocking I/O for handling concurrent requests
  - JavaScript everywhere (frontend + backend)
  - Large ecosystem (npm packages)
  - Excellent for real-time applications

#### **Express.js**
- **Purpose**: Web application framework
- **Why Used**:
  - Minimal and flexible
  - Robust routing system
  - Middleware support
  - Easy API development

#### **MongoDB + Mongoose**
- **Purpose**: NoSQL database and ODM
- **Why Used**:
  - Flexible schema for evolving requirements
  - JSON-like documents (natural for JavaScript)
  - Horizontal scaling capabilities
  - Rich query language

#### **JWT (JSON Web Tokens)**
- **Purpose**: Authentication and authorization
- **Why Used**:
  - Stateless authentication
  - Secure token-based system
  - Cross-platform compatibility
  - Scalable for microservices

#### **bcryptjs**
- **Purpose**: Password hashing
- **Why Used**:
  - Industry-standard password security
  - Salt-based hashing
  - Protection against rainbow table attacks

### Frontend Technologies

#### **React 18**
- **Purpose**: User interface library
- **Why Used**:
  - Component-based architecture
  - Virtual DOM for performance
  - Large community and ecosystem
  - Reusable components

#### **Material-UI (MUI)**
- **Purpose**: React component library
- **Why Used**:
  - Pre-built, accessible components
  - Consistent design system
  - Responsive design out-of-the-box
  - Professional appearance

#### **React Router**
- **Purpose**: Client-side routing
- **Why Used**:
  - Single Page Application (SPA) navigation
  - Dynamic routing
  - Browser history management

#### **Axios**
- **Purpose**: HTTP client
- **Why Used**:
  - Promise-based API calls
  - Request/response interceptors
  - Automatic JSON parsing
  - Error handling

### Mobile Technologies

#### **React Native**
- **Purpose**: Cross-platform mobile development
- **Why Used**:
  - Code reuse between iOS and Android
  - Native performance
  - Hot reloading for development
  - Large community support

#### **React Navigation**
- **Purpose**: Navigation library
- **Why Used**:
  - Stack and tab navigation
  - Native navigation feel
  - Customizable transitions

#### **AsyncStorage**
- **Purpose**: Local data persistence
- **Why Used**:
  - Store authentication tokens
  - Offline data caching
  - Simple key-value storage

## 🗄 Database Design

### User Schema
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: {
    street: String,
    city: String,
    zipCode: String
  },
  role: Enum ['customer', 'restaurant', 'delivery'],
  createdAt: Date,
  updatedAt: Date
}
```

### Restaurant Schema
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  image: String,
  cuisine: [String],
  address: {
    street: String,
    city: String,
    zipCode: String
  },
  phone: String,
  rating: Number,
  deliveryTime: String,
  deliveryFee: Number,
  minimumOrder: Number,
  isOpen: Boolean,
  owner: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

### MenuItem Schema
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  isVegetarian: Boolean,
  isAvailable: Boolean,
  restaurant: ObjectId (ref: Restaurant),
  createdAt: Date,
  updatedAt: Date
}
```

### Order Schema
```javascript
{
  _id: ObjectId,
  customer: ObjectId (ref: User),
  restaurant: ObjectId (ref: Restaurant),
  items: [{
    menuItem: ObjectId (ref: MenuItem),
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  deliveryAddress: {
    street: String,
    city: String,
    zipCode: String
  },
  status: Enum ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
  paymentStatus: Enum ['pending', 'paid', 'failed'],
  deliveryPerson: ObjectId (ref: User),
  estimatedDeliveryTime: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Design

### Authentication Endpoints
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Restaurant Endpoints
```
GET    /api/restaurants          # Get all restaurants
GET    /api/restaurants/:id      # Get restaurant by ID
POST   /api/restaurants          # Create restaurant (auth required)
PUT    /api/restaurants/:id      # Update restaurant (auth required)
```

### Menu Endpoints
```
GET    /api/menu/restaurant/:restaurantId  # Get menu items
POST   /api/menu                          # Add menu item (auth required)
PUT    /api/menu/:id                      # Update menu item (auth required)
DELETE /api/menu/:id                      # Delete menu item (auth required)
```

### Order Endpoints
```
POST   /api/orders              # Create order (auth required)
GET    /api/orders/my-orders    # Get user orders (auth required)
GET    /api/orders/:id          # Get order by ID (auth required)
PATCH  /api/orders/:id/status   # Update order status (auth required)
```

### API Response Format
```javascript
// Success Response
{
  success: true,
  data: {...},
  message: "Operation successful"
}

// Error Response
{
  success: false,
  error: "Error message",
  statusCode: 400
}
```

## 🎨 Frontend Architecture

### Component Structure
```
src/
├── components/           # Reusable UI components
│   └── Navbar.js        # Navigation bar
├── pages/               # Page components
│   ├── Home.js         # Landing page
│   ├── Login.js        # Authentication
│   ├── Register.js     # User registration
│   ├── Restaurants.js  # Restaurant listing
│   ├── RestaurantDetail.js  # Menu viewing
│   ├── Cart.js         # Shopping cart
│   └── Orders.js       # Order history
├── context/            # Global state management
│   └── AuthContext.js  # Authentication state
├── utils/              # Utility functions
└── App.js              # Main application component
```

### State Management
- **React Context API**: Global authentication state
- **Local State**: Component-specific data (useState)
- **Props**: Data passing between components

### Routing Strategy
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/restaurants" element={<Restaurants />} />
  <Route path="/restaurant/:id" element={<RestaurantDetail />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/orders" element={<Orders />} />
</Routes>
```

## 📱 Mobile App Architecture

### Navigation Structure
```
AuthStack (Unauthenticated)
├── LoginScreen
└── RegisterScreen

MainStack (Authenticated)
├── TabNavigator
│   ├── HomeScreen
│   ├── RestaurantsScreen
│   ├── CartScreen
│   ├── OrdersScreen
│   └── ProfileScreen
└── RestaurantDetailScreen (Modal)
```

### Screen Components
- **HomeScreen**: Welcome page with features
- **LoginScreen**: User authentication
- **RegisterScreen**: Account creation
- **RestaurantsScreen**: Restaurant listing
- **RestaurantDetailScreen**: Menu and ordering
- **CartScreen**: Shopping cart management
- **OrdersScreen**: Order history
- **ProfileScreen**: User profile and settings

## 🔐 Authentication & Security

### JWT Implementation
```javascript
// Token Generation
const token = jwt.sign(
  { id: user._id }, 
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Token Verification
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### Password Security
```javascript
// Hashing (Registration)
const hashedPassword = await bcrypt.hash(password, 12);

// Verification (Login)
const isValid = await bcrypt.compare(password, user.password);
```

### Role-Based Access Control
```javascript
// Middleware for role checking
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};
```

## 📁 File Structure

```
food-delivery-app/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── Restaurant.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── menu.js
│   │   ├── orders.js
│   │   └── restaurants.js
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Cart.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Orders.js
│   │   │   ├── Register.js
│   │   │   ├── RestaurantDetail.js
│   │   │   └── Restaurants.js
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── mobile/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── navigation/
│   │   │   └── AppNavigator.js
│   │   ├── screens/
│   │   │   ├── CartScreen.js
│   │   │   ├── HomeScreen.js
│   │   │   ├── LoginScreen.js
│   │   │   ├── OrdersScreen.js
│   │   │   ├── ProfileScreen.js
│   │   │   ├── RegisterScreen.js
│   │   │   ├── RestaurantDetailScreen.js
│   │   │   └── RestaurantsScreen.js
│   │   └── services/
│   │       └── apiService.js
│   ├── App.js
│   └── package.json
├── README.md
├── DESIGN_DOCUMENT.md
└── setup.sh
```

### Detailed File Explanations

#### Backend Files
- **server.js**: Main application entry point, Express server setup
- **models/**: MongoDB schemas using Mongoose
- **routes/**: API endpoint definitions and handlers
- **middleware/auth.js**: JWT authentication middleware
- **.env**: Environment variables (database URL, JWT secret)

#### Frontend Files
- **App.js**: Main React component with routing
- **index.js**: React application entry point
- **components/**: Reusable UI components
- **pages/**: Individual page components
- **context/**: Global state management

#### Mobile Files
- **App.js**: React Native app entry point
- **navigation/**: Navigation configuration
- **screens/**: Mobile screen components
- **services/**: API communication layer
- **context/**: Authentication state management

## 📖 Usage Guide

### For Customers
1. **Registration**: Create account with email/password
2. **Browse**: View available restaurants and cuisines
3. **Menu**: Select restaurant and browse menu items
4. **Order**: Add items to cart and place order
5. **Track**: Monitor order status and delivery

### For Restaurant Owners
1. **Setup**: Register as restaurant owner
2. **Profile**: Create restaurant profile with details
3. **Menu**: Add menu items with descriptions and prices
4. **Orders**: Manage incoming orders and update status
5. **Analytics**: View order history and performance

### For Delivery Personnel
1. **Register**: Sign up as delivery person
2. **Assignments**: View assigned delivery orders
3. **Navigation**: Get directions to pickup/delivery locations
4. **Status**: Update delivery status in real-time
5. **History**: Track completed deliveries

### Development Workflow
1. **Backend**: Start with `npm run dev` (port 5001)
2. **Frontend**: Start with `npm start` (port 3000)
3. **Mobile**: Start with `npm run android/ios`
4. **Database**: Ensure MongoDB is running locally or use cloud instance

### Running the Application

#### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- React Native development environment (for mobile)

#### Installation Steps
```bash
# Clone or navigate to project
cd food-delivery-app

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install mobile dependencies (optional)
cd ../mobile
npm install
```

#### Starting the Services
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start

# Terminal 3 - Mobile (optional)
cd mobile
npm run android  # or npm run ios
```

### Key Features Implemented
- ✅ User authentication with JWT
- ✅ Role-based access control
- ✅ Restaurant management
- ✅ Menu item CRUD operations
- ✅ Order placement and tracking
- ✅ Responsive web interface
- ✅ Cross-platform mobile app
- ✅ Real-time order status updates
- ✅ Secure password hashing
- ✅ API error handling
- ✅ Form validation

### Future Enhancements
- 🔄 Real-time notifications (WebSockets)
- 💳 Payment integration (Stripe/PayPal)
- 📍 GPS tracking for delivery
- ⭐ Rating and review system
- 📊 Analytics dashboard
- 🌐 Multi-language support
- 🌙 Dark mode theme
- 📱 Push notifications

## 🚀 Deployment Considerations

### Backend Deployment
- **Heroku**: Easy deployment with MongoDB Atlas
- **AWS EC2**: Full control over server configuration
- **DigitalOcean**: Cost-effective VPS solution
- **Vercel**: Serverless functions for API

### Frontend Deployment
- **Netlify**: Static site hosting with CI/CD
- **Vercel**: React-optimized hosting
- **AWS S3 + CloudFront**: Scalable static hosting
- **GitHub Pages**: Free hosting for open source

### Mobile App Deployment
- **Google Play Store**: Android app distribution
- **Apple App Store**: iOS app distribution
- **Expo**: Simplified React Native deployment

### Database Options
- **MongoDB Atlas**: Cloud-hosted MongoDB
- **AWS DocumentDB**: MongoDB-compatible service
- **Local MongoDB**: Development and testing

## 📊 Performance Considerations

### Backend Optimization
- Database indexing for frequently queried fields
- API response caching with Redis
- Image optimization and CDN usage
- Connection pooling for database

### Frontend Optimization
- Code splitting with React.lazy()
- Image lazy loading
- Bundle size optimization
- Service worker for caching

### Mobile Optimization
- Image caching and compression
- Offline data storage
- Background sync for orders
- Push notification optimization

This comprehensive design document covers all aspects of the food delivery application, from architecture decisions to implementation details. The system is built with scalability, security, and user experience in mind.