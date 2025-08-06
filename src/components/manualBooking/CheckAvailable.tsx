import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, isBefore, addDays } from 'date-fns';
import { useCallback, useMemo, useState } from 'react';

import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/date';
import { Button } from '@/components/ui/btn';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent } from '@/components/ui/card';
import { CalendarIcon } from 'lucide-react';
import BookingFormModal from './BookingForm';

const schema = z
  .object({
    roomType: z.enum(['all', 'single', 'double', 'triple']),
    checkIn: z.date(),
    checkOut: z.date(),
    people: z.number().min(1),
  })
  .refine((data) => isBefore(data.checkIn, data.checkOut), {
    message: 'Check-out must be after check-in',
    path: ['checkOut'],
  });

type FormValues = z.infer<typeof schema>;

interface Room {
  id: number;
  name: string;
  roomType: string;
  roomLevel: string;
  floor: number;
  amenities: { name: string }[];
  price: number;
  status: string;
}

const roomTypeMap = {
  all: null,
  single: 'single',
  double: 'double',
  triple: 'triple',
};

export default function CheckAvailable() {
  const {
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      roomType: 'all',
      checkIn: new Date(),
      checkOut: addDays(new Date(), 1),
      people: 1,
    },
  });

  const [rooms, setRooms] = useState<Room[]>([]);
  const [allRooms, setAllRooms] = useState<Room[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const roomType = watch('roomType');
  const checkIn = watch('checkIn');
  const checkOut = watch('checkOut');
  const people = watch('people');

  const getRoomCount = (type: FormValues['roomType']) => {
    if (!allRooms.length) return 0;
    return type === 'all'
      ? allRooms.length
      : allRooms.filter((r) => r.roomType.toLowerCase().includes(roomTypeMap[type] || '')).length;
  };

  const handleRoomTypeFilter = (type: FormValues['roomType']) => {
    setValue('roomType', type);
    if (type === 'all') {
      setRooms(allRooms);
    } else {
      const f = allRooms.filter((r) => r.roomType.toLowerCase().includes(roomTypeMap[type] || ''));
      setRooms(f);
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const params = new URLSearchParams({
        people: data.people.toString(),
        check_in_date: format(data.checkIn, 'yyyy-MM-dd'),
        check_out_date: format(data.checkOut, 'yyyy-MM-dd'),
        status: 'available',
      });
      if (roomTypeMap[data.roomType]) {
        params.append('room_type', roomTypeMap[data.roomType] as string);
      }

      const url = `http://localhost:8000/api/front-desk/check-available/filter?${params}`;
      console.log('🌐 Fetching:', url);
      const res = await fetch(url);
      const json = await res.json();

      let fetched = json.data?.rooms || [];
      fetched = fetched.map((r: any) => ({
        ...r,
        id: r.room_id,
      }));
      setAllRooms(fetched);
      setRooms(fetched);
    } catch (err) {
      console.error(err);
      setRooms([]);
    }
  };

  const handleBookNow = (r: Room) => {
    setSelectedRoom(r);
    setIsBookingOpen(true);
  };

  const onBookingSubmit = () => {
    setIsBookingOpen(false);
    setSelectedRoom(null);
  };

  const roomTypeOptions = useMemo(
    () => [
      { label: 'All room', value: 'all' },
      { label: 'Single', value: 'single' },
      { label: 'Double', value: 'double' },
      { label: 'Triple', value: 'triple' },
    ],
    []
  );

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <Card>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-6 py-6">
            <div className="flex flex-wrap gap-3">
              {roomTypeOptions.map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  variant="outline"
                  className={cn(
                    'rounded-full px-4 text-sm',
                    roomType === opt.value
                      ? 'bg-adminLayout-primary-100 text-adminLayout-primary-600 border-adminLayout-primary-500'
                      : 'text-gray-600'
                  )}
                  onClick={() => handleRoomTypeFilter(opt.value as any)}
                >
                  {`${opt.label} (${getRoomCount(opt.value as any)})`}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <Label>Check in</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkIn ? format(checkIn, 'dd/MM/yyyy') : 'Pick'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent>
                    <Calendar
                      mode="single"
                      selected={checkIn}
                      onSelect={(d) => d && setValue('checkIn', d)}
                      disabled={(d) =>
                        d < new Date(new Date().setHours(0, 0, 0)) ||
                        (checkOut && !isBefore(d, checkOut))
                      }
                    />
                  </PopoverContent>
                </Popover>
                {errors.checkIn && <p className="text-red-500 text-xs">{errors.checkIn.message}</p>}
              </div>
              <div>
                <Label>Check out</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkOut ? format(checkOut, 'dd/MM/yyyy') : 'Pick'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent>
                    <Calendar
                      mode="single"
                      selected={checkOut}
                      onSelect={(d) => d && setValue('checkOut', d)}
                      disabled={(d) => d < (checkIn || new Date())}
                    />
                  </PopoverContent>
                </Popover>
                {errors.checkOut && (
                  <p className="text-red-500 text-xs">{errors.checkOut.message}</p>
                )}
              </div>
              <div className="md:col-span-2 flex justify-end">
                <Button type="submit" disabled={false}>
                  Check availability
                </Button>
              </div>
            </div>
          </CardContent>
        </form>
      </Card>

      <div className="mt-10 border rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 font-semibold">Room Number</th>
              <th className="px-4 py-2 font-semibold">Room Type</th>
              <th className="px-4 py-2 font-semibold">Room Level</th>
              <th className="px-4 py-2 font-semibold">Floor</th>
              <th className="px-4 py-2 font-semibold">Amenities</th>
              <th className="px-4 py-2 font-semibold">Price</th>
              <th className="px-4 py-2 font-semibold">Status</th>
              <th className="px-4 py-2 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y bg-white">
            {rooms.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-gray-500">
                  No available rooms found.
                </td>
              </tr>
            ) : (
              rooms.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-2">{r.name}</td>
                  <td className="px-4 py-2">{r.roomType}</td>
                  <td className="px-4 py-2">{r.roomLevel}</td>
                  <td className="px-4 py-2">{r.floor}</td>
                  <td className="px-4 py-2">
                    {Array.isArray(r.amenities) ? r.amenities.map((a) => a.name).join(', ') : '—'}
                  </td>
                  <td className="px-4 py-2">${r.price}</td>
                  <td className="px-4 py-2">
                    <Button size="sm" className='bg-adminLayout-primary-50 rounded-full text-adminLayout-primary-400 shadow-none hover:bg-adminLayout-primary-100'>{r.status}</Button>
                  </td>
                  <td className="px-4 py-2">
                    <Button size="sm" className='bg-adminLayout-primary-50 rounded-full text-adminLayout-primary-400 shadow-none font-bold hover:bg-adminLayout-primary-100' onClick={() => handleBookNow(r)}>Book Now</Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <BookingFormModal
        open={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onSubmit={onBookingSubmit}
        defaultRoomNumber={selectedRoom?.name || ''}
        selectedRoom={selectedRoom}
      />
    </div>
  );
}
