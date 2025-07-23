import api from './api';
import type {
  DashboardStatus,
  DashboardDeal,
  DashboardFeedback,
  DashboardChart,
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
