import React, { useState } from 'react';
import { ChevronDown, Users, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
// import { } from '../../constants/index';

const DEAL_OPTIONS = ['Long Lasting', 'Flash Sale', 'Early Bird', 'Family Deal'];
const ROOM_TYPES = ['Standard', 'Deluxe', 'Suite'];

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
      body: JSON.stringify({ check_in: startDate, check_out: endDate, adults, children, rooms, room_type: roomType }),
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
            className="flex items-center justify-between border border-gray-300 px-3 h-[42px] bg-white text-sm text-gray-700 cursor-pointer"
            onClick={() => setShowDealDropdown(prev => !prev)}
          >
            <span>{selectedDeal}</span>
            <ChevronDown className="w-5 h-5 text-gray-500" />
          </div>
          {showDealDropdown && (
            <ul className="absolute z-10 w-full bg-white border mt-1 text-sm shadow">
              {DEAL_OPTIONS.map(deal => (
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

        <div className="flex flex-wrap md:flex-nowrap items-end ml-auto relative mt-4 md:mt-0">
          <div className="relative">
            <label className="block text-xs font-semibold mb-1">Passengers – Room Condition</label>
            <div
              className="flex items-center w-[300px] h-[42px] border border-gray-300 px-3 bg-white text-sm text-gray-700 cursor-pointer"
              onClick={() => setShowPeopleDropdown(prev => !prev)}
            >
              <Users className="w-5 h-5 text-gray-500 mr-2" />
              <span>{adults} Adults – {children} Children</span>
              <div className="ml-auto flex items-center gap-1">
                <span>{rooms} Room(s)</span>
                <ChevronDown className="w-5 h-5 text-gray-500" />
              </div>
            </div>

            {showPeopleDropdown && (
              <div className="absolute z-20 mt-1 bg-white border shadow p-4 text-sm w-[300px] space-y-2">
                {[{ label: 'Adults', value: adults, set: setAdults },
                  { label: 'Children', value: children, set: setChildren },
                  { label: 'Rooms', value: rooms, set: setRooms }]
                  .map(({ label, value, set }) => (
                    <div key={label} className="flex justify-between">
                      <span>{label}</span>
                      <select value={value} onChange={e => set(+e.target.value)} className="border rounded px-2">
                        {[...Array(6).keys()].map(n => (
                          <option key={n}>{n + (label === 'Adults' ? 1 : 0)}</option>
                        ))}
                      </select>
                    </div>
                  ))}

                <div className="flex justify-between">
                  <span>Room Type</span>
                  <select
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="border rounded px-2"
                  >
                    {ROOM_TYPES.map(type => <option key={type}>{type}</option>)}
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="relative ml-4">
            <label className="block text-xs font-semibold mb-1">Check In – Check Out</label>
            <div
              className="flex items-center w-[250px] h-[42px] border border-gray-300 px-3 bg-white text-sm text-gray-700 cursor-pointer"
              onClick={() => setShowDatePicker(prev => !prev)}
            >
              <CalendarDays className={`w-5 h-5 mr-2 ${showDatePicker ? 'text-blue-600' : 'text-gray-500'} transition-colors`} />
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

          <div className="h-[42px] ml-4">
            <Button
              onClick={handleSearch}
              className="bg-root-primary-500 hover:bg-root-primary-600 text-white text-sm font-semibold px-6 h-full rounded-tr-md rounded-br-md"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
