import { useState, useEffect, useCallback } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { debounce } from 'lodash';
import {
  RoomWithDetails,
  RoomListResponse,
  RoomSearchFormValues,
  UrlSearchParams,
  FilterState,
  ChangedFilters,
} from '@/types/index';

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
  const [filterState, setFilterState] = useState<FilterState>({
    range: [0, 1000],
    selectedFacilities: [],
    guestRating: '',
    roomType: '',
    floor: '',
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

    setFilterState((prev) => ({
      ...prev,
      roomType: params.room_type || '',
    }));

    setChangedFilters((prev) => ({
      ...prev,
      roomType: !!params.room_type,
    }));
  }, [location.search]);

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilterState((prev) => ({ ...prev, [key]: value }));
    setChangedFilters((prev) => ({ ...prev, [key]: true }));
  }, []);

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
      params.append('facilities', filterState.selectedFacilities.join(','));
    }
    if (changedFilters.guestRating && filterState.guestRating !== 'all') {
      params.append('guest_rating', filterState.guestRating);
    }
    if (changedFilters.roomType && filterState.roomType) {
      params.append('room_type_filter', filterState.roomType);
    }
    if (changedFilters.floor && filterState.floor) {
      params.append('floor', filterState.floor);
    }

    return params.toString();
  }, [location.search, filterState, changedFilters]);

  const fetchRooms = useCallback(
    debounce(async () => {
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
        setError('Failed to fetch rooms');
      } finally {
        setLoading(false);
      }
    }, 500),
    [buildApiParams]
  );

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleSearch = (formData: RoomSearchFormValues) => {
    const newParams: UrlSearchParams = {
      check_in: format(formData.check_in, 'yyyy-MM-dd'),
      check_out: format(formData.check_out, 'yyyy-MM-dd'),
      people: formData.people.toString(),
      room_type: formData.room_type,
    };

    const newSearchParams = new URLSearchParams(newParams);
    setSearchParams(newSearchParams);
  };

  const updateRange = (newRange: number[]) => updateFilter('range', newRange);

  const updateFacilities = (facilityId: string, checked: boolean) => {
    setFilterState((prev) => {
      const updated = checked
        ? [...prev.selectedFacilities, facilityId]
        : prev.selectedFacilities.filter((id) => id !== facilityId);

      setChangedFilters((prevChanged) => ({ ...prevChanged, selectedFacilities: true }));

      return { ...prev, selectedFacilities: updated };
    });
  };

  const updateGuestRating = (rating: string) => updateFilter('guestRating', rating);
  const updateRoomType = (type: string) => updateFilter('roomType', type);
  const updateFloor = (floor: string) => updateFilter('floor', floor);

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
    loading,
    error,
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
