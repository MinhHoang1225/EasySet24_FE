import React, { useState, useEffect } from 'react';
import AddRoomForm from '../../components/common/AddRoomForm';

export type Room = {
  number: string;
  bed: string;
  floor: string;
  status: 'Available' | 'Booked' | 'Reserved' | 'Waitlist' | 'Blocked';
  facilities: string;
};

const initialRooms: Room[] = [
  {
    number: '#001',
    bed: 'Double bed',
    floor: 'Floor - 1',
    status: 'Available',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#002',
    bed: 'Single bed',
    floor: 'Floor -2',
    status: 'Booked',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#003',
    bed: 'VIP',
    floor: 'Floor -1',
    status: 'Booked',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#004',
    bed: 'VIP',
    floor: 'Floor -1',
    status: 'Reserved',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#005',
    bed: 'Single bed',
    floor: 'Floor -1',
    status: 'Reserved',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#006',
    bed: 'Double bed',
    floor: 'Floor -2',
    status: 'Waitlist',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#007',
    bed: 'Double bed',
    floor: 'Floor -3',
    status: 'Reserved',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#008',
    bed: 'Single bed',
    floor: 'Floor -5',
    status: 'Blocked',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0011',
    bed: 'Double bed',
    floor: 'Floor - 1',
    status: 'Available',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0021',
    bed: 'Single bed',
    floor: 'Floor -2',
    status: 'Booked',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0031',
    bed: 'VIP',
    floor: 'Floor -1',
    status: 'Booked',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0041',
    bed: 'VIP',
    floor: 'Floor -1',
    status: 'Reserved',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0051',
    bed: 'Single bed',
    floor: 'Floor -1',
    status: 'Reserved',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0061',
    bed: 'Double bed',
    floor: 'Floor -2',
    status: 'Waitlist',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0071',
    bed: 'Double bed',
    floor: 'Floor -3',
    status: 'Reserved',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
  {
    number: '#0081',
    bed: 'Single bed',
    floor: 'Floor -5',
    status: 'Blocked',
    facilities: 'AC, shower, Double bed, towel, bathtub, TV',
  },
];

const statusClasses: Record<Room['status'], string> = {
  Available: 'bg-blue-50 text-blue-400',
  Booked: 'bg-red-50 text-red-400',
  Reserved: 'bg-green-50 text-green-400',
  Waitlist: 'bg-yellow-50 text-yellow-400',
  Blocked: 'bg-yellow-50 text-yellow-400',
};

const itemsPerPage = 8;

const Rooms: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [filter, setFilter] = useState<'All' | Room['status']>('All');
  const [filteredRooms, setFilteredRooms] = useState<Room[]>(rooms);
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let updated = rooms;
    if (filter !== 'All') {
      updated = rooms.filter((room) => room.status === filter);
    }
    setFilteredRooms(updated);
    setCurrentPage(1);
  }, [filter, rooms]);

  const totalPages = Math.ceil(filteredRooms.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const pageRooms = filteredRooms.slice(startIdx, startIdx + itemsPerPage);

  const handleAddRoom = (newRoom: Room) => {
    setRooms((prev) => [...prev, newRoom]);
    setShowForm(false);
  };

  return (
    <div className="room-management p-4 relative">
      {showForm && <AddRoomForm onClose={() => setShowForm(false)} onSave={handleAddRoom} />}

      <h2 className="text-gray-400 text-sm mb-6">Room</h2>

      <div className="flex justify-between items-center mb-6 rounded-md">
        <div className="space-x-2">
          {['All', 'Available', 'Booked'].map((value) => (
            <button
              key={value}
              className={`px-6 py-2 border text-sm font-medium rounded-full ${
                filter === value
                  ? 'bg-blue-50 text-blue-600 border-blue-600'
                  : 'text-gray-600 border hover:text-blue-600 hover:border-blue-600'
              }`}
              onClick={() => setFilter(value as Room['status'] | 'All')}
            >
              {value} (
              {value === 'All' ? rooms.length : rooms.filter((r) => r.status === value).length})
            </button>
          ))}
        </div>
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
          onClick={() => setShowForm(true)}
        >
          Add room
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm bg-white">
          <thead className="bg-gray-50 text-gray-600 border">
            <tr>
              <th className="p-3 font-medium">Room number</th>
              <th className="p-3 font-medium">Bed type</th>
              <th className="p-3 font-medium">Room floor</th>
              <th className="p-3 font-medium">Room facility</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium text-right"></th>
            </tr>
          </thead>
          <tbody>
            {pageRooms.map((room) => (
              <tr key={room.number} className="border-b hover:bg-gray-50">
                <td className="p-3 font-semibold text-gray-900">{room.number}</td>
                <td className="p-3 text-gray-600">{room.bed}</td>
                <td className="p-3 text-gray-600">{room.floor}</td>
                <td className="p-3 text-gray-600">{room.facilities}</td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${statusClasses[room.status]}`}>
                    {room.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <button className="text-gray-500 hover:text-gray-700">⋮</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6 text-sm">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-6 py-2 rounded-md text-gray-400 hover:text-gray-600 border"
          >
            Previous
          </button>
          <div className="space-x-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-md ${
                  currentPage === i + 1
                    ? 'text-gray-600'
                    : 'hover:text-blue-600 bg-blue-50 active: text-blue-600'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            className="px-6 py-2 rounded-md text-gray-400 hover:text-blue-600 border"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Rooms;
