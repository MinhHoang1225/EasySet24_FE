import api from "./api"
export const login = async (data: LoginPayload): Promise<LoginResponse> => {
  const res = await api.post("/api/login", data);
  return res.data;
};