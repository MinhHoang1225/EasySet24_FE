import { RoomStatus } from '@/constants/rooms';

export interface Room {
  room_id: number;
  name: string;
  room_type_id: number;
  room_level_id: number;
  floor_id: number;
  image_urls: string[];
  amenities: string[];
  status: RoomStatus;
  description: string;
}
export interface RoomHome {
  room_id: number;
  name: string;
  description: string;
  status: string;
  room_type_name: string;
  room_level_name: string;
  image_url?: string[];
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
