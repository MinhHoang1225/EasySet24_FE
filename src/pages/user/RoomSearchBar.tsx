import React, { useState } from 'react';
import SearchBar, { RoomSearchFormValues } from '@/components/common/SearchBar';
import RoomCard from '@/components/common/RoomCard';
import axios from 'axios';

export default function LandingPage() {
  const [availableRooms, setAvailableRooms] = useState([]);

  const handleSearch = async (formData: RoomSearchFormValues) => {
    try {
      const params = new URLSearchParams({
        check_in_date: formData.check_in.toISOString(),
        check_out_date: formData.check_out.toISOString(),
        max_people: formData.max_people.toString(),
        room_type: formData.room_type,
      });
      console.log('Query Params:', params.toString());
      const res = await axios.get(`/api/rooms/filter?${params.toString()}`);
      setAvailableRooms(res.data.rooms || []);
    } catch (error) {
      alert('Error connecting to server');
      console.error(error);
    }
  };

  return (
    <div className="px-4 py-8">
      <SearchBar onSearch={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {availableRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}
