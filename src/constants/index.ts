import offer1 from '@/assets/images/offer-1.png';
import offer2 from '@/assets/images/offer-2.png';
import offer3 from '@/assets/images/offer-3.png';
import offer4 from '@/assets/images/offer-4.png';
import offer5 from '@/assets/images/offer-5.png';
import offer6 from '@/assets/images/offer-6.png';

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

export const specialOffers = [
  { img: offer1, label: 'Loyalty Discounts', colSpan: 3 },
  { img: offer2, label: 'Early Booking Discounts', colSpan: 6 },
  { img: offer3, label: 'Last-Minute Deals', colSpan: 3 },
  { img: offer4, label: 'Family Packages', colSpan: 3 },
  { img: offer5, label: 'Birthday Or Anniversary Specials', colSpan: 6 },
  { img: offer6, label: 'Referral Programs', colSpan: 3 },
];
export const ROOM_TYPES = Object.values(RoomType);
export const DEAL_OPTIONS = Object.values(DealOption);