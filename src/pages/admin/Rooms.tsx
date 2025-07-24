import React, { useState, useEffect, useRef } from 'react';
import AddRoomForm, { FormValues } from '@/components/common/AddRoomForm';
import Pagination from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { RoomStatus } from '@/constants';
import { Room } from '@/types/room';
import { getAllRooms, createRoom, updateRoom } from '@/services/roomService';

const statusClasses: Record<Room['status'], string> = {
  available: 'bg-adminLayout-primary-50 text-adminLayout-primary-400',
  booked: 'bg-adminLayout-red-50 text-adminLayout-red-400',
  occupied: 'bg-adminLayout-success-50 text-adminLayout-success-400',
  maintenance: 'bg-adminLayout-warning-50 text-adminLayout-warning-400',
};

const itemsPerPage = 8;

export default function Rooms() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [filter, setFilter] = useState<'All' | Room['status']>('All');
  const [showForm, setShowForm] = useState(false);
  const [editRoom, setEditRoom] = useState<Room | null>(null);
  const [viewRoom, setViewRoom] = useState<Room | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const menuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const rooms = await getAllRooms();
      setRooms(rooms);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const ref = menuOpen ? menuRefs.current[menuOpen] : null;
      if (ref && !ref.contains(event.target as Node)) {
        setMenuOpen(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const filteredRooms = filter === 'All' ? rooms : rooms.filter((r) => r.status === filter);
  const totalPages = Math.ceil(filteredRooms.length / itemsPerPage);
  const pageRooms = filteredRooms.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAddRoom = async (newRoom: FormValues) => {
    try {
      const res = await createRoom(newRoom);
      setRooms((prev) => [...prev, res.room]);
      setShowForm(false);
    } catch (error) {
      alert('Failed to create room.');
      console.error(error);
    }
  };

  const handleEditRoom = async (updated: FormValues) => {
    try {
      if (!updated.room_id) return;
      const res = await updateRoom(updated.room_id, updated);
      setRooms((prev) => prev.map((r) => (r.id === updated.room_id ? res.room : r)));
      setEditRoom(null);
    } catch (error) {
      alert('Failed to update room.');
      console.error(error);
    }
  };

  const mapRoomToFormValues = (room: Room): FormValues => ({
    name: room.name,
    number: room.name, // hoặc số phòng nếu name là số phòng
    bed: 'Single bed', // nếu chưa có thì hardcode
    floor: `Floor ${room.floor_id ?? 1}`,
    status: room.status,
    price: parseFloat(room.price),
    description: room.description ?? '',
    facilities: room.amenities?.map((a) => a.name).join(', ') ?? '',
    room_type_id: room.room_type_id,
    floor_id: room.floor_id,
    images: null, // không thể truyền lại file, chỉ preview
    amenities: room.amenities?.map((a) => a.name) ?? [],
    image_urls: room.image_urls ?? [],
  });

  return (
    <div className="p-4">
      <AddRoomForm open={showForm} onClose={() => setShowForm(false)} onSave={handleAddRoom} />

      {editRoom && (
        <AddRoomForm
          open={true}
          onClose={() => setEditRoom(null)}
          onSave={handleEditRoom}
          initialValues={mapRoomToFormValues(editRoom)}
        />
      )}

      <div className="flex justify-between items-center mb-6">
        <div className="space-x-2">
          {['All', 'available', 'booked', 'occupied', 'maintenance'].map((value) => (
            <Button
              key={value}
              variant="outline"
              className={
                filter === value
                  ? 'bg-adminLayout-primary-50 text-adminLayout-primary-600 border-adminLayout-primary-500 font-semibold rounded-full px-6 py-2'
                  : 'bg-white text-adminLayout-grey-500 border border-adminLayout-grey-300 hover:text-adminLayout-primary-600 hover:border-adminLayout-primary-500 rounded-full px-6 py-2'
              }
              onClick={() => setFilter(value as any)}
            >
              {value} (
              {(value === 'All' ? rooms : rooms.filter((r) => r.status === value))?.length ?? 0})
            </Button>
          ))}
        </div>
        <Button
          className="bg-adminLayout-primary-500 hover:bg-adminLayout-primary-600 text-white px-6 py-2 rounded-md"
          onClick={() => setShowForm(true)}
        >
          Add Room
        </Button>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center text-adminLayout-grey-40 py-8">No rooms found.</div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-adminLayout-grey-200">
          <table className="w-full text-left text-sm bg-white">
            <thead className="bg-adminLayout-grey-50 text-adminLayout-grey-500 border">
              <tr>
                <th className="p-3 font-medium">Room number</th>
                <th className="p-3 font-medium">Room type</th>
                <th className="p-3 font-medium">Room floor</th>
                <th className="p-3 font-medium">Room facility</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {pageRooms.map((room) => (
                <tr key={room.id} className="border-b hover:bg-adminLayout-grey-50">
                  <td className="p-3 font-medium">{room.name}</td>
                  <td className="p-3">{'Single bed'}</td>
                  <td className="p-3">{`Floor ${room.floor_id ?? '-'}`}</td>
                  <td className="p-3">{room.amenities?.map((a) => a.name).join(', ') ?? '-'}</td>
                  <td className="p-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${statusClasses[room.status]}`}
                    >
                      {room.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="inline-flex gap-0.5 justify-end">
                      <Button variant="ghost" size="icon" onClick={() => setEditRoom(room)}>
                        <Pencil className="w-3 h-3 text-black" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteRoom(room.id)}>
                        <Trash2 className="w-3 h-3 text-black" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

      {viewRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md animate-fadeIn">
            <h2 className="text-xl font-semibold mb-4 text-adminLayout-grey-800">Room Details</h2>
            <div className="space-y-2 text-sm text-adminLayout-grey-700">
              <p>
                <strong>Name:</strong> {viewRoom.name}
              </p>
              <p>
                <strong>Type ID:</strong> {viewRoom.room_type_id}
              </p>
              <p>
                <strong>Price:</strong> ${viewRoom.price}
              </p>
              <p>
                <strong>Description:</strong> {viewRoom.description}
              </p>
              <p>
                <strong>Status:</strong>{' '}
                <span
                  className={`inline-block px-2 py-0.5 ml-1 rounded ${statusClasses[viewRoom.status]}`}
                >
                  {viewRoom.status}
                </span>
              </p>
            </div>
            <div className="mt-6 text-right">
              <Button
                className="bg-adminLayout-primary-500 hover:bg-adminLayout-primary-600 text-white px-6 py-2 rounded-md"
                onClick={() => setViewRoom(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
