import api from './api';
import type { HotelFeedback } from '@/types/profile';

export const submitHotelFeedback = async (payload: {user_id: number; rating: number; comment: string}): Promise<HotelFeedback> => {
  const res = await api.post('/api/profile/hotel-feedback', payload);
  return res.data;
};

