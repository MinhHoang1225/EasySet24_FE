import api from '@/lib/axios';
import { Room, RoomHome } from '@/types/room';
import { RoomWithDetails, RoomListResponse } from '@/types/index';

export const getAllRooms = async (page = 1, perPage = 12): Promise<RoomHome[]> => {
  const res = await api.get('/api/admin/rooms', {
    params: {
      page,
      perPage,
    },
  });
  return res.data.data; // Đã là mảng Room[]
};

export const getRoomById = async (id: string): Promise<Room> => {
  const res = await api.get(`/api/admin/rooms/${id}`);
  return res.data.room;
};

export const createRoom = async (newRoom: Partial<Room>) => {
  const res = await api.post('/api/admin/rooms', newRoom);
  return res.data;
};

export const updateRoom = async (id: number, updatedRoom: Partial<Room>) => {
  const res = await api.put(`/api/admin/rooms/${id}`, updatedRoom);
  return res.data;
};

export const deleteRoom = async (id: number) => {
  const res = await api.delete(`/api/admin/rooms/${id}`);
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
