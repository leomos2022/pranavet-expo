/**
 * Bienestar · Mental (solo la especie del compañero activo)
 *  - Estado mental: check-in con las 9 conductas; al tocar se registra.
 *    5 o más de 9 → se sugiere intervención. Historial en mini-gráfica.
 *  - "Hoy para {nombre}": recordatorio diario aleatorio de comportamiento
 *    natural + incentivo (colores distintos, según documento).
 *  - Contenido de comunicación/comportamiento organizado por especie.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme/colors';
import { Accordion, Body, Bullet, Callout, Card, CardTitle, Numbered } from '../../components/ui';
import { MENTAL } from '../../data/contenido';
import { useAppStore, useRegistros } from '../../store/AppStore';
import { formatFechaCorta, hoyISO } from '../../utils/fechas';

const C = colors.module.mental.accent;
const NATURAL = '#0D9488';   // color definido para comportamiento natural
const INCENTIVO = '#DB2777'; // otro color para incentivo

/** Índice estable por día y compañero (cambia cada día). */
function indiceDelDia(seed: string, n: number): number {
  const s = hoyISO() + seed;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % n;
}

function DailyCard({ color, icon, label, texto }: { color: string; icon: keyof typeof Ionicons.glyphMap; label: string; texto: string }) {
  return (
    <View style={[styles.daily, { backgroundColor: color }]}>
      <View style={styles.dailyIcon}><Ionicons name={icon} size={20} color={color} /></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.dailyLabel}>{label}</Text>
        <Text style={styles.dailyText}>{texto}</Text>
      </View>
    </View>
  );
}

