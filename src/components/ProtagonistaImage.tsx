/**
 * PranaVet · ProtagonistaImage
 * Componente reutilizable para mostrar a los protagonistas visuales:
 *   - Canino (marrón chocolate) — acompaña flujos de canino
 *   - Felino (rojo intenso)     — acompaña flujos de felino
 *   - Ambos (duo)               — splash, login, éxito, onboarding inicial
 *
 * Estilo Duolingo: el protagonista es el "anfitrión" visual de cada pantalla.
 * Diseño discreto, sin recargar: tamaño controlado, posicionamiento opcional.
 *
 * NOTA DE TERMINOLOGÍA: "canino" y "felino" son los protagonistas visuales
 * de la app (ilustraciones). El concepto del animal del tutor en la app es
 * "su compañero de vida". No usar "mascota" ni "perro/gato" en UI.
 */

import React from 'react';
import { Image, ImageStyle, StyleProp, StyleSheet, View } from 'react-native';

const CANINO = require('../../assets/images/canino.png');
const FELINO = require('../../assets/images/felino.png');

export type Protagonista = 'canino' | 'felino' | 'duo';

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_MAP: Record<Size, number> = {
  xs: 56,
  sm: 88,
  md: 128,
  lg: 180,
  xl: 240,
};

type ProtagonistaImageProps = {
  /** Qué protagonista mostrar. */
  protagonista?: Protagonista;
  /** Tamaño preestablecido. */
  size?: Size;
  /** O ancho explícito en px (sobrescribe `size`). */
  width?: number;
  style?: StyleProp<ImageStyle>;
  /** Posicionamiento flotante (esquina inferior). */
  floating?: boolean;
};

export function ProtagonistaImage({
  protagonista = 'duo',
  size = 'md',
  width,
  style,
  floating = false,
}: ProtagonistaImageProps) {
  const targetWidth = width ?? SIZE_MAP[size];

  // duo: mostrar canino + felino lado a lado
  if (protagonista === 'duo') {
    const each = Math.round(targetWidth * 0.62);
    return (
      <View style={[styles.duoWrap, floating && styles.duoFloating, style]}>
        <Image
          source={CANINO}
          style={{ width: each, height: each, resizeMode: 'contain' }}
          accessibilityLabel="Canino PranaVet"
        />
        <Image
          source={FELINO}
          style={{ width: each, height: each, resizeMode: 'contain', marginLeft: -Math.round(each * 0.12) }}
          accessibilityLabel="Felino PranaVet"
        />
      </View>
    );
  }

  const source = protagonista === 'canino' ? CANINO : FELINO;
  const height = Math.round(targetWidth * (protagonista === 'canino' ? 0.97 : 0.69));
  return (
    <Image
      source={source}
      style={[
        { width: targetWidth, height, resizeMode: 'contain' },
        style,
      ]}
      accessibilityLabel={protagonista === 'canino' ? 'Canino PranaVet' : 'Felino PranaVet'}
    />
  );
}

const styles = StyleSheet.create({
  duoWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  duoFloating: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    opacity: 0.9,
  },
});
