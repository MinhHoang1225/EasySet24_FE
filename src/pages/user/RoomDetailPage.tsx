import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { getRoomById, createBooking } from '@/services/bookingService';

import { RoomData } from '@/types/room';
import { API_URL } from '@/constants/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { convertExpiryToDate } from '@/utils/formatDate';

export default function RoomDetailPage() {
  const { id, checkInAndOut } = useParams<{ id: string; checkInAndOut: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  // const [checkIn, checkOut] = (checkInAndOut || '').split('&');

  // const checkInDate =convertExpiryToDate(checkIn);
  // const checkOutDate =convertExpiryToDate(checkOut);
  /* Fake data (waiting for get */
  const checkInDate = '2025-08-27';
  const checkOutDate = '2025-08-29';
  useEffect(() => {
    if (!id) return;

    const loadRoom = async () => {
      try {
        const room = await getRoomById(id);
        setRoom(room);
        console.log(room);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadRoom();
  }, [id]);
  const handleBooking = async () => {
    if (!room) return;

    try {
      const result = await createBooking({
        roomId: room.room_id,
        checkInDate,
        checkOutDate,
        totalGuests: 1,
      });

      const userId = result.user_id;
      toast({
        title: 'Your booking was completed successfully!',
      });

      setTimeout(() => {
        navigate(`/bookings/${userId}`);
      }, 100);
    } catch (err: any) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (!room) return <div className="p-4">Room not found.</div>;

  const imagesToShow = showAll ? room.images : room.images.slice(0, 5);

  return (
    <Card className="relative w-full max-w-6xl mx-auto mb-12 pt-10 pb-4 overflow-hidden border-none rounded-md shadow-sm">
      <CardContent className="p-0">
        <div>
          <section className="relative grid grid-cols-4 grid-rows-2 gap-1 h-[400px] md:h-[480px]">
            {imagesToShow.map((src, idx) => (
              <motion.div
                key={idx}
                className={idx === 0 ? 'col-span-2 row-span-2 overflow-hidden' : 'overflow-hidden'}
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <img
                  src={`${API_URL}${src}`}
                  alt={`room-img-${idx}`}
                  className="object-cover w-full h-full rounded-md"
                />
              </motion.div>
            ))}
          </section>
        </div>
        <section className="grid gap-6 px-4 mt-4 md:grid-rows-2">
          <div className="space-y-4 text-sm leading-relaxed">
            <h3 className="text-base font-semibold md:text-lg text-primary">Room Details</h3>
            <p>{room.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Amenities */}
            <div className="md:col-span-2">
              <h4 className="mb-4 text-base font-semibold md:text-lg text-primary">Amenities</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2">
                {room.amenities.map((amenity) => (
                  <div key={amenity.name} className="flex items-center gap-2">
                    <img
                      src={`${API_URL}${amenity.icon}`}
                      alt={amenity.name}
                      className="w-5 h-5 object-contain"
                    />
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-end justify-center pt-4 pb-3 border-t md:border-t-0">
              <div>
                <span className="text-xl font-bold text-root-state-Success_Dark">
                  ${room.price}
                </span>
                <span className="ml-1 font-bold">per night</span>
              </div>
              <Button onClick={handleBooking} className="h-10 mt-2 w-36" type="button">
                Book Now
              </Button>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
