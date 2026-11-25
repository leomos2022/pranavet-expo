/**
 * PranaVet · Queries de predisposiciones raciales
 * ------------------------------------------------
 * Estructura real de Supabase:
 *
 *   razas (id, especie, nombre, nombre_norm, peso_kg_text, altura_cm_text, pais_origen)
 *   predisposiciones (id, especie, raza_id FK→razas.id, enfermedad,
 *                     n_articulos, nivel_evidencia, probabilidad, validar,
 *                     notas, factor_riesgo, factor_protector, riesgo_potencial_de)
 *
 * raza_id = null → enfermedad aplica a TODAS las razas de esa especie.
 */

import { supabase, safeQuery } from './supabase';

export type Raza = {
  id: string;
  especie: 'canino' | 'felino';
  nombre: string;
  nombre_norm: string | null;
  peso_kg_text: string | null;
  altura_cm_text: string | null;
  pais_origen: string | null;
};

export type Predisposicion = {
  id: string;
  especie: 'canino' | 'felino';
  raza_id: string | null;
  enfermedad: string;
  n_articulos: number | null;
  nivel_evidencia: string | null;
  probabilidad: string | null;
  validar: boolean | null;
  notas: string | null;
  factor_riesgo: string | null;
  factor_protector: string | null;
  riesgo_potencial_de: string | null;
};

/**
 * Busca una raza por nombre (búsqueda parcial, case-insensitive).
 * Devuelve la primera coincidencia o null.
 */
export async function buscarRazaEnBD(
  nombre: string,
  especie: 'canino' | 'felino'
): Promise<Raza | null> {
  if (!supabase || !nombre.trim()) return null;
  const { data, error } = await supabase
    .from('razas')
    .select('*')
    .eq('especie', especie)
    .ilike('nombre', `%${nombre.trim()}%`)
    .limit(1)
    .single();
  if (error || !data) return null;
  return data as Raza;
}

/**
 * Obtiene las predisposiciones para una raza específica (por raza_id)
 * más las que aplican a todas las razas de esa especie (raza_id = null).
 * Ordena por nivel_evidencia DESC, probabilidad DESC.
 */
export async function getPredisposicionesPorRaza(
  razaId: string,
  especie: 'canino' | 'felino'
): Promise<Predisposicion[]> {
  if (!supabase) return [];

  // 1. Las de la raza específica
  const { data: especificas } = await supabase
    .from('predisposiciones')
    .select('*')
    .eq('raza_id', razaId)
    .order('n_articulos', { ascending: false });

  // 2. Las que aplican a todas (raza_id NULL para esa especie)
  const { data: generales } = await supabase
    .from('predisposiciones')
    .select('*')
    .is('raza_id', null)
    .eq('especie', especie)
    .order('n_articulos', { ascending: false });

  return [...(especificas ?? []), ...(generales ?? [])] as Predisposicion[];
}

/**
 * Color de la etiqueta según probabilidad.
 */
export function colorProbabilidad(prob: string | null): 'error' | 'warning' | 'neutral' {
  if (!prob) return 'neutral';
  const p = prob.toLowerCase();
  if (p === 'alta') return 'error';
  if (p === 'media' || p === 'moderada') return 'warning';
  return 'neutral';
}

/**
 * Texto corto del nivel de evidencia para la UI.
 */
export function labelEvidencia(nivel: string | null): string {
  if (!nivel) return '';
  const n = nivel.toLowerCase();
  if (n === 'alta') return 'Evidencia alta';
  if (n === 'media') return 'Evidencia media';
  if (n === 'baja') return 'Evidencia baja';
  return nivel;
}
