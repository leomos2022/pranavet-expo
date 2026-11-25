/**
 * Salud Preventiva · Salud oral (solo la estadística de la especie del perfil)
 */

import React, { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, spacing, typography } from '../../theme/colors';
import { Bullet, Card, CardTitle, EmptyState, Field, PrimaryButton, RecordRow } from '../../components/ui';
import { DateField } from '../../components/DateField';
import { RegistroSheet } from '../../components/RegistroSheet';
import { SALUD } from '../../data/contenido';
import { useAppStore, useRegistros } from '../../store/AppStore';
import { formatFecha } from '../../utils/fechas';

const C = colors.module.salud.accent;

function Donut({ pct, color }: { pct: number; color: string }) {
  const size = 120, stroke = 10, r = (size - stroke) / 2, circ = 2 * Math.PI * r;
  const dash = Math.max(1, Math.round((pct / 100) * circ));
  return (
    <View style={styles.donutWrap}>
      <Svg width={size} height={size} style={[styles.donutSvg, { transform: [{ rotate: '-90deg' }] }]}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.borderSubtle} strokeWidth={stroke} fill="none" strokeLinecap="round" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={`${dash} ${circ}`} strokeDashoffset="0" strokeLinecap="round" />
      </Svg>
      <View style={styles.donutLabel}>
        <Text style={styles.donutValue}>{pct}%</Text>
        <Text style={styles.donutCaption}>de atención oral</Text>
      </View>
    </View>
  );
}

export function SaludOral() {
  const { activo, data, toggleCepillado, addRegistro, removeRegistro } = useAppStore();
  const registros = useRegistros('limpiezas');
  const [open, setOpen] = useState(false);
  const [fecha, setFecha] = useState<string | null>(null);
  const [obs, setObs] = useState('');
  const [trat, setTrat] = useState('');
  if (!activo) return null;

  const S = SALUD.saludOral;
  const est = S.estadistica[activo.especie];
  const alerta = !!data.alertaCepillado[activo.id];

  const guardar = () => {
    if (!fecha) return;
    addRegistro('limpiezas', { fecha, observaciones: obs.trim(), tratamiento: trat.trim() });
    setOpen(false); setFecha(null); setObs(''); setTrat('');
  };

  return (
    <View style={styles.wrap}>
      <Card>
        <View style={styles.statRow}>
          <Donut pct={est.pct} color={colors.brandPrimary} />
          <Text style={styles.statText}>{est.texto}</Text>
        </View>
      </Card>

      <Card accent={C}>
        <View style={styles.alertRow}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.alertTitle}>Cepillado dental diario</Text>
            <Text style={styles.alertSub}>{S.recordatorio}</Text>
          </View>
          <Switch value={alerta} onValueChange={toggleCepillado} trackColor={{ true: C, false: colors.borderStrong }} />
        </View>
        {alerta ? <Text style={styles.on}>Alerta activada para {activo.nombre}</Text> : null}
      </Card>

      <Card accent={C}>
        <CardTitle icon="sparkles-outline" title={S.profilaxisTitulo} color={C} />
        {S.profilaxis[activo.especie].map((t) => <Bullet key={t} text={t} color={C} />)}
      </Card>

      <Card>
        <CardTitle icon="list-outline" title="Registro de limpieza dental" color={C} />
        {registros.length === 0 ? (
          <EmptyState icon="happy-outline" text="Sin limpiezas registradas." />
        ) : (
          [...registros].reverse().map((r) => (
            <RecordRow key={r.id} color={C} title={formatFecha(r.fecha)}
              subtitle={r.observaciones || undefined} meta={r.tratamiento ? `Tratamiento: ${r.tratamiento}` : undefined}
              onDelete={() => Alert.alert('Eliminar registro', '¿Eliminar este registro?', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Eliminar', style: 'destructive', onPress: () => removeRegistro('limpiezas', r.id) },
              ])} />
          ))
        )}
        <PrimaryButton title="Registrar limpieza dental" icon="add" color={C} onPress={() => setOpen(true)} />
      </Card>

      <RegistroSheet visible={open} title="Limpieza dental" onClose={() => setOpen(false)}>
        <DateField label="Fecha" value={fecha} onChange={setFecha} />
        <Field label="Observaciones del procedimiento" placeholder="Opcional" value={obs} onChangeText={setObs} multiline />
        <Field label="Tratamiento recibido" placeholder="Opcional" value={trat} onChangeText={setTrat} />
        <PrimaryButton title="Guardar" color={C} onPress={guardar} disabled={!fecha} />
      </RegistroSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  donutWrap: { position: 'relative', width: 120, height: 120 },
  donutSvg: { position: 'absolute', left: 0, top: 0 },
  donutLabel: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  donutValue: { fontSize: 26, fontWeight: '800', color: colors.textPrimary },
  donutCaption: { fontSize: 11, fontWeight: '700', color: colors.textSecondary, marginTop: 2 },
  statText: { ...typography.body, color: colors.textPrimary, flex: 1, lineHeight: 22 },
  alertRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  alertTitle: { ...typography.h4, color: colors.textPrimary },
  alertSub: { ...typography.bodySmall, color: colors.textSecondary },
  on: { ...typography.caption, color: C, fontWeight: '700' },
});
