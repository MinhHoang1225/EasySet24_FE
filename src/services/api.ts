import axios from "axios";
import { RoomData } from "@/types/room";
import { BookingResponse, CreateBookingPayload } from "@/types/booking";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


export const login = async (data: LoginPayload): Promise<LoginResponse> => {
  const res = await api.post("/api/login", data);
  return res.data;
};

export const getRoomById = async (id: string): Promise<RoomData> => {
  const res = await axios.get(`http://localhost:8000/api/rooms/${id}`);
  return res.data;
};

export const createBooking = async (payload: CreateBookingPayload) => {
  const { data } = await axios.post<BookingResponse>("/api/bookings", payload, {
    headers: { Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNhYmVAMTIzLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzUxNTcwODYwLCJleHAiOjE3NTE2NTcyNjB9.mhRZsPlYCYs8sXd_69e-bBWIK0Rw6IrKOc01P_G0Cps` },
  });
  return data;
};

