import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Plus } from 'lucide-react';

interface Booking {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  status: 'due-in' | 'checked-out' | 'due-out' | 'checked-in' | 'cancelled';
  room: string;
}

const GanttChart: React.FC = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day
  const [currentStartDate, setCurrentStartDate] = useState(today);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch data from API
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/bookings/all');
        if (!response.ok) {
          throw new Error('Failed to load timeline. Please try again later.');
        }
        const result = await response.json();

        // Map API data to Booking interface
        const mappedBookings: Booking[] = result.data
          .filter((item: any) => {
            const checkInDate = new Date(item.check_in_date);
            const checkOutDate = new Date(item.check_out_date);
            return checkOutDate >= checkInDate; // Filter out invalid data
          })
          .map((item: any, index: number) => {
            const uniqueId = `${item.booking_id}-${index}`;
            const checkInDate = new Date(item.check_in_date);
            const checkOutDate = new Date(item.check_out_date);
            checkInDate.setHours(0, 0, 0, 0);
            checkOutDate.setHours(0, 0, 0, 0);

            let mappedStatus: Booking['status'];
            if (item.status === 'cancelled') {
              mappedStatus = 'cancelled';
            } else if (today < checkInDate || item.status === 'booked') {
              mappedStatus = 'due-in';
            } else if (
              today.toDateString() === checkOutDate.toDateString() &&
              item.status === 'checked_in'
            ) {
              mappedStatus = 'due-out';
            } else if (
              today >= checkInDate &&
              today < checkOutDate &&
              item.status === 'checked_in'
            ) {
              mappedStatus = 'checked-in';
            } else {
              mappedStatus = 'checked-out';
            }

            return {
              id: uniqueId,
              name: item.user_name,
              startDate: checkInDate,
              endDate: checkOutDate,
              status: mappedStatus,
              room: item.room_name,
            };
          });

        setBookings(mappedBookings);
        setLoading(false);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const generateDays = (startDate: Date, count: number = 12) => {
    const days = [];
    for (let i = 0; i < count; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const days = generateDays(currentStartDate);

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentStartDate);
    const offset = direction === 'prev' ? -5 : 5;
    newDate.setDate(currentStartDate.getDate() + offset);
    setCurrentStartDate(newDate);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'due-in':
        return 'bg-[#FEF4E6] text-orange-800 border-orange-300';
      case 'checked-out':
        return 'bg-blue-200 text-blue-800 border-blue-300';
      case 'due-out':
        return 'bg-red-200 text-red-800 border-red-300';
      case 'checked-in':
        return 'bg-green-200 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-gray-200 text-gray-800 border-gray-300';
      default:
        return 'bg-gray-200 text-gray-800 border-gray-300';
    }
  };

  const getBookingPosition = (booking: Booking) => {
    const dayWidth = 100;
    const startDay = Math.max(
      0,
      Math.floor((booking.startDate.getTime() - currentStartDate.getTime()) / (1000 * 60 * 60 * 24))
    );
    const endDay = Math.min(
      11,
      Math.floor((booking.endDate.getTime() - currentStartDate.getTime()) / (1000 * 60 * 60 * 24))
    );

    if (startDay > 11 || endDay < 0) return null;

    const left = Math.max(0, startDay) * dayWidth;
    const width = (Math.min(11, endDay) - Math.max(0, startDay) + 1) * dayWidth - 8;

    return { left, width };
  };

  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  if (loading) {
    return <div className="p-6 text-gray-600">Loading...</div>;
  }

  if (error) {
    return <div className="p-6 text-adminLayout-red-500">{error}</div>;
  }

  return (
    <div className="flex-1 p-6 bg-gray-50">
      {/* Header */}
      <div className="mb-6 bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex space-x-1">
            {['Due In', 'Checked In', 'Due Out', 'Checked Out', 'Cancelled'].map(
              (status, index) => (
                <button
                  key={status}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    index === 0
                      ? 'bg-adminLayout-frontdesk-bgLightPeach text-adminLayout-frontdesk-primaryOrange'
                      : index === 1
                        ? 'bg-adminLayout-frontdesk-bgSuccessLight text-green-700 border border-green-200'
                        : index === 2
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : index === 3
                            ? 'bg-blue-100 text-blue-700 border border-blue-200'
                            : 'bg-gray-100 text-gray-700 border border-gray-200'
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
          <button className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700">
            <Plus size={16} />
            <span>Create booking</span>
          </button>
        </div>

        {/* Timeline Navigation */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateDate('prev')}
              className="p-2 transition-colors rounded-lg hover:bg-gray-100"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>

            <div className="flex items-center space-x-2">
              <Calendar size={16} className="text-gray-500" />
              <span className="font-medium text-gray-900">
                {months[currentStartDate.getMonth()]} {currentStartDate.getFullYear()}
              </span>
            </div>

            <button
              onClick={() => navigateDate('next')}
              className="p-2 transition-colors rounded-lg hover:bg-gray-100"
            >
              <ChevronRight size={20} className="text-gray-600" />
            </button>
          </div>

          <div className="text-sm text-gray-500">Showing {days.length} days</div>
        </div>

        {/* Timeline Header */}
        <div className="grid grid-cols-12 border-b border-gray-200 bg-gray-50">
          {days.map((day, index) => (
            <div key={index} className="p-4 text-center border-r border-gray-200 last:border-r-0">
              <div className="mb-1 text-xs text-gray-500">{months[day.getMonth()]}</div>
              <div
                className={`text-lg font-semibold ${
                  day.toDateString() === today.toDateString()
                    ? 'text-blue-600 bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center mx-auto'
                    : 'text-gray-900'
                }`}
              >
                {day.getDate()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gantt Chart */}
      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="relative min-h-96">
          {/* Grid Background */}
          <div className="absolute inset-0 grid grid-cols-12">
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="border-r border-gray-100 last:border-r-0" />
            ))}
          </div>

          {/* Bookings */}
          <div className="relative p-4 space-y-3">
            {bookings.length === 0 ? (
              <div className="py-10 text-center text-gray-500">No bookings available</div>
            ) : (
              bookings.map((booking, index) => {
                const position = getBookingPosition(booking);
                if (!position) return null;

                return (
                  <div
                    key={booking.id}
                    className="relative h-12 group"
                    style={{ marginTop: index > 0 ? '8px' : '0' }}
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <div
                      className={`absolute top-0 h-12 rounded-lg border-2 shadow-sm cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-105 ${getStatusColor(booking.status)}`}
                      style={{
                        left: `${position.left}px`,
                        width: `${position.width}px`,
                      }}
                    >
                      <div className="flex items-center justify-between h-full px-3">
                        <span className="text-sm font-medium truncate">{booking.name}</span>
                        <span className="text-xs opacity-75">{booking.room}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Today Line */}
          <div
            className="absolute inset-y-0 bg-blue-500 w-0.5 opacity-50"
            style={{
              left: `${(today.getDate() - currentStartDate.getDate()) * ((100 / 12) * 12)}px`,
            }}
          >
            <div className="absolute top-0 w-3 h-3 bg-blue-500 rounded-full -left-1"></div>
          </div>
        </div>
      </div>

      {/* Booking Details Popup (AC-05) */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="p-6 bg-white rounded-lg w-96">
            <h2 className="mb-4 text-lg font-semibold">Booking Details</h2>
            <div className="space-y-2">
              <p>
                <strong>Guest Name:</strong> {selectedBooking.name}
              </p>
              <p>
                <strong>Room Number:</strong> {selectedBooking.room}
              </p>
              <p>
                <strong>Check-in Date:</strong> {selectedBooking.startDate.toLocaleDateString()}
              </p>
              <p>
                <strong>Check-out Date:</strong> {selectedBooking.endDate.toLocaleDateString()}
              </p>
            </div>
            <button
              className="px-4 py-2 mt-4 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              onClick={() => setSelectedBooking(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GanttChart;
