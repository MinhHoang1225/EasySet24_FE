import api from './api';
import { Payment } from '@/types/index';

export const handlePayment = async (
  payload: Pick<Payment, 'booking_id' | 'amount' | 'method'>
): Promise<Payment> => {
  console.log('Processing payment with payload:', payload);
  const res = await api.post('api/payment/success', payload);
  return res.data;
};



import api from "@/services/api";

export const getPaymentMethod = async (booking_id: number) => {
  const res = await api.get(`/api/payment/${booking_id}`);
  return res.data;
};

export const updatePaymentMethod = async (booking_id: number, data: {
  card_name: string;
  card_number: number;
  exp_date: Date;
  method: string;
}) => {
  const res = await api.put(`/api/payment/${booking_id}`, data);
  return res.data;
};
