/**
 * PranaVet · EspecieIcon
 * --------------------------------
 * Reemplaza ProtagonistaImage mientras no hay imágenes reales.
 * Renderiza un círculo con gradiente de color de módulo + ícono Ionicons.
 * Se puede usar en cualquier pantalla sin depender de assets PNG.
 *
 * Uso:
 *   <EspecieIcon especie="canino" size="lg" />
 *   <EspecieIcon especie="felino" size="sm" />
 *   <EspecieIcon especie="duo" size="md" />
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

type Especie = 'canino' | 'felino' | 'duo';
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_MAP: Record<Size, number> = {
  xs: 32,
  sm: 48,
  md: 72,
  lg: 96,
  xl: 120,
};

const ICON_RATIO = 0.5;

const ESPECIE_CONFIG = {
  canino: {
    icon: 'paw' as const,
    bg: '#8E0D3C',
    fg: '#FFFFFF',
  },
  felino: {
    icon: 'paw' as const,
    bg: '#1D1842',
    fg: '#FFFFFF',
  },
  duo: {
    icon: 'paw' as const,
    bg: '#8E0D3C',
    fg: '#FFFFFF',
  },
};

type Props = {
  especie?: Especie;
  size?: Size;
  /** Ancho explícito en px (sobrescribe size) */
  width?: number;
  style?: StyleProp<ViewStyle>;
};

export function EspecieIcon({ especie = 'duo', size = 'md', width, style }: Props) {
  const dim = width ?? SIZE_MAP[size];
  const iconSize = Math.round(dim * ICON_RATIO);

  if (especie === 'duo') {
    const each = Math.round(dim * 0.72);
    const iconEach = Math.round(each * ICON_RATIO);
    return (
      <View style={[styles.duoWrap, style]}>
        <View style={[styles.circle, { width: each, height: each, borderRadius: each / 2, backgroundColor: ESPECIE_CONFIG.canino.bg }]}>
          <Ionicons name="paw" size={iconEach} color={ESPECIE_CONFIG.canino.fg} />
        </View>
        <View style={[styles.circle, styles.duoSecond, { width: each, height: each, borderRadius: each / 2, backgroundColor: ESPECIE_CONFIG.felino.bg }]}>
          <Ionicons name="paw" size={iconEach} color={ESPECIE_CONFIG.felino.fg} />
        </View>
      </View>
    );
  }

  const cfg = ESPECIE_CONFIG[especie];
  return (
    <View style={[
      styles.circle,
      { width: dim, height: dim, borderRadius: dim / 2, backgroundColor: cfg.bg },
      style,
    ]}>
      <Ionicons name={cfg.icon} size={iconSize} color={cfg.fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  duoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duoSecond: {
    marginLeft: -8,
  },
});
