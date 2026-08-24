


export const API_BASE_URL: string = import.meta.env.VITE_API_URL;

export interface AuthEndpoints {
  REGISTER: string;
  LOGIN: string;
  ADMIN_LOGIN: string;
  VERIFY_PAYMENT: string;
  GET_ME: string;
}

export const AUTH_ENDPOINTS: AuthEndpoints = {
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGIN: `${API_BASE_URL}/auth/login`,
  ADMIN_LOGIN: `${API_BASE_URL}/auth/admin-login`,
  VERIFY_PAYMENT: `${API_BASE_URL}/auth/verify-payment`,
  GET_ME: `${API_BASE_URL}/auth/me`,
};


export default {
  API_BASE_URL,
  AUTH_ENDPOINTS,
};