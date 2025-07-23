import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/components/ui/use-toast';

import { getUserBookings, getRoomById } from '@/services/bookingService';
import { handlePayment } from '@/services/payment';
import { Button } from '@/components/ui/button';

import GuestInfoCard from '@/components/bookingCheckout/GuestInforCard';
import HotelInformationCard from '@/components/bookingCheckout/HotelInformationCard';
import PaymentDetailsCard from '@/components/bookingCheckout/PaymentDetailsCard';
// import AddtoStayCard from '@/components/bookingCheckout/AddtoStayCard';
import BankCard from '@/components/bookingCheckout/BankCard';
import PaymentMethodCard from '@/components/bookingCheckout/paymentMethod';

import { PaymentMethod } from '@/constants/enums';
import { BookingDetail } from '@/types/booking';
import { RoomData } from '@/types/room';
import { CreatePaymentDTO } from '@/types';
import { Card } from '@/components/ui/card';
import { getCurrentUser } from '@/lib/auth';
import BookingDetailsCard from '@/components/bookingCheckout/BookingDetailCard';
import { convertExpiryToDate } from '@/utils/formatDate';

const BookingSchema = z.object({
  firstName: z.string().min(1, 'Full name is required'),
  middleName: z.string().optional(),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(1, 'Phone number is required'),
  region: z.string().min(1, 'Region/Contry is required'),
  mainGuest: z.enum(['self', 'someoneElse']),
  assistance: z.string().optional(),

  cardName: z.string().min(2, 'Card name required'),
  cardNumber: z.string().regex(/^\d{13,19}$/, 'Card number invalid'),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Use MM/YY format'),
  paymentMethod: z.nativeEnum(PaymentMethod),
});
export type BookingFormValues = z.infer<typeof BookingSchema>;

export default function BookingCheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const user = getCurrentUser();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(BookingSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      middleName: '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      region: user?.address || '',
      mainGuest: 'self',
      assistance: '',
      cardName: '',
      cardNumber: '',
      expiryDate: '',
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
    console.log('✅ SUBMIT DATA:', data);

    if (!booking?.booking_id) {
      toast({
        title: 'Booking not found',
        description: "We couldn't find your booking. Please try again.",
        variant: 'destructive',
      });
      return;
    }

    try {
      const payload: CreatePaymentDTO = {
        booking_id: booking.booking_id,
        amount: booking.total_discounted_price || 0,
        method: data.paymentMethod,
        card_name: data.cardName,
        card_number: data.cardNumber,
        exp_date: convertExpiryToDate(data.expiryDate),
      };

      await handlePayment(payload);

      toast({
        title: 'Booking Confirmed',
        description: 'Thank you! Your booking is now confirmed.',
      });

      navigate('/payment-confirmed');
    } catch (err) {
      console.error('❌ Payment failed:', err);
      toast({
        title: 'Payment Error',
        description: 'There was an error processing your payment. Please try again.',
        variant: 'destructive',
      });
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row gap-6 px-6 py-10 mx-auto"
      >
        <div className="w-full lg:w-[519px]">
          <HotelInformationCard room={room} showAll={showAll} setShowAll={setShowAll} />
          <PaymentDetailsCard booking={booking} control={form.control} />
        </div>
        <div className="w-full lg:flex-1 space-y-6">
          <GuestInfoCard form={form} />
          <PaymentMethodCard control={form.control} />
          <BookingDetailsCard booking={booking} control={form.control} />
          <Card className="flex flex-col items-end relative">
            <BankCard form={form} />
            <Button type="submit" className="m-5 w-full max-w-[200px] relative">
              Pay Now
            </Button>
          </Card>
        </div>
      </form>
    </Form>
  );
}
