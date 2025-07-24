import React, { useEffect, useState } from 'react';
import { GuestList } from '@/types/admin';
import { getGuestList, updateUserStatus } from '@/services/admin';
import AdminPagination from '@/components/ui/admin-pagination';

const statusClasses: Record<string, string> = {
  Active: 'bg-green-100 text-green-700 cursor-pointer',
  Blocked: 'bg-red-100 text-red-700 cursor-pointer',
};

export default function User() {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [guests, setGuests] = useState<GuestList[]>([]);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const perPage = 10;

  const fetchGuest = async () => {
    try {
      setLoading(true);
      const res = await getGuestList(currentPage, perPage);
      setGuests(res.data);
      setTotalPages(res.pagination.totalPages);
    } catch (error) {
      console.error('Failed to fetch guest list:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuest();
  }, [currentPage]);

  const handleToggleStatus = async (guestId: number, currentStatus: string) => {
    const newStatus = currentStatus === 'Active' ? 'blocked' : 'active';
    try {
      setUpdatingId(guestId);
      await updateUserStatus(guestId, newStatus);
      const updatedGuests = guests.map((guest) =>
        guest.guest_number === guestId
          ? { ...guest, status: newStatus === 'active' ? 'Active' : 'Blocked' }
          : guest
      );
      setGuests(updatedGuests);
    } catch (error) {
      console.error('Failed to update user status:', error);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="bg-white p-4">
      <div>Noi hien toast</div>
      <div className="overflow-hidden rounded-xl border border-adminLayout-grey-250">
        <table className="min-w-full table-fixed text-left text-sm bg-white">
          <thead className="bg-adminLayout-grey-10 text-adminLayout-grey-20 border">
            <tr>
              <th className="p-3 font-medium">Guest ID</th>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Email</th>
              <th className="p-3 font-medium">Phone</th>
              <th className="p-3 font-medium">Address</th>
              <th className="p-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-adminLayout-grey-30">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : guests.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-400">
                  No guests found.
                </td>
              </tr>
            ) : (
              guests.map((guest) => (
                <tr key={guest.guest_number} className="border-t">
                  <td className="p-3">{guest.guest_number}</td>
                  <td className="p-3">{guest.name}</td>
                  <td className="p-3">{guest.email}</td>
                  <td className="p-3">{guest.phone}</td>
                  <td className="p-3">{guest.address}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-full font-medium ${
                        statusClasses[guest.status] || ''
                      }`}
                      onClick={() => handleToggleStatus(guest.guest_number, guest.status)}
                    >
                      {updatingId === guest.guest_number ? 'Updating...' : guest.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <AdminPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
