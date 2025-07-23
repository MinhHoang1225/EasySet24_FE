import React, { useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarIcon, Home, Users } from 'lucide-react';
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { ROOM_LEVEL, RoomLevel } from '@/constants/rooms';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { RoomSearchFormValues } from '@/types';
import { useSearchParams } from 'react-router-dom';

const searchSchema = z
  .object({
    check_in: z.date({ required_error: 'Please select check-in date' }),
    check_out: z.date({ required_error: 'Please select check-out date' }),
    people: z.number().min(1, 'At least 1 person').max(6, 'Maximum 6 people'),
    room_level: z.enum([RoomLevel.VIP, RoomLevel.LUXURY, RoomLevel.STANDARD], {
      errorMap: () => ({ message: 'Please choose a room level' }),
    }),
  })
  .refine((data) => data.check_out > data.check_in, {
    message: 'Check-out date must be after check-in date',
    path: ['check_out'],
  });

interface RoomSearchBarProps {
  onSearch: (data: RoomSearchFormValues) => void;
  loading?: boolean;
  error?: string | null;
}

export default function RoomSearchBar({ onSearch, loading, error }: RoomSearchBarProps) {
  const [searchParams] = useSearchParams();

  const form = useForm<RoomSearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      check_in: undefined,
      check_out: undefined,
      people: 2,
      room_level: RoomLevel.VIP,
    },
  });

  const { handleSubmit, watch, control, setValue, reset } = form;
  const checkIn = watch('check_in');
  const checkOut = watch('check_out');

  useEffect(() => {
    const checkInParam = searchParams.get('check_in');
    const checkOutParam = searchParams.get('check_out');
    const peopleParam = searchParams.get('people');
    const roomLevelParam = searchParams.get('room_level');

    const formData: Partial<RoomSearchFormValues> = {};

    if (checkInParam) {
      try {
        formData.check_in = new Date(checkInParam);
      } catch {
        console.error('Invalid check_in date:', checkInParam);
      }
    }

    if (checkOutParam) {
      try {
        formData.check_out = new Date(checkOutParam);
      } catch {
        console.error('Invalid check_out date:', checkOutParam);
      }
    }

    if (peopleParam) {
      formData.people = parseInt(peopleParam, 10) || 2;
    }

    if (
      roomLevelParam &&
      [RoomLevel.VIP, RoomLevel.LUXURY, RoomLevel.STANDARD].includes(roomLevelParam as RoomLevel)
    ) {
      formData.room_level = roomLevelParam as RoomLevel;
    }

    reset({
      check_in: formData.check_in || undefined,
      check_out: formData.check_out || undefined,
      people: formData.people || 2,
      room_level: formData.room_level || RoomLevel.VIP,
    });
  }, [searchParams, reset]);

  const onSubmit = (data: RoomSearchFormValues) => {
    onSearch(data);
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="relative px-6 py-10 bg-white md:px-10">
        <div className="mb-6">
          <h2 className="mb-1 text-xl font-bold md:text-2xl text-root-primary-500">
            Where Is Your Next Dream Place?
          </h2>
          <p className="text-sm text-root-primary-500">
            Find Exclusive Genius Rewards In Every Corner Of The World!
          </p>
        </div>

        {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

        <div className="relative flex items-end ml-auto md:mt-0">
          {/* People */}
          <FormField
            control={control}
            name="people"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold text-black">People</FormLabel>
                <Select
                  onValueChange={(value) => field.onChange(Number(value))}
                  value={field.value.toString()}
                >
                  <FormControl>
                    <SelectTrigger className="flex items-center justify-between py-4 pr-20 text-sm border-none rounded-none shadow-none text-neutral-950 bg-neutral-50">
                      <Users className="w-6 h-6 mx-2 text-root-gray-500" />
                      <span className="w-[159px] text-left truncate">
                        {field.value === 1 ? '1 person' : `${field.value} people`}
                      </span>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-none">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? 'person' : 'people'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Room Level */}
          <FormField
            control={control}
            name="room_level"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold text-black">Room Level</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="flex items-center justify-between py-4 pr-20 text-sm border-none rounded-none shadow-none text-neutral-950 bg-neutral-50">
                      <Home className="w-6 h-6 mx-2 text-root-gray-500" />
                      <span className="w-[136px] text-left truncate">
                        {ROOM_LEVEL.find((type) => type.id === field.value)?.label ||
                          'Select room level'}
                      </span>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-none">
                    {ROOM_LEVEL.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Date Range */}
          <FormItem>
            <FormLabel className="text-sm font-bold text-black">Check In – Check Out</FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <div className="flex items-center justify-between py-4 text-sm cursor-pointer pr-28 bg-neutral-50 text-neutral-950">
                    <CalendarIcon className="w-6 h-6 mx-2 text-root-gray-500" />
                    <span className="w-full text-left truncate">
                      {checkIn && checkOut
                        ? `${format(checkIn, 'dd/MM/yyyy')} - ${format(checkOut, 'dd/MM/yyyy')}`
                        : 'Select date range'}
                    </span>
                  </div>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2" align="start">
                <DayPicker
                  mode="range"
                  selected={{ from: checkIn, to: checkOut }}
                  onSelect={(range: DateRange | undefined) => {
                    if (range?.from) setValue('check_in', range.from);
                    if (range?.to) setValue('check_out', range.to);
                  }}
                  numberOfMonths={1}
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
            <FormMessage />
          </FormItem>

          {/* Submit */}
          <div>
            <Button
              type="submit"
              className="h-full text-base font-semibold text-white rounded-r-md rounded-l-[0px] py-4 px-28 bg-root-primary-500 hover:bg-root-primary-600"
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
