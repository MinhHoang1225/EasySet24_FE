import api from './api';
import type { HotelFeedback } from '@/types/profile';

export const submitHotelFeedback = async (payload: {user_id: number; rating: number; comment: string}): Promise<HotelFeedback> => {
  const res = await api.post('/api/profile/hotel-feedback', payload);
  return res.data;
};
import { UserData } from '@/types/auth';

export const updateUser = async (id: number, data: FormData | Partial<UserData>) => {
  const headers = data instanceof FormData
    ? { 'Content-Type': 'multipart/form-data' }
    : undefined;

  const res = await api.put(`/api/users/${id}`, data, { headers });

  console.log("💬 API response", res);
  return res.data?.data || res.data;
};

export const getUser = async (id: number): Promise<UserData> => {
  const res = await api.get(`/api/users/${id}`);
  console.log("💬 API response", res.data);
  return res.data;
};
