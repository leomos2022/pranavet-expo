/**
 * PranaVet · Utilidades de fechas
 * Todas las fechas se guardan como ISO 'YYYY-MM-DD' (sin zona horaria) para
 * evitar desfases de día entre el teléfono y Supabase.
 */

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromISODate(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export function hoyISO(): string {
  return toISODate(new Date());
}

/** '2026-11-22' → '22 nov 2026' */
export function formatFecha(iso: string | null | undefined): string {
  const d = fromISODate(iso);
  if (!d) return '—';
  return `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}`;
}

/** '2026-11-22' → '22 nov' */
export function formatFechaCorta(iso: string): string {
  const d = fromISODate(iso);
  if (!d) return '';
  return `${d.getDate()} ${MESES[d.getMonth()]}`;
}

export function addDays(iso: string, days: number): string {
  const d = fromISODate(iso)!;
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

export function addMonths(iso: string, months: number): string {
  const d = fromISODate(iso)!;
  d.setMonth(d.getMonth() + months);
  return toISODate(d);
}

/** Días entre hoy y la fecha (negativo = vencida). */
export function diasHasta(iso: string): number {
  const d = fromISODate(iso);
  const hoy = fromISODate(hoyISO());
  if (!d || !hoy) return 9999;
  return Math.round((d.getTime() - hoy.getTime()) / 86400000);
}

/** Edad en meses completos a una fecha de referencia (hoy por defecto). */
export function edadEnMeses(nacimientoISO: string, refISO: string = hoyISO()): number {
  const n = fromISODate(nacimientoISO);
  const r = fromISODate(refISO);
  if (!n || !r) return 0;
  let meses = (r.getFullYear() - n.getFullYear()) * 12 + (r.getMonth() - n.getMonth());
  if (r.getDate() < n.getDate()) meses -= 1;
  return Math.max(0, meses);
}

/** 27 → '2 años y 3 meses' · 5 → '5 meses' */
export function formatEdad(nacimientoISO: string | null | undefined): string {
  if (!nacimientoISO) return 'Edad sin registrar';
  const m = edadEnMeses(nacimientoISO);
  const anos = Math.floor(m / 12);
  const resto = m % 12;
  if (anos === 0) return `${resto} ${resto === 1 ? 'mes' : 'meses'}`;
  if (resto === 0) return `${anos} ${anos === 1 ? 'año' : 'años'}`;
  return `${anos} ${anos === 1 ? 'año' : 'años'} y ${resto} ${resto === 1 ? 'mes' : 'meses'}`;
}

/** Texto relativo para próximas fechas: 'en 5 días', 'hoy', 'vencida hace 3 días'. */
export function relativoDias(iso: string): string {
  const d = diasHasta(iso);
  if (d === 0) return 'hoy';
  if (d === 1) return 'mañana';
  if (d > 1) return `en ${d} días`;
  if (d === -1) return 'vencida ayer';
  return `vencida hace ${Math.abs(d)} días`;
}
