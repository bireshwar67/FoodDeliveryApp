import axios from 'axios';

const BASE_URL = 'http://localhost:5002/api';

class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
    });
  }

  setAuthToken(token) {
    this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  removeAuthToken() {
    delete this.api.defaults.headers.common['Authorization'];
  }

  // Auth endpoints
  async login(email, password) {
    const response = await this.api.post('/auth/login', { email, password });
    return response.data;
  }

  async register(userData) {
    const response = await this.api.post('/auth/register', userData);
    return response.data;
  }

  async getCurrentUser() {
    const response = await this.api.get('/auth/me');
    return response.data.user;
  }

  // Restaurant endpoints
  async getRestaurants() {
    const response = await this.api.get('/restaurants');
    return response.data;
  }

  async getRestaurant(id) {
    const response = await this.api.get(`/restaurants/${id}`);
    return response.data;
  }

  // Menu endpoints
  async getMenuItems(restaurantId) {
    const response = await this.api.get(`/menu/restaurant/${restaurantId}`);
    return response.data;
  }

  // Order endpoints
  async createOrder(orderData) {
    const response = await this.api.post('/orders', orderData);
    return response.data;
  }

  async getMyOrders() {
    const response = await this.api.get('/orders/my-orders');
    return response.data;
  }

  async updateOrderStatus(orderId, status) {
    const response = await this.api.patch(`/orders/${orderId}/status`, { status });
    return response.data;
  }
}

export const apiService = new ApiService();