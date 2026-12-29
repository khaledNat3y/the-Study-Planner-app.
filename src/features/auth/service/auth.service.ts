
import apiClient from '../../../services/api/apiClient';

import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User,
} from '../types/auth.types';

// Login
export const loginService = async (
  data: LoginRequest
) => {
  const res = await apiClient.post<LoginResponse>(
    '/auth/login',
    data
  );

  return res.data;
};

// Register
export const registerService = async (
  data: RegisterRequest
): Promise<RegisterResponse> => {
  const res = await apiClient.post<RegisterResponse>(
    '/auth/register',
    data
  );

  return res.data;
};

// auth me 
export const meService = async (): Promise<User> => {
  const res = await apiClient.get<User>('/auth/me');

  return res.data;
};



