/**
 * PranaVet · Badge / Pill
 * Para mostrar etiquetas pequeñas: especie, factor de riesgo, código de vacuna.
 */

import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

type Tone = 'primary' | 'accent' | 'neutral' | 'success' | 'warning' | 'error' | 'canino' | 'felino';

type PillProps = {
  label: string;
  tone?: Tone;
  style?: ViewStyle;
};

const toneColors: Record<Tone, { bg: string; fg: string }> = {
  primary: { bg: colors.brandPrimary, fg: colors.textInverse },
  accent: { bg: colors.accent, fg: colors.textInverse },
  neutral: { bg: colors.surfaceTertiary, fg: colors.textSecondary },
  success: { bg: colors.successBg, fg: colors.successInk },
  warning: { bg: colors.warningBg, fg: colors.warningInk },
  error: { bg: colors.errorBg, fg: colors.errorInk },
  canino: { bg: colors.module.animal.bg, fg: colors.module.animal.accent },
  felino: { bg: colors.module.animal.bg, fg: colors.module.animal.accent },
};

export function Pill({ label, tone = 'neutral', style }: PillProps) {
  const c = toneColors[tone];
  return (
    <View style={[styles.base, { backgroundColor: c.bg }, style]}>
      <Text style={[styles.text, { color: c.fg }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
