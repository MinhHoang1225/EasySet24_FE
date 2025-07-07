
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getBookingDetail } from '@/services/api';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MapPin,
  Wifi,
  ParkingCircle,
  PawPrint,
  Ban,
  Dumbbell,
  Coffee,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ------------------ A. UI helpers ------------------ */
const PriceRow = ({
  label,
  value,
  highlight,
  danger,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  danger?: boolean;
}) => (
  <div
    className={cn(
      'flex justify-between text-sm',
      highlight && 'font-semibold text-green-600 border-t pt-2',
      danger && 'text-red-500'
    )}
  >
    <span>{label}</span>
    <span>{value}</span>
  </div>
);


/* ------------------ C. Main page ------------------ */
export default function BookingCheckoutPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: booking,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['booking', id],
    queryFn: () => getBookingDetail(Number(id)),
    enabled: !!id,
  });

  if (isLoading) return <p className="p-6">Loading…</p>;
  if (error || !booking) return <p className="p-6">Cannot load booking.</p>;

  const handlePay = () => {
    alert('Mock paid!');
    navigate('/');
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="space-y-6">
         hehe
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card className="flex-1 flex flex-col items-center justify-center p-10 text-center">
            <p className="text-lg font-medium mb-6">
              Almost done! Click “Pay Now” to confirm booking # {booking.booking_id}.
            </p>
            <Button onClick={handlePay} size="lg">
              Pay Now – ${booking.total_price}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
