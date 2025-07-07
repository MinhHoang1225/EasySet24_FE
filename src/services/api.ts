import axios from 'axios';
import { RoomData } from '@/types/room';
import { BookingDetail, BookingResponse, CreateBookingPayload } from '@/types/booking';
import { API_URL } from "@/constants/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

export const getRoomById = async (id: string): Promise<RoomData> => {
  const res = await axios.get(`http://localhost:8000/api/rooms/${id}`);
  return res.data.data;
};

export const createBooking = async (
  payload: CreateBookingPayload,
): Promise<any> => {
  const { data } = await api.post<BookingResponse>('http://localhost:8000/api/bookings', payload);
  return data.data.booking_id;
};

export const getBookingDetail = async (
  bookingId: number,
): Promise<BookingDetail> => {
  const { data } = await api.get<BookingDetail>(`http://localhost:8000/api/bookings/${bookingId}`);
  return data;
};
  
