/**
 * PranaVet · InfoCallout
 * Cuadro destacado para introducir contexto (estilo "Ángela dice").
 */

import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

type Tone = 'info' | 'warning' | 'success';

type IconName = keyof typeof Ionicons.glyphMap;

type Props = {
  text: string;
  tone?: Tone;
  icon?: IconName;
  style?: ViewStyle;
};

const toneColors: Record<Tone, { bg: string; fg: string; icon: IconName }> = {
  info: { bg: colors.infoBg, fg: colors.infoInk, icon: 'information-circle' },
  warning: { bg: colors.warningBg, fg: colors.warningInk, icon: 'alert-circle' },
  success: { bg: colors.successBg, fg: colors.successInk, icon: 'leaf' },
};

export function InfoCallout({ text, tone = 'info', icon, style }: Props) {
  const c = toneColors[tone];
  return (
    <View style={[styles.base, { backgroundColor: c.bg }, style]}>
      <Ionicons name={icon || c.icon} size={20} color={c.fg} style={styles.icon} />
      <Text style={[styles.text, { color: c.fg }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  icon: {
    marginTop: 2,
  },
  text: {
    ...typography.bodySmall,
    flex: 1,
    lineHeight: 22,
  },
});
