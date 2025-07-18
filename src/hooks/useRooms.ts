import { useEffect, useState } from 'react';
import { getAllRooms } from '@/services/roomService';
import { Room } from '@/types';

export const useRooms = (page = 1, perPage = 12) => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await getAllRooms(page, perPage);
        setRooms(res.data.data);
        console.log(res.data.data);
      } catch (err) {
        setError('Error fetching rooms');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, [page, perPage]);

  return { rooms, loading, error };
};
