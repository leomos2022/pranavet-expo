/**
 * Bienestar · Físico (solo la especie del compañero activo)
 *  - Curva de peso a lo largo de la vida (se actualiza al registrar un peso).
 *  - Alerta de pesaje según etapa de vida (jóvenes: mensual y alerta si el peso
 *    es igual o menor al anterior; adultos y mayores: cada 3 meses).
 *  - Condición corporal 1–5 registrable con historial.
 *  - Necesidades hídricas calculadas con el último peso.
 *  - Tipo de alimento: al elegir se muestra el comentario correspondiente.
 */

import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme/colors';
import { Accordion, Body, Bullet, Callout, Card, CardTitle, Field, Numbered, PrimaryButton, RecordRow, Stat } from '../../components/ui';
import { DateField } from '../../components/DateField';
import { RegistroSheet } from '../../components/RegistroSheet';
import { WeightChart } from '../../components/WeightChart';
import { BIENESTAR, FISICO, PALABRAS } from '../../data/contenido';
import { useAppStore, useRegistros } from '../../store/AppStore';
import { aguaDiaria, calcularEtapa, esJoven, proximoPesaje } from '../../utils/etapaVida';
import { diasHasta, formatFecha, hoyISO, relativoDias } from '../../utils/fechas';

const C = colors.module.fisico.accent;

