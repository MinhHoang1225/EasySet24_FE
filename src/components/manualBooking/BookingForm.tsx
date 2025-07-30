import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/btn';
import { CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/date';
import { format } from 'date-fns';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const formSchema = z.object({
  check_in: z.date({ required_error: 'Check-in date is required' }),
  check_out: z.date({ required_error: 'Check-out date is required' }),
  guest_name: z.string().min(1, 'Name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email'),
  room_number: z.string(),
  status: z.string().min(1, 'Status is required'),
});

type BookingFormValues = z.infer<typeof formSchema>;

interface BookingFormModalProps {
  open: boolean;
  onClose: () => void;
  defaultRoomNumber: string;
  onSubmit: (data: BookingFormValues) => void;
}

export default function BookingFormModal({
  open,
  onClose,
  defaultRoomNumber,
  onSubmit,
}: BookingFormModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      check_in: new Date(),
      check_out: new Date(),
      guest_name: '',
      phone: '',
      email: '',
      room_number: defaultRoomNumber,
      status: '',
    },
  });

  const check_in = watch('check_in');
  const check_out = watch('check_out');

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <div className="bg-blue-50 p-6 rounded-md mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Room {defaultRoomNumber}</h2>
            <span className="text-green-600 text-xl font-semibold">$125</span>
          </div>
          <p className="text-sm mt-2">
            Cozy room with a double bed, private bathroom, and free WiFi. Ideal for a comfortable
            stay.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Check in</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left',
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
              <Input placeholder="Enter guest name" {...register('guest_name')} />
              {errors.guest_name && (
                <p className="text-red-500 text-sm">{errors.guest_name.message}</p>
              )}
            </div>

            <div>
              <Label>Room number</Label>
              <Input disabled {...register('room_number')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phone</Label>
              <Input placeholder="Enter phone number" {...register('phone')} />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
            </div>

            <div>
              <Label>Status</Label>
              <Select onValueChange={(value) => setValue('status', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="booked">Booked</SelectItem>
                  <SelectItem value="checked-in">Checked-in</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && <p className="text-red-500 text-sm">{errors.status.message}</p>}
            </div>
          </div>

          <div>
            <Label>Email</Label>
            <Input placeholder="Enter email ID" {...register('email')} />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
