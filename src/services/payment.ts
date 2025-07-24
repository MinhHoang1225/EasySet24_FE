import api from './api';
import { CreatePaymentDTO, Payment } from '@/types/index';

export const handlePayment = async (
  payload: CreatePaymentDTO
) => {
  console.log('Processing payment with payload:', payload);
  const res = await api.post('/api/payment/success', payload);
  return res.data;
};


