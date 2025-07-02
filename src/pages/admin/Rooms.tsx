import React, { useState, useEffect } from 'react';
import AddRoomForm from '../../components/common/AddRoomForm';
import { MoreVertical } from 'lucide-react';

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
];

const statusClasses: Record<Room['status'], string> = {
  Available: 'bg-adminLayout-primary-50 text-adminLayout-primary-400',
  Booked: 'bg-adminLayout-red-50 text-adminLayout-red-400',
  Reserved: 'bg-adminLayout-success-50 text-adminLayout-success-400',
  Waitlist: 'bg-adminLayout-warning-50 text-adminLayout-warning-400',
  Blocked: 'bg-adminLayout-warning-50 text-adminLayout-warning-400',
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
      {showForm && (
        <AddRoomForm
          onClose={() => setShowForm(false)}
          onSave={(newRoom: Room) => handleAddRoom(newRoom)}
        />
      )}

      <h2 className="text-gray-400 text-sm mb-6">Room</h2>

      <div className="flex justify-between items-center mb-6 rounded-md">
        <div className="space-x-2">
          {['All', 'Available', 'Booked'].map((value) => (
            <button
              key={value}
              className={`px-6 py-2 border text-sm font-medium rounded-full ${
                filter === value
                  ? 'text-adminLayout-primary-600 border-adminLayout-primary-600 bg-adminLayout-primary-50'
                  : 'text-adminLayout-grey-600 border border-gray-300 hover:text-adminLayout-primary-600 hover:border-adminLayout-primary-600'
              }`}
              onClick={() => setFilter(value as Room['status'] | 'All')}
            >
              {value} ({
                value === 'All' ? rooms.length : rooms.filter((r) => r.status === value).length
              })
            </button>
          ))}
        </div>
        <button
          className="bg-adminLayout-primary-500 hover:bg-adminLayout-primary-600 text-white px-6 py-2 rounded-md"
          onClick={() => setShowForm(true)}
        >
          Add room
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm bg-white">
          <thead className="bg-adminLayout-grey-50 text-adminLayout-grey-500 border">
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
                <td className="p-3 font-semibold text-adminLayout-grey-900">{room.number}</td>
                <td className="p-3 text-adminLayout-grey-600">{room.bed}</td>
                <td className="p-3 text-adminLayout-grey-600">{room.floor}</td>
                <td className="p-3 text-adminLayout-grey-600">{room.facilities}</td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${statusClasses[room.status]}`}>
                    {room.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <button className="text-adminLayout-grey-600 hover:text-adminLayout-grey-700">
                    <MoreVertical className="w-5 h-5" />
                  </button>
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
            className="px-6 py-2 rounded-md text-adminLayout-grey-500 hover:text-adminLayout-grey-600 border"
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
                    ? 'text-adminLayout-gray-600 font-semibold border border-adminLayout-primary-500'
                    : 'hover:text-adminLayout-primary-600 text-adminLayout-grey-500'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            className="px-6 py-2 rounded-md text-adminLayout-grey-400 hover:text-adminLayout-primary-600 border"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Rooms;
