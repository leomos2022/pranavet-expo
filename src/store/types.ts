/**
 * PranaVet · Modelo de datos del tutor y sus compañeros de vida.
 * Cada registro clínico/de bienestar pertenece a UN compañero (companero_id).
 */

import type { Especie } from '../utils/etapaVida';

export type Sexo = 'macho' | 'hembra';
export type EstadoReproductivo = 'entero' | 'esterilizado';

export type Tutor = {
  nombre: string;
  email: string;
  ciudad?: string;
  telefono?: string;
};

export type Companero = {
  id: string;
  nombre: string;
  especie: Especie;
  raza: string;
  sexo: Sexo | null;
  fecha_nacimiento: string | null; // ISO
  estado_reproductivo: EstadoReproductivo | null;
  razon_nombre?: string;
  peso_inicial_kg?: number | null;
  created_at: string;
};

export type RegistroPeso = {
  id: string; companero_id: string; fecha: string; peso_kg: number;
};

export type RegistroCondicion = {
  id: string; companero_id: string; fecha: string; puntuacion: number; // 1-5
};

export type RegistroVacuna = {
  id: string; companero_id: string; fecha: string; codigos: string[]; observaciones?: string;
};

export type RegistroDesparasitacion = {
  id: string; companero_id: string; tipo: 'interna' | 'externa'; fecha: string;
  producto: string;
  /** Interna: fecha de segunda dosis / observaciones. Externa: cobertura. */
  observaciones?: string;
  cobertura?: 'pulgas' | 'pulgas_garrapatas';
  vigencia_dias?: number | null;
};

export type RegistroLimpiezaDental = {
  id: string; companero_id: string; fecha: string; observaciones?: string; tratamiento?: string;
};

export type RegistroHistoria = {
  id: string; companero_id: string; fecha: string;
  tipo: 'diagnostico' | 'tratamiento' | 'control';
  titulo: string; detalle?: string; veterinario?: string;
};

export type DocumentoClinico = {
  id: string; companero_id: string; fecha: string; tipo: 'certificado_vacunacion' | 'otro';
  uri: string; nombre: string;
};

export type RegistroConducta = {
  id: string; companero_id: string; fecha: string; conductas: number[]; // índices 0-8
};

export type PreferenciaAlimento = {
  companero_id: string; tipo_index: number;
};

export type AppData = {
  tutor: Tutor | null;
  companeros: Companero[];
  activoId: string | null;
  pesos: RegistroPeso[];
  condiciones: RegistroCondicion[];
  vacunas: RegistroVacuna[];
  desparasitaciones: RegistroDesparasitacion[];
  limpiezas: RegistroLimpiezaDental[];
  historia: RegistroHistoria[];
  documentos: DocumentoClinico[];
  conductas: RegistroConducta[];
  alimentos: PreferenciaAlimento[];
  alertaCepillado: Record<string, boolean>;
};

export const EMPTY_DATA: AppData = {
  tutor: null,
  companeros: [],
  activoId: null,
  pesos: [],
  condiciones: [],
  vacunas: [],
  desparasitaciones: [],
  limpiezas: [],
  historia: [],
  documentos: [],
  conductas: [],
  alimentos: [],
  alertaCepillado: {},
};

/** Colecciones de registros por compañero (todas tienen companero_id). */
export type ListaKey =
  | 'pesos' | 'condiciones' | 'vacunas' | 'desparasitaciones'
  | 'limpiezas' | 'historia' | 'documentos' | 'conductas';
