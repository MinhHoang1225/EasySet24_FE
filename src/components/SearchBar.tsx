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
    <div className="relative px-6 py-10 bg-white md:px-10">
      <div className="flex flex-col items-end md:flex-row">
        <div className="relative w-[150px]">
          <label className="block mb-1 text-xs font-semibold">Deal</label>
          <div
            className="flex items-center justify-between border border-root-gray-300 px-3 h-[42px] bg-white text-sm text-root-gray-700 cursor-pointer"
            onClick={() => setShowDealDropdown((prev) => !prev)}
          >
            <span>{selectedDeal}</span>
            <ChevronDown className="w-5 h-5 text-root-gray-500" />
          </div>
          {showDealDropdown && (
            <ul className="absolute z-10 w-full mt-1 text-sm bg-white border shadow">
              {DEAL_OPTIONS.map((deal) => (
                <li
                  key={deal}
                  onClick={() => {
                    setSelectedDeal(deal);
                    setShowDealDropdown(false);
                  }}
                  className="px-3 py-2 cursor-pointer hover:bg-root-gray-100"
                >
                  {deal}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative flex flex-wrap items-end mt-4 ml-auto md:flex-nowrap md:mt-0">
          <div className="relative">
            <label className="block mb-1 text-xs font-semibold">Passengers – Room Condition</label>

            <div className="flex items-center w-[300px] h-[42px] border border-root-gray-300 bg-white text-sm text-root-gray-700">
              <div className="flex items-center w-2/5 px-2">
                <Users className="w-5 h-5 text-root-gray-500" />
                <input
                  type="number"
                  min={1}
                  onChange={(e) => setAdults(+e.target.value)}
                  placeholder="People"
                  className="w-full m-3 text-sm bg-transparent outline-none placeholder:text-root-gray-500"
                />
              </div>

              <div className="relative flex items-center justify-between w-3/5 h-full px-3">
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full outline-none"
                >
                  <option value="" hidden>
                    Room Type
                  </option>
                  {ROOM_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="relative">
            <label className="block mb-1 text-xs font-semibold">Check In – Check Out</label>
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
              className="h-full px-6 text-sm font-semibold text-white rounded-tl-none rounded-bl-none bg-root-primary-500 hover:bg-root-primary-600 rounded-tr-md rounded-br-md"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
