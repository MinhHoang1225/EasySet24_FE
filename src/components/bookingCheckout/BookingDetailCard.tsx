import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { setRoomDetail } from '@/redux/room/roomSlice'; 
import { formatDate } from '@/utils/formatDate';

const BookingDetailsCard: React.FC = () => {
  const dispatch = useDispatch();
  const { room, checkInDate, checkOutDate, guest } = useSelector(
    (state: RootState) => state.roomDetail
  );

  if (!room) return <div>Please select a room first.</div>;

  const nights =
    checkInDate && checkOutDate
      ? (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 3600 * 24)
      : 0;

  const onChangeDate = (field: 'checkInDate' | 'checkOutDate', value: string) => {
    dispatch(
      setRoomDetail({
        room,
        guest,
        checkInDate: field === 'checkInDate' ? value : checkInDate,
        checkOutDate: field === 'checkOutDate' ? value : checkOutDate,
      })
    );
  };

  return (
    <Card className="mt-2">
      <CardHeader className="text-base font-semibold">Your Booking Details</CardHeader>
      <CardContent className="text-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="border-l-2 border-root-primary-400 rounded pl-4">
            <label className="block font-semibold mb-1" htmlFor="checkin">
              Check-In:
            </label>
            <input
              id="checkin"
              type="date"
              value={checkInDate || ''}
              onChange={(e) => onChangeDate('checkInDate', e.target.value)}
              className="w-full border rounded p-1"
            />
            {/* {checkInDate && (
              <p className="mt-1 text-gray-600">({formatDate(new Date(checkInDate))})</p>
            )} */}
          </div>

          <div className="border-l-2 border-root-primary-400 rounded pl-4">
            <label className="block font-semibold mb-1" htmlFor="checkout">
              Check-Out:
            </label>
            <input
              id="checkout"
              type="date"
              value={checkOutDate || ''}
              onChange={(e) => onChangeDate('checkOutDate', e.target.value)}
              className="w-full border rounded p-1"
            />
            {/* {checkOutDate && (
              <p className="mt-1 text-gray-600">({formatDate(new Date(checkOutDate))})</p>
            )} */}
          </div>
        </div>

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
