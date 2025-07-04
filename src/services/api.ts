import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


export const login = async (data: LoginPayload): Promise<LoginResponse> => {
  const res = await api.post("/api/login", data);
  return res.data;
};

