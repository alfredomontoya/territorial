import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as terrenosApi from '../api/terrenos';
import type { TerrenoFormData } from '../types/terreno';

export function useTerrenos(params?: {
  search?: string;
  personaId?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ['terrenos', params],
    queryFn: () => terrenosApi.getTerrenos(params),
    select: (res) => res.data,
  });
}

export function useTerreno(id: string) {
  return useQuery({
    queryKey: ['terreno', id],
    queryFn: () => terrenosApi.getTerreno(id),
    select: (res) => res.data,
    enabled: !!id,
  });
}

export function useCreateTerreno() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: TerrenoFormData) => terrenosApi.createTerreno(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['terrenos'] }),
  });
}

export function useUpdateTerreno(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<TerrenoFormData>) => terrenosApi.updateTerreno(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['terrenos'] });
      qc.invalidateQueries({ queryKey: ['terreno', id] });
    },
  });
}

export function useDeleteTerreno() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => terrenosApi.deleteTerreno(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['terrenos'] }),
  });
}

export function useActivateTerreno() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => terrenosApi.activateTerreno(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['terrenos'] }),
  });
}
