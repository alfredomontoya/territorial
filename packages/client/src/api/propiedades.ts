import client from './client';
import type { Propiedad } from '../types/terreno';

export function getPropiedades(params?: { terrenoId?: string; personaId?: string }) {
  return client.get<Propiedad[]>('/propiedades', { params });
}

export function createPropiedad(data: { terrenoId: string; personaId: string; fechaInicio: string }) {
  return client.post<Propiedad>('/propiedades', data);
}

export function finalizePropiedad(id: string, fechaFin?: string) {
  return client.patch(`/propiedades/${id}/finalize`, { fechaFin });
}
