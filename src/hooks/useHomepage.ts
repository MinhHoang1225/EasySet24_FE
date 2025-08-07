import { useState, useEffect } from 'react';
import { HomepageData } from '@/types/index';
import { fetchHomepageData } from '@/services/homepageService';

interface HomepageState {
  data: HomepageData | null;
  loading: boolean;
  error: string | null;
}

export const useHomepage = () => {
  const [state, setState] = useState<HomepageState>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    const loadData = async () => {
      setState((prev) => ({ ...prev, loading: true }));
      try {
        const response = await fetchHomepageData();
        setState({
          data: response.data,
          loading: false,
          error: null,
        });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: 'Failed to load homepage data',
        });
      }
    };

    loadData();
  }, []);

  return {
    rooms: state.data?.rooms || [],
    topAmenities: state.data?.topAmenities || [],
    topFeedbacks: state.data?.topFeedbacks || [],
    loading: state.loading,
    error: state.error,
  };
};
