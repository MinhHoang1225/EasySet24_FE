import React, { useState } from 'react';
import { Room } from '../../pages/admin/Rooms';

type Props = {
  onClose: () => void;
  onSave: (newRoom: Room) => void;
};

export default function AddRoomForm({ onClose }: Props) {
  const [form, setForm] = useState({
    number: '',
    bed: '',
    facilities: '',
    description: '',
    status: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Add Room:', form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl">
        <h2 className="text-lg font-semibold mb-4">Add new room</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Room number</label>
            <input
              name="number"
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
              onChange={handleChange}
              value={form.number}
              placeholder="Enter room number"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Bed type</label>
            <select
              name="bed"
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
              onChange={handleChange}
              value={form.bed}
            >
              <option value="">Select bed type</option>
              <option value="Single bed">Single bed</option>
              <option value="Double bed">Double bed</option>
              <option value="VIP">VIP</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600">Facilities</label>
            <input
              name="facilities"
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
              onChange={handleChange}
              value={form.facilities}
              placeholder="Enter facilities..."
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              name="description"
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
              rows={3}
              onChange={handleChange}
              value={form.description}
              placeholder="Enter description..."
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Status</label>
            <select
              name="status"
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
              onChange={handleChange}
              value={form.status}
            >
              <option value="">Select status</option>
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
              <option value="Reserved">Reserved</option>
              <option value="Waitlist">Waitlist</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-sm text-gray-600 font-medium border border-gray-300 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-sm bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
