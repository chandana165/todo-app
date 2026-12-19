import axios from 'axios';

const API_URL = 'http://localhost:3000';
let accessToken: string | null = null;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResponse {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: string;
  user: AuthUser;
}

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

export const authApi = axios.create({ baseURL: API_URL });

authApi.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

export async function register(data: { name: string; email: string; password: string }) {
  const response = await authApi.post<AuthUser>('/auth/register', data);
  return response.data;
}

export async function login(data: { email: string; password: string }) {
  const response = await authApi.post<AuthResponse>('/auth/login', data);
  setAccessToken(response.data.accessToken);
  return response.data.user;
}
