import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Wifi,
  ParkingCircle,
  PawPrint,
  Ban,
  Dumbbell,
  Coffee,
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { RoomData } from '@/types/room';

type AmenityKey = 'wifi' | 'parking' | 'pets' | 'no_smoking' | 'gym' | 'breakfast';

const amenityIcons: Record<AmenityKey, JSX.Element> = {
  wifi: <Wifi size={18} />,
  parking: <ParkingCircle size={18} />,
  pets: <PawPrint size={18} />,
  no_smoking: <Ban size={18} />,
  gym: <Dumbbell size={18} />,
  breakfast: <Coffee size={18} />,
};

interface HotelInformationCardProps {
  room: RoomData;
}

const HotelInformationCard: React.FC<HotelInformationCardProps> = ({ room }) => (
  <Card>
    <CardHeader>
      <section className="grid grid-cols-4 gap-1 h-64 md:h-80">
        {room.images.slice(0, 5).map((src, idx) => (
          <motion.div
            key={idx}
            className={idx === 0 ? 'row-span-2 col-span-2 overflow-hidden' : 'overflow-hidden'}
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
    </CardHeader>

    <CardContent className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{room.name ?? `Room #${room.room_id}`}</h2>
        <p className="text-sm text-muted-foreground">{room.description}</p>
        <div className="flex items-center gap-2 mt-1 text-sm">
          <span>4,325 reviews</span>
          <span className="text-xs font-semibold border px-1.5 py-0.5 rounded border-blue-500 text-blue-600">
            9.2
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2 font-medium mb-1">
          <MapPin size={18} className="text-primary" />
          <h4>Location Information</h4>
        </div>
        <ul className="list-disc pl-5 text-sm">
          <li>0 m to City Centre</li>
          <li>24 km to Landvetter Airport</li>
          <li>2.5 km to Liseberg Amusement Park</li>
          <li>0 m to Gothenburg Central Station</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
        {room.amenities.map((a) => (
          <div key={a.name} className="flex items-center gap-2 text-sm">
            {amenityIcons[a.icon as AmenityKey] ?? <Coffee size={18} />}
            <span>{a.name}</span>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default HotelInformationCard;
