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
});

export default api;