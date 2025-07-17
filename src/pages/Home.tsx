import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '@/components/common/SearchBar';
import { useRooms } from '@/hooks/useRooms';
import { Card } from '@/components/ui/card';
import { getAccessToken } from '@/lib/auth';

const Home: React.FC = () => {
  const token = getAccessToken();
  const navigate = useNavigate();
  const { rooms } = useRooms(1, 12);

  const handleCardClick = (roomId: number) => {
    navigate(`/rooms/${roomId}`);
  };

  if (token) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <h1 className="mb-4 text-4xl font-bold">Welcome to the Application</h1>
        <p className="mb-6 text-lg">You are logged in!</p>
        <div className="space-x-4">
          <a
            href="/user/profile"
            className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
          >
            Go to Profile
          </a>
          <a href="/logout" className="px-4 py-2 text-white bg-gray-500 rounded hover:bg-gray-600">
            Log Out
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <img src='./public/assets/images/banner-guest.png' alt="Banner" className="block w-full h-auto" />
      <SearchBar onSearch={(searchParams) => console.log(searchParams)} />
      <section className="flex-col items-center mx-10 ">
        <h2 className="mb-2 text-3xl font-bold">Explore Stays In Trending Destinations</h2>
        <p className="mb-8 text-lg font-semibold">Find hot Stays!</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[2rem]">
          {rooms.map((room) => (
            <Card
              key={room.room_id}
              variant="vertical"
              name={room.name}
              description={room.description}
              imageUrl={`http://localhost:8000${room.image_url || '/placeholder.jpg'}`}
              roomType={room.room_type_name}
              roomLevel={room.room_level_name}
              onClick={() => handleCardClick(room.room_id)}
              className="cursor-pointer"
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
