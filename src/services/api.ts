import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { API_URL } from '@/constants/api';
// import { getAccessToken, refreshToken } from '@/utils/auth'; 
import { toast } from '@/hooks/use-toast';

const api = axios.create({
  baseURL: API_URL,                    // http://localhost:8000 (from .env)
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = null; // TODO: =getAcesstoken
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);
api.interceptors.response.use(
  (response: AxiosResponse) => response.data,        
  (error: AxiosError<any>) => {
    const { response } = error;

    if (response?.status === 401) {
      window.location.href = '/login';
    }

    const msg = response?.data?.message || error.message || 'Server error';
    toast({ variant: 'destructive', description: msg });
    return Promise.reject(error);
  },
);

export default api;