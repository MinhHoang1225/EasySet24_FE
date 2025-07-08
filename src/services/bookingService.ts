import { BookingData, BookingDetail, BookingResponse, CreateBookingPayload } from '@/types/booking';
import { RoomData } from '@/types/room';
import api from './api';

export const getRoomById = async (id: string): Promise<RoomData> => {
  const res = await api.get(`http://localhost:8000/api/rooms/${id}`);
  return res.data.data;
};

export const createBooking = async (
  payload: CreateBookingPayload,
): Promise<any> => {
  const res = await api.post<BookingData>('/api/bookings', payload);
  return res.data.booking_id;
};

export const getBookingDetail = async (
  bookingId: number,
): Promise<BookingDetail> => {
  const res = await api.get<BookingDetail>(`/api/bookings/${bookingId}`);
  return res.data;
};
  
