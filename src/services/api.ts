// frontend/src/services/api.ts
import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);



// Response Interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.error('[api] 401 response interceptor triggered', {
        url: error.config?.url,
        method: error.config?.method,
        status: error.response?.status,
        data: error.response?.data,
      });
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // preserve existing behavior but log the redirect
      console.warn('[api] Clearing auth and redirecting to /admin-login');
      window.location.href = '/admin-login';
    }
    
    if (error.response?.status === 403) {
      console.error('Access denied. You don\'t have permission.');
    }
    
    return Promise.reject(error);
  }
);

export default api;