export interface PersonaPropiedad {
  id: string;
  terrenoId: string;
  personaId: string;
  fechaInicio: string;
  fechaFin: string | null;
  estado: 'AC' | 'HI';
  activo: boolean;
  terreno?: {
    id: string;
    nroInmueble: string;
    distrito: string;
    nroLote: string;
  };
}

export interface Persona {
  id: string;
  nroDocumento: string;
  expedido: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  email: string | null;
  telefono: string | null;
  estadoCivil: string;
  fechaNacimiento: string;
  direccion: string | null;
  latitud: number | null;
  longitud: number | null;
  activo: boolean;
  createdAt: string;
  updatedAt: string;
  propiedades?: PersonaPropiedad[];
}

export interface PersonaFormData {
  nroDocumento: string;
  expedido: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  email?: string;
  telefono?: string;
  estadoCivil: string;
  fechaNacimiento: string;
  direccion?: string;
  latitud?: number;
  longitud?: number;
}

export interface PersonaListResponse {
  data: Persona[];
  total: number;
  page: number;
  limit: number;
}
