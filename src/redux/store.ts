// redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import roomReducer from './room/roomSlice';


export const store = configureStore({
  reducer: {
    roomDetail: roomReducer,
  },
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(...)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
