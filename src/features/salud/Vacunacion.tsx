/**
 * Salud Preventiva · Vacunación (solo la especie del perfil activo)
 */

import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme/colors';
import { Body, Bullet, Callout, Card, CardTitle, EmptyState, Field, PrimaryButton, RecordRow } from '../../components/ui';
import { DateField } from '../../components/DateField';
import { RegistroSheet } from '../../components/RegistroSheet';
import { SALUD } from '../../data/contenido';
import { useAppStore, useRegistros } from '../../store/AppStore';
import { proximaVacuna } from '../../utils/etapaVida';
import { formatFecha, relativoDias } from '../../utils/fechas';

const C = colors.module.salud.accent;

export function Vacunacion() {
  const { activo, addRegistro, removeRegistro } = useAppStore();
  const registros = useRegistros('vacunas');
  const [open, setOpen] = useState(false);
  const [fecha, setFecha] = useState<string | null>(null);
  const [codigos, setCodigos] = useState<string[]>([]);
  const [obs, setObs] = useState('');
  if (!activo) return null;

  const info = SALUD.vacunacion.porEspecie[activo.especie];
  const ultima = registros.at(-1);
  // Última fecha de aplicación por código
  const ultimaPorCodigo: Record<string, string> = {};
  registros.forEach((r) => r.codigos.forEach((c) => { ultimaPorCodigo[c] = r.fecha; }));

  const guardar = () => {
    if (!fecha) return;
    addRegistro('vacunas', { fecha, codigos, observaciones: obs.trim() });
    setOpen(false); setFecha(null); setCodigos([]); setObs('');
  };

  return (
    <View style={styles.wrap}>
      <Body>{SALUD.vacunacion.general}</Body>

      {ultima ? (
        <View style={styles.next}>
          <Ionicons name="calendar" size={22} color="#FFF" />
          <View style={{ flex: 1 }}>
            <Text style={styles.nextLabel}>Próxima revacunación sugerida</Text>
            <Text style={styles.nextValue}>{formatFecha(proximaVacuna(ultima.fecha))}</Text>
          </View>
          <Text style={styles.nextRel}>{relativoDias(proximaVacuna(ultima.fecha))}</Text>
        </View>
      ) : null}

      <Card accent={C}>
        <CardTitle icon="shield-checkmark-outline" title={SALUD.vacunacion.titulo} color={C} />
        <Body>{info.intro}</Body>
        {info.factores ? (
          <View style={{ gap: 6 }}>
            {info.factores.map((f) => <Bullet key={f} text={f} color={C} />)}
            <Body>{info.factoresCierre}</Body>
          </View>
        ) : null}
        <View style={styles.table}>
          {info.vacunas.map((v, i) => {
            const f = ultimaPorCodigo[v.codigo];
            return (
              <View key={v.codigo} style={[styles.vRow, i % 2 === 1 && { backgroundColor: colors.module.salud.bg }]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.vCode}>{v.codigo}</Text>
                  <Text style={styles.vName}>{v.nombre}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.vStatus, { color: f ? C : colors.textMuted }]}>{f ? 'Aplicada' : 'Sin registro'}</Text>
                  {f ? <Text style={styles.vDate}>{formatFecha(f)}</Text> : null}
                </View>
              </View>
            );
          })}
        </View>
        <Callout tone="info" text={info.prevencion} />
      </Card>

      <Card>
        <CardTitle icon="list-outline" title="Historial de vacunación" color={C} />
        {registros.length === 0 ? (
          <EmptyState icon="shield-outline" text="Aún no hay vacunas registradas." />
        ) : (
          [...registros].reverse().map((r) => (
            <RecordRow
              key={r.id}
              color={C}
              title={formatFecha(r.fecha)}
              subtitle={r.codigos.length ? r.codigos.join(' · ') : 'Sin códigos'}
              meta={r.observaciones || undefined}
              onDelete={() => Alert.alert('Eliminar registro', '¿Eliminar esta vacunación?', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Eliminar', style: 'destructive', onPress: () => removeRegistro('vacunas', r.id) },
              ])}
            />
          ))
        )}
        <PrimaryButton title="Registrar vacunación" icon="add" color={C} onPress={() => setOpen(true)} />
      </Card>

      <RegistroSheet visible={open} title="Registrar vacunación" onClose={() => setOpen(false)}>
        <DateField label="Fecha de aplicación" value={fecha} onChange={setFecha} />
        <Text style={styles.label}>Códigos del sticker</Text>
        <View style={styles.chips}>
          {info.vacunas.map((v) => {
            const on = codigos.includes(v.codigo);
            return (
              <Pressable key={v.codigo} style={[styles.chip, on && styles.chipOn]}
                onPress={() => setCodigos((p) => on ? p.filter((x) => x !== v.codigo) : [...p, v.codigo])}>
                <Text style={[styles.chipText, on && { color: '#FFF' }]}>{v.codigo}</Text>
              </Pressable>
            );
          })}
        </View>
        <Field label="Observaciones" placeholder="Opcional" value={obs} onChangeText={setObs} multiline />
        <PrimaryButton title="Guardar" color={C} onPress={guardar} disabled={!fecha} />
      </RegistroSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  next: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: C, borderRadius: 16, padding: spacing.lg },
  nextLabel: { ...typography.caption, color: '#FFFFFFCC' },
  nextValue: { ...typography.h3, color: '#FFF' },
  nextRel: { ...typography.caption, color: '#FFF', fontWeight: '700' },
  table: { borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.borderDefault },
  vRow: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.md, backgroundColor: colors.surfacePrimary },
  vCode: { ...typography.body, fontWeight: '800', color: C },
  vName: { ...typography.bodySmall, color: colors.textSecondary },
  vStatus: { ...typography.caption, fontWeight: '700' },
  vDate: { ...typography.caption, color: colors.textSecondary },
  label: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: '600', marginBottom: -spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1.5, borderColor: colors.borderDefault, backgroundColor: colors.surfacePrimary },
  chipOn: { backgroundColor: C, borderColor: C },
  chipText: { ...typography.bodySmall, fontWeight: '800', color: C },
});
