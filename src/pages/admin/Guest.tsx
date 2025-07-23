import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Pagination from '@/components/ui/pagination';

import { fetchUserList, fetchCheckInStatus, fetchCheckOutStatus } from '@/services/guest';

type Guest = {
  reservationId: string;
  name: string;
  roomNumber: string;
  totalAmount: number | string;
  status: string;
};

const statusClasses: Record<string, string> = {
  'Check in': 'bg-[#E8F1FD] text-blue-500',
  'Check out': 'bg-[#FEECEB] text-red-400',
  'No-show': 'bg-[#E7F8F0] text-green-500',
  Cancelled: 'bg-[#FEF4E6] text-yellow-500',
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

    const fetchData = async () => {
      try {
        if (tab === 'Check in') {
          const res = await fetchCheckInStatus();
          const checkinGuests = res.data?.users || [];
          setGuests(
            checkinGuests.map((guest: any) => ({
              reservationId: guest.booking_id?.toString() || '',
              name: guest.name || guest.email,
              roomNumber: guest.room_name || '',
              totalAmount: guest.total_price || 0,
              status: 'Check in',
            }))
          );
          setTotalPages(1);
        } else if (tab === 'Check out') {
          const res = await fetchCheckOutStatus();
          const checkoutGuests = res.data?.users || [];
          setGuests(
            checkoutGuests.map((guest: any) => ({
              reservationId: guest.booking_id?.toString() || '',
              name: guest.name || guest.email,
              roomNumber: guest.room_name || '',
              totalAmount: guest.total_price || 0,
              status: 'Check out',
            }))
          );
          setTotalPages(1);
        } else {
          const res = await fetchUserList({ page: currentPage, perpage: itemsPerPage });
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
        }
      } catch (error) {
        console.error('Lỗi khi fetch dữ liệu:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tab, currentPage]);

  return (
    <div className="p-4 bg-white">
      <div className="flex items-center gap-2 mb-6">
        <Button
          variant="outline"
          className={`rounded-full px-6 py-2 font-semibold transition-colors ${
            tab === 'Check in'
              ? 'bg-white text-adminLayout-primary-600 border-adminLayout-primary-500 shadow-sm'
              : 'bg-white text-adminLayout-grey-500 border-adminLayout-grey-300 hover:text-adminLayout-primary-10 hover:border-adminLayout-primary-500 hover:bg-[#E8F1FD]'
          }`}
          style={{
            boxShadow: tab === 'Check in' ? '0 2px 8px 0 rgba(16, 30, 54, 0.04)' : undefined,
          }}
          onClick={() => {
            setCurrentPage(1);
            setTab((prev) => (prev === 'Check in' ? '' : 'Check in'));
          }}
        >
          Check in
        </Button>

        <Button
          variant="outline"
          className={`rounded-full px-6 py-2 font-semibold transition-colors ${
            tab === 'Check out'
              ? 'bg-white text-adminLayout-primary-600 border-adminLayout-primary-500 shadow-sm'
              : 'bg-white text-adminLayout-grey-500 border-adminLayout-grey-300 hover:text-adminLayout-primary-10 hover:border-adminLayout-primary-500 hover:bg-[#E8F1FD]'
          }`}
          style={{
            boxShadow: tab === 'Check out' ? '0 2px 8px 0 rgba(16, 30, 54, 0.04)' : undefined,
          }}
          onClick={() => {
            setCurrentPage(1);
            setTab((prev) => (prev === 'Check out' ? '' : 'Check out'));
          }}
        >
          Check out
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border border-adminLayout-grey-250">
        <table className="min-w-full table-fixed text-left text-sm bg-white">
          <thead className="bg-adminLayout-grey-10 text-adminLayout-grey-20 border">
            <tr>
              <th className="p-3 font-medium">Reservation ID</th>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Room Number</th>
              <th className="p-3 font-medium">Total amount</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium text-right"></th>
            </tr>
          </thead>
          <tbody className="text-adminLayout-grey-30">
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
                  className={`border-b ${
                    tab === 'Check in' || tab === 'Check out' ? 'hover:bg-adminLayout-grey-50' : ''
                  }`}
                >
                  <td className="p-3 font-medium">{guest.reservationId}</td>
                  <td className="p-3">{guest.name}</td>
                  <td className="p-3">{guest.roomNumber}</td>
                  <td className="p-3">${guest.totalAmount}</td>
                  <td className="p-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        statusClasses[guest.status] || 'bg-gray-100 text-gray-500'
                      }`}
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

      {tab === '' && (
        <div className="flex justify-between items-center mt-6 text-sm">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
            className="text-adminLayout-grey-400 border-adminLayout-grey-200 min-w-[90px] flex items-center gap-2"
            disabled={currentPage === 1}
          >
            Previous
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
                      ? 'bg-adminLayout-primary-50 text-adminLayout-primary-600 border-adminLayout-primary-500 font-semibold rounded-md w-9 h-9 p-0 '
                      : 'text-adminLayout-grey-400 border-none rounded-md w-9 h-9 p-0'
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
          </Button>
        </div>
      )}
    </div>
  );
}
