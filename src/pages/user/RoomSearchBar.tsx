import React, { useState } from 'react';
import RoomSearchBar, { RoomSearchFormValues } from '@/components/RoomSearchBar';
import RoomCard from '@/components/common/RoomCard'; // Tạo component này để hiển thị từng phòng

export default function LandingPage() {
  const [availableRooms, setAvailableRooms] = useState([]);

  const handleSearch = async (formData: RoomSearchFormValues) => {
    try {
      const params = new URLSearchParams({
        check_in_date: formData.check_in.toISOString(),
        check_out_date: formData.check_out.toISOString(),
        people: formData.adults.toString(),
        room_type: formData.room_type,
        // amenities, min_price, max_price nếu cần thêm
      });

      const res = await fetch(`/api/rooms/filter?${params.toString()}`);
      const data = await res.json();
      setAvailableRooms(data.rooms || []);
    } catch (error) {
      alert('Error connecting to server');
      console.error(error);
    }
  };

  return (
    <div className="px-4 py-8">
      <RoomSearchBar onSearch={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {availableRooms.map((room) => (
          <RoomCard key={room.room_id} room={room} />
        ))}
      </div>
    </div>
  );
}
