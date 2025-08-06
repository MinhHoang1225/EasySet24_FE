import { Booking, BookingPosition } from '../types/gantt';

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'due-in':
      return 'bg-adminLayout-frontdesk-bgLightPeach text-adminLayout-frontdesk-primaryOrange';
    case 'checked-out':
      return 'bg-adminLayout-frontdesk-bgLightBlue text-adminLayout-frontdesk-primaryBlue';
    case 'due-out':
      return 'bg-adminLayout-frontdesk-bgErrorLight text-adminLayout-frontdesk-errorRed';
    case 'checked-in':
      return 'bg-adminLayout-frontdesk-bgSuccessLight text-adminLayout-frontdesk-successGreen';
    case 'cancelled':
      return 'bg-gray-200 text-gray-800 border-gray-300';
    default:
      return 'bg-adminLayout-grey-200 text-adminLayout-grey-800';
  }
};

export const getBookingPosition = (
  booking: Booking,
  currentStartDate: Date
): BookingPosition | null => {
  const dayWidth = 100;
  const startDay = Math.max(
    0,
    Math.floor((booking.startDate.getTime() - currentStartDate.getTime()) / (1000 * 60 * 60 * 24))
  );
  const endDay = Math.min(
    11,
    Math.floor((booking.endDate.getTime() - currentStartDate.getTime()) / (1000 * 60 * 60 * 24))
  );

  if (startDay > 11 || endDay < 0) return null;

  const left = Math.max(0, startDay) * dayWidth;
  const width = (Math.min(11, endDay) - Math.max(0, startDay) + 1) * dayWidth - 8;

  return { left, width };
};

export const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const statusButtons = ['Due In', 'Checked In', 'Due Out', 'Checked Out', 'Cancelled'];

export const getStatusButtonClassName = (index: number): string => {
  switch (index) {
    case 0:
      return 'bg-adminLayout-frontdesk-bgLightPeach text-adminLayout-frontdesk-primaryOrange';
    case 1:
      return 'bg-adminLayout-frontdesk-bgSuccessLight text-green-700 border border-green-200';
    case 2:
      return 'bg-red-100 text-red-700 border border-red-200';
    case 3:
      return 'bg-blue-100 text-blue-700 border border-blue-200';
    case 4:
      return 'bg-gray-100 text-gray-700 border border-gray-200';
    default:
      return 'bg-gray-100 text-gray-700 border border-gray-200';
  }
};
