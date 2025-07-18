import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { getUserBookings, getRoomById } from '@/services/bookingService';
import { handlePayment } from '@/services/payment';
import { Button } from '@/components/ui/button';

import GuestInfoCard from '@/components/bookingCheckout/GuestInforCard';
import HotelInformationCard from '@/components/bookingCheckout/HotelInformationCard';
import BookingDetailsCard from '@/components/bookingCheckout/BookingDetailsCard';
import AddtoStayCard from '@/components/bookingCheckout/AddtoStayCard';
import BankCard from '@/components/bookingCheckout/BankCard';

import { PaymentMethod } from '@/constants/enums';
import { BookingDetail } from '@/types/booking';
import { RoomData } from '@/types/room';
import { CreatePaymentDTO } from '@/types';

const BookingSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  middleName: z.string().optional(),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(1, 'Phone number is required'),
  region: z.string().min(1, 'Region/Contry is required'),
  mainGuest: z.enum(['self', 'someoneElse']),
  assistance: z.string().optional(),

  cardName: z.string().min(2, 'Card name required'),
  cardNumber: z
    .string()
    .regex(/^\d{13,19}$/, 'Card number invalid'),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Use MM/YY format'),
  cvv: z.string().regex(/^\d{3,4}$/, 'CVV must be 3 or 4 digits'),

  paymentMethod: z.nativeEnum(PaymentMethod),
});
export type BookingFormValues = z.infer<typeof BookingSchema>;

export default function BookingCheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(BookingSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      mainGuest: 'self',
      assistance: '',
      cardName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      paymentMethod: PaymentMethod.Visa,
    },
  });

  const { handleSubmit } = form;

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!id) throw new Error('No user ID');
        const bookings = await getUserBookings(Number(id));
        const latest = bookings[bookings.length - 1];
        setBooking(latest);

        const roomId = latest.booking_details?.[0]?.room_id;
        if (!roomId) throw new Error('No room ID');
        const fetchedRoom = await getRoomById(String(roomId));
        setRoom(fetchedRoom);
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const onSubmit = async (data: BookingFormValues) => {
    if (!booking?.booking_id) {
      alert('Missing booking ID');
      return;
    }
    try {
      const payload: CreatePaymentDTO = {
        booking_id: booking.booking_id,
        amount: booking.total_price || 0,
        method: data.paymentMethod,
        card_name: data.cardName,
        card_number: data.cardNumber,
        exp_date: data.expiryDate, 
      };

      const result = await handlePayment(payload);

      alert('Payment successful!');
      console.log('Payment result:', result);
      navigate('/payment-confirmed');
    } catch (err) {
      console.error('Payment failed:', err);
      alert('Payment failed!');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row gap-6 px-6 py-10 max-w-[1440px] mx-auto"
      >
        <div className="w-full lg:w-[519px]">
          <HotelInformationCard room={room} showAll={showAll} setShowAll={setShowAll} />
          <BookingDetailsCard booking={booking} control={form.control} />
        </div>
        <div className="w-full lg:flex-1 space-y-6">
          <GuestInfoCard form={form} />
          <AddtoStayCard />
          <div className="flex flex-col items-end">
            <BankCard form={form} />

            <Button type="submit" className="w-full max-w-[200px]">
              Pay Now
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
