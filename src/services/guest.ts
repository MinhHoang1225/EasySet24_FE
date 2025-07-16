import axios from '@/lib/axios';

export const fetchUserList = async (params?: { page?: number; perpage?: number }) => {
  const response = await axios.get('/api/admin/user-list', { params });
  return response.data;
};
