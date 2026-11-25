/**
 * PranaVet · DateField
 * Calendario propio en JavaScript, desplegable dentro del formulario.
 * No usa el selector nativo: funciona igual en iOS y Android, dentro de Expo Go
 * y dentro de otras hojas modales (el nativo fallaba al confirmar la fecha).
 * Guarda/recibe fechas ISO 'YYYY-MM-DD'.
 */

import React, { useState } from 'react';
import { LayoutAnimation, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/colors';
import { formatFecha, fromISODate, toISODate } from '../utils/fechas';

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

type Props = {
  label: string;
  value: string | null;
  onChange: (iso: string | null) => void;
  placeholder?: string;
  maximumDate?: Date;
  minimumDate?: Date;
  helper?: string;
  allowClear?: boolean;
};

export function DateField({
  label,
  value,
  onChange,
  placeholder = 'Seleccionar fecha',
  maximumDate = new Date(),
  minimumDate = new Date(1995, 0, 1),
  helper,
  allowClear = true,
}: Props) {
  const inicial = fromISODate(value) ?? maximumDate;
  const [open, setOpen] = useState(false);
  const [mes, setMes] = useState(inicial.getMonth());
  const [anio, setAnio] = useState(inicial.getFullYear());
  const [pickYear, setPickYear] = useState(false);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (!open) {
      const d = fromISODate(value) ?? maximumDate;
      setMes(d.getMonth());
      setAnio(d.getFullYear());
      setPickYear(false);
    }
    setOpen((v) => !v);
  };

  const max = new Date(maximumDate.getFullYear(), maximumDate.getMonth(), maximumDate.getDate());
  const min = new Date(minimumDate.getFullYear(), minimumDate.getMonth(), minimumDate.getDate());

  const mover = (delta: number) => {
    let m = mes + delta;
    let a = anio;
    if (m < 0) { m = 11; a -= 1; }
    if (m > 11) { m = 0; a += 1; }
    if (new Date(a, m + 1, 0) < min || new Date(a, m, 1) > max) return;
    setMes(m);
    setAnio(a);
  };

  const elegir = (dia: number) => {
    onChange(toISODate(new Date(anio, mes, dia)));
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen(false);
  };

  // Celdas del mes (lunes primero)
  const primero = (new Date(anio, mes, 1).getDay() + 6) % 7;
  const totalDias = new Date(anio, mes + 1, 0).getDate();
  const celdas: (number | null)[] = [...Array(primero).fill(null), ...Array.from({ length: totalDias }, (_, i) => i + 1)];
  while (celdas.length % 7) celdas.push(null);

  const sel = fromISODate(value);
  const anios: number[] = [];
  for (let a = max.getFullYear(); a >= min.getFullYear(); a--) anios.push(a);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        style={[styles.field, open && styles.fieldOpen]}
        onPress={toggle}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value ? formatFecha(value) : placeholder}`}
      >
        <Ionicons name="calendar-outline" size={18} color={value ? colors.brandPrimary : colors.textMuted} />
        <Text style={[styles.value, !value && styles.placeholder]}>{value ? formatFecha(value) : placeholder}</Text>
        {value && allowClear && !open ? (
          <Pressable hitSlop={10} onPress={() => onChange(null)} accessibilityLabel="Borrar fecha">
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        ) : (
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.textMuted} />
        )}
      </Pressable>
      {helper && !open ? <Text style={styles.helper}>{helper}</Text> : null}

      {open ? (
        <View style={styles.cal}>
          <View style={styles.calHead}>
            <Pressable hitSlop={10} onPress={() => mover(-1)} style={styles.arrow}>
              <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
            </Pressable>
            <Pressable onPress={() => setPickYear((v) => !v)} style={styles.titleBtn}>
              <Text style={styles.calTitle}>{MESES[mes]} {anio}</Text>
              <Ionicons name={pickYear ? 'chevron-up' : 'chevron-down'} size={14} color={colors.brandPrimary} />
            </Pressable>
            <Pressable hitSlop={10} onPress={() => mover(1)} style={styles.arrow}>
              <Ionicons name="chevron-forward" size={20} color={colors.textPrimary} />
            </Pressable>
          </View>

          {pickYear ? (
            <View style={{ gap: spacing.sm }}>
              <View style={styles.monthGrid}>
                {MESES.map((m, i) => (
                  <Pressable key={m} onPress={() => setMes(i)} style={[styles.monthCell, i === mes && styles.on]}>
                    <Text style={[styles.monthText, i === mes && styles.onText]}>{m.slice(0, 3)}</Text>
                  </Pressable>
                ))}
              </View>
              <ScrollView style={{ maxHeight: 150 }} nestedScrollEnabled>
                <View style={styles.monthGrid}>
                  {anios.map((a) => (
                    <Pressable key={a} onPress={() => setAnio(a)} style={[styles.monthCell, a === anio && styles.on]}>
                      <Text style={[styles.monthText, a === anio && styles.onText]}>{a}</Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
              <Pressable onPress={() => setPickYear(false)} style={styles.okBtn}>
                <Text style={styles.okText}>Ver días</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <View style={styles.row}>
                {DIAS.map((d, i) => <Text key={i} style={styles.dow}>{d}</Text>)}
              </View>
              <View style={styles.days}>
                {celdas.map((dia, i) => {
                  if (!dia) return <View key={i} style={styles.day} />;
                  const fecha = new Date(anio, mes, dia);
                  const disabled = fecha > max || fecha < min;
                  const isSel = !!sel && sel.getTime() === fecha.getTime();
                  return (
                    <Pressable key={i} disabled={disabled} onPress={() => elegir(dia)} style={styles.day}>
                      <View style={[styles.dayInner, isSel && styles.on]}>
                        <Text style={[styles.dayText, disabled && { color: colors.borderStrong }, isSel && styles.onText]}>{dia}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  label: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: '600' },
  field: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.surfacePrimary, borderWidth: 1.5, borderColor: colors.borderDefault,
    borderRadius: 12, paddingHorizontal: spacing.md, height: 52,
  },
  fieldOpen: { borderColor: colors.brandPrimary },
  value: { ...typography.bodyLg, color: colors.textPrimary, flex: 1 },
  placeholder: { color: colors.textMuted },
  helper: { ...typography.caption, color: colors.textMuted },
  cal: {
    backgroundColor: colors.surfacePrimary, borderRadius: 14, borderWidth: 1, borderColor: colors.borderDefault,
    padding: spacing.md, gap: spacing.sm,
  },
  calHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceTertiary },
  titleBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: spacing.sm, paddingVertical: 6 },
  calTitle: { ...typography.h4, color: colors.textPrimary },
  row: { flexDirection: 'row' },
  dow: { flex: 1, textAlign: 'center', ...typography.caption, color: colors.textMuted, fontWeight: '700' },
  days: { flexDirection: 'row', flexWrap: 'wrap' },
  day: { width: `${100 / 7}%`, aspectRatio: 1, padding: 2 },
  dayInner: { flex: 1, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  dayText: { ...typography.body, color: colors.textPrimary },
  on: { backgroundColor: colors.brandPrimary },
  onText: { color: '#FFF', fontWeight: '700' },
  monthGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  monthCell: { width: '23%', paddingVertical: 9, borderRadius: 10, alignItems: 'center', backgroundColor: colors.surfaceTertiary },
  monthText: { ...typography.bodySmall, fontWeight: '600', color: colors.textPrimary },
  okBtn: { alignSelf: 'center', paddingHorizontal: spacing.lg, paddingVertical: 8 },
  okText: { ...typography.body, fontWeight: '700', color: colors.brandPrimary },
});
