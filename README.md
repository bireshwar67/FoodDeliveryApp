# Food Delivery App

A complete end-to-end food delivery application with backend API, React web frontend, and React Native mobile app.

## Features

### Backend (Node.js + Express + MongoDB)
- User authentication (JWT)
- Role-based access (Customer, Restaurant Owner, Delivery Person)
- Restaurant management
- Menu item management
- Order processing and tracking
- RESTful API endpoints

### Frontend (React + Material-UI)
- Responsive web interface
- User authentication
- Restaurant browsing
- Menu viewing and cart functionality
- Order placement and tracking
- Modern Material-UI design

### Mobile App (React Native)
- Native mobile experience
- Cross-platform (iOS/Android)
- Tab-based navigation
- Authentication flow
- Restaurant and menu browsing

## Project Structure

```
food-delivery-app/
├── backend/           # Node.js API server
│   ├── models/        # MongoDB models
│   ├── routes/        # API routes
│   ├── middleware/    # Authentication middleware
│   └── server.js      # Main server file
├── frontend/          # React web app
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.js
│   └── package.json
├── mobile/            # React Native app
│   ├── src/
│   │   ├── screens/
│   │   ├── navigation/
│   │   ├── context/
│   │   └── services/
│   └── App.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- React Native development environment (for mobile)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fooddelivery
JWT_SECRET=your_jwt_secret_key_here
```

4. Start the server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The web app will be available at `http://localhost:3000`

### Mobile App Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. For iOS (macOS only):
```bash
cd ios && pod install && cd ..
npm run ios
```

4. For Android:
```bash
npm run android
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `POST /api/restaurants` - Create restaurant (restaurant owner)
- `PUT /api/restaurants/:id` - Update restaurant

### Menu
- `GET /api/menu/restaurant/:restaurantId` - Get menu items
- `POST /api/menu` - Add menu item (restaurant owner)
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

## User Roles

### Customer
- Browse restaurants and menus
- Place orders
- Track order status
- View order history

### Restaurant Owner
- Manage restaurant profile
- Add/edit menu items
- View and manage orders
- Update order status

### Delivery Person
- View assigned deliveries
- Update delivery status
- Navigate to delivery locations

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- Material-UI (MUI)
- React Router
- Axios for API calls
- Context API for state management

### Mobile
- React Native
- React Navigation
- React Native Vector Icons
- AsyncStorage
- Axios

## Development Notes

- The backend uses JWT tokens for authentication
- All API routes are protected with authentication middleware
- The frontend uses React Context for global state management
- The mobile app uses AsyncStorage for token persistence
- MongoDB is used for data persistence

## Future Enhancements

- Real-time order tracking with WebSockets
- Payment integration (Stripe)
- Push notifications
- GPS tracking for delivery
- Rating and review system
- Admin dashboard
- Multi-language support
- Dark mode theme

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.# FoodDeliveryApp
