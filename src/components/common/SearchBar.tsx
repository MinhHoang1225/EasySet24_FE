import React, { useState } from 'react';
import { ChevronDown, Users, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';

const DEAL_OPTIONS = ['Long Lasting', 'Flash Sale', 'Early Bird', 'Family Deal'];
const ROOM_TYPES = ['VIP', 'Deluxe', 'Suite'];

export default function RoomSearchBar() {
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showPeopleDropdown, setShowPeopleDropdown] = useState(false);
  const [showDealDropdown, setShowDealDropdown] = useState(false);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [roomType, setRoomType] = useState('Standard');
  const [selectedDeal, setSelectedDeal] = useState('Long Lasting');

  const [availableRooms, setAvailableRooms] = useState([]);
  const [startDate, endDate] = dateRange;

  const handleSearch = async () => {
    if (!startDate || !endDate) {
      return alert('Please select check-in and check-out dates.');
    }

    const res = await fetch('/api/rooms/available', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        check_in: startDate,
        check_out: endDate,
        // max_people,
        rooms,
        room_type: roomType,
      }),
    });

    const data = await res.json();
    setAvailableRooms(data.rooms || []);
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
            className="flex items-center justify-between border border-root-gray-300 px-3 h-[42px] bg-white text-sm text-root-gray-700 cursor-pointer"
            onClick={() => setShowDealDropdown((prev) => !prev)}
          >
            <span>{selectedDeal}</span>
            <ChevronDown className="w-5 h-5 text-root-gray-500" />
          </div>
          {showDealDropdown && (
            <ul className="absolute z-10 w-full bg-white border mt-1 text-sm shadow">
              {DEAL_OPTIONS.map((deal) => (
                <li
                  key={deal}
                  onClick={() => {
                    setSelectedDeal(deal);
                    setShowDealDropdown(false);
                  }}
                  className="px-3 py-2 hover:bg-root-gray-100 cursor-pointer"
                >
                  {deal}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-end ml-auto relative mt-4 md:mt-0">
          <div className="relative">
            <label className="block text-xs font-semibold mb-1">Passengers – Room Condition</label>

            <div className="flex items-center w-[300px] h-[42px] border border-root-gray-300 bg-white text-sm text-root-gray-700">
              <div className="flex items-center gap-2 px-3 border-r border-root-gray-300 w-1/2">
                <Users className="w-5 h-5 text-root-gray-500" />
                <input
                  type="number"
                  min={1}
                  value={adults}
                  onChange={(e) => setAdults(+e.target.value)}
                  placeholder="People"
                  className="w-full outline-none text-sm bg-transparent placeholder:text-root-gray-500"
                />
              </div>

              <div className="relative w-1/2 h-full px-3 flex items-center justify-between">
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-transparent text-sm appearance-none outline-none pr-5 text-root-gray-700"
                >
                  <option disabled hidden value="">
                    Room Type
                  </option>
                  <option value="Standard">Standard</option>
                  <option value="Deluxe">Deluxe</option>
                  <option value="Suite">Suite</option>
                </select>
                <ChevronDown className="absolute right-2 w-5 h-5 text-root-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="relative">
            <label className="block text-xs font-semibold mb-1">Check In – Check Out</label>
            <div
              className="flex items-center w-[250px] h-[42px] border border-root-gray-300 px-3 bg-white text-sm text-root-gray-700 cursor-pointer"
              onClick={() => setShowDatePicker((prev) => !prev)}
            >
              <CalendarDays
                className={`w-5 h-5 mr-2 ${showDatePicker ? 'text-root-primary-600' : 'text-root-gray-500'} transition-colors`}
              />
              <span>
                {startDate && endDate
                  ? `${startDate.toLocaleDateString()} – ${endDate.toLocaleDateString()}`
                  : 'Select date range'}
              </span>
            </div>

            {showDatePicker && (
              <div className="absolute z-50 mt-2">
                <Calendar
                  startDate={startDate}
                  endDate={endDate}
                  onChange={setDateRange}
                  minDate={new Date()}
                />
              </div>
            )}
          </div>

          <div className="h-[42px]">
            <Button
              onClick={handleSearch}
              className="bg-root-primary-500 hover:bg-root-primary-600 text-white text-sm font-semibold px-6 h-full rounded-tr-md rounded-br-md rounded-tl-none rounded-bl-none"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
