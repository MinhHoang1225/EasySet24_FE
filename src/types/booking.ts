export interface CreateBookingPayload {
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
}

export interface BookingResponse {
  booking_id: number;
  summary: {
    total: number;
    nights: number;
  };
  redirect: string;      // "/payment/123"
}
