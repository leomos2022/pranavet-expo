/**
 * PranaVet · CompaneroHeader
 * Cabecera de cada módulo: muestra el compañero activo y permite cambiar de
 * perfil (cada compañero se maneja de forma individual, como en una clínica).
 */

import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/colors';
import { EspecieIcon } from './EspecieIcon';
import { useAppStore } from '../store/AppStore';
import { calcularEtapa } from '../utils/etapaVida';
import { formatEdad } from '../utils/fechas';

export function CompaneroHeader({ kicker, color = colors.brandPrimary }: { kicker: string; color?: string }) {
  const { activo, data, setActivo } = useAppStore();
  const [open, setOpen] = useState(false);

  if (!activo) return null;
  const pesos = data.pesos.filter((p) => p.companero_id === activo.id);
  const etapa = calcularEtapa(activo.especie, activo.fecha_nacimiento, activo.peso_inicial_kg);

  return (
    <>
      <Pressable style={styles.wrap} onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel="Cambiar compañero de vida">
        <EspecieIcon especie={activo.especie} size="sm" />
        <View style={{ flex: 1 }}>
          <Text style={[styles.kicker, { color }]}>{kicker}</Text>
          <Text style={styles.nombre} numberOfLines={1}>{activo.nombre}</Text>
          <Text style={styles.meta} numberOfLines={1}>
            {[activo.especie === 'canino' ? 'Canino' : 'Felino', etapa, formatEdad(activo.fecha_nacimiento)].filter(Boolean).join(' · ')}
          </Text>
        </View>
        <View style={styles.switchBtn}>
          <Ionicons name="swap-horizontal" size={16} color={colors.textSecondary} />
        </View>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <Text style={styles.sheetTitle}>Mis compañeros de vida</Text>
            {data.companeros.map((c) => {
              const sel = c.id === activo.id;
              return (
                <Pressable
                  key={c.id}
                  style={[styles.row, sel && styles.rowSel]}
                  onPress={() => { setActivo(c.id); setOpen(false); }}
                >
                  <EspecieIcon especie={c.especie} size="xs" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowName}>{c.nombre}</Text>
                    <Text style={styles.rowMeta}>{c.raza || (c.especie === 'canino' ? 'Canino' : 'Felino')}</Text>
                  </View>
                  {sel ? <Ionicons name="checkmark-circle" size={22} color={colors.brandPrimary} /> : null}
                </Pressable>
              );
            })}
            <Pressable
              style={styles.addRow}
              onPress={() => { setOpen(false); router.push('/onboarding/pagina5_eleccion_especie'); }}
            >
              <Ionicons name="add-circle-outline" size={22} color={colors.brandPrimary} />
              <Text style={styles.addText}>Agregar compañero de vida</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
  },
  kicker: { ...typography.overline, letterSpacing: 1.5 },
  nombre: { ...typography.h2, color: colors.textPrimary },
  meta: { ...typography.caption, color: colors.textSecondary },
  switchBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surfaceTertiary,
    alignItems: 'center', justifyContent: 'center',
  },
  backdrop: { flex: 1, backgroundColor: 'rgba(17,24,39,0.4)', justifyContent: 'center', padding: spacing.lg },
  sheet: { backgroundColor: colors.surfacePrimary, borderRadius: 20, padding: spacing.lg, gap: spacing.sm },
  sheetTitle: { ...typography.h3, color: colors.textPrimary, marginBottom: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: 14, borderWidth: 1.5, borderColor: colors.borderSubtle },
  rowSel: { borderColor: colors.brandPrimary, backgroundColor: colors.module.animal.bg },
  rowName: { ...typography.h4, color: colors.textPrimary },
  rowMeta: { ...typography.caption, color: colors.textSecondary, textTransform: 'capitalize' },
  addRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, justifyContent: 'center' },
  addText: { ...typography.body, fontWeight: '700', color: colors.brandPrimary },
});
