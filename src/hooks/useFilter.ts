import { useState, useEffect, useCallback } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { debounce } from 'lodash';
import { useToast } from '@/hooks/use-toast';
import { addFavoriteRoom, deleteFavoriteRoom } from '@/services/profile';
import {
  RoomWithDetails,
  RoomListResponse,
  RoomSearchFormValues,
  UrlSearchParams,
  FilterState,
  ChangedFilters,
} from '@/types/index';
import { useFilterOptions } from '@/hooks/useFilterOptions';

export const useFavoriteRoom = () => {
  const { toast } = useToast();
  const [popupRoomId, setPopupRoomId] = useState<number | null>(null);
  const [addFavorite, setAddFavorite] = useState<string | null>(null);
  const [deleteFavorite, setDeleteFavorite] = useState<string | null>(null);

  const handleAdd = async (room_id: string): Promise<boolean> => {
    if (addFavorite === room_id) return false;

    setAddFavorite(room_id);
    setPopupRoomId(room_id);
    setTimeout(() => {
      setPopupRoomId(null);
    }, 3000);
    try {
      const res = await addFavoriteRoom(room_id);

      toast({
        title: 'Added',
        description: res.message || 'Added room to favorites successfully',
      });
      return true;
    } catch (error) {
      console.error('Failed to add room to favorites', error);

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message;

        if (status === 401) {
          toast({
            title: 'Session expired',
            description: 'Please log in again to perform this action.',
            variant: 'destructive',
          });
          return false;
        } else if (status === 400 && message === 'Room already in favorite list') {
          toast({
            title: 'Notification',
            description: 'This room is already in your favorites list..',
          });
          return false;
        } else {
          toast({
            title: 'Error',
            description: message || 'Failed to add room to favorites list.',
            variant: 'destructive',
          });
          return false;
        }
      } else {
        toast({
          title: 'Error undefined',
          description: 'An error occurred. Please try again later..',
          variant: 'destructive',
        });
        return false;
      }
    } finally {
      setAddFavorite(null);
    }
  };

  const handleDelete = async (room_id: string) => {
    if (deleteFavorite === room_id) return;
    setDeleteFavorite(room_id);
    try {
      const res = await deleteFavoriteRoom(room_id);
      toast({
        title: 'Deleted',
        description: res.message,
      });
    } catch (error) {
      console.error('Failed to delete', error);
      toast({
        title: 'Error',
        description: 'Failed to delete room from favorites.',
        variant: 'destructive',
      });
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message;

        if (status === 401) {
          toast({
            title: 'Session expired',
            description: 'Please log in again to perform this action.',
            variant: 'destructive',
          });
          return false;
        } else {
          toast({
            title: 'Error',
            description: message || 'Failed to delete room from favorites list.',
            variant: 'destructive',
          });
          return false;
        }
      } else {
        toast({
          title: 'Error undefined',
          description: 'An error occurred. Please try again later..',
          variant: 'destructive',
        });
        return false;
      }
    } finally {
      setDeleteFavorite(null);
    }
  };

  return { handleAdd, addFavorite, popupRoomId, handleDelete };
};

const parseSearchParams = (search: string): UrlSearchParams => {
  const urlParams = new URLSearchParams(search);
  const params: UrlSearchParams = {};
  for (const [key, value] of urlParams.entries()) {
    params[key] = value;
  }
  return params;
};

