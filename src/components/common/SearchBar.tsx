import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { ChevronDown, Users, CalendarDays } from 'lucide-react';

export default function RoomSearchBar() {
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [showPeopleDropdown, setShowPeopleDropdown] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState('Long Lasting');
  const [showDealDropdown, setShowDealDropdown] = useState(false);
  const [rooms, setRooms] = useState(1);
  const [availableRooms, setAvailableRooms] = useState([]);

  const [startDate, endDate] = dateRange;

  const handleSearch = async () => {
    if (!startDate || !endDate) {
      alert('Please select check-in and check-out dates.');
      return;
    }

    const response = await fetch('/api/rooms/available', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        check_in: startDate,
        check_out: endDate,
        adults,
        children,
      }),
    });

    const data = await response.json();
    setAvailableRooms(data.rooms);
  };

  return (
    <div className="bg-white py-10 px-6 md:px-10 relative">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-root-primary-500 mb-1">
          Where Is Your Next Dream Place?
        </h2>
        <p className="text-sm text-root-primary-500">
          Find Exclusive Genius Rewards In Every Corner Of The World!
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-end">
        <div className="relative w-[150px]">
          <label className="block text-xs font-semibold mb-1">Deal</label>
          <div
            onClick={() => setShowDealDropdown(!showDealDropdown)}
            className="flex items-center justify-between border border-gray-300 px-3 h-[42px] bg-white text-sm text-gray-700 cursor-pointer"
          >
            <span>{selectedDeal}</span>
            <ChevronDown className="w-5 h-5 text-gray-500" />
          </div>
          {showDealDropdown && (
            <ul className="absolute z-10 w-full bg-white border mt-1 text-sm shadow">
              {['Long Lasting', 'Flash Sale', 'Early Bird', 'Family Deal'].map((deal) => (
                <li
                  key={deal}
                  onClick={() => {
                    setSelectedDeal(deal);
                    setShowDealDropdown(false);
                  }}
                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {deal}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-end ml-auto relative gap-4 mt-4 md:mt-0">
          <div className="relative">
            <label className="block text-xs font-semibold mb-1">Passengers – Room Condition</label>
            <div
              className="flex items-center w-[300px] h-[42px] border border-gray-300 px-3 bg-white text-sm text-gray-700 cursor-pointer"
              onClick={() => setShowPeopleDropdown(!showPeopleDropdown)}
            >
              <Users className="w-5 h-5 text-gray-500 mr-2" />
              <span>{adults} Adults – {children} Children</span>
              <div className="ml-auto flex items-center gap-1">
                <span>{rooms} Room(s)</span>
                <ChevronDown className="w-5 h-5 text-gray-500" />
              </div>
            </div>

            {showPeopleDropdown && (
              <div className="absolute z-20 mt-1 bg-white border shadow p-4 text-sm w-[300px]">
                <div className="flex justify-between mb-2">
                  <span>Adults</span>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(+e.target.value)}
                    className="border rounded px-2"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Children</span>
                  <select
                    value={children}
                    onChange={(e) => setChildren(+e.target.value)}
                    className="border rounded px-2"
                  >
                    {[0, 1, 2, 3, 4, 5].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <label className="block text-xs font-semibold mb-1">Check In – Check Out</label>
            <div
              className="flex items-center w-[250px] h-[42px] border border-gray-300 px-3 bg-white text-sm text-gray-700 cursor-pointer"
              onClick={() => setShowDatePicker(!showDatePicker)}
            >
              <CalendarDays
                className={`w-5 h-5 mr-2 ${
                  showDatePicker ? 'text-blue-600' : 'text-gray-500'
                } transition-colors`}
              />
              <span>
                {startDate && endDate
                  ? `${startDate.toLocaleDateString()} – ${endDate.toLocaleDateString()}`
                  : 'Select date range'}
              </span>
            </div>

            {showDatePicker && (
              <div className="absolute z-50 mt-2">
                <DatePicker
                  selectsRange
                  startDate={startDate}
                  endDate={endDate}
                  onChange={(update) => setDateRange(update as [Date, Date])}
                  inline
                />
              </div>
            )}
          </div>

          <div className="h-[42px]">
            <button
              onClick={handleSearch}
              className="bg-root-primary-500 hover:bg-root-primary-600 text-white text-sm font-semibold px-6 h-full"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
