export enum RoomStatus {
  AVAILABLE = "available",
  BOOKED = "booked",
  OCCUPIED = "occupied",
  MAINTENANCE = "maintenance",
}

export enum RoomType {
  Single = 'Single bed',
  Double = 'Double bed',
  VIP = 'VIP',
}
export const ROOM_STATUSES = Object.values(RoomStatus);
export const ROOM_TYPES = Object.values(RoomType);
