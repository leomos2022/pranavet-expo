/**
 * PranaVet · MarcaPranaVet
 * Componente reutilizable para renderizar la palabra "PRANAVET" como texto de marca
 * con tipografía geométrica redondeada (Fredoka). Funciona en Expo/React Native y Web.
 *
 * Uso:
 *   <MarcaPranaVet color="#8E0D3C" fontSize={28} fontFamily="Fredoka_700" />
 *
 * Si no se pasa fontFamily, usa "Fredoka_700" con fallback a fuentes del sistema redondeadas.
 */

import React from 'react';
import { Text, StyleSheet, TextStyle, Platform } from 'react-native';

interface MarcaPranaVetProps {
  color?: string;
  fontSize?: number;
  style?: TextStyle;
  fontFamily?: string;
}

export function MarcaPranaVet({
  color = '#8E0D3C',
  fontSize = 28,
  style,
  fontFamily = Platform.select({
    ios: 'Fredoka_700Bold',
    android: 'Fredoka_700Bold',
    default: 'Fredoka_700Bold, Fredoka, Nunito, system-ui, sans-serif',
  }),
}: MarcaPranaVetProps) {
  return (
    <Text
      accessibilityRole="text"
      style={[
        styles.wordmark,
        {
          color,
          fontSize,
          lineHeight: Math.round(fontSize * 1.15),
          letterSpacing: Math.round(fontSize * 0.12),
          fontFamily,
        },
        style,
      ]}
    >
      PRANAVET
    </Text>
  );
}

const styles = StyleSheet.create({
  wordmark: {
    fontWeight: '800',
    textTransform: 'uppercase',
    includeFontPadding: false,
    textAlign: 'center',
  },
});
