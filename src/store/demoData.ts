/**
 * PranaVet · Datos de demostración
 * Tutor + 2 compañeros (Bruno, canino; Mishi, felino) con historial,
 * para probar la app sin llenar el onboarding. Fechas relativas a hoy.
 */

import { AppData, EMPTY_DATA } from './types';
import { addDays, addMonths, hoyISO, fromISODate } from '../utils/fechas';

export function buildDemoData(): AppData {
  const hoy = hoyISO();
  const hoyDate = fromISODate(hoy)!;
  const bruno = 'demo-bruno-0000-4000-8000-000000000001';
  const mishi = 'demo-mishi-0000-4000-8000-000000000002';
  let n = 0;
  const id = () => `demo-reg-${++n}`;

  // Fechas de nacimiento relativas a hoy (pasado)
  const brunoNac = addMonths(hoy, -36);  // 3 años
  const mishiNac = addMonths(hoy, -60);  // 5 años

  return {
    ...EMPTY_DATA,
    tutor: { nombre: 'Leonardo', email: 'demo@pranavet.app', ciudad: 'Bogotá' },
    activoId: bruno,
    companeros: [
      {
        id: bruno, nombre: 'Bruno', especie: 'canino', raza: 'labrador retriever', sexo: 'macho',
        fecha_nacimiento: brunoNac, estado_reproductivo: 'esterilizado',
        razon_nombre: 'Por su color café', peso_inicial_kg: 28, created_at: new Date().toISOString(),
      },
      {
        id: mishi, nombre: 'Mishi', especie: 'felino', raza: 'Persa', sexo: 'hembra',
        fecha_nacimiento: mishiNac, estado_reproductivo: 'esterilizado',
        razon_nombre: '', peso_inicial_kg: 4.2, created_at: new Date().toISOString(),
      },
    ],
    pesos: [
      ...[26.1, 26.8, 27.4, 28.0, 28.9, 29.3].map((p, i) => ({ id: id(), companero_id: bruno, fecha: addMonths(hoy, -15 + i * 3), peso_kg: p })),
      ...[4.0, 4.1, 4.3, 4.2, 4.4].map((p, i) => ({ id: id(), companero_id: mishi, fecha: addMonths(hoy, -12 + i * 3), peso_kg: p })),
    ],
    condiciones: [
      { id: id(), companero_id: bruno, fecha: addDays(hoy, -10), puntuacion: 4 },
      { id: id(), companero_id: mishi, fecha: addDays(hoy, -20), puntuacion: 3 },
    ],
    vacunas: [
      { id: id(), companero_id: bruno, fecha: addMonths(hoy, -11), codigos: ['CDV/M', 'CAV/HA2', 'CPV-2/P', 'Pi', 'L'], observaciones: 'Refuerzo anual' },
      { id: id(), companero_id: bruno, fecha: addMonths(hoy, -10), codigos: ['R'], observaciones: '' },
      { id: id(), companero_id: mishi, fecha: addMonths(hoy, -6), codigos: ['FCV/C', 'FVR/FHV-1/R', 'FPV/P', 'R'], observaciones: '' },
    ],
    desparasitaciones: [
      { id: id(), companero_id: bruno, tipo: 'interna', fecha: addMonths(hoy, -2), producto: 'Drontal Plus' },
      { id: id(), companero_id: bruno, tipo: 'externa', fecha: addDays(hoy, -30), producto: 'Simparica', cobertura: 'pulgas_garrapatas', vigencia_dias: 35 },
      { id: id(), companero_id: mishi, tipo: 'interna', fecha: addMonths(hoy, -4), producto: 'Profender' },
    ],
    historia: [
      { id: id(), companero_id: bruno, fecha: addMonths(hoy, -11), tipo: 'control', titulo: 'Control anual', detalle: 'Examen general sin hallazgos.', veterinario: 'Ángela Beltrán' },
      { id: id(), companero_id: bruno, fecha: addMonths(hoy, -5), tipo: 'diagnostico', titulo: 'Otitis externa', detalle: 'Oído derecho.' },
      { id: id(), companero_id: bruno, fecha: addMonths(hoy, -5), tipo: 'tratamiento', titulo: 'Gotas óticas 7 días', detalle: '' },
    ],
    conductas: [
      { id: id(), companero_id: bruno, fecha: addDays(hoy, -6), conductas: [3, 7] },
      { id: id(), companero_id: bruno, fecha: addDays(hoy, -4), conductas: [3] },
      { id: id(), companero_id: bruno, fecha: addDays(hoy, -2), conductas: [0, 3, 6] },
      { id: id(), companero_id: mishi, fecha: addDays(hoy, -3), conductas: [5] },
    ],
    alimentos: [{ companero_id: bruno, tipo_index: 1 }],
  };
}
