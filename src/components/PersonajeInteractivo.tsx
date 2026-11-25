/**
 * PranaVet · PersonajeInteractivo
 * Imagen estática del personaje (canino o felino) usando el PNG completo.
 * Recibe la imagen como prop para evitar problemas de resolución de assets.
 */

import React from 'react';
import { Image, StyleSheet, View, ImageSourcePropType } from 'react-native';

interface PersonajeInteractivoProps {
  /** Fuente de la imagen PNG. */
  source: ImageSourcePropType;
  /** Tamaño base de la imagen (px). */
  size?: number;
}

export function PersonajeInteractivo({ source, size = 200 }: PersonajeInteractivoProps) {
  return (
    <View style={[styles.contenedor, { width: size, height: size }]}>
      <Image
        source={source}
        style={styles.imagen}
        resizeMode="contain"
        accessibilityLabel="Personaje PranaVet"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagen: {
    width: '100%',
    height: '100%',
    borderRadius: 9999,
  },
});
