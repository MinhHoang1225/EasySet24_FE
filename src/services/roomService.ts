import api from '@/lib/axios';
import { Room } from '@/types/room';
import { RoomWithDetails, RoomListResponse } from '@/types/index';

export const getAllRooms = async (): Promise<Room[]> => {
  const res = await api.get('/api/rooms');
  return res.data.rooms;
};

export const getRoomById = async (id: string): Promise<Room> => {
  const res = await api.get(`/api/rooms/${id}`);
  return res.data.room;
};

export const createRoom = async (newRoom: Partial<Room>) => {
  const res = await api.post('/api/rooms', newRoom);
  return res.data;
};

export const updateRoom = async (id: number, updatedRoom: Partial<Room>) => {
  const res = await api.put(`/api/rooms/${id}`, updatedRoom);
  return res.data;
};

export const deleteRoom = async (id: string) => {
  const res = await api.delete(`/api/rooms/${id}`);
  return res.data;
};

export const searchAvailableRooms = async (params: {
  check_in: string;
  check_out: string;
  room_type: string;
  rooms: number;
  people: number;
  deal: string;
}) => {
  const res = await api.post('/api/rooms/search', params);
  return res.data;
};
