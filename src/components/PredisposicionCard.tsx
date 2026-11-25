/**
 * PranaVet · PredisposicionCard
 * --------------------------------
 * Muestra una predisposición racial con:
 *   - Nombre de la enfermedad
 *   - Probabilidad (Alta / Media / Baja) con color semántico
 *   - Nivel de evidencia
 *   - Notas / síntomas
 *   - Factor de riesgo
 *   - Factor protector (si existe)
 *   - Riesgo potencial
 *
 * Usa la estructura real de la tabla `predisposiciones` de Supabase.
 */

import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/colors';
import { Pill } from './Pill';
import { type Predisposicion, colorProbabilidad, labelEvidencia } from '../lib/predisposiciones';

type Props = {
  item: Predisposicion;
  /** Si aplica_a_todas (raza_id = null): mostrar etiqueta "Todas las razas" */
  esGeneral?: boolean;
};

export function PredisposicionCard({ item, esGeneral = false }: Props) {
  const [expandida, setExpandida] = useState(false);
  const tone = colorProbabilidad(item.probabilidad);

  return (
    <Pressable
      style={styles.card}
      onPress={() => setExpandida((v) => !v)}
      accessibilityRole="button"
      accessibilityLabel={`Ver detalles de ${item.enfermedad}`}
    >
      {/* Cabecera */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.enfermedad} numberOfLines={expandida ? undefined : 2}>
            {item.enfermedad}
          </Text>
          {esGeneral && (
            <Text style={styles.generalTag}>Todas las razas</Text>
          )}
        </View>
        <View style={styles.badges}>
          {item.probabilidad ? (
            <Pill label={item.probabilidad} tone={tone} />
          ) : null}
          <Ionicons
            name={expandida ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={colors.textMuted}
          />
        </View>
      </View>

      {/* Evidencia siempre visible */}
      {item.nivel_evidencia ? (
        <Text style={styles.evidencia}>{labelEvidencia(item.nivel_evidencia)}</Text>
      ) : null}

      {/* Detalle expandible */}
      {expandida && (
        <View style={styles.detail}>
          {item.notas ? (
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Síntomas / Notas</Text>
              <Text style={styles.rowValue}>{item.notas}</Text>
            </View>
          ) : null}

          {item.factor_riesgo ? (
            <View style={[styles.row, styles.rowWarning]}>
              <Text style={[styles.rowLabel, { color: colors.warningInk }]}>
                Factor de riesgo
              </Text>
              <Text style={[styles.rowValue, { color: colors.warningInk }]}>
                {item.factor_riesgo}
              </Text>
            </View>
          ) : null}

          {item.factor_protector ? (
            <View style={[styles.row, styles.rowSuccess]}>
              <Text style={[styles.rowLabel, { color: colors.successInk }]}>
                Factor protector
              </Text>
              <Text style={[styles.rowValue, { color: colors.successInk }]}>
                {item.factor_protector}
              </Text>
            </View>
          ) : null}

          {item.riesgo_potencial_de ? (
            <View style={[styles.row, styles.rowError]}>
              <Text style={[styles.rowLabel, { color: colors.errorInk }]}>
                Riesgo potencial de
              </Text>
              <Text style={[styles.rowValue, { color: colors.errorInk }]}>
                {item.riesgo_potencial_de}
              </Text>
            </View>
          ) : null}

          {item.n_articulos ? (
            <Text style={styles.articulos}>
              Basado en {item.n_articulos} artículo{item.n_articulos !== 1 ? 's' : ''} científicos
            </Text>
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfacePrimary,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderDefault,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  headerLeft: { flex: 1 },
  enfermedad: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  generalTag: {
    ...typography.caption,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginTop: 2,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  evidencia: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  detail: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  row: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: 8,
    padding: spacing.sm,
  },
  rowWarning: { backgroundColor: colors.warningBg },
  rowSuccess: { backgroundColor: colors.successBg },
  rowError:   { backgroundColor: colors.errorBg },
  rowLabel: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  rowValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  articulos: {
    ...typography.caption,
    color: colors.textMuted,
    fontStyle: 'italic',
    textAlign: 'right',
    marginTop: spacing.xs,
  },
});
