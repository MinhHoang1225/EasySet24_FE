import api from './api';
import type { DashboardStatus, DashboardDeal} from "@/types/admin";

export const getDashboardStatus = async (): Promise<DashboardStatus> => {
  const res = await api.get('/api/admin/dashboard-status');
  return res.data;
}

export const getDashboardDeals = async (): Promise<DashboardDeal[]> => {
  const res = await api.get('/api/admin/dashboard-deals');
  return res.data;
}