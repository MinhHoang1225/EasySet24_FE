import api from './api';
import {
  ApiResponse,
  BookingData,
  BookingDetail,
  BookingResponse,
  CreateBookingPayload,
} from '@/types/booking';
import { RoomData } from '@/types/room';

export const getRoomById = async (id: string): Promise<RoomData> => {
  const res = await api.get<ApiResponse<RoomData>, ApiResponse<RoomData>>(
    `http://localhost:8000/api/rooms/${id}`
  );
  console.log('res.data =', res.data);
  return res.data;
};

export const createBooking = async (payload: CreateBookingPayload): Promise<number> => {
  const res = await api.post<ApiResponse<BookingData>, ApiResponse<BookingData>>(
    '/api/bookings',
    payload
  );

  return res.data.booking_id;
};

export const getBookingDetail = async (bookingId: number): Promise<BookingDetail> => {
  const res = await api.get(`/api/booking/${bookingId}/details`);
  console.log('res.data =', res.data);
  return res.data;
};
