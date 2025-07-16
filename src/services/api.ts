import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { API_URL } from '@/constants/api';
import { toast } from '@/hooks/use-toast';
import { getAccessToken, resetSession } from '@/lib/auth'; 

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  silentError?: boolean;
}

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
});

api.interceptors.request.use(
  (config: CustomAxiosRequestConfig) => {
    const token = getAccessToken(); // lấy token từ localStorage/cookie
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

api.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError<any>) => {
    const { response, config } = error;
    const customConfig = config as CustomAxiosRequestConfig;

    if (response?.status === 401) {
      window.location.href = '/login';
    }

    if (response?.status === 410) {
      resetSession(); 
      window.location.href = '/login';
    }

    if (!customConfig?.silentError) {
      const msg = response?.data?.message || error.message || 'Server error';
      toast({ variant: 'destructive', description: msg });
    }

    return Promise.reject(error);
  }
);

export default api;
