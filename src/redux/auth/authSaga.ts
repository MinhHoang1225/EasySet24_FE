import { takeLatest, put, call } from 'redux-saga/effects';
import { login, logout } from './authSlice';

// Dummy API call
function* handleLogin(action: any) {
  try {
    // const user = yield call(api.login, action.payload);
    yield put(login(action.payload)); // giả lập đăng nhập
  } catch (error) {
    console.error(error);
  }
}

function* handleLogout() {
  try {
    yield put(logout());
  } catch (error) {
    console.error(error);
  }
}

export default function* authSaga() {
  yield takeLatest('auth/loginRequest', handleLogin);
  yield takeLatest('auth/logoutRequest', handleLogout);
}
