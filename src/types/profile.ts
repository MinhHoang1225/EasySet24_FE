export interface HotelFeedback {
  id: number;
  rating: number;
  comment: string;
  user_id: number;
  submitted_at: string;
}

export interface Favorite {
  total_room: number;
  room_name: string;
  room_type: string;
  room_level: string;
  room_description: string;
  image_url: string
}

export interface DeleteFavoriteRoomResponse {
  message: string;
}

export interface Pagination{
  currentPage: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
}
