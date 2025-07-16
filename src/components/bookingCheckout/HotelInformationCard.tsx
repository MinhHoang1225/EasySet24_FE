import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MapPin,
  ChevronRight,
  Wifi,
  AirVent,
  Utensils,
  Coffee,
  Dumbbell,
  Home,
  Bath,
  BedDouble,
  Car,
} from 'lucide-react';
import { API_URL } from '@/constants/api';
import { RoomData } from '@/types/room';

interface HotelInformationCardProps {
  room: RoomData | null;
  showAll: boolean;
  setShowAll: React.Dispatch<React.SetStateAction<boolean>>;
}

const iconMap: Record<string, React.ElementType> = {
  wifi: Wifi,
  car: Car,
  bed: BedDouble,
  ac: AirVent,
  kitchen: Utensils,
  coffee: Coffee,
  gym: Dumbbell,
  bath: Bath,
  home: Home,
};
const HotelInformationCard: React.FC<HotelInformationCardProps> = ({
  room,
  showAll,
  setShowAll,
}) => {
  const imagesToShow = showAll ? room?.images : room?.images?.slice(0, 4);

  return (
    <div>
      <div className="flex flex-col lg:flex-row">
        <div className="grid gap-2 w-full lg:w-[200px] relative">
          {imagesToShow?.map((img, i) => (
            <img
              key={i}
              src={`${API_URL}${img}`}
              alt={`room-image-${i}`}
              className="rounded-md w-[140px] h-[120px] object-cover"
            />
          ))}
          {room?.images && room.images.length > 4 && (
            <Button
              onClick={() => setShowAll(!showAll)}
              className="absolute z-10 px-3 py-1 text-xs text-white bottom-2 right-2 bg-black/20 hover:bg-black/40 border-none"
            >
              {showAll ? 'less' : 'see more photos'}
            </Button>
          )}
        </div>

        <Card className="w-full">
          <CardHeader className="space-y-2">
            <div>
              <h2 className="text-md font-semibold p-0">Fist Hotel G</h2>
              <p className="text-xs text-root-gray-500 p-0">{room?.description}</p>
              <div className="flex justify-between mt-4">
                <div className="flex items-center">
                  <p className="text-sm">More than 4,325 Review </p>
                  <ChevronRight />
                </div>
                <span className="p-1 border rounded text-xs">9.2</span>
              </div>
              <div className="w-full bg-root-gray-300 rounded-full h-2 mt-1">
                <div className="bg-root-primary-500 h-2 rounded-full" style={{ width: '80%' }} />
              </div>
            </div>

            <div className="mt-2 space-y-1 text-sm">
              <div className="flex items-center gap-2 text-md font-bold mt-6">
                <MapPin size={16} className="text-root-primary-500" /> Location Information
              </div>
              <ul className="list-disc list-inside ml-1 text-root-gray-500">
                <li>0 m to city center</li>
                <li>24 km to Landvetter Airport</li>
                <li>2.5 km to Liseberg Amusement Park</li>
                <li>0 m to Gothenburg Central Station</li>
              </ul>
            </div>
          </CardHeader>

          <CardContent className="space-y-1 text-sm text-root-gray-500">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {room?.amenities?.length ? (
                [...new Map(room.amenities.map((a) => [a.name, a])).values()].map((a) => {
                  const Icon = iconMap[a.icon.toLowerCase()] || Home;
                  return (
                    <li key={a.name} className="flex items-center gap-2">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{a.name}</span>
                    </li>
                  );
                })
              ) : (
                <li className="text-muted-foreground italic">No amenities available.</li>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HotelInformationCard;
