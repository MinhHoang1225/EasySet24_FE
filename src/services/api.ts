import axios from "axios";

const API_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

type LoginPayload = {
  email: string;
  password: string;
};

type User = {
  id: number;
  email: string;
  role: string;
};

type LoginResponse = {
  token: string;
  user: User;
};

export const login = async (data: LoginPayload): Promise<LoginResponse> => {
  const res = await api.post("/api/login", data);
  return res.data;
};