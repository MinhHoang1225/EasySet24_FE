// types/roomForm.ts
import { RoomStatus } from './index';

export interface RoomForm {
  number: string;
  bed: string;
  floor: string;
  facilities?: string;
  description?: string;
  status: RoomStatus;
}
