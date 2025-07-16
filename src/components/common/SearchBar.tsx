import React from 'react';
import { useForm, Controller, FormProvider, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarIcon, Users, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { ROOM_TYPES } from '@/constants';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';

export enum DealOption {
  LongLasting = 'Long Lasting',
  FlashSale = 'Flash Sale',
  EarlyBird = 'Early Bird',
  FamilyDeal = 'Family Deal',
}

const searchSchema = z.object({
  check_in: z.date({ required_error: 'Check-in required' }),
  check_out: z.date({ required_error: 'Check-out required' }),
  max_people: z.number().min(1, 'At least 1 adult'),
  room_type: z.string().min(1, 'Please choose a room type'),
  deal: z.string().optional(),
});

export type RoomSearchFormValues = z.infer<typeof searchSchema>;

interface RoomSearchBarProps {
  onSearch: (data: RoomSearchFormValues) => void;
}

export default function RoomSearchBar({ onSearch }: RoomSearchBarProps) {
  const form = useForm<RoomSearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      check_in: undefined,
      check_out: undefined,
      max_people: 2,
      room_type: '',
      deal: DealOption.LongLasting,
    },
  });

  const { handleSubmit, watch, control, setValue } = form;
  const onSubmit = (data: RoomSearchFormValues) => {
    onSearch(data);
  };
  const checkIn = watch('check_in');
  const checkOut = watch('check_out');

  return (
    <FormProvider {...form}>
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

          <div className="flex flex-col md:flex-row items-end gap-4">
            <FormField
              control={control}
              name="deal"
              render={({ field }) => (
                <FormItem className="w-[150px]">
                  <FormLabel>Deal</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-[42px] text-sm border rounded-none border-root-gray-300 bg-white text-root-gray-700">
                        <SelectValue placeholder="Select a deal" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className='rounded-none'>
                      {Object.values(DealOption).map((deal) => (
                        <SelectItem key={deal} value={deal}>
                          {deal}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="relative flex items-end ml-auto md:mt-0">
              <div>
                <FormLabel>Passengers – Room Condition</FormLabel>
                <div className="flex items-center w-[300px] h-[42px] border border-root-gray-300 bg-white text-sm text-root-gray-700">
                  <Controller
                    name="max_people"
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

              <FormItem className="w-[250px]">
                <FormLabel>Check In – Check Out</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <div className="flex items-center h-[42px] w-full justify-between border bg-white px-3 text-sm">
                        <CalendarIcon className="mr-2 h-4 w-4 text-root-gray-500" />
                        <span className="truncate text-left w-full">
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

              <div className="h-[42px]">
                <Button
                  type="submit"
                  className="h-full px-6 text-sm font-semibold text-white bg-root-primary-500 hover:bg-root-primary-600 rounded-md rounded-tl-none rounded-bl-none rounded-tr-md rounded-br-md"
                >
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
