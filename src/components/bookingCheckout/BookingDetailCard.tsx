import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import DateSelector from '@/components/ui/dateSelector';
import { useBookingDates } from '@/hooks/useBookingDates';
import { toTzDate } from '@/utils/dateUtils';
import { calculateNights } from '@/lib/bookingLogic';

const BookingDetailsCard = () => {
  const { room, checkInDate, checkOutDate, guest } = useSelector(
    (state: RootState) => state.roomDetail
  );

  if (!room) return <div>Please select a room first.</div>;

  const startDate = checkInDate ? new Date(checkInDate) : null;
  const endDate = checkOutDate ? new Date(checkOutDate) : null;
  const nights = calculateNights(checkInDate, checkOutDate);

  const { handleCheckInChange, handleCheckOutChange, errorMessage, disabledDates } =
    useBookingDates({
      room,
      guest,
      checkInDate,
      checkOutDate,
    });

  return (
    <Card className="mt-2">
      <CardHeader className="text-base font-semibold">Your Booking Details</CardHeader>
      <CardContent className="text-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <DateSelector
            label="Check-In"
            selectedDate={startDate}
            minDate={toTzDate(new Date(), 0)}
            onChange={handleCheckInChange}
            errorMessage={errorMessage}
            disabledDates={disabledDates}
          />
          <DateSelector
            label="Check-Out"
            selectedDate={endDate}
            minDate={startDate || toTzDate(new Date(), 0)}
            onChange={handleCheckOutChange}
            errorMessage={errorMessage}
            disabledDates={disabledDates}
          />
        </div>

        <ul className="list-disc list-inside pt-6">
          <li>You will stay {nights > 0 ? nights : '0'} nights</li>
          <li>You selected a {room?.room_level || 'N/A'} room</li>
          <li>Guests: {guest}</li>
        </ul>
      </CardContent>
    </Card>
  );
};

export default BookingDetailsCard;
