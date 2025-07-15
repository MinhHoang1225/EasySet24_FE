import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarDays, Users, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { DEAL_OPTIONS, ROOM_TYPES } from '@/constants';

const searchSchema = z.object({
  check_in: z.date(),
  check_out: z.date(),
  adults: z.number().min(1),
  room_type: z.string().min(1),
  deal: z.string().optional(),
});

export type RoomSearchFormValues = z.infer<typeof searchSchema>;

interface RoomSearchBarProps {
  onSearch: (data: RoomSearchFormValues) => void;
}

export default function RoomSearchBar({ onSearch }: RoomSearchBarProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDealDropdown, setShowDealDropdown] = useState(false);

  const { control, handleSubmit, watch, setValue } = useForm<RoomSearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      check_in: undefined,
      check_out: undefined,
      adults: 2,
      room_type: '',
      deal: DEAL_OPTIONS[0],
    },
  });

  const onSubmit = (data: RoomSearchFormValues) => {
    console.log('Submitting search with data:', data);
    onSearch(data);
  };

  const dateRange = [watch('check_in'), watch('check_out')] as [Date | null, Date | null];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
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
            <label className="block mb-1 text-xs font-semibold">Deal</label>
            <div
              className="flex items-center justify-between border border-root-gray-300 px-3 h-[42px] bg-white text-sm text-root-gray-700 cursor-pointer"
              onClick={() => setShowDealDropdown((prev) => !prev)}
            >
              <span>{watch('deal')}</span>
              <ChevronDown className="w-5 h-5 text-root-gray-500" />
            </div>
            {showDealDropdown && (
              <ul className="absolute z-10 w-full mt-1 text-sm bg-white border shadow">
                {DEAL_OPTIONS.map((deal) => (
                  <li
                    key={deal}
                    onClick={() => {
                      setValue('deal', deal);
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

          <div className="relative flex items-end ml-auto md:mt-0">
            <div className="relative">
              <label className="block mb-1 text-xs font-semibold">
                Passengers – Room Condition
              </label>
              <div className="flex items-center w-[300px] h-[42px] border border-root-gray-300 bg-white text-sm text-root-gray-700">
                <Controller
                  name="adults"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center w-2/5 px-2">
                      <Users className="w-5 h-5 text-root-gray-500" />
                      <input
                        type="number"
                        min={1}
                        {...field}
                        className="w-full m-3 text-sm bg-transparent outline-none placeholder:text-root-gray-500"
                        placeholder="People"
                      />
                    </div>
                  )}
                />
                <Controller
                  name="room_type"
                  control={control}
                  render={({ field }) => (
                    <div className="relative flex items-center justify-between w-3/5 h-full px-3">
                      <select {...field} className="w-full outline-none bg-white text-sm">
                        <option value="">Room Type</option>
                        {ROOM_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                />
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
                  {dateRange[0] && dateRange[1]
                    ? `${dateRange[0].toLocaleDateString()} – ${dateRange[1].toLocaleDateString()}`
                    : 'Select date range'}
                </span>
              </div>
              {showDatePicker && (
                <div className="absolute z-50 mt-2">
                  <Calendar
                    startDate={dateRange[0]}
                    endDate={dateRange[1]}
                    onChange={([start, end]) => {
                      setValue('check_in', start as Date);
                      setValue('check_out', end as Date);
                    }}
                    minDate={new Date()}
                  />
                </div>
              )}
            </div>

            <div className="h-[42px]">
              <Button
                type="submit"
                className="h-full px-6 text-sm font-semibold text-white rounded-tl-none rounded-bl-none bg-root-primary-500 hover:bg-root-primary-600 rounded-tr-md rounded-br-md"
              >
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
