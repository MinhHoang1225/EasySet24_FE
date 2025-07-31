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

export const refreshTokenApi = async (refreshToken:string)=>{
  const res = await api.post ('/api/refresh-token',{refreshToken});
  console.log('dat:',res.data)
  return res.data;
}
// service api handle change credential info

export const requestEmailChange = async (data: {userId:number, newEmail: string }) => {
  const res = await api.post('/api/request-email-change', data);
  return res.data;
};
export const verifyEmailChange = async (data: { userId:number,newEmail: string, otp: number }) => {
  const res = await api.post('/api/verify-email-change', data);
  return res.data;
};

export const changePassword = async (data: {
  userId:number;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) => {
  const res = await api.post('/api/change-password', data);
  return res.data;
};
