// 📁 src/services/room.ts
import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api/rooms';

export const getAllRooms = () => axios.get(BASE_URL);
export const getRoomById = (id: string) => axios.get(`${BASE_URL}/${id}`);
export const createRoom = (room: any) => axios.post(BASE_URL, room);
export const updateRoom = (id: string, room: any) => axios.put(`${BASE_URL}/${id}`, room);
export const deleteRoom = (id: string) => axios.delete(`${BASE_URL}/${id}`);
