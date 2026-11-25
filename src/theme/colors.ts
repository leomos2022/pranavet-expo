/**
 * PranaVet · Design System v5.0 — Paleta oficial
 * ================================================
 * Fuente: design-system-v5.0 del cliente + Editado.docx.
 * Paleta de marca: Granate #8E0D3C + Navy #1D1842 + Rosa #FDA1A2
 *
 * Colores por MÓDULO (cada módulo tiene bg + surface + accent):
 *   - tutor     → gris   #4B5563  / bg  #F9FAFB
 *   - animal    → rosa   #DB2777  / bg  #FCE7F3   (ficha del compañero de vida)
 *   - salud     → verde  #047857  / bg  #D1FAE5   (salud preventiva)
 *   - fisico    → naranja #C2410C / bg  #FED7AA   (bienestar físico)
 *   - mental    → azul   #1D4ED8  / bg  #DBEAFE   (bienestar mental)
 *   - comunidad → rosa osc #9F1239 / bg  #FFE4E6   (hermandad compañeros de vida)
 *   - nutricion → ámbar  #B45309  / bg  #FEF3C7
 *
 * Los protagonistas visuales canino (marrón) y felino (rojo) se conservan
 * como ilustraciones (assets PNG), no como colores de módulo.
 */

export const colors = {
  // ── MARCA ──────────────────────────────────────────────────────
  brandPrimary:        '#8E0D3C',   // granate
  brandPrimaryHover:   '#A41047',
  brandPrimaryActive:  '#7A0B33',
  brandDark:           '#1D1842',   // navy
  brandDarkSoft:       '#2A2456',
  brandAccent:         '#EF3B33',   // rojo vivo (acento)
  brandRose:           '#FDA1A2',   // rosa pálido

  // Aliases legacy (para compatibilidad con componentes existentes)
  primary:             '#8E0D3C',
  primaryLight:        '#A41047',
  primaryDark:         '#7A0B33',
  primaryDarkest:     '#1D1842',
  accent:             '#EF3B33',

  // ── MÓDULOS ────────────────────────────────────────────────────
  // Cada módulo: bg (fondo suave) + surface (medio) + accent (intenso)
  module: {
    tutor:      { bg: '#F9FAFB', surface: '#F3F4F6', accent: '#4B5563' },
    animal:     { bg: '#FCE7F3', surface: '#FBCFE8', accent: '#DB2777' },
    salud:      { bg: '#D1FAE5', surface: '#A7F3D0', accent: '#047857' },
    fisico:     { bg: '#FED7AA', surface: '#FDBA74', accent: '#C2410C' },
    mental:     { bg: '#DBEAFE', surface: '#BFDBFE', accent: '#1D4ED8' },
    comunidad:  { bg: '#FFE4E6', surface: '#FECDD3', accent: '#9F1239' },
    nutricion:  { bg: '#FEF3C7', surface: '#FDE68A', accent: '#B45309' },
  } as const,

  // ── ESTADOS ────────────────────────────────────────────────────
  success: '#10B981',  successBg: '#D1FAE5',  successInk: '#065F46',
  warning: '#F59E0B',  warningBg: '#FEF3C7',  warningInk: '#92400E',
  error:   '#EF4444',  errorBg:   '#FEE2E2',  errorInk:   '#991B1B',
  info:    '#3B82F6',  infoBg:    '#DBEAFE',  infoInk:    '#1E40AF',

  // ── NEUTROS ────────────────────────────────────────────────────
  surfacePrimary:   '#FFFFFF',
  surfaceSecondary: '#F9FAFB',
  surfaceTertiary:  '#F3F4F6',
  surfaceInverse:   '#1D1842',

  // Alias legacy
  surface:          '#FFFFFF',
  surfaceAlt:       '#F9FAFB',
  surfaceWarm:      '#F3F4F6',
  background:       '#F9FAFB',

  // ── TEXTO ──────────────────────────────────────────────────────
  textPrimary:   '#111827',
  textSecondary: '#6B7280',
  textLight:     '#9CA3AF',
  textWhite:     '#FFFFFF',
  textInverse:   '#FFFFFF',
  textMuted:     '#9CA3AF',

  // ── BORDES ────────────────────────────────────────────────────
  borderDefault: '#E5E7EB',
  borderSubtle:  '#F3F4F6',
  borderStrong:  '#D1D5DB',
  borderFocus:   '#8E0D3C',
  borderError:   '#EF4444',
  border:        '#E5E7EB',
  borderLight:   '#F3F4F6',

  // ── ALIAS DE ESPECIE (canino/felino son protagonistas visuales, no módulos) ──
  // Ambos usan el accent del módulo animal (#DB2777) para coherencia visual.
  canino: '#DB2777',
  felino: '#DB2777',
} as const;

export const spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32, huge: 48, mega: 64,
} as const;

export const radius = {
  sm: 4, md: 8, lg: 12, xl: 16, '2xl': 24, full: 9999, pill: 9999,
} as const;

export const typography = {
  display: { fontSize: 32, fontWeight: '700' as const, lineHeight: 38, letterSpacing: -0.5 },
  h1:      { fontSize: 24, fontWeight: '700' as const, lineHeight: 31, letterSpacing: -0.3 },
  h2:      { fontSize: 20, fontWeight: '600' as const, lineHeight: 26 },
  h3:      { fontSize: 18, fontWeight: '600' as const, lineHeight: 25 },
  h4:      { fontSize: 16, fontWeight: '600' as const, lineHeight: 22 },
  body:    { fontSize: 14, fontWeight: '400' as const, lineHeight: 22 },
  bodyLg:  { fontSize: 16, fontWeight: '400' as const, lineHeight: 26 },
  bodySmall: { fontSize: 13, fontWeight: '400' as const, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
  overline: { fontSize: 11, fontWeight: '600' as const, letterSpacing: 1.5 },
  // Alias legacy
  hero: { fontSize: 32, fontWeight: '700' as const, lineHeight: 38 },
} as const;

/**
 * Tipos de módulo disponibles en la app.
 */
export type ModuleKey =
  | 'tutor' | 'animal' | 'salud' | 'fisico' | 'mental' | 'comunidad' | 'nutricion';

/**
 * Helper: obtener el accent de un módulo.
 * Uso: const c = moduleAccent('salud');  // → '#047857'
 */
export function moduleAccent(m: ModuleKey): string {
  return colors.module[m].accent;
}

/**
 * Helper: obtener el bg de un módulo.
 */
export function moduleBg(m: ModuleKey): string {
  return colors.module[m].bg;
}

/**
 * Helper: obtener el surface de un módulo.
 */
export function moduleSurface(m: ModuleKey): string {
  return colors.module[m].surface;
}

/**
 * Tipo de especie en la app: canino o felino.
 * (No usar "perro"/"gato" en la UI ni en nombres públicos.)
 */
export type Especie = 'canino' | 'felino';

/**
 * Helper para obtener el color de especie.
 * Ambas especies usan el accent del módulo animal (#DB2777) para coherencia,
 * ya que canino/felino son protagonistas visuales, no módulos.
 */
export function especieColor(especie: Especie): string {
  return colors.module.animal.accent;
}

/**
 * Helper para el tono de Pill según especie.
 */
export function especieTone(especie: Especie): Especie {
  return especie;
}
