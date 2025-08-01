import api from '@/lib/axios';
import { Room, RoomHome } from '@/types/room';
import { RoomWithDetails, RoomListResponse } from '@/types/index';
import { FilterOptions, RoomFilters, FilteredRoom, ApiResponse } from '@/types/room';

export const getAllRooms = async (page = 1, perPage = 12): Promise<RoomHome[]> => {
  const res = await api.get('/api/admin/rooms', {
    params: {
      page,
      perPage,
    },
  });
  return res.data.data;
};

export const getRoomById = async (id: string): Promise<Room> => {
  const res = await api.get(`/api/admin/rooms/${id}`);
  return res.data.room;
};

export const getRoomDetail = async (id: string): Promise<any> => {
  const res = await api.get(`/api/rooms/${id}/detail`);
  return res.data;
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

export const getFilterOptions = async (): Promise<FilterOptions> => {
  try {
    const res = await api.get<ApiResponse<FilterOptions>>('/api/rooms/filter-options');
    return res.data.data;
  } catch (error) {
    console.error('Error fetching filter options:', error);
    throw new Error('Failed to fetch filter options');
  }
};

export const filterRooms = async (
  filters: RoomFilters
): Promise<{ rooms: FilteredRoom[]; hasDeals: boolean }> => {
  try {
    const queryParams = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });

    const res = await api.get(`/api/rooms/filter?${queryParams.toString()}`);
    return res.data.data;
  } catch (error) {
    console.error('Error filtering rooms:', error);
    throw error;
  }
};
