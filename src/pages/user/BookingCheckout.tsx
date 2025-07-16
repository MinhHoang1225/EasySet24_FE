import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getUserBookings, getRoomById } from '@/services/bookingService';
import { BookingDetail } from '@/types/booking';
import { RoomData } from '@/types/room';
import HotelInformationCard from '@/components/bookingCheckout/HotelInformationCard';
import BookingDetailsCard from '@/components/bookingCheckout/BookingDetailsCard';
import AddtoStayCard from '@/components/bookingCheckout/AddtoStayCard';
import BankCard from '@/components/bookingCheckout/BankCard';
import GuestInfoCard from '@/components/bookingCheckout/GuestInforCard';
import { Button } from '@/components/ui/button';
import { handlePayment } from '@/services/payment';
import { useForm, Controller } from 'react-hook-form';
import { PaymentMethod } from '@/constants/enums';

type FormValues = {
  paymentMethod: PaymentMethod;
  name: string;
  middleName: string;
  lastName: string;
  email: string;
  phone: string;
  mainGuest: string;
  assistance: string;
  region: string;
};

const BookingCheckoutPage = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      paymentMethod: PaymentMethod.Card,
      name: '',
      middleName: '',
      lastName: '',
      email: '',
      phone: '',
      mainGuest: 'self',
      assistance: 'none',
      region: '',
    },
  });

  useEffect(() => {
    const fetchBookingAndRoom = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!id) throw new Error('User ID not found');

        const bookingList = await getUserBookings(Number(id));
        if (!bookingList.length) throw new Error('No bookings found for user');

        const latestBooking = bookingList[bookingList.length - 1];
        setBooking(latestBooking);

        const roomId = latestBooking.booking_details?.[0]?.room_id;
        if (!roomId) throw new Error('Room ID not found');

        const fetchedRoom = await getRoomById(String(roomId));
        setRoom(fetchedRoom);
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchBookingAndRoom();
  }, [id]);

  const onSubmit = async (data: FormValues) => {
    try {
      const result = await handlePayment({
        booking_id: booking?.booking_id!,
        amount: booking?.total_price || 0,
        method: data.paymentMethod,
      });
      console.log('Payment success:', result);
      alert('Payment successful!');
      navigate('/payment-confirmed');
    } catch (err: any) {
      console.error('Payment failed:', err);
      if (err.response) {
        console.log('Server response:', err.response.data);
      }
      alert('Payment failed!');
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col lg:flex-row gap-6 px-6 py-10 max-w-[1440px] mx-auto"
    >
      <div className="w-full lg:basis-[519px]">
        <HotelInformationCard room={room} showAll={showAll} setShowAll={setShowAll} />
        <BookingDetailsCard booking={booking} control={control} />
      </div>

      <div className="w-full lg:basis-[642px] flex-1 space-y-6">
        <GuestInfoCard register={register} control={control} errors={errors} />
        <AddtoStayCard />
        <BankCard register={register} errors={errors} />

        <Button
          type="submit"
          className="w-full bg-root-primary-500 text-white py-2 rounded-md text-center"
        >
          Pay Now
        </Button>
      </div>
    </form>
  );
};

export default BookingCheckoutPage;
