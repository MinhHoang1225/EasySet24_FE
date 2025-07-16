export interface CreateBookingPayload {
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
}

export interface BookingData {
  booking_id: number;
  user_id: number;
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
  total_price: number;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  room_quantity: number;
  booking_details: {
    room_id: number;
    service_name: string | null;
    quantity: number;
    price_per_unit: string;
    note: string | null;
    room_type: string;
  }[];
}

