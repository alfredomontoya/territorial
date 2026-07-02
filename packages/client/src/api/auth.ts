import client from './client';
import type { LoginResponse } from '../types/api';

export function login(email: string, password: string) {
  return client.post<LoginResponse>('/auth/login', { email, password });
}

export function getMe() {
  return client.get('/auth/me');
}
