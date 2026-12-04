/**
 * PranaVet · Etapa de vida y calendarios preventivos
 * ---------------------------------------------------
 * IMPORTANTE (equipo de desarrollo):
 *  - Los umbrales de edad/tamaño son PROVISIONALES (referencias WSAVA/AAHA para
 *    caninos y AAFP para felinos) hasta cargar la tabla validada por Ángela en
 *    `etapas_vida_caninas` (Supabase) y recibir la tabla felina.
 *  - La frecuencia de desparasitación interna sigue el texto de Ángela. Es solo
 *    para calcular la próxima fecha: no se muestra como texto de lectura.
 *  - La revacunación se sugiere anual hasta que el veterinario defina el plan.
 */

import { addDays, addMonths, edadEnMeses } from './fechas';

export type Especie = 'canino' | 'felino';
export type Etapa = 'Cachorro' | 'Gatito' | 'Adulto' | 'Adulto mayor' | 'Geriátrico';
export type Tamano = 'miniatura' | 'pequeño' | 'mediano' | 'grande';

export function tamanoPorPeso(pesoKg: number | null | undefined): Tamano | null {
  if (!pesoKg) return null;
  if (pesoKg < 5) return 'miniatura';
  if (pesoKg < 10) return 'pequeño';
  if (pesoKg < 25) return 'mediano';
  return 'grande';
}

// Meses en que inicia cada etapa (adulto, adulto mayor, geriátrico).
const UMBRALES_CANINO: Record<Tamano, [number, number, number]> = {
  miniatura: [10, 96, 144],
  'pequeño':  [12, 96, 144],
  mediano:   [12, 84, 120],
  grande:    [18, 72, 108],
};
const UMBRALES_FELINO: [number, number, number] = [12, 84, 132];

export function calcularEtapa(
  especie: Especie,
  nacimientoISO: string | null | undefined,
  pesoInicialKg?: number | null,
): Etapa | null {
  if (!nacimientoISO) return null;
  const m = edadEnMeses(nacimientoISO);
  const [adulto, mayor, geri] =
    especie === 'felino'
      ? UMBRALES_FELINO
      : UMBRALES_CANINO[tamanoPorPeso(pesoInicialKg) ?? 'mediano'];
  if (m < adulto) return especie === 'felino' ? 'Gatito' : 'Cachorro';
  if (m < mayor) return 'Adulto';
  if (m < geri) return 'Adulto mayor';
  return 'Geriátrico';
}

export function esJoven(etapa: Etapa | null): boolean {
  return etapa === 'Cachorro' || etapa === 'Gatito';
}

/**
 * Próxima desparasitación interna según el texto de Ángela:
 * desde 2 semanas, cada 2 semanas hasta los 2 meses, mensual hasta los 6
 * y luego cada 3 meses (adultos, adulto mayor y geriátrico: cada 3 meses).
 */
export function proximaDespInterna(ultimaISO: string, nacimientoISO?: string | null): string {
  const meses = nacimientoISO ? edadEnMeses(nacimientoISO, ultimaISO) : 99;
  if (meses < 2) return addDays(ultimaISO, 14);
  if (meses < 6) return addMonths(ultimaISO, 1);
  return addMonths(ultimaISO, 3);
}

/** Externa: depende de la vigencia del producto (ej. 35 días). */
export function proximaDespExterna(ultimaISO: string, vigenciaDias?: number | null): string | null {
  if (!vigenciaDias || vigenciaDias <= 0) return null;
  return addDays(ultimaISO, vigenciaDias);
}

/** Revacunación sugerida (anual) a partir de la última aplicación. */
export function proximaVacuna(ultimaISO: string): string {
  return addMonths(ultimaISO, 12);
}

/** Frecuencia de pesaje: jóvenes cada mes, adultos y mayores cada 3 meses. */
export function proximoPesaje(ultimoISO: string, etapa: Etapa | null): string {
  return addMonths(ultimoISO, esJoven(etapa) ? 1 : 3);
}

/** Agua diaria (ml) según textos: canino 40–60 ml/kg; felino 120 ml por cada 2,3 kg. */
export function aguaDiaria(especie: Especie, pesoKg: number): { min: number; max: number } {
  if (especie === 'felino') {
    const v = Math.round((pesoKg / 2.3) * 120);
    return { min: v, max: v };
  }
  return { min: Math.round(pesoKg * 40), max: Math.round(pesoKg * 60) };
}
