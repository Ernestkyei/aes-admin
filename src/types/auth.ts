// types/auth.types.ts

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'APPLICANT' ;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  type: 'UNDERGRADUATE' | 'POSTGRADUATE' | 'INTERNATIONAL';
  amount: number;
  currency: string;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
  isValid: boolean;
  paymentCode?: string;
  validUntil?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentCode {
  id: string;
  code: string;
  userId: string;
  subscriptionId: string;
  isValid: boolean;
  expiresAt: Date;
  usedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterStudentInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  subscriptionType: 'UNDERGRADUATE' | 'POSTGRADUATE' | 'INTERNATIONAL';
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface VerifyPaymentInput {
  code: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
  subscription?: Subscription;
  paymentCode?: string;
  needsPayment?: boolean;
  needsVerification?: boolean;
  dashboardStep?: string;
  message?: string;
}   