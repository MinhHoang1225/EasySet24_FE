import api from './api';
import { BookingDetail, BookingResponse, CreateBookingPayload } from '@/types/booking';
import { RoomData } from '@/types/room';

export const getRoomById = async (id: string): Promise<RoomData> => {
  const res = await api.get(`/api/rooms/${id}`);
  return res.data.data;
};

export const createBooking = async (
  payload: CreateBookingPayload
): Promise<number> => {
  const res = await api.post<BookingResponse>('/api/bookings', payload);
  return res.data.data.booking_id;
};


export const getBookingDetail = async (
  bookingId: number,
): Promise<BookingDetail> => {
  const res = await api.get<BookingDetail>(`/api/bookings/${bookingId}`);
  return res.data;
};
  
