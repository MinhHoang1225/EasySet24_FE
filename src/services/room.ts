import axios from 'axios';
import { Room } from '@/types';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// CRUD API cho Room
export const getAllRooms = (page = 1, perPage = 12) =>
  api.get<{ data: Room[] }>('/api/rooms', {
    params: { page, perPage },
  });

export const getRoomById = (id: string) => api.get<{ data: Room }>(`/api/rooms/${id}`);

export const createRoom = (room: Room) => api.post('/api/rooms', room);

export const updateRoom = (id: string, room: Room) => api.put(`/api/rooms/${id}`, room);

export const deleteRoom = (id: string) => api.delete(`/api/rooms/${id}`);

export default api;
