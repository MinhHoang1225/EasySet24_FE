// BookingFormModal.tsx
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/btn';
import { Calendar } from '@/components/ui/date';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { API_URL } from '@/lib/axios';

const formSchema = z
  .object({
    check_in: z.date({ required_error: 'Check-in date is required' }),
    check_out: z.date({ required_error: 'Check-out date is required' }),
    name: z.string().min(1, 'Name is required'),
    phone: z.string().min(1, 'Phone is required'),
    email: z.string().email('Invalid email'),
    room_number: z.string(),
    status: z.string().min(1, 'Status is required'),
  })
  .refine((data) => data.check_out > data.check_in, {
    message: 'Check-out must be after check-in',
    path: ['check_out'],
  });

type BookingFormValues = z.infer<typeof formSchema>;

interface BookingFormModalProps {
  open: boolean;
  onClose: () => void;
  defaultRoomNumber: string;
  onSubmit: (data: BookingFormValues) => void;
  roomDataById?: Partial<BookingFormValues>;
  selectedRoom: {
    id: number;
    name: string;
    floor: number;
    amenities: { name: string; icon: string }[];
    price: number;
    status: string;
    description: string;
  } | null;
}

export default function BookingFormModal({
  open,
  onClose,
  defaultRoomNumber,
  onSubmit,
  roomDataById,
  selectedRoom,
}: BookingFormModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      check_in: new Date(),
      check_out: new Date(),
      name: '',
      phone: '',
      email: '',
      room_number: '',
      status: '',
    },
  });

  useEffect(() => {
    const checkIn = roomDataById?.check_in || new Date();
    const checkOut = roomDataById?.check_out || new Date();
    const name = roomDataById?.name || '';
    const phone = roomDataById?.phone || '';
    const email = roomDataById?.email || '';
    const roomNumber = selectedRoom?.name || defaultRoomNumber;
    const status = selectedRoom?.status || '';

    reset({
      check_in: checkIn,
      check_out: checkOut,
      name,
      phone,
      email,
      room_number: roomNumber,
      status,
    });

    setValue('room_number', roomNumber);
    setValue('status', status);
  }, [roomDataById, selectedRoom, defaultRoomNumber, reset, setValue]);

  const check_in = watch('check_in');
  const check_out = watch('check_out');

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        {!selectedRoom ? (
          <div className="bg-adminLayout-primary-100 p-6 rounded-md mb-4 text-center text-adminLayout-adminLayout-grey-500">
            No room selected
          </div>
        ) : (
          <div className="bg-adminLayout-primary-50 p-6 rounded-md mb-4">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedRoom.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pb-3 pt-3">
                  {selectedRoom.amenities?.map((a, i) => (
                    <span key={i} className="flex items-center gap-2 text-xs text-adminLayout-grey-600 py-1">
                      <img
                        src={`${API_URL}${a.icon}`}
                        alt={a.name}
                        className="w-4 h-4 object-contain"
                      />
                      <span>{a.name}</span>
                    </span>
                  ))}
                </div>
                <p className="text-sm text-adminLayout-grey-500 mb-2 line-clamp-2">
                  {selectedRoom.description}
                </p>
              </div>
              <div className="flex flex-col items-end justify-center">
                <span className="text-green-600 text-2xl font-semibold">${selectedRoom.price}</span>
                <span className="text-xs text-adminLayout-grey-500">Per night</span>
              </div>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit(
            (data) => {
              console.log('✅ Form submitted:', data);
              onSubmit(data);
            },
            (formErrors) => {
              console.log('❌ Validation errors:', formErrors);
            }
          )}
          className="space-y-4"
        >
          {/* Hidden fields to pass into form data */}
          <input type="hidden" {...register('room_number')} />
          <input type="hidden" {...register('status')} />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Check in</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left shadow-none',
                      !check_in && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {check_in ? format(check_in, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={check_in}
                    onSelect={(date) => date && setValue('check_in', date)}
                  />
                </PopoverContent>
              </Popover>
              {errors.check_in && <p className="text-red-500 text-sm">{errors.check_in.message}</p>}
            </div>

            <div>
              <Label>Check out</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left',
                      !check_out && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {check_out ? format(check_out, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={check_out}
                    onSelect={(date) => date && setValue('check_out', date)}
                  />
                </PopoverContent>
              </Popover>
              {errors.check_out && (
                <p className="text-red-500 text-sm">{errors.check_out.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Name</Label>
              <Input placeholder="Enter guest name" {...register('name')} />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>
            <div>
              <Label>Room number</Label>
              <Input value={selectedRoom?.name || defaultRoomNumber} disabled />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phone</Label>
              <Input {...register('phone')} placeholder="Phone number" />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
            </div>

            <div>
              <Label>Status</Label>
              <Input value={selectedRoom?.status || ''} disabled />
            </div>

            <div>
              <Label>Email</Label>
              <Input {...register('email')} placeholder="guest@example.com" />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="text-adminLayout-grey-400">
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
