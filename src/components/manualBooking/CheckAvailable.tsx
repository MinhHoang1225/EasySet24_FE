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
import { CalendarIcon, Minus, Plus } from 'lucide-react';
import BookingFormModal from './BookingForm';

const schema = z
  .object({
    roomType: z.enum(['all', 'single', 'double', 'triple']),
    checkIn: z.date(),
    checkOut: z.date(),
    people: z.number().min(1, { message: 'Minimum 1 person' }),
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

const roomTypeSearchMap: Record<FormValues['roomType'], string | null> = {
  all: null,
  single: 'single',
  double: 'double',
  triple: 'triple',
};

const FilterButton = ({
  label,
  value,
  count,
  active,
  onClick,
}: {
  label: string;
  value: FormValues['roomType'];
  count: number;
  active: boolean;
  onClick: () => void;
}) => (
  <Button
    key={value}
    type="button"
    variant="outline"
    onClick={onClick}
    className={cn(
      'rounded-full px-4 text-sm',
      active
        ? 'bg-adminLayout-primary-100 text-adminLayout-primary-600 border-adminLayout-primary-500'
        : 'text-gray-600'
    )}
  >
    {`${label} (${count})`}
  </Button>
);

export default function CheckAvailable() {
  const {
    register,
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
  const [loading, setLoading] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const roomType = watch('roomType');
  const checkIn = watch('checkIn');
  const checkOut = watch('checkOut');
  const people = watch('people');

  const handleRoomTypeFilter = useCallback(
    (type: FormValues['roomType']) => {
      setValue('roomType', type);
      if (type === 'all') {
        setRooms(allRooms);
      } else {
        const roomTypeSearch = roomTypeSearchMap[type];
        const filtered = allRooms.filter((room) =>
          room.roomType.toLowerCase().includes(roomTypeSearch || '')
        );
        setRooms(filtered);
        console.log(`Filtered ${type} rooms:`, filtered);
      }
    },
    [setValue, allRooms]
  );

  const getRoomCount = useCallback(
    (type: FormValues['roomType']) => {
      if (!allRooms.length) return 0;
      return type === 'all'
        ? allRooms.length
        : allRooms.filter((room) =>
            room.roomType.toLowerCase().includes(roomTypeSearchMap[type] || '')
          ).length;
    },
    [allRooms]
  );

  const onSubmit = useCallback(
    async (data: FormValues) => {
      try {
        setLoading(true);
        console.log('🟢 Submitting form with:', data);

        const params = new URLSearchParams({
          people: data.people.toString(),
          check_in_date: format(data.checkIn, 'yyyy-MM-dd'),
          check_out_date: format(data.checkOut, 'yyyy-MM-dd'),
          status: 'available',
        });

        const roomTypeSearch = roomTypeSearchMap[data.roomType];
        if (roomTypeSearch !== null) {
          params.append('room_type', roomTypeSearch);
        }

        const url = `http://localhost:8000/api/front-desk/check-available/filter?${params.toString()}`;
        console.log('🌐 Fetching URL:', url);

        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) {
          const text = await res.text();
          console.error('❌ API Error:', res.status, text);
          throw new Error(`Failed to fetch rooms: ${res.status} ${text}`);
        }

        const json = await res.json();
        console.log('✅ API Response:', json);

        const fetchedRooms = json.data?.rooms || [];
        if (!Array.isArray(fetchedRooms)) {
          console.error('❌ Expected rooms to be an array, got:', fetchedRooms);
          setAllRooms([]);
          setRooms([]);
        } else {
          setAllRooms(fetchedRooms);
          const filteredRooms =
            data.roomType === 'all'
              ? fetchedRooms
              : fetchedRooms.filter((room) =>
                  room.roomType.toLowerCase().includes(roomTypeSearchMap[data.roomType] || '')
                );
          setRooms(filteredRooms);
        }
      } catch (err) {
        console.error('❌ Submit error:', err);
        setAllRooms([]);
        setRooms([]);
      } finally {
        setLoading(false);
      }
    },
    [setValue]
  );

  const roomTypeOptions = useMemo(
    () => [
      { label: 'All room', value: 'all' },
      { label: 'Single', value: 'single' },
      { label: 'Double', value: 'double' },
      { label: 'Triple', value: 'triple' },
    ],
    []
  );

  const handleBookNow = (room: Room) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  const onBookingSubmit = async (data: any) => {
    console.log('🟢 Booking data:', {
      ...data,
      roomId: selectedRoom?.id,
    });
    alert('Booking confirmed! (Simulated)');
    setIsBookingOpen(false);
    setSelectedRoom(null);
  };

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <Card>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-6 py-6">
            <div className="flex flex-wrap gap-3">
              {roomTypeOptions.map((option) => (
                <FilterButton
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  count={getRoomCount(option.value)}
                  active={roomType === option.value}
                  onClick={() => handleRoomTypeFilter(option.value)}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <Label htmlFor="checkIn">Check in</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !checkIn && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkIn ? format(checkIn, 'dd/MM/yyyy') : 'Pick a date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={checkIn}
                      onSelect={(date) => date && setValue('checkIn', date)}
                      disabled={(date) =>
                        date < new Date(new Date().setHours(0, 0, 0, 0)) ||
                        (checkOut && !isBefore(date, checkOut))
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {errors.checkIn && <p className="text-red-600 text-sm">{errors.checkIn.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="checkOut">Check out</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !checkOut && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkOut ? format(checkOut, 'dd/MM/yyyy') : 'Pick a date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={checkOut}
                      onSelect={(date) => date && setValue('checkOut', date)}
                      disabled={(date) =>
                        date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {errors.checkOut && (
                  <p className="text-red-600 text-sm">{errors.checkOut.message}</p>
                )}
              </div>

              <div className="md:col-span-2 flex justify-end">
                <Button
                  type="submit"
                  className="bg-adminLayout-primary-600 hover:bg-adminLayout-primary-700 text-white font-semibold text-sm px-6 py-2 rounded-md"
                  disabled={loading}
                >
                  {loading ? 'Loading...' : 'Check availability'}
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Label>Number of people</Label>
              <div className="flex items-center py-1 rounded-full space-x-2">
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="bg-adminLayout-primary-100 text-adminLayout-primary-600 hover:bg-adminLayout-primary-200 h-6 w-6"
                  onClick={() => setValue('people', Math.max(1, people - 1))}
                  disabled={people <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm w-8 text-center">{people}</span>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="bg-adminLayout-primary-100 text-adminLayout-primary-600 hover:bg-adminLayout-primary-200 h-6 w-6"
                  onClick={() => setValue('people', people + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {errors.people && <p className="text-red-600 text-sm">{errors.people.message}</p>}
            </div>
          </CardContent>
        </form>
      </Card>

      <div className="mt-10 border rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 font-semibold">Room Number</th>
              <th className="px-4 py-2 font-semibold">Room Type</th>
              <th className="px-4 py-2 font-semibold">Room Level</th>
              <th className="px-4 py-2 font-semibold">Room Floor</th>
              <th className="px-4 py-2 font-semibold">Room Amenities</th>
              <th className="px-4 py-2 font-semibold">Original Price</th>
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
              rooms.map((room) => (
                <tr key={room.id}>
                  <td className="px-4 py-2">{room.name}</td>
                  <td className="px-4 py-2">{room.roomType || '—'}</td>
                  <td className="px-4 py-2">{room.roomLevel || '—'}</td>
                  <td className="px-4 py-2">{room.floor || '—'}</td>
                  <td className="px-4 py-2">
                    {Array.isArray(room.amenities)
                      ? room.amenities.map((a) => a.name).join(', ')
                      : '—'}
                  </td>
                  <td className="px-4 py-2">${room.price || '—'}</td>
                   <td className="px-4 py-2">
                    <Button
                      className="text-sm bg-adminLayout-primary-100 text-adminLayout-primary-600 hover:bg-adminLayout-primary-200 rounded-full px-4 py-1"
                    >
                      {room.status || '—'}
                    </Button>
                  </td>
                  <td className="px-4 py-2">
                    <Button
                      className="text-sm bg-adminLayout-primary-100 text-adminLayout-primary-600 hover:bg-adminLayout-primary-200 rounded-full px-4 py-1 font-semibold"
                      onClick={() => handleBookNow(room)}
                    >
                      Book Now
                    </Button>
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
        checkIn={checkIn}
        checkOut={checkOut}
        selectedRoom={selectedRoom}
      />
    </div>
  );
}
