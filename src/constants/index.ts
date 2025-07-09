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

export enum DealOption {
  LongLasting = 'Long Lasting',
  FlashSale = 'Flash Sale',
  EarlyBird = 'Early Bird',
  FamilyDeal = 'Family Deal'
}

export const ROOM_TYPES = Object.values(RoomType);
export const DEAL_OPTIONS = Object.values(DealOption);