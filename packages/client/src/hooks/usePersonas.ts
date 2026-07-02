import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as personasApi from '../api/personas';
import type { PersonaFormData } from '../types/persona';

export function usePersonas(params?: { search?: string; page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['personas', params],
    queryFn: () => personasApi.getPersonas(params),
    select: (res) => res.data,
  });
}

export function usePersona(id: string) {
  return useQuery({
    queryKey: ['persona', id],
    queryFn: () => personasApi.getPersona(id),
    select: (res) => res.data,
    enabled: !!id,
  });
}

export function useCreatePersona() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PersonaFormData) => personasApi.createPersona(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['personas'] }),
  });
}

export function useUpdatePersona(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<PersonaFormData>) => personasApi.updatePersona(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['personas'] });
      qc.invalidateQueries({ queryKey: ['persona', id] });
    },
  });
}

export function useDeletePersona() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => personasApi.deletePersona(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['personas'] }),
  });
}

export function useActivatePersona() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => personasApi.activatePersona(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['personas'] }),
  });
}
