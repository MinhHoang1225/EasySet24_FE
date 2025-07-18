export enum RoomStatus {
  AVAILABLE = 'available',
  BOOKED = 'booked',
  OCCUPIED = 'occupied',
  MAINTENANCE = 'maintenance',
}

export enum RoomType {
  SINGLE = 'Single bed',
  DOUBLE = 'Double bed',
  TRIPLE = 'Triple bed',
  VIP = 'VIP',
}

export const ROOM_STATUSES = Object.values(RoomStatus);

export const ROOM_TYPES = [
  { id: RoomType.SINGLE, label: 'Single Bed' },
  { id: RoomType.DOUBLE, label: 'Double Bed' },
  { id: RoomType.TRIPLE, label: 'Triple Bed' },
  { id: RoomType.VIP, label: 'VIP' },
];

export const FACILITIES = [
  { id: 'bathroom', label: 'Bathroom' },
  { id: 'wifi', label: 'Wifi' },
  { id: 'seeView', label: 'See View' },
  { id: 'roomService', label: 'Room Service' },
  { id: 'balcony', label: 'Balcony' },
  { id: 'minibar', label: 'Mini Bar' },
  { id: 'airConditioner', label: 'Air Conditioner' },
];

export const FLOORS = ['1', '2', '3', '4', '5'];

export const GUEST_RATINGS = [
  { id: 'all', label: 'All' },
  { id: 'outstanding', label: 'Outstanding 9+' },
  { id: 'verygood', label: 'Very Good 8+' },
  { id: 'good', label: 'Good 7+' },
  { id: 'excellent', label: 'Excellent' },
  { id: 'poor', label: 'Poor' },
];

export const DEALS = [
  { id: 'LongLasting', label: 'Long Lasting' },
  { id: 'FlashSale', label: 'Flash Sale' },
  { id: 'EarlyBird', label: 'Early Bird' },
  { id: 'FamilyDeal', label: 'Family Deal' },
];
