import { useMutation } from '@tanstack/react-query';
import * as authApi from '../api/auth';
import type { LoginResponse } from '../types/api';

export function useLogin() {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authApi.login(email, password),
    onSuccess: (res) => {
      const data = res.data as LoginResponse;
      localStorage.setItem('territorial-token', data.token);
      localStorage.setItem('territorial-user', JSON.stringify(data.user));
    },
  });
}

export function getStoredUser() {
  const stored = localStorage.getItem('territorial-user');
  return stored ? JSON.parse(stored) : null;
}

export function logout() {
  localStorage.removeItem('territorial-token');
  localStorage.removeItem('territorial-user');
  window.location.href = '/login';
}
