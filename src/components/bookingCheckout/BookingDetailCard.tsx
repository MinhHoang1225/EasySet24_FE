import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { setRoomDetail } from '@/redux/room/roomSlice';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { differenceInDays, format } from 'date-fns';
import { CalendarSingle } from '@/components/ui/calendarSingle';
import { fetchDisabledDates } from '@/services/bookingService';
import { flattenDateRanges } from '@/utils/formatDate';

type Props = {
  onErrorChange?: (error: string | null) => void;
};

const BookingDetailsCard: React.FC<Props>= ({ onErrorChange }) => {
  const dispatch = useDispatch();
  const [disabledDates, setDisabledDates] = useState<Date[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { room, checkInDate, checkOutDate, guest } = useSelector(
    (state: RootState) => state.roomDetail
  );

  if (!room) return <div>Please select a room first.</div>;

  const startDate = checkInDate ? new Date(checkInDate) : null;
  const endDate = checkOutDate ? new Date(checkOutDate) : null;

  const nights =
    checkInDate && checkOutDate
      ? differenceInDays(new Date(checkOutDate), new Date(checkInDate))
      : 0;

  const isDateDisabled = (date: Date) =>
    disabledDates.some((d) => d.toDateString() === date.toDateString());

  const reportError = (msg: string | null) => {
    setErrorMessage(msg);
    if (onErrorChange) onErrorChange(msg);
  };

  const handleCheckInChange = (date: Date | null) => {
    if (!date) return;

    if (isDateDisabled(date)) {
      reportError('Ngày nhận phòng đã được đặt, vui lòng chọn ngày khác!');
      return;
    }

    reportError(null);

    let newCheckOut = checkOutDate;
    if (checkOutDate && date > new Date(checkOutDate)) {
      newCheckOut = '';
    }

    dispatch(
      setRoomDetail({
        room,
        guest,
        checkInDate: date.toISOString(),
        checkOutDate: newCheckOut,
      })
    );
  };

  const handleCheckOutChange = (date: Date | null) => {
    if (!date) return;

    if (isDateDisabled(date)) {
      reportError('Ngày trả phòng đã được đặt, vui lòng chọn ngày khác!');
      return;
    }

    if (checkInDate && date < new Date(checkInDate)) {
      reportError('Ngày trả phòng phải sau ngày nhận phòng!');
      return;
    }

    reportError(null);

    dispatch(
      setRoomDetail({
        room,
        guest,
        checkInDate,
        checkOutDate: date.toISOString(),
      })
    );
  };

  useEffect(() => {
    const loadDisabledDates = async () => {
      if (!room?.room_id) return;
      try {
        const raw = await fetchDisabledDates(room.room_id);
        const flat = flattenDateRanges(raw);
        setDisabledDates(flat);
      } catch (err) {
        console.error('Failed to load disabled dates', err);
      }
    };

    loadDisabledDates();
  }, [room]);

  return (
    <Card className="mt-2">
      <CardHeader className="text-base font-semibold">Your Booking Details</CardHeader>
      <CardContent className="text-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {/* Check-In */}
          <div className="border-l-2 border-root-primary-400 rounded pl-4">
            <label className="block font-semibold mb-1">Check-In:</label>
            <Popover>
              <PopoverTrigger asChild>
                <button className="w-full justify-start text-left font-normal border-none">
                  {checkInDate ? format(startDate!, 'yyyy-MM-dd') : 'Pick check-in date'}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <CalendarSingle
                  selectedDate={startDate}
                  onChange={handleCheckInChange}
                  minDate={new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Check-Out */}
          <div className="border-l-2 border-root-primary-400 rounded pl-4">
            <label className="block font-semibold mb-1">Check-Out:</label>
            <Popover>
              <PopoverTrigger asChild>
                <button className="w-full justify-start text-left font-normal border-none">
                  {checkOutDate ? format(endDate!, 'yyyy-MM-dd') : 'Pick check-out date'}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <CalendarSingle
                  selectedDate={endDate}
                  onChange={handleCheckOutChange}
                  minDate={startDate || new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Thông báo lỗi */}
        {errorMessage && <p className="text-sm text-red-500 pt-2">{errorMessage}</p>}

        <ul className="list-disc list-inside pt-6">
          <li>You will stay {nights > 0 ? nights : '0'} nights</li>
          <li>You selected a {room.room_level} room</li>
          <li>Guests: {guest}</li>
        </ul>
      </CardContent>
    </Card>
  );
};

export default BookingDetailsCard;
