// frontend/src/services/authService.ts
import api from './api.js';
import { AUTH_ENDPOINTS } from '../endpoints/auth.js';
import type {
  AuthResponse,
  LoginInput,
  RegisterStudentInput,
  VerifyPaymentInput,
  User,
} from '../types/auth.js';

const authService = {
  // Register
  register: async (userData: RegisterStudentInput): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(
        AUTH_ENDPOINTS.REGISTER,
        userData
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || {
        success: false,
        message: 'Registration failed',
      };
    }
  },

  // User Login
  login: async (credentials: LoginInput): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(
        AUTH_ENDPOINTS.LOGIN,
        credentials
      );

      if (response.data.success && response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      return response.data;
    } catch (error: any) {
      throw error.response?.data || {
        success: false,
        message: 'Login failed',
      };
    }
  },

  // Admin Login
  adminLogin: async (credentials: LoginInput): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(
        AUTH_ENDPOINTS.ADMIN_LOGIN,
        credentials
      );

      if (response.data.success && response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      return response.data;
    } catch (error: any) {
      throw error.response?.data || {
        success: false,
        message: 'Admin login failed',
      };
    }
  },

  // Verify Payment
  verifyPayment: async (paymentData: VerifyPaymentInput): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(
        AUTH_ENDPOINTS.VERIFY_PAYMENT,
        paymentData
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || {
        success: false,
        message: 'Payment verification failed',
      };
    }
  },

  // Get Current User
  getMe: async (): Promise<AuthResponse> => {
    try {
      const response = await api.get<AuthResponse>(
        AUTH_ENDPOINTS.GET_ME
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || {
        success: false,
        message: 'Failed to fetch user data',
      };
    }
  },

  // Logout
  logout: (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Check if authenticated
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('token');
    return !!token && token !== 'undefined' && token !== 'null';
  },

  // Get current user from localStorage
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;

    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  },

  // Get token
  getToken: (): string | null => {
    return localStorage.getItem('token');
  },

  // Check if user is admin
  isAdmin: (): boolean => {
    const user = authService.getCurrentUser();
    return user?.role === 'ADMIN';
  },

  // Get user role
  getUserRole: (): string | null => {
    const user = authService.getCurrentUser();
    return user?.role || null;
  },
};

export default authService;