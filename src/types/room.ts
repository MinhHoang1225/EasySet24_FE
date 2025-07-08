import { RoomStatus } from '@/constants';

export interface Room {
  room_id: number;
  name: string;
  room_type_id: number;
  status: RoomStatus;
  price: number;
  description: string;
}
