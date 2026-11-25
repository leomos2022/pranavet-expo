/**
 * PranaVet · Borrador del onboarding
 * Estado temporal en memoria mientras el tutor recorre las páginas 3-8.
 * Al terminar (página 7 → 8) se convierte en un Companero + registros en el store.
 */

import type { EstadoReproductivo, Sexo } from './types';
import type { Especie } from '../utils/etapaVida';

export type OnboardingDraft = {
  tutorNombre: string;
  tutorEmail: string;
  tutorCiudad: string;
  tutorTelefono: string;
  especie: Especie;
  nombre: string;
  raza: string;
  sexo: Sexo | null;
  fechaNacimiento: string | null;
  estadoReproductivo: EstadoReproductivo | null;
  razonNombre: string;
  pesoKg: string;
  fechaVacuna: string | null;
  codigosVacuna: string[];
  fechaDespInt: string | null;
  productoDespInt: string;
  fechaDespExt: string | null;
  productoDespExt: string;
};

const initial = (): OnboardingDraft => ({
  tutorNombre: '', tutorEmail: '', tutorCiudad: '', tutorTelefono: '',
  especie: 'canino', nombre: '', raza: '', sexo: null, fechaNacimiento: null,
  estadoReproductivo: null, razonNombre: '', pesoKg: '',
  fechaVacuna: null, codigosVacuna: [],
  fechaDespInt: null, productoDespInt: '', fechaDespExt: null, productoDespExt: '',
});

let draft: OnboardingDraft = initial();

export function getDraft(): OnboardingDraft {
  return draft;
}

export function updateDraft(patch: Partial<OnboardingDraft>) {
  draft = { ...draft, ...patch };
}

export function resetDraft() {
  draft = initial();
}

export function parsePeso(txt: string): number | null {
  const n = parseFloat(txt.replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : null;
}
