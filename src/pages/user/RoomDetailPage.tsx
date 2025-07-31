import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';

import { getRoomById } from '@/services/bookingService';
import { RoomData } from '@/types/room';
import { API_URL } from '@/constants/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useDispatch } from 'react-redux';
import { setRoomDetail } from '@/redux/room/roomSlice';
import Loading from '@/components/common/Loading';

export default function RoomDetailPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const [room, setRoom] = useState<RoomData | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchParams] = useSearchParams();
  const checkInDate = searchParams.get('checkIn');
  const checkOutDate = searchParams.get('checkOut');

  useEffect(() => {
    if (!id) return;

    const loadRoom = async () => {
      setIsSubmitting(true);
      try {
        const room = await getRoomById(id);
        setRoom(room);
      } catch (err) {
        console.error(err);
        toast({
          title: 'Error loading room',
          description: 'Something went wrong while fetching room data.',
          variant: 'destructive',
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    loadRoom();
  }, [id, toast]);
  const handleBookNow = () => {
    if (!room) return;

    if (!checkInDate || !checkOutDate) {
      toast({
        title: 'Missing dates',
        description: 'Please select check-in and check-out dates.',
        variant: 'destructive',
      });
      return;
    }
    setIsSubmitting(true);

    const bookingInfo = {
      room,
      checkInDate,
      checkOutDate,
      guest: 1,
    };

    dispatch(setRoomDetail(bookingInfo));

    localStorage.setItem('roomDetail', JSON.stringify(bookingInfo));
    toast({
      description: 'Go to booking checkout page to complete booking!',
    });
    setTimeout(()=>{
    navigate('/booking-checkout');
    },300)
  };

  if (!room) return <div className="p-4">Room not found.</div>;
  const imagesToShow = showAll ? room.images : room.images.slice(0, 5);

  return (
    <Card className="relative w-full max-w-6xl mx-auto mb-12 mt-10 pb-4 overflow-hidden border-none rounded-md shadow-sm">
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
              <Button
                onClick={handleBookNow}
                className="h-10 mt-2 w-36"
                type="button"
                disabled={isSubmitting}
              >
                {isSubmitting ? <Loading variant="spinner" size="md" /> : 'Book Now'}
              </Button>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
