import api from './api';
import { Payment } from '@/types/index';

export const handlePayment = async (
  payload: Pick<Payment, 'booking_id' | 'amount' | 'method'>
): Promise<Payment> => {
  console.log('Processing payment with payload:', payload);
  const res = await api.post('api/payment/success', payload);
  return res.data;
};


