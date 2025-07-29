// roomSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RoomData } from '@/types/room';
import { RootState } from '../store';

interface RoomDetailState {
  room: RoomData | null;
  checkInDate: string;   // hoặc string | null
  checkOutDate: string;  // hoặc string | null
  guest: number;
}

const initialState: RoomDetailState = {
  room: null,
  checkInDate: '',
  checkOutDate: '',
  guest: 1,
};

const roomSlice = createSlice({
  name: 'room',
  initialState,
  reducers: {
    setRoomDetail: (state, action: PayloadAction<RoomDetailState>) => {
      state.room = action.payload.room;
      state.checkInDate = action.payload.checkInDate;
      state.checkOutDate = action.payload.checkOutDate;
      state.guest = action.payload.guest;
    },
    clearRoomDetail: (state) => {
      state.room = null;
      state.checkInDate = '';
      state.checkOutDate = '';
      state.guest = 1;
    },
  },
});

export const { setRoomDetail, clearRoomDetail } = roomSlice.actions;

export const selectRoomDetail = (state: RootState) => state.roomDetail;

export default roomSlice.reducer;
