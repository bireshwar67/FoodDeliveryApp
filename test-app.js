const axios = require('axios');

const BASE_URL = 'http://localhost:5002/api';

async function testApp() {
  console.log('🧪 Testing Food Delivery App...\n');

  try {
    // Test 1: Register a user
    console.log('1. Testing user registration...');
    const registerData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      phone: '1234567890',
      role: 'customer'
    };

    const registerResponse = await axios.post(`${BASE_URL}/auth/register`, registerData);
    console.log('✅ User registered successfully');
    const token = registerResponse.data.token;

    // Test 2: Login
    console.log('2. Testing user login...');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('✅ User login successful');

    // Test 3: Get current user
    console.log('3. Testing get current user...');
    const userResponse = await axios.get(`${BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Get current user successful');

    // Test 4: Create restaurant (register restaurant owner first)
    console.log('4. Testing restaurant creation...');
    const restaurantOwner = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Restaurant Owner',
      email: 'owner@restaurant.com',
      password: 'password123',
      phone: '9876543210',
      role: 'restaurant'
    });

    const restaurant = await axios.post(`${BASE_URL}/restaurants`, {
      name: 'Test Restaurant',
      description: 'A test restaurant',
      cuisine: ['Italian', 'Pizza'],
      address: {
        street: '123 Main St',
        city: 'Test City',
        zipCode: '12345'
      },
      phone: '555-0123',
      deliveryTime: '30-45 min',
      deliveryFee: 2.99
    }, {
      headers: { Authorization: `Bearer ${restaurantOwner.data.token}` }
    });
    console.log('✅ Restaurant created successfully');

    // Test 5: Get restaurants
    console.log('5. Testing get restaurants...');
    const restaurantsResponse = await axios.get(`${BASE_URL}/restaurants`);
    console.log('✅ Get restaurants successful');
    console.log(`   Found ${restaurantsResponse.data.length} restaurant(s)`);

    console.log('\n🎉 All tests passed! The app is working correctly.');
    console.log('\n📝 Next steps:');
    console.log('1. Start backend: cd backend && npm start');
    console.log('2. Start frontend: cd frontend && npm start');
    console.log('3. Open http://localhost:3000 in your browser');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data?.message || error.message);
    console.log('\n🔧 Make sure the backend server is running on port 5002');
  }
}

testApp();