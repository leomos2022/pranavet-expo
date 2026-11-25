/**
 * PranaVet · ModuleGrid
 * Menú de secciones con todas las opciones visibles desde el inicio
 * (grid 2×N en lugar de pestañas deslizables).
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/colors';

export type GridItem<T extends string> = { key: T; label: string; icon: keyof typeof Ionicons.glyphMap; badge?: string };

export function ModuleGrid<T extends string>({ items, value, onChange, color }: {
  items: GridItem<T>[]; value: T; onChange: (k: T) => void; color: string;
}) {
  return (
    <View style={styles.grid}>
      {items.map((it) => {
        const active = it.key === value;
        return (
          <Pressable
            key={it.key}
            onPress={() => onChange(it.key)}
            style={[styles.cell, active ? { backgroundColor: color, borderColor: color } : null]}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <Ionicons name={it.icon} size={20} color={active ? '#FFF' : color} />
            <Text style={[styles.label, active && { color: '#FFF' }]} numberOfLines={2}>{it.label}</Text>
            {it.badge ? (
              <View style={[styles.badge, { backgroundColor: active ? '#FFFFFF33' : color + '18' }]}>
                <Text style={[styles.badgeText, { color: active ? '#FFF' : color }]}>{it.badge}</Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, paddingHorizontal: spacing.lg },
  cell: {
    width: '48.5%', flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingVertical: 12, paddingHorizontal: spacing.md, borderRadius: 14,
    backgroundColor: colors.surfacePrimary, borderWidth: 1.5, borderColor: colors.borderDefault,
  },
  label: { ...typography.bodySmall, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  badge: { borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1 },
  badgeText: { ...typography.caption, fontWeight: '700' },
});
