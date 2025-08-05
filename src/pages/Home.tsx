import React, { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchBar from '@/components/common/SearchBar';
import { useRooms } from '@/hooks/useRooms';
import { Card } from '@/components/ui/card';
import { getAccessToken } from '@/lib/auth';
import LandingPage from './LandingPage';
import Loading from '@/components/common/Loading';
import { motion } from 'framer-motion';
import { RoomSearchFormValues } from '@/types/index';

const Home: React.FC = () => {
  const token = getAccessToken();
  const navigate = useNavigate();
  const { rooms, loading } = useRooms(1, 12);

  const handleSearch = useCallback(
    (params: RoomSearchFormValues) => {
      console.log('Search Params:', params);
      const queryString = new URLSearchParams({
        check_in: params.check_in.toISOString(),
        check_out: params.check_out.toISOString(),
        max_people: params.people?.toString() || '1',
        room_level: params.room_level?.toString() || '',
      }).toString();
      console.log('Query String:', queryString);
      navigate(`/rooms?${queryString}`);
    },
    [navigate]
  );

  // truyền param cho room detail
  const location = useLocation();

  const handleCardClick = (roomId: number) => {
    const currentQueryString = location.search || '';
    console.log('Navigate to:', `/rooms/${roomId}${currentQueryString}`);
    navigate(`/rooms/${roomId}${currentQueryString}`);
  };

  if (token) return <LandingPage />;

  return (
    <>
      <img src="/assets/images/banner-guest.png" alt="Banner" className="block w-full h-auto" />
      {/* Truyền handleSearch vào SearchBar */}
      <SearchBar onSearch={handleSearch} />
      <section className="flex-col items-center mx-10 mb-16">
        <h2 className="mb-2 text-3xl font-bold">Explore Stays In Trending Destinations</h2>
        <p className="mb-8 text-lg font-semibold">Find hot Stays!</p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[2rem]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Loading variant="card" size="md" cardVariant="vertical" className="mt-6" />
              </motion.div>
            ))
          ) : rooms.length > 0 ? (
            rooms.map((room, index) => (
              <motion.div
                key={room.room_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card
                  variant="vertical"
                  name={room.name}
                  description={room.description}
                  imageUrl={`http://localhost:8000${room.images?.[0] || '/placeholder.jpg'}`}
                  roomType={room.room_type_name}
                  roomLevel={room.room_level_name}
                  onClick={() => handleCardClick(room.room_id)}
                  className="cursor-pointer"
                />
              </motion.div>
            ))
          ) : (
            <p className="text-lg text-gray-500 col-span-full">No rooms available.</p>
          )}
        </motion.div>
      </section>
    </>
  );
};

export default Home;
