/**
 * Salud Preventiva · Desparasitación interna y externa
 * Texto intro antes de interna/externa. Registro (fecha + producto) para
 * emitir la fecha de siguiente aplicación. La frecuencia se usa solo para
 * calcular (no se muestra como texto de lectura).
 */

import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme/colors';
import { Body, Callout, Card, CardTitle, EmptyState, Field, Numbered, PrimaryButton, RecordRow, Segmented } from '../../components/ui';
import { DateField } from '../../components/DateField';
import { RegistroSheet } from '../../components/RegistroSheet';
import { SALUD } from '../../data/contenido';
import { useAppStore, useRegistros } from '../../store/AppStore';
import { proximaDespExterna, proximaDespInterna } from '../../utils/etapaVida';
import { formatFecha, relativoDias } from '../../utils/fechas';
import type { RegistroDesparasitacion } from '../../store/types';

const C = colors.module.salud.accent;
type Tipo = 'interna' | 'externa';

function UltimaProxima({ ultima, proxima }: { ultima: string | null; proxima: string | null }) {
  return (
    <View style={styles.cols}>
      <View style={styles.col}>
        <Text style={styles.colLabel}>Última aplicación</Text>
        <Text style={styles.colValue}>{ultima ? formatFecha(ultima) : '—'}</Text>
      </View>
      <View style={[styles.col, { backgroundColor: colors.module.salud.bg }]}>
        <Text style={styles.colLabel}>Próxima</Text>
        <Text style={[styles.colValue, { color: C }]}>{proxima ? formatFecha(proxima) : '—'}</Text>
        {proxima ? <Text style={styles.colRel}>{relativoDias(proxima)}</Text> : null}
      </View>
    </View>
  );
}

