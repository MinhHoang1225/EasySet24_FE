import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomById } from '@/services/api';
import { createBooking } from '@/services/api';
import { RoomData } from '@/types/room';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Wifi,
  Car,
  BedDouble,
  AirVent,
  Utensils,
  Coffee,
  Dumbbell,
  Bath,
  Home,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';

const iconMap: Record<string, React.ElementType> = {
  Wifi,
  Car,
  BedDouble,
  AirVent,
  Utensils,
  Coffee,
  Dumbbell,
  Bath,
  Home,
};

const RoomDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [summary, setSummary] = useState<any>(null);

  // Giả lập check-in/check-out để test booking (cần thay bằng date-picker)
  const checkInDate = '2025-07-10';
  const checkOutDate = '2025-07-12';

  useEffect(() => {
    if (!id) return;
    getRoomById(id)
      .then(setRoom)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleBooking = async () => {
    if (!room) return;
    try {
      const res = await createBooking({
        roomId: room.room_id,
        checkInDate,
        checkOutDate,
        totalGuests: 1,
      });
      setSummary({
        ...res.summary,
        booking_id: res.booking_id,
      });
      setOpen(true);
      setTimeout(() => navigate(res.redirect), 3000);
    } catch (err: any) {
      alert(err.response?.data?.errors?.[0] || err.message);
      console.log(err.message);
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (!room) return <div className="p-4">Room not found.</div>;

  return (
    <>
      <Card className="w-full max-w-6xl mx-auto mt-6 rounded-md shadow-sm border-none overflow-hidden">
        <CardContent className="p-0">
          <section className="grid grid-cols-4 grid-rows-2 gap-1 h-400 md:h-480">
            {room.images.slice(0, 5).map((src, idx) => (
              <motion.div
                key={idx}
                className={idx === 0 ? 'col-span-2 row-span-2 overflow-hidden' : 'overflow-hidden'}
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <img
                  src={`http://localhost:8000${src}`}
                  alt={`room-img-${idx}`}
                  className="object-cover w-full h-full rounded-md"
                />
              </motion.div>
            ))}
          </section>
          {room.images.length > 5 && (
            <Button className="absolute bottom-1 right-200 z-10 bg-black/50 text-white px-2 py-1 text-sm rounded">
              See More Photos →
            </Button>
          )}

          <section className="px-6 grid md:grid-rows-2 gap-6 mt-48">
            <div className="space-y-4 text-sm leading-relaxed">
              <h3 className="text-base md:text-lg font-semibold text-primary">Room Details</h3>
              <p>{room.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h4 className="text-base md:text-lg font-semibold mb-4 text-primary">Amenities</h4>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {room.amenities.map((a) => {
                    const Icon = iconMap[a.icon] || Home;
                    return (
                      <li key={a.name} className="flex items-center gap-2">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{a.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-col items-end justify-center border-t pt-4 md:border-t-0">
                <div>
                  <span className="text-xl font-bold text-root-state-Success_Dark">${room.price}</span>
                  <span className="ml-1 font-bold">/ night</span>
                </div>
                <Button onClick={handleBooking} className="mt-2 w-140 h-48">
                  Book Now
                </Button>
              </div>
            </div>
          </section>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>Booking Summary</DialogHeader>
          {summary ? (
            <div className="space-y-2 text-sm">
              <p>
                <strong>Nights:</strong> {summary.nights}
              </p>
              <p>
                <strong>Total:</strong> ${summary.total.toFixed(2)}
              </p>
              <Button
                className="w-full mt-4"
                onClick={() => navigate(`/payment/${summary.booking_id}`)}
              >
                Go to Payment
              </Button>
            </div>
          ) : (
            <p>Creating booking…</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RoomDetailPage;

