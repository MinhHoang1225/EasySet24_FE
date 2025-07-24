import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/utils/currency';
import { BookingDetail } from '@/types/booking';
import { Check } from 'lucide-react';

interface BookingDetailsCardProps {
  booking: BookingDetail | null;
  control: any;
}

const PaymentDetailsCard: React.FC<BookingDetailsCardProps> = ({ booking }) => {
  return (
    <div>
      <Card className="mt-4">
        <CardHeader className="text-base font-semibold">Payment Information</CardHeader>
        <CardContent className="space-y-4 text-sm">
          <p className="border-b border-gray-300 font-bold text-lg">Your Price Summary</p>
          <div className="flex justify-between border-b border-gray-300">
            <span className="font-bold">Original Price</span>
            <div>
              <span className="font-bold">
                {booking?.total_price ? formatCurrency(booking.total_price) : ''}
              </span>
              <span className="ml-3 text-root-gray-500 font-bold">
                {booking?.nights ?? 0} nights
              </span>
            </div>
          </div>

          <div className="flex justify-between border-b border-gray-300">
            <span>Loyalty Discount %</span>
            <div>
              <span className="text-red-500">
                {booking?.booking_details[booking.booking_details.length - 1]?.deal_discount_rate}
              </span>
              <span className="ml-3 text-root-gray-500">Discount</span>
            </div>
          </div>

          <div className="flex justify-between font-bold border-b-2 pb-2 rounded border-gray-500">
            <span>Total Payment</span>
            <span className="text-root-state-Success_Dark">
              {booking?.total_discounted_price ? formatCurrency(booking.total_discounted_price) : ''}
            </span>
          </div>

          <div className="pt-3">
            <h3 className="text-lg font-semibold">Cancellation Policy</h3>
            <p className="text-md font-bold flex">
              <Check className="mr-1 text-sm" />
              Free Cancellation
            </p>
            <p className="text-sm">
              Cancel or rebook at least 24 hours before check-in. Otherwise, 80% fee applies.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentDetailsCard;
