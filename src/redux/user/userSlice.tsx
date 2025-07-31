// src/redux/user/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserData } from '@/types/auth';

type UserState = {
  user: UserData | null;
  loading: boolean;
  error: string | null;
};

const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    fetchUserRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchUserSuccess(state, action: PayloadAction<UserData>) {
      state.user = action.payload;
      state.loading = false;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    fetchUserFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },

    updateUserRequest(state) {
      state.loading = true;
      state.error = null;
    },
    updateUserSuccess(state, action: PayloadAction<UserData>) {
      state.user = action.payload;
      state.loading = false;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    updateUserFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },

    clearUser(state) {
      state.user = null;
      localStorage.removeItem('user');
    },
  },
});

export const {
  fetchUserRequest,
  fetchUserSuccess,
  fetchUserFailure,
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;
