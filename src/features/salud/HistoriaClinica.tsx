/**
 * Salud Preventiva · Historia Clínica
 * - Línea de tiempo de diagnósticos, tratamientos y controles.
 * - Documentos: foto/scan del certificado de vacunación (cámara o galería).
 *   La subida a la nube (Supabase Storage) queda preparada para la siguiente fase;
 *   por ahora el archivo se guarda en el dispositivo.
 */

import React, { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme/colors';
import { Body, Card, CardTitle, EmptyState, Field, GhostButton, PrimaryButton, Segmented } from '../../components/ui';
import { DateField } from '../../components/DateField';
import { RegistroSheet } from '../../components/RegistroSheet';
import { SALUD } from '../../data/contenido';
import { useAppStore, useRegistros } from '../../store/AppStore';
import { formatFecha, hoyISO } from '../../utils/fechas';
import type { RegistroHistoria } from '../../store/types';

const C = colors.module.salud.accent;
type Tipo = RegistroHistoria['tipo'];
const TIPOS: { value: Tipo; label: string; icon: keyof typeof Ionicons.glyphMap; color: string }[] = [
  { value: 'diagnostico', label: 'Diagnóstico', icon: 'pulse-outline', color: '#DC2626' },
  { value: 'tratamiento', label: 'Tratamiento', icon: 'medkit-outline', color: '#2563EB' },
  { value: 'control', label: 'Control', icon: 'checkmark-done-outline', color: C },
];

export function HistoriaClinica() {
  const { activo, addRegistro, removeRegistro } = useAppStore();
  const historia = useRegistros('historia');
  const documentos = useRegistros('documentos');
  const [open, setOpen] = useState(false);
  const [tipo, setTipo] = useState<Tipo>('control');
  const [fecha, setFecha] = useState<string | null>(hoyISO());
  const [titulo, setTitulo] = useState('');
  const [detalle, setDetalle] = useState('');
  const [vet, setVet] = useState('');
  if (!activo) return null;

  const guardar = () => {
    if (!fecha || !titulo.trim()) return;
    addRegistro('historia', { fecha, tipo, titulo: titulo.trim(), detalle: detalle.trim(), veterinario: vet.trim() });
    setOpen(false); setTitulo(''); setDetalle(''); setVet('');
  };

  const adjuntar = async (fuente: 'camara' | 'galeria') => {
    const perm = fuente === 'camara'
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permiso requerido', 'Habilita el acceso en Ajustes para adjuntar el certificado.');
      return;
    }
    const res = fuente === 'camara'
      ? await ImagePicker.launchCameraAsync({ quality: 0.7 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.7, mediaTypes: ['images'] });
    if (res.canceled || !res.assets?.[0]) return;
    addRegistro('documentos', {
      fecha: hoyISO(), tipo: 'certificado_vacunacion', uri: res.assets[0].uri,
      nombre: `Certificado ${formatFecha(hoyISO())}`,
    });
  };

  return (
    <View style={styles.wrap}>
      <Body>{SALUD.historia.descripcion}</Body>

      <Card>
        <CardTitle icon="time-outline" title="Línea de tiempo" color={C} />
        {historia.length === 0 ? (
          <EmptyState icon="document-text-outline" text={`Aún no hay registros clínicos de ${activo.nombre}.`} />
        ) : (
          <View>
            {[...historia].reverse().map((h, i, arr) => {
              const t = TIPOS.find((x) => x.value === h.tipo)!;
              return (
                <View key={h.id} style={styles.tlRow}>
                  <View style={styles.tlRail}>
                    <View style={[styles.tlDot, { backgroundColor: t.color }]}>
                      <Ionicons name={t.icon} size={14} color="#FFF" />
                    </View>
                    {i < arr.length - 1 ? <View style={styles.tlLine} /> : null}
                  </View>
                  <View style={styles.tlBody}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                      <Text style={[styles.tlTipo, { color: t.color }]}>{t.label}</Text>
                      <Text style={styles.tlFecha}>{formatFecha(h.fecha)}</Text>
                      <Pressable style={{ marginLeft: 'auto' }} hitSlop={10}
                        onPress={() => Alert.alert('Eliminar registro', '¿Eliminar este registro?', [
                          { text: 'Cancelar', style: 'cancel' },
                          { text: 'Eliminar', style: 'destructive', onPress: () => removeRegistro('historia', h.id) },
                        ])}>
                        <Ionicons name="trash-outline" size={16} color={colors.textMuted} />
                      </Pressable>
                    </View>
                    <Text style={styles.tlTitulo}>{h.titulo}</Text>
                    {h.detalle ? <Text style={styles.tlDetalle}>{h.detalle}</Text> : null}
                    {h.veterinario ? <Text style={styles.tlVet}>Dr(a). {h.veterinario}</Text> : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
        <PrimaryButton title="Agregar registro clínico" icon="add" color={C} onPress={() => setOpen(true)} />
      </Card>

      <Card>
        <CardTitle icon="document-attach-outline" title="Certificado de vacunación" color={C} />
        {documentos.length === 0 ? (
          <EmptyState icon="camera-outline" text="Escanea o adjunta el certificado de vacunación." />
        ) : (
          <View style={styles.docs}>
            {documentos.map((d) => (
              <Pressable key={d.id} style={styles.doc}
                onLongPress={() => Alert.alert('Eliminar documento', d.nombre, [
                  { text: 'Cancelar', style: 'cancel' },
                  { text: 'Eliminar', style: 'destructive', onPress: () => removeRegistro('documentos', d.id) },
                ])}>
                <Image source={{ uri: d.uri }} style={styles.docImg} />
                <Text style={styles.docName} numberOfLines={1}>{d.nombre}</Text>
              </Pressable>
            ))}
          </View>
        )}
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <View style={{ flex: 1 }}><GhostButton title="Escanear" icon="camera-outline" color={C} onPress={() => adjuntar('camara')} /></View>
          <View style={{ flex: 1 }}><GhostButton title="Galería" icon="images-outline" color={C} onPress={() => adjuntar('galeria')} /></View>
        </View>
        <View style={styles.cloud}>
          <Ionicons name="cloud-upload-outline" size={18} color={colors.textMuted} />
          <Text style={styles.cloudText}>Respaldo en la nube: próximamente</Text>
        </View>
      </Card>

      <RegistroSheet visible={open} title="Registro clínico" onClose={() => setOpen(false)}>
        <Segmented value={tipo} onChange={setTipo} color={C} options={TIPOS.map((t) => ({ value: t.value, label: t.label }))} />
        <DateField label="Fecha" value={fecha} onChange={setFecha} allowClear={false} />
        <Field label="Título *" placeholder="Ej: Control anual, Otitis, Antibiótico…" value={titulo} onChangeText={setTitulo} />
        <Field label="Detalle" placeholder="Opcional" value={detalle} onChangeText={setDetalle} multiline />
        <Field label="Médico veterinario" placeholder="Opcional" value={vet} onChangeText={setVet} />
        <PrimaryButton title="Guardar" color={C} onPress={guardar} disabled={!fecha || !titulo.trim()} />
      </RegistroSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  tlRow: { flexDirection: 'row', gap: spacing.md },
  tlRail: { alignItems: 'center', width: 28 },
  tlDot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tlLine: { flex: 1, width: 2, backgroundColor: colors.borderDefault, marginVertical: 2 },
  tlBody: { flex: 1, paddingBottom: spacing.lg, gap: 2 },
  tlTipo: { ...typography.caption, fontWeight: '800', textTransform: 'uppercase' },
  tlFecha: { ...typography.caption, color: colors.textMuted },
  tlTitulo: { ...typography.body, fontWeight: '700', color: colors.textPrimary },
  tlDetalle: { ...typography.bodySmall, color: colors.textSecondary },
  tlVet: { ...typography.caption, color: colors.textMuted, fontStyle: 'italic' },
  docs: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  doc: { width: '31%', gap: 4 },
  docImg: { width: '100%', aspectRatio: 0.75, borderRadius: 10, backgroundColor: colors.surfaceTertiary },
  docName: { ...typography.caption, color: colors.textSecondary },
  cloud: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, justifyContent: 'center' },
  cloudText: { ...typography.caption, color: colors.textMuted },
});
