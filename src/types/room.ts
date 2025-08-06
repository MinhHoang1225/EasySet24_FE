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
  room_level_price?: string;
  room_level?: string;
  room_type_price?: string;
  discount_rate?: number;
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

export interface RoomLevel {
  room_level_id: number;
  name: string;
  price: number;
}

export interface FilterAmenity {
  amenity_id: number;
  name: string;
  icon: string;
}

export interface Floor {
  floor_id: number;
  name: string;
}

export interface RoomType {
  room_type_id: number;
  name: string;
  price: number;
  max_people: number;
}

export interface PriceRange {
  min_price: number;
  max_price: number;
}

export interface FilterOptions {
  maxPeople: number[];
  roomLevels: RoomLevel[];
  amenities: FilterAmenity[];
  floors: Floor[];
  roomTypes: RoomType[];
  priceRange: PriceRange;
}

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface RoomFilters {
  min_price?: number;
  max_price?: number;
  room_type?: number;
  people?: number;
  check_in_date?: string;
  check_out_date?: string;
  amenities?: string; 
  has_deal?: string;
  status?: RoomStatus;
  room_level?: number;
  floor?: number;
}

export interface FilteredRoom extends Room {
  price: number;
  roomType: string;
  roomLevel: string;
  floor: string;
  max_people: number;
  images: string[];
  deal?: {
    deal_id: number;
    deal_name: string;
    discount_rate: number;
    final_price: number;
  } | null;
}