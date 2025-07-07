export interface Amenity {
  name: string;
  icon: string; // tên của icon component từ lucide-react
}

export interface RoomData {
  room_id: number;
  name?:string;
  description: string;
  price: string;
  images: string[];
  amenities: Amenity[];
}