export function Desparasitacion() {
  const { activo, addRegistro, removeRegistro } = useAppStore();
  const todos = useRegistros('desparasitaciones');
  const [tipo, setTipo] = useState<Tipo>('interna');
  const [open, setOpen] = useState(false);
  const [fecha, setFecha] = useState<string | null>(null);
  const [producto, setProducto] = useState('');
  const [obs, setObs] = useState('');
  const [cobertura, setCobertura] = useState<'pulgas' | 'pulgas_garrapatas'>('pulgas_garrapatas');
  const [vigencia, setVigencia] = useState('');
  if (!activo) return null;

  const D = SALUD.desparasitacion;
  const lista = todos.filter((r) => r.tipo === tipo);
  const ultima = lista.at(-1);
  const proxima = ultima
    ? tipo === 'interna'
      ? proximaDespInterna(ultima.fecha, activo.fecha_nacimiento)
      : proximaDespExterna(ultima.fecha, ultima.vigencia_dias)
    : null;

  const guardar = () => {
    if (!fecha || !producto.trim()) return;
    const row: Omit<RegistroDesparasitacion, 'id' | 'companero_id'> = {
      tipo, fecha, producto: producto.trim(), observaciones: obs.trim() || undefined,
      ...(tipo === 'externa' ? { cobertura, vigencia_dias: parseInt(vigencia, 10) || null } : {}),
    };
    addRegistro('desparasitaciones', row);
    setOpen(false); setFecha(null); setProducto(''); setObs(''); setVigencia('');
  };

  return (
    <View style={styles.wrap}>
      <Body>{D.intro[activo.especie]}</Body>

      <Segmented
        value={tipo}
        onChange={setTipo}
        color={C}
        options={[
          { value: 'interna', label: 'Interna', icon: 'medical-outline' },
          { value: 'externa', label: 'Externa', icon: 'bug-outline' },
        ]}
      />

      <UltimaProxima ultima={ultima?.fecha ?? null} proxima={proxima} />
      {tipo === 'externa' && ultima && !ultima.vigencia_dias ? (
        <Callout tone="warning" text="Registra la vigencia del producto (en días) para calcular la próxima aplicación." />
      ) : null}
      <Callout tone="warning" text={D.interna.toxicidad[activo.especie]} />

      {tipo === 'interna' ? (
        <Card accent={C}>
          <CardTitle icon="medical-outline" title="Desparasitación interna" color={C} />
          <Body>{D.interna.texto}</Body>
          <Text style={styles.subhead}>{D.interna.importanciaTitulo}</Text>
          {D.interna.importancia.map((t, i) => <Numbered key={i} n={i + 1} text={t} color={C} />)}
        </Card>
      ) : (
        <Card accent={C}>
          <CardTitle icon="bug-outline" title="Desparasitación externa" color={C} />
          <Body>{D.externa.texto[activo.especie]}</Body>
        </Card>
      )}

      <Card>
        <CardTitle icon="list-outline" title={`Registro desparasitación ${tipo}`} color={C} />
        {lista.length === 0 ? (
          <EmptyState icon="document-outline" text="Sin registros todavía." />
        ) : (
          [...lista].reverse().map((r) => (
            <RecordRow
              key={r.id}
              color={C}
              title={`${formatFecha(r.fecha)} · ${r.producto}`}
              subtitle={
                tipo === 'externa'
                  ? [r.cobertura === 'pulgas' ? 'Pulgas' : r.cobertura ? 'Pulgas y garrapatas' : null, r.vigencia_dias ? `vigencia ${r.vigencia_dias} días` : null].filter(Boolean).join(' · ') || undefined
                  : r.observaciones
              }
              onDelete={() => Alert.alert('Eliminar registro', '¿Eliminar este registro?', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Eliminar', style: 'destructive', onPress: () => removeRegistro('desparasitaciones', r.id) },
              ])}
            />
          ))
        )}
        <PrimaryButton title="Registrar aplicación" icon="add" color={C} onPress={() => setOpen(true)} />
      </Card>

      <RegistroSheet visible={open} title={`Desparasitación ${tipo}`} onClose={() => setOpen(false)}>
        <DateField label="Fecha de aplicación" value={fecha} onChange={setFecha} />
        <Field label={tipo === 'interna' ? 'Desparasitante intestinal' : 'Desparasitante externo'} placeholder="Nombre comercial" value={producto} onChangeText={setProducto} />
        {tipo === 'interna' ? (
          <Field label="Fecha de segunda dosis / Observaciones" placeholder="Opcional" value={obs} onChangeText={setObs} multiline />
        ) : (
          <>
            <Text style={styles.label}>Eficiente para</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              {([['pulgas', 'Pulgas'], ['pulgas_garrapatas', 'Pulgas y garrapatas']] as const).map(([v, l]) => (
                <Pressable key={v} onPress={() => setCobertura(v)} style={[styles.opt, cobertura === v && styles.optOn]}>
                  {cobertura === v ? <Ionicons name="checkmark" size={14} color="#FFF" /> : null}
                  <Text style={[styles.optText, cobertura === v && { color: '#FFF' }]}>{l}</Text>
                </Pressable>
              ))}
            </View>
            <Field label="Vigencia del producto (días)" placeholder="Ej: 35" keyboardType="number-pad" value={vigencia} onChangeText={setVigencia} />
          </>
        )}
        <PrimaryButton title="Guardar" color={C} onPress={guardar} disabled={!fecha || !producto.trim()} />
      </RegistroSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  cols: { flexDirection: 'row', gap: spacing.sm },
  col: { flex: 1, backgroundColor: colors.surfacePrimary, borderRadius: 14, padding: spacing.md, gap: 2, borderWidth: 1, borderColor: colors.borderSubtle },
  colLabel: { ...typography.caption, color: colors.textMuted },
  colValue: { ...typography.h4, color: colors.textPrimary },
  colRel: { ...typography.caption, color: C, fontWeight: '700' },
  subhead: { ...typography.body, fontWeight: '700', color: colors.textPrimary },
  label: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: '600', marginBottom: -spacing.sm },
  opt: { flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 12, borderWidth: 1.5, borderColor: colors.borderDefault, backgroundColor: colors.surfacePrimary },
  optOn: { backgroundColor: C, borderColor: C },
  optText: { ...typography.bodySmall, fontWeight: '700', color: colors.textSecondary },
});
