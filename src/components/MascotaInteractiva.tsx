/**
 * PranaVet · MascotaInteractiva
 * Imagen del canino estática. La animación por partes (ojos, lengua, orejas, cola)
 * se agregará cuando haya SVG con capas o múltiples PNGs desmontados.
 */

import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const CANINO = require('../../assets/images/canino.png');

type Props = {
  /** Tamaño base de la imagen (px). */
  size?: number;
};

export function MascotaInteractiva({ size = 200 }: Props) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image
        source={CANINO}
        style={[
          styles.image,
          { width: size, height: size },
        ]}
        resizeMode="contain"
        accessibilityLabel="Canino PranaVet"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    borderRadius: 9999,
  },
});
