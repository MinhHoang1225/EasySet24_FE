import React, { useState, useEffect } from 'react';
import AdminPagination from '@/components/ui/admin-pagination';
import { getRate } from '@/services/admin';
import { Rate } from '@/types/admin';

export default function RateAdmin() {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [rate, setRate] = useState<Rate[]>([]);

  const perPage = 10;

  const fetchRate = async () => {
    try {
      setLoading(true);
      const res = await getRate(currentPage, perPage);
      setRate(res.data);
      setTotalPages(res.pagination.totalPages);
    } catch (error) {
      console.error('Failed to fetch guest list:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect (() => {
    fetchRate();
  }, [currentPage]);

const overviewRate = rate.length > 0 ? [
  {
    title: 'Total Rooms',
    value: rate.reduce((acc, item) => acc + Number(item.total_rooms), 0),
  },
  {
    title: 'Booked Rooms',
    value: rate.reduce((acc, item) => acc + Number(item.occupied_rooms), 0),
  },
  {
    title: 'Total Revenue',
    value: `$${rate
      .reduce((acc, item) => acc + Number(item.total_revenue), 0)
      .toFixed(2)}`,
  },
] : [];

const formatUSD = (value: string | number | null | undefined) => {
  const number = Number(
    typeof value === 'string' ? value.replace(/[^0-9.-]+/g, '') : value
  );

  if (isNaN(number)) return '$0.00';

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(number);
};

  return (
    <div className="bg-white h-full p-4">
      <div className="bg-adminLayout-grey-250 rounded-lg font-medium text-adminLayout-grey-600 mb-8">
        <div className="p-6 flex justify-between justify-items-center">
            {overviewRate.map((item)=> (
<div className="space-y-2">
            <h1>{item.title}</h1>
            <div className="font-semibold text-adminLayout-primary-600 text-3xl text-center">{item.value}</div>
          </div>
            ))}
          
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-adminLayout-grey-250">
        <table className="min-w-full table-fixed text-left text-sm bg-white">
          <thead className="bg-adminLayout-grey-10 text-adminLayout-grey-20 border">
            <tr>
              <th className="p-3 font-medium">Room type</th>
              <th className="p-3 font-medium">Original Price</th>
              <th className="p-3 font-medium">Total Rooms</th>
              <th className="p-3 font-medium">Booked Rooms</th>
              <th className="p-3 font-medium">Total Revenue</th>
            </tr>
          </thead>
          <tbody className="text-adminLayout-grey-30">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : rate.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-400">
                  No guests found.
                </td>
              </tr>
            ) : (
              rate.map((rate) => (
                <tr key={rate.room_type_name} className="border-t">
                  <td className="p-3">{rate.room_type_name}</td>
                  <td className="p-3">{rate.original_price}</td>
                  <td className="p-3">{rate.total_rooms}</td>
                  <td className="p-3">{rate.occupied_rooms}</td>
                  <td className="p-3">{formatUSD(rate.total_revenue)}</td>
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
