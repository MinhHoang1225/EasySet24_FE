import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Pagination from '@/components/ui/pagination';

import { fetchUserList } from '@/services/guest';

type Guest = {
  reservationId: string;
  name: string;
  roomNumber: string;
  totalAmount: number | string;
  status: string;
};

const statusClasses: Record<string, string> = {
  'Check in': 'bg-[#E8F1FD] text-blue-500',
  'Check out': 'bg-red-50 text-red-400',
  'No-show': 'bg-green-50 text-green-500',
  Cancelled: 'bg-yellow-50 text-yellow-500',
};

const itemsPerPage = 10;

export default function GuestPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [tab, setTab] = useState<'Check in' | 'Check out' | ''>('');
  const [guests, setGuests] = useState<Guest[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchUserList({ page: currentPage, perpage: itemsPerPage })
      .then((res) => {
        const users = res.data?.users || [];
        const guests: Guest[] = [];
        users.forEach((user: any) => {
          (user.bookings || []).forEach((booking: any) => {
            (booking.booking_details || []).forEach((detail: any) => {
              guests.push({
                reservationId: booking.booking_id?.toString() || '',
                name: user.email,
                roomNumber: detail.room?.name || '',
                totalAmount: booking.total_price,
                status: booking.status,
              });
            });
          });
        });
        setGuests(guests);
        setTotalPages(res.data?.pagination?.totalPages || 1);
      })
      .finally(() => setLoading(false));
  }, [currentPage]);

  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-6">
        <Button
          variant="outline"
          className={`rounded-full px-6 py-2 font-semibold transition-colors ${tab === 'Check in' ? 'bg-white text-adminLayout-primary-600 border-adminLayout-primary-500 shadow-sm' : 'bg-white text-adminLayout-grey-500 border-adminLayout-grey-300 hover:text-adminLayout-primary-600 hover:border-adminLayout-primary-500'}`}
          style={{
            boxShadow: tab === 'Check in' ? '0 2px 8px 0 rgba(16, 30, 54, 0.04)' : undefined,
          }}
          onClick={() => setTab('Check in')}
        >
          Check in
        </Button>
        <Button
          variant="outline"
          className={`rounded-full px-6 py-2 font-semibold transition-colors ${tab === 'Check out' ? 'bg-white text-adminLayout-primary-600 border-adminLayout-primary-500 shadow-sm' : 'bg-white text-adminLayout-grey-500 border-adminLayout-grey-300 hover:text-adminLayout-primary-600 hover:border-adminLayout-primary-500'}`}
          style={{
            boxShadow: tab === 'Check out' ? '0 2px 8px 0 rgba(16, 30, 54, 0.04)' : undefined,
          }}
          onClick={() => setTab('Check out')}
        >
          Check out
        </Button>
      </div>
      <div className="overflow-hidden rounded-xl border border-adminLayout-grey-200">
        <table className="min-w-full table-fixed text-left text-sm bg-white">
          <thead className="bg-adminLayout-grey-50 text-adminLayout-grey-500 border">
            <tr>
              <th className="p-3 font-medium">Reservation ID</th>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Room Number</th>
              <th className="p-3 font-medium">Total amount</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium text-right"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-8">
                  Loading...
                </td>
              </tr>
            ) : guests.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8">
                  No data
                </td>
              </tr>
            ) : (
              guests.map((guest, idx) => (
                <tr
                  key={guest.reservationId + idx}
                  className={
                    `border-b` +
                    (tab === 'Check in' || tab === 'Check out'
                      ? ' hover:bg-adminLayout-grey-50'
                      : '')
                  }
                >
                  <td className="p-3 font-medium">{guest.reservationId}</td>
                  <td className="p-3">{guest.name}</td>
                  <td className="p-3">{guest.roomNumber}</td>
                  <td className="p-3">${guest.totalAmount}</td>
                  <td className="p-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${statusClasses[guest.status]}`}
                    >
                      {guest.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <Button variant="ghost" className="w-8 h-8 flex items-center justify-center">
                      <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                        <circle cx="10" cy="4" r="1.25" fill="#A0AEC0" />
                        <circle cx="10" cy="10" r="1.25" fill="#A0AEC0" />
                        <circle cx="10" cy="16" r="1.25" fill="#A0AEC0" />
                      </svg>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center mt-6 text-sm">
        <Button
          variant="outline"
          onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
          className="text-adminLayout-grey-400 border-adminLayout-grey-200 min-w-[90px] flex items-center gap-2"
          disabled={currentPage === 1}
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path
              d="M10 12L6 8L10 4"
              stroke="#A0AEC0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </Button>
        <div className="space-x-2">
          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            return (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                className={
                  currentPage === page
                    ? 'bg-adminLayout-primary-50 text-adminLayout-primary-600 border-adminLayout-primary-500 font-semibold rounded-full px-4 py-2'
                    : 'text-adminLayout-grey-400 border-none rounded-full px-4 py-2'
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            );
          })}
        </div>
        <Button
          variant="outline"
          onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
          className="text-adminLayout-grey-400 border-adminLayout-grey-200 min-w-[90px] flex items-center gap-1"
          disabled={currentPage === totalPages}
        >
          Next
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path
              d="M6 4L10 8L6 12"
              stroke="#A0AEC0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Button>
      </div>
    </div>
  );
}
