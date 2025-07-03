export type LoginPayload = {
  email: string;
  password: string;
  accessToken: string;
  refreshToken: string;
};

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  phone?: string;
  address?: string;
  gender?: string;
  is_active?: boolean;
};

export type LoginResponse = {
  token: string;
  user: User;
  accessToken: string;
  refreshToken: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role?: string; 
};

export type RegisterResponse = {
  message: string;
};