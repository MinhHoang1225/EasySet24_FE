export interface DashboardStatus {
  check_in_today: number;
  check_out_today: number;
  available_room_count: number;
  occupied_room_count: number;
  booked_room_count: number;
}

export interface DashboardDeal {
  room_type_name: string;
  default_price: string; 
  total_deals: number;
  total_rooms: string;
  used_rooms: string;
}

export interface DashboardFeedback {
  customer_name: string;
  room_name: string;
  comment: string;
  submitted_at: string; 
}

export interface DashboardChartOccupancy {
  month: string;
  value: string; // Percentage as a string, e.g., "0%"
}

