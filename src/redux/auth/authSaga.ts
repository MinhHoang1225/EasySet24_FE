import { call, put, takeEvery } from 'redux-saga/effects';
import axios, { AxiosResponse } from 'axios';
import {
  registerRequest,
  registerSuccess,
  registerFailure,
  loginRequest,
  loginSuccess,
  loginFailure,
} from './authSlice';
import { RegisterPayload, LoginPayload, User } from '../../types';
import { PayloadAction } from '@reduxjs/toolkit';

function* registerSaga(action: PayloadAction<RegisterPayload>) {
  try {
    const response: AxiosResponse<{ user: User; token: string }> = yield call(
      axios.post,
      'http://localhost:8000/api/register',
      action.payload
    );
    yield put(registerSuccess(response.data));
    localStorage.setItem('token', response.data.token);
  } catch (error: any) {
    yield put(registerFailure(error.response?.data?.message || error.message));
  }
}

function* loginSaga(action: PayloadAction<LoginPayload>) {
  try {
    const response: AxiosResponse<{ user: User; token: string }> = yield call(
      axios.post,
      'http://localhost:8000/api/login',
      action.payload
    );
    yield put(loginSuccess(response.data));
    localStorage.setItem('token', response.data.token);
  } catch (error: any) {
    yield put(loginFailure(error.response?.data?.message || error.message));
  }
}

function* authSaga() {
  yield takeEvery('auth/registerRequest', registerSaga);
  yield takeEvery('auth/loginRequest', loginSaga);
}

export default authSaga;