export function Fisico() {
  const { activo, data, addRegistro, removeRegistro, setAlimento } = useAppStore();
  const pesos = useRegistros('pesos');
  const condiciones = useRegistros('condiciones');
  const [openPeso, setOpenPeso] = useState(false);
  const [fecha, setFecha] = useState<string | null>(hoyISO());
  const [peso, setPeso] = useState('');
  const [verHistorial, setVerHistorial] = useState(false);
  if (!activo) return null;

  const esp = activo.especie;
  const ultimo = pesos.at(-1);
  const anterior = pesos.at(-2);
  const etapa = calcularEtapa(esp, activo.fecha_nacimiento, activo.peso_inicial_kg);
  const joven = esJoven(etapa);
  const delta = ultimo && anterior ? +(ultimo.peso_kg - anterior.peso_kg).toFixed(2) : null;
  const proximo = ultimo ? proximoPesaje(ultimo.fecha, etapa) : null;
  const alertaJoven = joven && delta !== null && delta <= 0;
  const condActual = condiciones.at(-1)?.puntuacion ?? null;
  const agua = ultimo ? aguaDiaria(esp, ultimo.peso_kg) : null;
  const alimentoSel = data.alimentos.find((a) => a.companero_id === activo.id)?.tipo_index ?? null;
  const nutri = FISICO.nutricion[esp];

  const guardarPeso = () => {
    const n = parseFloat(peso.replace(',', '.'));
    if (!fecha || !Number.isFinite(n) || n <= 0) return;
    addRegistro('pesos', { fecha, peso_kg: n });
    setOpenPeso(false); setPeso(''); setFecha(hoyISO());
  };

  return (
    <View style={styles.wrap}>
      {/* ---------- Curva de peso ---------- */}
      <Card>
        <CardTitle icon="trending-up-outline" title="Control de peso" color={C} />
        <View style={styles.stats}>
          <Stat label="Actual" value={ultimo ? `${ultimo.peso_kg} kg` : '—'} color={C} />
          <Stat
            label="Cambio"
            value={delta === null ? '—' : `${delta > 0 ? '+' : ''}${delta} kg`}
            color={delta === null ? colors.textMuted : delta > 0 ? colors.module.salud.accent : delta < 0 ? colors.error : colors.textSecondary}
          />
          <Stat label="Registros" value={String(pesos.length)} color={colors.brandDark} />
        </View>
        <WeightChart data={pesos} color={C} />
        {proximo ? (
          <View style={[styles.next, diasHasta(proximo) < 0 && { backgroundColor: colors.errorBg }]}>
            <Ionicons name="alarm-outline" size={18} color={diasHasta(proximo) < 0 ? colors.error : C} />
            <Text style={styles.nextText}>
              Próximo pesaje: <Text style={{ fontWeight: '700' }}>{formatFecha(proximo)}</Text> ({relativoDias(proximo)})
            </Text>
          </View>
        ) : null}
        {alertaJoven ? (
          <Callout tone="danger" title="Alerta de crecimiento"
            text={`El peso de ${activo.nombre} es igual o menor al registro anterior. En ${PALABRAS[esp].diminutivo === 'perrito' ? 'cachorros' : 'gatitos'} el peso debe aumentar cada mes: consulta con tu médico veterinario.`} />
        ) : null}
        <PrimaryButton title="Registrar peso" icon="add" color={C} onPress={() => setOpenPeso(true)} />
        {pesos.length > 0 ? (
          <Pressable onPress={() => setVerHistorial((v) => !v)} style={styles.link}>
            <Text style={styles.linkText}>{verHistorial ? 'Ocultar historial' : `Ver historial (${pesos.length})`}</Text>
          </Pressable>
        ) : null}
        {verHistorial ? [...pesos].reverse().map((p) => (
          <RecordRow key={p.id} color={C} title={`${p.peso_kg} kg`} subtitle={formatFecha(p.fecha)}
            onDelete={() => Alert.alert('Eliminar peso', '¿Eliminar este registro?', [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Eliminar', style: 'destructive', onPress: () => removeRegistro('pesos', p.id) },
            ])} />
        )) : null}
      </Card>

      {/* ---------- Condición corporal ---------- */}
      <Card>
        <CardTitle icon="body-outline" title="Condición corporal" color={C}
          right={condActual ? <Text style={[styles.condBadge, { color: FISICO.condicionCorporal.find((c) => c.valor === Math.max(2, condActual))?.color }]}>{condActual}/5</Text> : null} />
        <Text style={styles.small}>Toca la puntuación que mejor describe a {activo.nombre} hoy (escala WSAVA).</Text>
        <View style={styles.scale}>
          {[1, 2, 3, 4, 5].map((n) => {
            const info = FISICO.condicionCorporal.find((c) => c.valor === Math.max(2, n))!;
            const sel = condActual === n;
            return (
              <Pressable key={n} onPress={() => addRegistro('condiciones', { fecha: hoyISO(), puntuacion: n })}
                style={[styles.scaleCell, { borderColor: info.color + '55' }, sel && { backgroundColor: info.color, borderColor: info.color }]}>
                <Text style={[styles.scaleNum, { color: sel ? '#FFF' : info.color }]}>{n}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={{ gap: 6 }}>
          {FISICO.condicionCorporal.map((c) => (
            <View key={c.rango} style={styles.legend}>
              <View style={[styles.legendDot, { backgroundColor: c.color }]} />
              <Text style={styles.legendRange}>{c.rango}</Text>
              <Text style={styles.legendDesc}>{c.descripcion}</Text>
            </View>
          ))}
        </View>
        {condActual && condActual !== 3 ? (
          <Callout tone={condActual >= 4 ? 'warning' : 'danger'}
            text={condActual >= 4 ? FISICO.obesidad.especie[esp] : FISICO.perdidaPeso.monitorizacion + ' la dieta o una enfermedad.'} />
        ) : null}
      </Card>

      {/* ---------- Agua ---------- */}
      <Card accent={colors.info}>
        <CardTitle icon="water-outline" title="Necesidades hídricas" color={colors.info} />
        {agua ? (
          <View style={styles.water}>
            <Text style={styles.waterValue}>{agua.min === agua.max ? agua.min : `${agua.min} – ${agua.max}`}</Text>
            <Text style={styles.waterUnit}>ml de agua al día</Text>
            <Text style={styles.waterSub}>Para {ultimo!.peso_kg} kg · {FISICO.agua[esp].formula}</Text>
          </View>
        ) : (
          <Callout tone="info" text="Registra el peso para calcular el agua diaria recomendada." />
        )}
        {FISICO.agua[esp].puntos.map((t) => <Bullet key={t} text={t} color={colors.info} />)}
      </Card>

      {/* ---------- Nutrición ---------- */}
      <Card accent={colors.module.nutricion.accent}>
        <CardTitle icon="restaurant-outline" title={nutri.titulo} color={colors.module.nutricion.accent} />
        {nutri.puntos.map((t) => <Bullet key={t} text={t} color={colors.module.nutricion.accent} />)}
        {etapa && !joven ? <Callout tone="info" icon="nutrition-outline" text={nutri.proteina} /> : null}
      </Card>

      <Card>
        <CardTitle icon="fast-food-outline" title="Tipo de alimento" color={colors.module.nutricion.accent} />
        <Text style={styles.small}>¿Qué come {activo.nombre}?</Text>
        <View style={styles.foodGrid}>
          {FISICO.tiposAlimento.map((t, i) => {
            const sel = alimentoSel === i;
            return (
              <Pressable key={t.nombre} onPress={() => setAlimento(i)} style={[styles.food, sel && styles.foodSel]}>
                <Ionicons name={t.icon as any} size={22} color={sel ? '#FFF' : colors.module.nutricion.accent} />
                <Text style={[styles.foodText, sel && { color: '#FFF' }]} numberOfLines={2}>{t.nombre}</Text>
              </Pressable>
            );
          })}
        </View>
        {alimentoSel !== null ? <Body>{FISICO.tiposAlimento[alimentoSel].comentario}</Body> : null}
      </Card>

      {/* ---------- Actividad y descanso ---------- */}
      <Accordion title="Actividad física" icon="walk-outline" color={C}>
        {FISICO.actividad[esp].map((t) => <Bullet key={t} text={t} color={C} />)}
      </Accordion>
      <Accordion title="Lugar de descanso" icon="bed-outline" color={C}>
        {FISICO.descanso.map((t) => <Bullet key={t} text={t} color={C} />)}
      </Accordion>

      {/* ---------- Referencia ---------- */}
      <Accordion title="Pérdida de peso" icon="trending-down-outline" color={colors.error}>
        <Body>{FISICO.perdidaPeso.descripcion}</Body>
        <Body>{FISICO.perdidaPeso.monitorizacion}</Body>
        {FISICO.perdidaPeso.causas.map((c, i) => (
          <Numbered key={c.titulo} n={i + 1} color={colors.error} text={c.detalle ? `${c.titulo}: ${c.detalle}` : c.titulo} />
        ))}
      </Accordion>
      <Accordion title="Obesidad" icon="alert-circle-outline" color={colors.warning}>
        <Body>{FISICO.obesidad.descripcion}</Body>
        {FISICO.obesidad.datos.map((t) => <Bullet key={t} text={t} color={colors.warning} />)}
        <Callout tone="warning" text={FISICO.obesidad.especie[esp]} />
      </Accordion>
      <Accordion title="Anorexia" icon="sad-outline" color={colors.module.mental.accent}>
        <Body>{FISICO.anorexia.intro}</Body>
        {FISICO.anorexia[esp].map((t) => <Bullet key={t} text={t} color={colors.module.mental.accent} />)}
        {esp === 'felino' ? <Callout tone="danger" text={FISICO.anorexia.alertaFelino} /> : null}
      </Accordion>
      <Accordion title="¿Qué es el bienestar?" icon="information-circle-outline" color={colors.brandDark}>
        <Body>“{BIENESTAR.definicion}”</Body>
        <Body>{BIENESTAR.objetivo}</Body>
        <Body>{BIENESTAR.causas}</Body>
      </Accordion>

      <RegistroSheet visible={openPeso} title="Registrar peso" onClose={() => setOpenPeso(false)}>
        <DateField label="Fecha" value={fecha} onChange={setFecha} allowClear={false} />
        <Field label="Peso (kg)" placeholder="Ej: 12,5" keyboardType="decimal-pad" value={peso} onChangeText={setPeso} autoFocus />
        <PrimaryButton title="Guardar" color={C} onPress={guardarPeso} disabled={!fecha || !peso} />
      </RegistroSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  stats: { flexDirection: 'row', gap: spacing.sm },
  next: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: '#FFEDD5', padding: spacing.md, borderRadius: 12 },
  nextText: { ...typography.bodySmall, color: colors.textPrimary, flex: 1 },
  link: { alignSelf: 'center' },
  linkText: { ...typography.bodySmall, color: C, fontWeight: '700' },
  small: { ...typography.bodySmall, color: colors.textSecondary },
  condBadge: { ...typography.h3, fontWeight: '800' },
  scale: { flexDirection: 'row', gap: spacing.sm },
  scaleCell: { flex: 1, aspectRatio: 1, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  scaleNum: { fontSize: 22, fontWeight: '800' },
  legend: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendRange: { ...typography.bodySmall, fontWeight: '800', color: colors.textPrimary, width: 72 },
  legendDesc: { ...typography.bodySmall, color: colors.textSecondary, flex: 1 },
  water: { alignItems: 'center', backgroundColor: colors.infoBg, borderRadius: 16, paddingVertical: spacing.lg, gap: 2 },
  waterValue: { fontSize: 34, fontWeight: '800', color: colors.infoInk },
  waterUnit: { ...typography.body, color: colors.infoInk, fontWeight: '600' },
  waterSub: { ...typography.caption, color: colors.infoInk },
  foodGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  food: { width: '48.5%', flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: 14, borderWidth: 1.5, borderColor: colors.borderDefault, backgroundColor: colors.surfacePrimary },
  foodSel: { backgroundColor: colors.module.nutricion.accent, borderColor: colors.module.nutricion.accent },
  foodText: { ...typography.bodySmall, fontWeight: '700', color: colors.textPrimary, flex: 1 },
});