const useRoomFilter = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { filterOptions, loading: filterLoading, error: filterError } = useFilterOptions();

  const [filterState, setFilterState] = useState<FilterState>({
    range: [0, 1000],
    selectedFacilities: [],
    guestRating: '',
    roomType: undefined,
    floor: undefined,
  });
  const [changedFilters, setChangedFilters] = useState<ChangedFilters>({
    range: false,
    selectedFacilities: false,
    guestRating: false,
    roomType: false,
    floor: false,
  });
  const [openFacilities, setOpenFacilities] = useState(false);
  const [openRoomType, setOpenRoomType] = useState(false);
  const [rooms, setRooms] = useState<RoomWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = parseSearchParams(location.search);
    console.log('URL Params:', params);
  }, [location.search]);

  const buildApiParams = useCallback(() => {
    const params = new URLSearchParams();

    const urlParams = new URLSearchParams(location.search);

    const baseParams: Record<string, string | null> = {
      check_in_date: urlParams.get('check_in')
        ? format(new Date(urlParams.get('check_in')!), 'yyyy-MM-dd')
        : null,
      check_out_date: urlParams.get('check_out')
        ? format(new Date(urlParams.get('check_out')!), 'yyyy-MM-dd')
        : null,
      people: urlParams.get('people'),
      room_type: urlParams.get('room_type'),
    };

    Object.entries(baseParams).forEach(([key, value]) => {
      if (value) {
        params.append(key, value);
      }
    });

    if (changedFilters.range) {
      params.append('min_price', String(filterState.range[0]));
      params.append('max_price', String(filterState.range[1]));
    }
    if (changedFilters.selectedFacilities && filterState.selectedFacilities.length > 0) {
      params.append('amenities', filterState.selectedFacilities.join(','));
    }
    if (changedFilters.guestRating && filterState.guestRating !== 'all') {
      params.append('guest_rating', filterState.guestRating);
    }
    if (changedFilters.roomType && filterState.roomType !== undefined) {
      params.append('room_type_filter', String(filterState.roomType));
    }
    if (changedFilters.floor && filterState.floor !== undefined) {
      params.append('floor', String(filterState.floor));
    }

    return params.toString();
  }, [location.search, filterState, changedFilters]);

  const fetchRooms = useCallback(
    debounce(async (filters: FilterState) => {
      setLoading(true);
      setError(null);
      try {
        const queryString = buildApiParams();
        console.log('API Query String:', queryString);

        const response = await axios.get<RoomListResponse>(
          `http://localhost:8000/api/rooms/filter?${queryString}`
        );
        setRooms(response.data.data.rooms);
        console.log('Rooms fetched:', response.data.data.rooms);
      } catch (err) {
        console.error('Failed to fetch rooms:', err);
        setError(filterError || 'Failed to fetch rooms');
      } finally {
        setLoading(false);
      }
    }, 500),
    [buildApiParams, filterError]
  );

  useEffect(() => {
    fetchRooms(filterState);
  }, [fetchRooms, filterState]);

  const handleSearch = (formData: RoomSearchFormValues) => {
    setLoading(true);
    const newParams: UrlSearchParams = {
      check_in: format(formData.check_in, 'yyyy-MM-dd'),
      check_out: format(formData.check_out, 'yyyy-MM-dd'),
      people: formData.people?.toString(),
      room_level: formData.room_level?.toString() || '',
    };

    const newSearchParams = new URLSearchParams(newParams);
    setSearchParams(newSearchParams);
    fetchRooms(filterState);
  };

  const updateFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setLoading(true);
      setFilterState((prev) => {
        const newState = { ...prev, [key]: value };
        setChangedFilters((prevChanged) => ({ ...prevChanged, [key]: true }));
        fetchRooms(newState);
        return newState;
      });
    },
    [fetchRooms]
  );

  const updateRange = (newRange: number[]) => updateFilter('range', newRange);

  const updateFacilities = (amenityId: number, checked: boolean) => {
    setLoading(true);
    setFilterState((prev) => {
      const updated = checked
        ? [...prev.selectedFacilities, amenityId]
        : prev.selectedFacilities.filter((id) => id !== amenityId);
      setChangedFilters((prevChanged) => ({ ...prevChanged, selectedFacilities: true }));
      fetchRooms({ ...prev, selectedFacilities: updated });
      return { ...prev, selectedFacilities: updated };
    });
  };

  const updateGuestRating = (rating: string) => updateFilter('guestRating', rating);
  const updateRoomType = (type: number | undefined) => updateFilter('roomType', type);
  const updateFloor = (floor: number | undefined) => updateFilter('floor', floor);

  const updateMinPrice = (value: number) => {
    updateFilter('range', [
      Math.max(0, Math.min(value, filterState.range[1])),
      filterState.range[1],
    ]);
  };

  const updateMaxPrice = (value: number) => {
    updateFilter('range', [filterState.range[0], Math.max(filterState.range[0], value)]);
  };

  return {
    filterState,
    searchParams,
    rooms,
    loading: loading || filterLoading,
    error: error || filterError,
    openFacilities,
    openRoomType,
    setOpenFacilities,
    setOpenRoomType,
    handleSearch,
    updateRange,
    updateFacilities,
    updateGuestRating,
    updateRoomType,
    updateFloor,
    updateMinPrice,
    updateMaxPrice,
    refetch: fetchRooms,
  };
};

export default useRoomFilter;
