import { RoomStatus } from '../constants';

export type AddRoom = {
  number: string;
  bed: string;
  floor: string;
  status: RoomStatus;
  description?: string;
  facilities?: string;
};

export type Room = {
  number: string;
  bed: 'Single bed' | 'Double bed' | 'VIP';
  floor: string;
  facilities?: string;
  description?: string;
  status: 'available' | 'booked' | 'occupied' | 'maintenance';
};
