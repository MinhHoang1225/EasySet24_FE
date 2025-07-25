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
export const logout = async (refreshToken: string) => {
  const res = await api.post('/api/logout', { refreshToken });
  return res.data;
};