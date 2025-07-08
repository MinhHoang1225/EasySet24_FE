export interface CreateBookingPayload {
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
}

export interface BookingData {
  booking_id: number;
}

export interface BookingResponse {
  status: string;
  message: string;
  data: BookingData;
}
export interface ApiResponse<T> {
  status: string;      
  message: string;     
  data: T;            
}
export interface BookingDetail {
  booking_id: number;
  user_id: number | null;
  total_price: string;
  status: string;
  payment_status: string;
  details: {
    room_id: number;
    room_type_id: number;
    price_per_unit: string;
    status: string;
    check_in_date: string;
    check_out_date: string;
  }[];
}