export function Mental() {
  const { activo, addRegistro, removeRegistro } = useAppStore();
  const registros = useRegistros('conductas');
  const [verPasos, setVerPasos] = useState(false);
  if (!activo) return null;
  const esp = activo.especie;

  const hoy = hoyISO();
  const registroHoy = registros.find((r) => r.fecha === hoy);
  const seleccion = registroHoy?.conductas ?? [];
  const conductas = MENTAL.estadoMental.conductas.filter((c) => esp === 'canino' || c.label !== 'Ladrido excesivo');
  const total = conductas.length;

  const toggle = (idx: number) => {
    const nueva = seleccion.includes(idx) ? seleccion.filter((x) => x !== idx) : [...seleccion, idx];
    if (registroHoy) removeRegistro('conductas', registroHoy.id);
    if (nueva.length) addRegistro('conductas', { fecha: hoy, conductas: nueva });
  };

  const natural = MENTAL.comportamientoNatural[esp];
  const incentivos = MENTAL.incentivos[esp];
  const hoyNatural = natural[indiceDelDia(activo.id + 'n', natural.length)];
  const hoyIncentivo = incentivos[indiceDelDia(activo.id + 'i', incentivos.length)];
  const ultimos = useMemo(() => registros.slice(-7), [registros]);
  const nivel = seleccion.length >= MENTAL.estadoMental.umbral ? 'alto' : seleccion.length >= 3 ? 'medio' : 'bajo';
  const nivelColor = nivel === 'alto' ? colors.error : nivel === 'medio' ? colors.warning : colors.module.salud.accent;

  return (
    <View style={styles.wrap}>
      {/* ---------- Hoy ---------- */}
      <Text style={styles.section}>Hoy para {activo.nombre}</Text>
      <DailyCard color={NATURAL} icon="leaf" label="Comportamiento natural" texto={hoyNatural} />
      <DailyCard color={INCENTIVO} icon="heart" label="Incentivo" texto={hoyIncentivo} />

      {/* ---------- Estado mental ---------- */}
      <Card>
        <CardTitle icon="pulse-outline" title="Estado mental" color={C}
          right={<View style={[styles.score, { backgroundColor: nivelColor }]}><Text style={styles.scoreText}>{seleccion.length}/{total}</Text></View>} />
        <Text style={styles.small}>{MENTAL.estadoMental.intro}</Text>
        <View style={styles.chips}>
          {conductas.map((c) => {
            const idx = MENTAL.estadoMental.conductas.indexOf(c);
            const on = seleccion.includes(idx);
            return (
              <Pressable key={c.label} onPress={() => toggle(idx)} style={[styles.chip, on && { backgroundColor: C, borderColor: C }]}>
                <Ionicons name={c.icon as any} size={16} color={on ? '#FFF' : C} />
                <Text style={[styles.chipText, on && { color: '#FFF' }]}>{c.label}</Text>
              </Pressable>
            );
          })}
        </View>
        {seleccion.length >= MENTAL.estadoMental.umbral ? (
          <Callout tone="danger" title="Se sugiere intervención" text={MENTAL.estadoMental.alerta} />
        ) : null}

        {ultimos.length > 0 ? (
          <View style={{ gap: spacing.xs }}>
            <Text style={styles.small}>Últimos registros</Text>
            <View style={styles.bars}>
              {ultimos.map((r) => {
                const n = r.conductas.length;
                const col = n >= MENTAL.estadoMental.umbral ? colors.error : n >= 3 ? colors.warning : colors.module.salud.accent;
                return (
                  <View key={r.id} style={styles.barCol}>
                    <Text style={styles.barNum}>{n}</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { height: `${(n / total) * 100}%`, backgroundColor: col }]} />
                    </View>
                    <Text style={styles.barDate}>{formatFechaCorta(r.fecha)}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}
      </Card>

      {/* ---------- Comportamiento natural e incentivos ---------- */}
      <Accordion title="Expresión de comportamiento natural" icon="leaf-outline" color={NATURAL}>
        {natural.map((t) => <Bullet key={t} text={t} color={NATURAL} />)}
      </Accordion>
      <Accordion title="Incentivos" icon="heart-outline" color={INCENTIVO}>
        {incentivos.map((t) => <Bullet key={t} text={t} color={INCENTIVO} />)}
      </Accordion>

      {/* ---------- Específico por especie ---------- */}
      {esp === 'canino' ? (
        <>
          <Card>
            <CardTitle icon="chatbubbles-outline" title="Comunicación canina" color={C} />
            <Text style={styles.small}>Las señales escalan de izquierda a derecha. Reconócelas a tiempo.</Text>
            <View style={styles.ladder}>
              {MENTAL.comunicacionCanina.map((g, i) => (
                <View key={g.nivel} style={[styles.step, { backgroundColor: g.bg, borderLeftColor: g.color }]}>
                  <Text style={[styles.stepLevel, { color: g.color }]}>{i + 1}. {g.nivel}</Text>
                  {g.items.map((t) => <Bullet key={t} text={t} color={g.color} />)}
                </View>
              ))}
            </View>
            <Callout tone="warning" text={MENTAL.comportamientoCanino.grunir} />
          </Card>

          <Card>
            <CardTitle icon="school-outline" title="Lecciones básicas" color={C} />
            <Text style={styles.small}>{MENTAL.comportamientoCanino.leccionesIntro}</Text>
            <View style={styles.lessons}>
              {MENTAL.comportamientoCanino.lecciones.map((l) => (
                <View key={l.label} style={styles.lesson}>
                  <View style={styles.lessonIcon}><Ionicons name={l.icon as any} size={20} color={C} /></View>
                  <Text style={styles.lessonText}>{l.label}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.small}>{MENTAL.comportamientoCanino.leccionesNota}</Text>
          </Card>

          <Accordion title="Niños y mordeduras" icon="people-outline" color={colors.warning}>
            <Body>{MENTAL.comportamientoCanino.ninosIntro}</Body>
            {MENTAL.comportamientoCanino.ninos.map((t, i) => <Numbered key={t} n={i + 1} text={t} color={colors.warning} />)}
          </Accordion>

          <Accordion title="Problemas de comportamiento" icon="alert-circle-outline" color={colors.error}>
            <Body>{MENTAL.problemasCanino.intro}</Body>
            <Callout tone="info" text={MENTAL.problemasCanino.enriquecimiento} />
            <Text style={styles.subhead}>Los más frecuentes</Text>
            {MENTAL.problemasCanino.frecuentes.map((t) => <Bullet key={t} text={t} color={colors.error} />)}
            <Text style={styles.subhead}>{MENTAL.problemasCanino.estudiosIntro}</Text>
            {MENTAL.problemasCanino.estudios.map((t) => <Bullet key={t} text={t} />)}
            <Callout tone="warning" icon="search-outline" text={MENTAL.problemasCanino.analiza} />
          </Accordion>

          <Accordion title="Tips para problemas de comportamiento" icon="bulb-outline" color={NATURAL}>
            {MENTAL.problemasCanino.tips.map((t, i) => <Numbered key={t} n={i + 1} text={t} color={NATURAL} />)}
          </Accordion>
        </>
      ) : (
        <>
          <Card>
            <CardTitle icon="chatbubbles-outline" title="Comunicación felina" color={C} />
            <Body>{MENTAL.comunicacionFelina.intro}</Body>
            <View style={{ gap: spacing.sm }}>
              {MENTAL.comunicacionFelina.posturas.map((p) => (
                <View key={p.estado} style={[styles.postura, { borderLeftColor: p.color }]}>
                  <View style={styles.posturaHead}>
                    <Ionicons name={p.icon as any} size={16} color={p.color} />
                    <Text style={[styles.posturaEstado, { color: p.color }]}>{p.estado}</Text>
                  </View>
                  <Text style={styles.posturaText}>{p.texto}</Text>
                </View>
              ))}
            </View>
          </Card>

          <Card>
            <CardTitle icon="git-commit-outline" title={MENTAL.comunicacionFelina.colaIntro} color={C} />
            <View style={{ gap: spacing.sm }}>
              {MENTAL.comunicacionFelina.cola.map((c) => (
                <View key={c.signo} style={styles.cola}>
                  <View style={[styles.colaTag, { backgroundColor: c.color }]}>
                    <Text style={styles.colaTagText}>{c.significado}</Text>
                  </View>
                  <Text style={styles.colaSigno}>Cola {c.signo.charAt(0).toLowerCase() + c.signo.slice(1)}</Text>
                </View>
              ))}
            </View>
          </Card>

          <Card>
            <CardTitle icon="alert-circle-outline" title={`Problemas de comportamiento · ${MENTAL.problemasFelino.titulo}`} color={colors.error} />
            <Body>{MENTAL.problemasFelino.descripcion}</Body>
            <Callout tone="danger" text={MENTAL.problemasFelino.urgente} />
            <Text style={styles.subhead}>Causas</Text>
            <View style={styles.causas}>
              {MENTAL.problemasFelino.causas.map((c) => (
                <View key={c.nombre} style={styles.causa}>
                  <View style={styles.causaHead}>
                    <Ionicons name={c.icon as any} size={18} color={colors.error} />
                    <Text style={styles.causaNombre}>{c.nombre}</Text>
                  </View>
                  <Text style={styles.causaDetalle}>{c.detalle}</Text>
                </View>
              ))}
            </View>
            <Pressable style={styles.pasosBtn} onPress={() => setVerPasos((v) => !v)}>
              <Text style={styles.pasosBtnText}>{MENTAL.problemasFelino.pasosIntro}</Text>
              <Ionicons name={verPasos ? 'chevron-up' : 'chevron-down'} size={18} color={C} />
            </Pressable>
            {verPasos ? MENTAL.problemasFelino.pasos.map((t, i) => <Numbered key={t} n={i + 1} text={t} color={C} />) : null}
            <Callout tone="warning" text={MENTAL.problemasFelino.nota} />
          </Card>
        </>
      )}

      <Accordion title="Bienestar mental" icon="information-circle-outline" color={colors.brandDark}>
        {MENTAL.intro.map((t) => <Body key={t}>{t}</Body>)}
      </Accordion>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  section: { ...typography.h3, color: colors.textPrimary, marginBottom: -spacing.sm },
  daily: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: 18, padding: spacing.lg },
  dailyIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  dailyLabel: { ...typography.caption, color: '#FFFFFFCC', textTransform: 'uppercase', letterSpacing: 1 },
  dailyText: { ...typography.h4, color: '#FFF' },
  small: { ...typography.bodySmall, color: colors.textSecondary, lineHeight: 20 },
  subhead: { ...typography.body, fontWeight: '700', color: colors.textPrimary },
  score: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  scoreText: { ...typography.bodySmall, color: '#FFF', fontWeight: '800' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderColor: C + '40', backgroundColor: colors.surfacePrimary },
  chipText: { ...typography.bodySmall, fontWeight: '600', color: colors.textPrimary },
  bars: { flexDirection: 'row', gap: spacing.sm, height: 110 },
  barCol: { flex: 1, alignItems: 'center', gap: 4 },
  barNum: { ...typography.caption, fontWeight: '700', color: colors.textSecondary },
  barTrack: { flex: 1, width: '70%', backgroundColor: colors.surfaceTertiary, borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 6 },
  barDate: { fontSize: 10, color: colors.textMuted },
  ladder: { gap: spacing.sm },
  step: { borderRadius: 12, padding: spacing.md, borderLeftWidth: 4, gap: 6 },
  stepLevel: { ...typography.bodySmall, fontWeight: '800' },
  lessons: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  lesson: { width: '31%', alignItems: 'center', gap: 6, paddingVertical: spacing.md, backgroundColor: colors.module.mental.bg, borderRadius: 14 },
  lessonIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  lessonText: { ...typography.caption, fontWeight: '700', color: colors.textPrimary, textAlign: 'center' },
  postura: { borderLeftWidth: 3, paddingLeft: spacing.md, gap: 4 },
  posturaHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  posturaEstado: { ...typography.bodySmall, fontWeight: '800' },
  posturaText: { ...typography.bodySmall, color: colors.textSecondary, lineHeight: 20 },
  cola: { gap: 6, padding: spacing.md, backgroundColor: colors.surfaceSecondary, borderRadius: 12 },
  colaTag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  colaTagText: { ...typography.caption, color: '#FFF', fontWeight: '800' },
  colaSigno: { ...typography.body, color: colors.textPrimary },
  causas: { gap: spacing.sm },
  causa: { backgroundColor: colors.errorBg + '80', borderRadius: 12, padding: spacing.md, gap: 4 },
  causaHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  causaNombre: { ...typography.body, fontWeight: '700', color: colors.textPrimary },
  causaDetalle: { ...typography.bodySmall, color: colors.textSecondary, lineHeight: 20 },
  pasosBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md, borderRadius: 12, backgroundColor: colors.module.mental.bg },
  pasosBtnText: { ...typography.body, fontWeight: '700', color: C },
});
