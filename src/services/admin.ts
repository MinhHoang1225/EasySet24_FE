import api from './api';
import type {
  DashboardStatus,
  DashboardDeal,
  DashboardFeedback,
  DashboardChart,
  GuestList,
  Pagination,
  Rate
} from '@/types/admin';

export const getDashboardStatus = async (): Promise<DashboardStatus> => {
  const res = await api.get('/api/admin/dashboard-status');
  return res.data;
};

export const getDashboardDeals = async (): Promise<DashboardDeal[]> => {
  const res = await api.get('/api/admin/dashboard-deals');
  return res.data;
};

export const getDashboardFeedback = async (): Promise<DashboardFeedback[]> => {
  const res = await api.get('/api/admin/dashboard-feedback');
  return res.data;
};

export const getDashboardTop5mostBookedRooms = async (): Promise<DashboardChart[]> => {
  const res = await api.get('/api/admin/dashboard-most-booked');
  return res.data;
};

export const getDashboardHotelFeedback = async (): Promise<DashboardFeedback[]> => {
  const res = await api.get('/api/admin/dashboard-hotel-feedback');
  return res.data;
};

export const getGuestList = async (page: number, perPage: number): Promise<{data: GuestList[]; pagination: Pagination;}> => {
  const res = await api.get('/api/admin/guest-list', 
    {params: {
      page,
      limit: perPage,
    },
  });
  return {
    data: res.data.guests, 
    pagination: res.data.pagination,
  }
};

export const updateUserStatus = async (user_id:number, status:string) => {
  const res = await api.patch(`/api/admin/users/${user_id}/status`, { status });
  return res.data;
};

export const getRate = async (page: number, perPage: number): Promise<{data: Rate[]; pagination: Pagination;}> => {
  const res = await api.get('/api/admin/rate',
    {params: {
      page,
      limit: perPage,
    },
  });
  return {
    data: res.data.rate,
    pagination: res.data.pagination,
  }
}