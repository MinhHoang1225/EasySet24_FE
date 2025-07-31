import React, { useState, useEffect, useRef } from 'react';
import AddRoomForm, { FormValues } from '@/components/common/AddRoomForm';
import Pagination from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { Room } from '@/types/room';
import { getAllRooms, createRoom, updateRoom, deleteRoom } from '@/services/roomService';

const statusClasses: Record<Room['status'], string> = {
  available: 'bg-adminLayout-primary-50 text-adminLayout-primary-400',
  booked: 'bg-adminLayout-red-50 text-adminLayout-red-400',
  occupied: 'bg-adminLayout-success-50 text-adminLayout-success-400',
  maintenance: 'bg-adminLayout-warning-50 text-adminLayout-warning-400',
};

const itemsPerPage = 8;

export default function Rooms() {
  const [rooms, setRooms] = useState<{ data: Room[]; total: number; totalPages: number }>({
    data: [],
    total: 0,
    totalPages: 1,
  });
  const [filter, setFilter] = useState<'All' | Room['status']>('All');
  const [showForm, setShowForm] = useState(false);
  const [editRoom, setEditRoom] = useState<Room | null>(null);
  const [viewRoom, setViewRoom] = useState<Room | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const menuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    fetchRooms(currentPage, filter);
  }, [currentPage]);

  const fetchRooms = async (page = 1, filterStatus: 'All' | Room['status'] = 'All') => {
    try {
      const params: any = { page, limit: itemsPerPage };
      if (filterStatus !== 'All') params.status = filterStatus;
      const res = await getAllRooms(params);
      setRooms({
        data: res.data,
        total: res.total,
        totalPages: res.totalPages,
      });
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  useEffect(() => {
    fetchRooms(currentPage, filter);
  }, [currentPage, filter]);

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

  const totalPages = rooms.totalPages;
  const pageRooms = rooms.data;

  const handleAddRoom = async (newRoom: FormValues) => {
    try {
      const payload = {
        ...newRoom,
        amenities: Array.isArray(newRoom.amenities) ? newRoom.amenities : [],
        image_urls: newRoom.image_urls || [],
      };
      await createRoom(payload);
      setShowForm(false);
      await fetchRooms(currentPage, filter);
      alert('Room added successfully!');
    } catch (error) {
      alert('Failed to create room.');
      console.error(error);
    }
  };

  const handleEditRoom = async (updated: FormValues) => {
    try {
      if (!editRoom || !editRoom.room_id) return;
      const payload = {
        ...updated,
        amenities: Array.isArray(updated.amenities) ? updated.amenities : [],
        image_urls: updated.image_urls || [],
      };
      await updateRoom(editRoom.room_id, payload);
      setEditRoom(null);
      alert('Room updated successfully!');
      fetchRooms(currentPage, filter);
    } catch (error) {
      alert('Failed to update room.');
      console.error(error);
    }
  };
  const handleDeleteRoom = async (room_id: number) => {
    const confirmed = window.confirm('Are you sure you want to delete this room?');
    if (!confirmed) return;

    try {
      await deleteRoom(room_id);
      fetchRooms(currentPage, filter);
    } catch (error) {
      alert('Failed to delete room.');
      console.error(error);
    }
  };

  const mapRoomToFormValues = (room: Room): FormValues => ({
    name: room.name,
    status: room.status,
    description: room.description ?? '',
    room_type_id: String(room.room_type_id),
    room_level_id: room.room_level_id ? String(room.room_level_id) : '',
    floor_id: room.floor_id,
    images: null,
    amenities: Array.isArray(room.amenities)
      ? room.amenities.map((a: any) => (typeof a === 'string' ? a : a.name)).filter(Boolean)
      : typeof room.amenities === 'string' && room.amenities
        ? (room.amenities as string)
            .split(',')
            .map((a: string) => a.trim())
            .filter(Boolean)
        : [],
    image_urls: room.image_urls ?? [],
  });

  return (
    <div className="p-4 bg-white">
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
              {value} {filter === value ? `(${rooms.total})` : ''}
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

      {rooms.data.length === 0 ? (
        <div className="text-center text-adminLayout-grey-40 py-8">No rooms found.</div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-adminLayout-grey-200">
          <table className="w-full text-left text-sm bg-white">
            <thead className="bg-adminLayout-grey-10 text-adminLayout-grey-20 border">
              <tr>
                <th className="p-3 font-medium">Room Number</th>
                <th className="p-3 font-medium">Room Type</th>
                <th className="p-3 font-medium">Room Level</th>
                <th className="p-3 font-medium">Room Floor</th>
                <th className="p-3 font-medium">Room Amenities</th>
                <th className="p-3 font-medium">Original Price</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="text-adminLayout-grey-30">
              {pageRooms.map((room) => (
                <tr key={room.room_id} className="border-b hover:bg-adminLayout-grey-50">
                  <td className="p-3 font-medium">{room.name}</td>
                  <td className="p-3">{room.room_type_name}</td>
                  <td className="p-3">{room.room_level_name ?? '-'}</td>
                  <td className="p-3">{`Floor ${room.floor_id ?? '-'}`}</td>
                  <td className="p-3">
                    {Array.isArray(room.amenities) && room.amenities.length > 0
                      ? room.amenities
                          .map((a: any) => (typeof a === 'string' ? a : a.name))
                          .join(', ')
                      : '-'}
                  </td>
                  <td className="p-3">${room.room_type_price}</td>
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
                      {room.status === 'available' && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteRoom(room.room_id)}
                        >
                          <Trash2 className="w-3 h-3 text-black" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </div>
  );
}
