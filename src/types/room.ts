import { RoomStatus } from '@/constants/rooms';

export interface Room {
  room_id: number;
  name: string;
  room_type_id: number;
  status: RoomStatus;
  price: number;
  description: string;
}

export interface Amenity {
  name: string;
  icon: string;
}

export interface RoomData {
  room_id: number;
  name?: string;
  description: string;
  price: string;
  images: string[];
  amenities: Amenity[];
}

export interface RoomForm {
  number: string;
  bed: string;
  floor: string;
  facilities?: string;
  description?: string;
  status: RoomStatus;
}
