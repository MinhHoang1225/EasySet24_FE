// redux/rootSaga.ts
import { all } from 'redux-saga/effects';
// import userSaga from './user/userSaga';
// import roomSaga from './room/roomSaga'; // nếu có

export default function* rootSaga() {
  yield all([
    // userSaga(),
    // roomSaga(), // 👈 nếu cần
  ]);
}
