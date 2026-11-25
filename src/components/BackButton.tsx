/**
 * PranaVet · BackButton — regresar a la pantalla anterior del onboarding.
 */

import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/colors';

export function BackButton({ color = colors.textPrimary }: { color?: string }) {
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/onboarding/pagina1_inicio'));
  return (
    <Pressable onPress={volver} hitSlop={12} style={styles.btn} accessibilityRole="button" accessibilityLabel="Regresar">
      <Ionicons name="chevron-back" size={22} color={color} />
      <Text style={[styles.text, { color }]}>Atrás</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingVertical: spacing.xs, marginLeft: -6 },
  text: { ...typography.body, fontWeight: '600' },
});
