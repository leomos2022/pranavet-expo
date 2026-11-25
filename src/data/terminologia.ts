/**
 * PranaVet · GLOSARIO DE TERMINOLOGÍA OBLIGATORIA
 * =================================================
 *
 * El cliente exige el uso de términos específicos. Cualquier texto visible
 * al usuario, comentario, nombre de variable pública o documentación debe
 * respetar este glosario. No usar sinónimos genéricos.
 *
 * ┌─────────────────────────────┬───────────────────────────────────────────────┐
 * │ TÉRMINO OBLIGATORIO          │ NO USAR (prohibido en UI y docs)              │
 * ├─────────────────────────────┼───────────────────────────────────────────────┤
 * │ compañero de vida            │ mascota, animal de compañía, pet             │
 * │ compañeros de vida (plural)  │ mascotas, animales, pets                     │
 * │ canino                       │ perro (excepto en datos científicos)         │
 * │ felino                       │ gato (excepto en datos científicos)          │
 * │ tutor                        │ dueño, propietario, owner                    │
 * │ plan de salud                │ historial médico                             │
 * │ bienestar físico             │ ejercicio, actividad física                  │
 * │ bienestar mental             │ comportamiento, conducta                     │
 * └─────────────────────────────┴───────────────────────────────────────────────┘
 *
 * EXCEPCIONES permitidas:
 *   - Nombres científicos: "Canis familiaris", "Felis catus".
 *   - Claves técnicas internas (DB, API): pueden usar `pet`, `mascota_id`,
 *     siempre que NO sean visibles para el usuario final.
 *
 * Las ilustraciones canino/felino se refieren SIEMPRE como
 * "el canino" y "el felino", protagonistas visuales de la app (estilo Duolingo),
 * pero el concepto del animal del tutor es "su compañero de vida".
 */

export const TERMINOLOGIA = {
  singular: 'compañero de vida',
  plural: 'compañeros de vida',
  tutor: 'tutor',
  canino: 'canino',
  felino: 'felino',
} as const;

/**
 * Helper para pluralizar correctamente según una cantidad.
 * Uso: termino(1) → 'compañero de vida'
 *      termino(3) → 'compañeros de vida'
 */
export function termino(cantidad: number): string {
  return cantidad === 1 ? TERMINOLOGIA.singular : TERMINOLOGIA.plural;
}
