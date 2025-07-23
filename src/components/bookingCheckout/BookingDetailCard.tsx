import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { BookingDetail } from '@/types/booking';
import { formatDate } from '@/utils/formatDate';

interface BookingDetailsCardProps {
  booking: BookingDetail | null;
  control: any;
}

const BookingDetailsCard: React.FC<BookingDetailsCardProps> = ({ booking }) => {
  return (
    <Card className="mt-2">
            <CardHeader className="text-base font-semibold">Your Booking Details</CardHeader>
            <CardContent className="text-sm space-y-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l-2 border-root-primary-400 rounded pl-4">
                  <strong>Check-In:</strong>
                  <p>{booking?.check_in_date ? formatDate(new Date(booking.check_in_date)) : ''}</p>
                </div>
    
                <div className="border-l-2 border-root-primary-400 rounded pl-4">
                  <strong>Check-Out:</strong>
                  <p>{booking?.check_out_date ? formatDate(new Date(booking.check_out_date)) : ''}</p>
                </div>
              </div>
              <ul className="list-disc list-inside pt-6">
                <li>You will stay {booking?.nights} nights</li>
                {booking?.booking_details.map((detail, index) => (
                  <li key={index}>You selected a {detail.room_level} room</li>
                ))}
              </ul>
            </CardContent>
          </Card>
  );
};

export default BookingDetailsCard;
