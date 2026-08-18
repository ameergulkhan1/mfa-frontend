import apiClient from '../client';
import { API_ENDPOINTS } from '../endpoints';

export const authService = {
  register: async (userData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.REGISTER, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { detail: 'Registration failed' };
    }
  },

  requestPin: async (userId) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.LOGIN_REQUEST, { user_id: userId });
      return response.data;
    } catch (error) {
      throw error.response?.data || { detail: 'Failed to send PIN' };
    }
  },

  verifyPin: async (userId, pin) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.VERIFY_PIN, {
        user_id: userId,
        pin,
      });
      if (response.data.success && response.data.token) {
        localStorage.setItem('access_token', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { detail: 'PIN verification failed' };
    }
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },
};