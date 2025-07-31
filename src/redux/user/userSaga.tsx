// src/redux/user/userSaga.ts
import { call, put, takeLatest } from 'redux-saga/effects';
import { getUser, updateUser } from '@/services/profile';
import {
  fetchUserRequest,
  fetchUserSuccess,
  fetchUserFailure,
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
} from './userSlice';
import type { PayloadAction } from '@reduxjs/toolkit';

import { SagaIterator } from 'redux-saga';

function* handleFetchUser(action: PayloadAction<string>): SagaIterator {
  try {
    const user = yield call(getUser, Number(action.payload)); // Convert to number
    yield put(fetchUserSuccess(user));
  } catch (error: any) {
    yield put(fetchUserFailure(error.message || 'Fetch failed'));
  }
}
function* handleUpdateUser(action: PayloadAction<{ id: string; formData: FormData }>): SagaIterator {
  try {
    const updated = yield call(updateUser, Number(action.payload.id), action.payload.formData);
    yield put(updateUserSuccess(updated));
  } catch (error: any) {
    yield put(updateUserFailure(error.message || 'Update failed'));
  }
}

export default function* userSaga() {
  yield takeLatest(fetchUserRequest.type, handleFetchUser);
  yield takeLatest(updateUserRequest.type, handleUpdateUser);
}
