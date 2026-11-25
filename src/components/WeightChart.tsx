/**
 * PranaVet · WeightChart
 * Curva de peso a lo largo de la vida (react-native-svg).
 * Responsive: mide el ancho disponible con onLayout.
 */

import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { colors, typography } from '../theme/colors';
import { formatFechaCorta } from '../utils/fechas';

type Punto = { fecha: string; peso_kg: number };

type Props = { data: Punto[]; color?: string; height?: number };

const PAD = { top: 16, right: 16, bottom: 28, left: 40 };

export function WeightChart({ data, color = colors.module.fisico.accent, height = 200 }: Props) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  if (data.length === 0) {
    return (
      <View style={[styles.empty, { height }]}>
        <Text style={styles.emptyText}>Registra el primer peso para iniciar la curva.</Text>
      </View>
    );
  }

  const pesos = data.map((d) => d.peso_kg);
  const minP = Math.min(...pesos);
  const maxP = Math.max(...pesos);
  const margen = Math.max((maxP - minP) * 0.2, 0.5);
  const yMin = Math.max(0, minP - margen);
  const yMax = maxP + margen;

  const innerW = Math.max(width - PAD.left - PAD.right, 1);
  const innerH = height - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (data.length === 1 ? innerW / 2 : (i / (data.length - 1)) * innerW);
  const y = (p: number) => PAD.top + innerH - ((p - yMin) / (yMax - yMin)) * innerH;

  const linea = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(d.peso_kg)}`).join(' ');
  const area = `${linea} L${x(data.length - 1)},${PAD.top + innerH} L${x(0)},${PAD.top + innerH} Z`;
  const ticks = [yMin, (yMin + yMax) / 2, yMax];
  // Mostrar como máximo ~5 etiquetas de fecha para que no se encimen.
  const paso = Math.ceil(data.length / 5);

  return (
    <View onLayout={onLayout} style={{ height }}>
      {width > 0 && (
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity={0.25} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          {ticks.map((t, i) => (
            <React.Fragment key={i}>
              <Line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} stroke={colors.borderDefault} strokeDasharray="4 4" />
              <SvgText x={PAD.left - 6} y={y(t) + 4} fontSize={10} fill={colors.textMuted} textAnchor="end">
                {t.toFixed(1)}
              </SvgText>
            </React.Fragment>
          ))}
          {data.length > 1 && <Path d={area} fill="url(#area)" />}
          {data.length > 1 && <Path d={linea} stroke={color} strokeWidth={2.5} fill="none" strokeLinejoin="round" />}
          {data.map((d, i) => (
            <React.Fragment key={d.fecha + i}>
              <Circle cx={x(i)} cy={y(d.peso_kg)} r={i === data.length - 1 ? 5 : 3.5} fill="#FFF" stroke={color} strokeWidth={2} />
              {(i % paso === 0 || i === data.length - 1) && (
                <SvgText x={x(i)} y={height - 8} fontSize={10} fill={colors.textMuted} textAnchor="middle">
                  {formatFechaCorta(d.fecha)}
                </SvgText>
              )}
            </React.Fragment>
          ))}
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
  },
  emptyText: { ...typography.bodySmall, color: colors.textMuted, textAlign: 'center', paddingHorizontal: 24 },
});
