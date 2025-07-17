import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/utils/currency';
import { BookingDetail } from '@/types/booking';
import { formatDate } from '@/utils/formatDate';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { PaymentMethod } from '@/constants/enums';
import { Label } from '../ui/label';
import { customRadioClass, RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Controller } from 'react-hook-form';
import { Check } from 'lucide-react';

interface BookingDetailsCardProps {
  booking: BookingDetail | null;
  control: any; // Adjust type as needed for your form control
}
const paymentOptions = Object.entries(PaymentMethod);

const BookingDetailsCard: React.FC<BookingDetailsCardProps> = ({ booking, control }) => {
  return (
    <div>
      <Card className="mt-4">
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
            <li>You selected {booking?.room_quantity} rooms</li>
            <li>2 Adults</li>
            <li>3 Children (12, 7, and 5 Years Old)</li>
            <li>0 Infant</li>
          </ul>
        </CardContent>
      </Card>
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
            <span>Loyalty Discount 4%</span>
            <div>
              <span className="text-red-500">$100</span>
              <span className="ml-3 text-root-gray-500">Discount</span>
            </div>
          </div>

          <div className="flex justify-between font-bold border-b-2 pb-2 rounded border-gray-500">
            <span>Total Payment</span>
            <span className="text-root-state-Success_Dark">
              {booking?.total_price ? formatCurrency(booking.total_price) : ''}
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
      <Card className="mt-6">
        <CardHeader className="text-base font-semibold">Payment Method</CardHeader>
        <CardContent className="grid grid-cols-3 items-center gap-4">
          <p>Payment Methods</p>
          <Controller
            name="paymentMethod"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  {paymentOptions.map(([label, value]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <RadioGroup defaultValue="work" name="purpose" className="space-y-2">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="work" id="work" className={customRadioClass} />
              <Label htmlFor="work">Booking For Work</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingDetailsCard;
