import client from './client';
import type { Persona, PersonaFormData, PersonaListResponse } from '../types/persona';

export function getPersonas(params?: { search?: string; page?: number; limit?: number }) {
  return client.get<PersonaListResponse>('/personas', { params });
}

export function getPersona(id: string) {
  return client.get<Persona>(`/personas/${id}`);
}

export function createPersona(data: PersonaFormData) {
  return client.post<Persona>('/personas', data);
}

export function updatePersona(id: string, data: Partial<PersonaFormData>) {
  return client.put<Persona>(`/personas/${id}`, data);
}

export function deletePersona(id: string) {
  return client.delete(`/personas/${id}`);
}

export function activatePersona(id: string) {
  return client.patch(`/personas/${id}/activate`);
}
