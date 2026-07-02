export interface PropietarioInfo {
  id: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  nroDocumento: string;
  expedido: string;
}

export interface Propiedad {
  id: string;
  terrenoId: string;
  personaId: string;
  fechaInicio: string;
  fechaFin: string | null;
  estado: 'AC' | 'HI';
  activo: boolean;
  persona?: PropietarioInfo;
  terreno?: { id: string; nroInmueble: string; distrito: string; nroLote: string };
}

export interface Terreno {
  id: string;
  nroInmueble: string;
  codCatastral: string | null;
  distrito: string;
  uv: string | null;
  mz: string | null;
  nroLote: string;
  superficiePlano: number | null;
  superficieMensura: number | null;
  latitud: number | null;
  longitud: number | null;
  activo: boolean;
  createdAt: string;
  updatedAt: string;
  propiedades?: Propiedad[];
}

export interface TerrenoFormData {
  nroInmueble: string;
  codCatastral?: string;
  distrito: string;
  uv?: string;
  mz?: string;
  nroLote: string;
  superficiePlano?: number;
  superficieMensura?: number;
  latitud?: number;
  longitud?: number;
}

export interface TerrenoListResponse {
  data: Terreno[];
  total: number;
  page: number;
  limit: number;
}
