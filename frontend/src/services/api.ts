import axios from 'axios';
import { AuthResponse, Calculation, CreateCalculationDTO } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: (username: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { username, password }),

  login: (username: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { username, password }),
};

export const calculationApi = {
  getAll: () => api.get<Calculation[]>('/calculations'),

  getTree: (id: string) => api.get<Calculation>(`/calculations/${id}/tree`),

  create: (data: CreateCalculationDTO) =>
    api.post<Calculation>('/calculations', data),
};
