import axios from 'axios';
import { HomepageResponse } from '@/types/index';

const API_URL = 'http://localhost:8000/api/homepage';

export const fetchHomepageData = async (): Promise<HomepageResponse> => {
  try {
    const response = await axios.get<HomepageResponse>(API_URL);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch homepage data');
  }
};
