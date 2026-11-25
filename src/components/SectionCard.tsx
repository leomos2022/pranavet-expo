/**
 * PranaVet · Card contenedora reutilizable
 * Estilo: superficies blancas, bordes redondeados, sombra suave.
 * Soporta variantes por MÓDULO (border-left del accent del módulo),
 * alineado al Design System v5.0.
 */

import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { colors, radius, spacing, ModuleKey, moduleAccent } from '../theme/colors';

type Variant = 'default' | 'accent' | 'highlight' | 'warning' | 'info' | 'success' | 'error';

type SectionCardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: Variant;
  /** Módulo: pinta el borde izquierdo con el accent del módulo. */
  module?: ModuleKey;
  padding?: keyof typeof spacing;
};

export function SectionCard({
  children,
  style,
  variant = 'default',
  module,
  padding = 'lg',
}: SectionCardProps) {
  const variantStyle =
    variant === 'accent'
      ? styles.accent
      : variant === 'highlight'
      ? styles.highlight
      : variant === 'warning'
      ? styles.warning
      : variant === 'info'
      ? styles.info
      : variant === 'success'
      ? styles.success
      : variant === 'error'
      ? styles.error
      : styles.default;

  const moduleStyle = module
    ? { borderLeftWidth: 3, borderLeftColor: moduleAccent(module) }
    : null;

  return (
    <View style={[styles.base, variantStyle, moduleStyle, { padding: spacing[padding] }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surfacePrimary,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  default: {
    backgroundColor: colors.surfacePrimary,
  },
  accent: {
    backgroundColor: colors.surfaceSecondary,
  },
  highlight: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimaryActive,
  },
  warning: {
    backgroundColor: colors.warningBg,
    borderColor: colors.warning,
  },
  info: {
    backgroundColor: colors.infoBg,
    borderColor: colors.info,
  },
  success: {
    backgroundColor: colors.successBg,
    borderColor: colors.success,
  },
  error: {
    backgroundColor: colors.errorBg,
    borderColor: colors.error,
  },
});
