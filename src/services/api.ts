import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { API_URL } from '@/constants/api';

const api = axios.create({
  baseURL: API_URL,                    // http://localhost:8000 (from .env)
  headers: { 'Content-Type': 'application/json' },
});

export default api;