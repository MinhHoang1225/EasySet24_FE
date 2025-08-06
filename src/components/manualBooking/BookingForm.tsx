import React, { useEffect } from 'react';
import {
  useForm,
  SubmitHandler
} from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import api, { API_URL } from '@/lib/axios';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/date';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/btn';
import { Label } from '@/components/ui/label';
// import { useToast } from '@/components/ui/use-toast';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from '@/components/ui/select';
import {
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';

const formSchema = z.object({
  check_in: z.date(),
  check_out: z.date(),
  name: z.string().min(1, 'Name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email'),
  status: z.enum(['booked', 'checked_in', 'checked_out'])
});

type BookingFormValues = z.infer<typeof formSchema>;

interface BookingFormModalProps {
  open: boolean;
  onClose: () => void;
  defaultRoomNumber: string;
  selectedRoom: {
    id: number;
    name: string;
    floor: number;
    amenities: { name: string; icon: string }[];
    price: number;
    description: string;
  } | null;
  onSubmit: (data: BookingFormValues) => void;
  roomDataById?: Partial<BookingFormValues>;
}

export default function BookingFormModal({
  open,
  onClose,
  defaultRoomNumber,
  selectedRoom,
  onSubmit,
  roomDataById
}: BookingFormModalProps) {

  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors }
  } = useForm<BookingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      check_in: new Date(),
      check_out: new Date(),
      name: '',
      phone: '',
      email: '',
      status: 'booked'
    }
  });

  useEffect(() => {
    reset({
      check_in: roomDataById?.check_in || new Date(),
      check_out: roomDataById?.check_out || new Date(),
      name: roomDataById?.name || '',
      phone: roomDataById?.phone || '',
      email: roomDataById?.email || '',
      status: roomDataById?.status || 'booked'
    });
  }, [roomDataById, reset]);

  const check_in = watch('check_in');
  const check_out = watch('check_out');

  const onSubmitHandler: SubmitHandler<BookingFormValues> = async (values) => {
    try {
      if (!selectedRoom?.id) {
        toast({ variant: 'destructive', title: 'No room selected!' });
        return;
      }

      const body = {
        roomId: selectedRoom.id,
        name: values.name,
        phone: values.phone,
        email: values.email,
        checkInDate: format(values.check_in, 'yyyy-MM-dd'),
        checkOutDate: format(values.check_out, 'yyyy-MM-dd'),
        status: values.status
      };

      // call api
      const token = localStorage.getItem('token');
      await api.post('/api/bookings/front-desk', body, {
        headers: { Authorization: token ? `Bearer ${token}` : undefined }
      });

      toast({
        title: 'Booked successfully 🎉',
        description: `${selectedRoom.name} was booked.`,
      });

      onSubmit(values);
      onClose();

    } catch (err: any) {
      console.error(err);
      toast({
        variant: 'destructive',
        title: 'Booking failed!',
        description: err.response?.data?.message || 'Unexpected error'
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl space-y-6">

        {!selectedRoom ? (
          <div className="p-6 text-center text-gray-500 bg-gray-100 rounded">
            No room selected
          </div>
        ) : (
          <div className="p-6 bg-gray-50 rounded mb-4">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedRoom.name}</h2>
                <div className="grid grid-cols-2 gap-2 pt-3">
                  {selectedRoom.amenities?.map((a, i) => (
                    <span key={i} className="flex items-center gap-1 text-xs text-gray-600">
                      <img src={`${API_URL}${a.icon}`} className="w-4 h-4" alt={a.name}/>
                      {a.name}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{selectedRoom.description}</p>
              </div>
              <div className="text-right">
                <p className="text-green-600 text-xl font-semibold">${selectedRoom.price}</p>
                <p className="text-xs text-gray-500">Per night</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Check in</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button type="button" variant="outline" className={cn('w-full justify-start', !check_in && 'text-muted-foreground')}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {check_in ? format(check_in, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0">
                  <Calendar
                    mode="single"
                    selected={check_in}
                    onSelect={(d) => d && setValue('check_in', d)}
                  />
                </PopoverContent>
              </Popover>
              {errors.check_in && <p className="text-red-500 text-xs">{errors.check_in.message}</p>}
            </div>

            <div>
              <Label>Check out</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button type="button" variant="outline" className={cn('w-full justify-start', !check_out && 'text-muted-foreground')}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {check_out ? format(check_out, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0">
                  <Calendar
                    mode="single"
                    selected={check_out}
                    onSelect={(d) => d && setValue('check_out', d)}
                  />
                </PopoverContent>
              </Popover>
              {errors.check_out && <p className="text-red-500 text-xs">{errors.check_out.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Guest Name</Label>
              <Input {...register('name')} placeholder="Enter guest name"/>
              {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
            </div>
            <div>
              <Label>Room number</Label>
              <Input value={selectedRoom?.name || defaultRoomNumber} disabled />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phone</Label>
              <Input {...register('phone')} placeholder="Phone number"/>
              {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
            </div>
            <div>
              <Label>Email</Label>
              <Input {...register('email')} placeholder="guest@example.com"/>
              {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Status</Label>
              <Select defaultValue="booked" onValueChange={(val) => setValue('status', val as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="booked">Booked</SelectItem>
                  <SelectItem value="checked_in">Checked In</SelectItem>
                  <SelectItem value="checked_out">Checked Out</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && <p className="text-red-500 text-xs">{errors.status.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
