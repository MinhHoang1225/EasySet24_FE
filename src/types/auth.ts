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