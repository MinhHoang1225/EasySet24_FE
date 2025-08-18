import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import AdminPagination from '@/components/ui/admin-pagination';
import { getRate } from '@/services/admin';
import { Rate } from '@/types/admin';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
].map((label, index) => ({ label, value: (index + 1).toString() }));

const currentYear = dayjs().year();
const years = Array.from({ length: 6 }, (_, i) => (currentYear + i).toString());

const formatUSD = (value: number | string) => {
  const num = Number(value);
  if (isNaN(num)) return '$0';
  
  return new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD' 
  })
    .format(num)
    .replace(/\.00$/, ''); 
};


export default function RateAdmin() {
  const [currentPage, setCurrentPage] = useState(1);
  const [rate, setRate] = useState<Rate[]>([]);
  const [loading, setLoading] = useState(false);
  const [month, setMonth] = useState((dayjs().month() + 1).toString());
  const [year, setYear] = useState(dayjs().year().toString());

  const [totalPages, setTotalPages] = useState(1);
  const [bestSeller, setBestSeller] = useState('');
  const [totalRoom, setTotalRoom] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const perPage = 10;

  useEffect(() => {
    const fetchRate = async () => {
      try {
        setLoading(true);
        const res = await getRate(currentPage, perPage, month, Number(year));
        setRate(res.rate);
        setBestSeller(res.best_seller_room || 'No room');
        setTotalPages(res.pagination?.totalPages || 1);
        setTotalRoom(res.total_room || 0);
        setTotalRevenue(res.total_renevue || 0);
      } catch (err) {
        console.error('Failed to fetch rate:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRate();
  }, [currentPage, perPage, month, year]);

  return (
    <div className="bg-white p-4 space-y-6">
      {/* Filter controls */}
      <div className="flex gap-4 items-center">
        <Select value={month} onValueChange={setMonth}>
          <SelectTrigger className="w-28 border-2 border-adminLayout-grey-300 items_center justify-center gap-3 pt-3">
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            {months.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className="w-28 border-2 border-adminLayout-grey-300  items_center justify-center gap-3 pt-3">
            <SelectValue placeholder="Select year" />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={y}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Statistic summary */}
      <div className="bg-adminLayout-grey-250 rounded-lg font-medium text-adminLayout-grey-600">
        <div className="p-6 flex justify-between text-center">
          <div>
            <div className="text-sm text-gray-500 mb-1">Best-seller room</div>
            <div className="text-2xl font-semibold text-adminLayout-primary-600">{bestSeller}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500 mb-1">Total Rooms</div>
            <div className="text-2xl font-semibold text-adminLayout-primary-600">{totalRoom}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500 mb-1">Total Revenue</div>
            <div className="text-2xl font-semibold text-adminLayout-primary-600">
              {formatUSD(totalRevenue)}
            </div>
          </div>
        </div>
      </div>

      {/* Data table */}
      <div className="overflow-hidden rounded-xl border border-adminLayout-grey-250">
        <table className="min-w-full table-fixed text-left text-sm bg-white">
          <thead className="bg-adminLayout-grey-10 text-adminLayout-grey-20 border">
            <tr>
              <th className="p-3">Room Number</th>
              <th className="p-3">Room Type</th>
              <th className="p-3">Room Level</th>
              <th className="p-3">Original Price</th>
              <th className="p-3">Deal Name</th>
              <th className="p-3">Number of Booking</th>
              <th className="p-3">Total Revenue</th>
            </tr>
          </thead>
          <tbody className="text-adminLayout-grey-30">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-400">
                  <span className="animate-pulse">Loading data...</span>
                </td>
              </tr>
            ) : (
              rate.map((item) => (
                <tr key={item.room_id} className="border-t">
                  <td className="p-3">{item.room_number}</td>
                  <td className="p-3">{item.room_type}</td>
                  <td className="p-3">{item.room_level}</td>
                  <td className="p-3">{formatUSD(item.original_price)}</td>
                  <td className="p-3">{item.deal_name || 'No deal'}</td>
                  <td className="p-3">{item.number_of_booking}</td>
                  <td className="p-3">{formatUSD(item.total_revenue)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <AdminPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
