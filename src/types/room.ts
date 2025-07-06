export interface Amenity {
  name: string;
  icon: string; // tên của icon component từ lucide-react
}

export interface RoomData {
  room_id: number;
  description: string;
  price: string;
  images: string[];
  amenities: Amenity[];
}
