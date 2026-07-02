import client from './client';
import type { Terreno, TerrenoFormData, TerrenoListResponse } from '../types/terreno';

export function getTerrenos(params?: {
  search?: string;
  personaId?: string;
  page?: number;
  limit?: number;
}) {
  return client.get<TerrenoListResponse>('/terrenos', { params });
}

export function getTerreno(id: string) {
  return client.get<Terreno>(`/terrenos/${id}`);
}

export function createTerreno(data: TerrenoFormData) {
  return client.post<Terreno>('/terrenos', data);
}

export function updateTerreno(id: string, data: Partial<TerrenoFormData>) {
  return client.put<Terreno>(`/terrenos/${id}`, data);
}

export function deleteTerreno(id: string) {
  return client.delete(`/terrenos/${id}`);
}

export function activateTerreno(id: string) {
  return client.patch(`/terrenos/${id}/activate`);
}
