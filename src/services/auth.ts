import api from './api';
import type { LoginPayload, LoginResponse, RegisterPayload, RegisterResponse } from "@/types/auth";

export const login = async (data: LoginPayload): Promise<LoginResponse> => {
  const res = await api.post('/api/login', data);
  return res.data;
};

export const register = async (data: RegisterPayload): Promise<RegisterResponse> => {
  const res = await api.post('/api/register', data);
  return res.data;
};

export const requestCredentialChange = async (data: {
  currentPassword: string;
  newEmail?: string;
  newPassword?: string;
}): Promise<{ message: string }> => {
  console.log('Requesting credential change with data:', data);
  const res = await api.post('/api/account/request-change', data);
  return res.data;
};

export const confirmCredentialChange = async (data: {
  otp: string;
}): Promise<{ message: string }> => {
  const res = await api.post('/api/account/confirm-change', data);
  return res.data;
};