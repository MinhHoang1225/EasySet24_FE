import api from './api';
import type { DashboardStatus, DashboardDeal, DashboardFeedback, DashboardChartOccupancy} from "@/types/admin";

export const getDashboardStatus = async (): Promise<DashboardStatus> => {
  const res = await api.get('/api/admin/dashboard-status');
  return res.data;
}

export const getDashboardDeals = async (): Promise<DashboardDeal[]> => {
  const res = await api.get('/api/admin/dashboard-deals');
  return res.data;
}

export const getDashboardFeedback = async (): Promise<DashboardFeedback[]> => {
  const res = await api.get('/api/admin/dashboard-feedback');
  return res.data;
}

export const getDashboardChartOccupancy = async (year: number): Promise<DashboardChartOccupancy[]> => {
  const res = await api.get(`/api/admin/dashboard-occupancy/${year}`);
  return res.data;
}

export const getDashboardHotelFeedback = async (): Promise<DashboardFeedback[]> => {
  const res = await api.get('/api/admin/dashboard-hotel-feedback');
  return res.data;
}