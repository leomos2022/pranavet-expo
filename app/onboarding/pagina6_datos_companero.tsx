/**
 * PranaVet · Onboarding Página 6 — Perfil del compañero de vida
 * Campos (documento de Ángela): nombre, sexo, fecha de nacimiento, especie,
 * raza, estado reproductivo y la razón del nombre. El peso se pide para
 * calcular la etapa de vida (canino: depende del tamaño).
 */

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../src/components/BackButton';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { EspecieIcon } from '../../src/components/EspecieIcon';
import { RazaPicker } from '../../src/components/RazaPicker';
import { DateField } from '../../src/components/DateField';
import { Field, PrimaryButton } from '../../src/components/ui';
import { getDraft, updateDraft } from '../../src/store/onboardingDraft';
import type { EstadoReproductivo, Sexo } from '../../src/store/types';
import { formatEdad } from '../../src/utils/fechas';

function Choice<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: { value: T; label: string; icon: keyof typeof Ionicons.glyphMap }[];
  value: T | null;
  onChange: (v: T) => void;
}) {
  return (
    <View style={{ gap: spacing.xs }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.choiceRow}>
        {options.map((o) => {
          const active = value === o.value;
          return (
            <Pressable key={o.value} style={[styles.choice, active && styles.choiceActive]} onPress={() => onChange(o.value)}>
              <Ionicons name={o.icon} size={16} color={active ? '#FFF' : colors.textSecondary} />
              <Text style={[styles.choiceText, active && { color: '#FFF' }]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function Pagina6DatosCompanero() {
  const d = getDraft();
  const especie = d.especie;
  const [nombre, setNombre] = useState(d.nombre);
  const [raza, setRaza] = useState(d.raza);
  const [sexo, setSexo] = useState<Sexo | null>(d.sexo);
  const [fecha, setFecha] = useState<string | null>(d.fechaNacimiento);
  const [estado, setEstado] = useState<EstadoReproductivo | null>(d.estadoReproductivo);
  const [peso, setPeso] = useState(d.pesoKg);
  const [razon, setRazon] = useState(d.razonNombre);

  const valido = nombre.trim().length > 0 && !!fecha;

  const continuar = () => {
    updateDraft({
      nombre: nombre.trim(), raza: raza.trim(), sexo, fechaNacimiento: fecha,
      estadoReproductivo: estado, pesoKg: peso, razonNombre: razon.trim(),
    });
    router.push('/onboarding/pagina7_datos_medicos');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}><BackButton /></View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <EspecieIcon especie={especie} size="sm" />
            <View style={{ flex: 1 }}>
              <Text style={styles.kicker}>PERFIL DEL COMPAÑERO DE VIDA</Text>
              <Text style={styles.title}>Cuéntanos quién es</Text>
            </View>
          </View>

          <Field label="Nombre *" placeholder="¿Cómo se llama?" value={nombre} onChangeText={setNombre} autoCapitalize="words" />

          <RazaPicker
            especie={especie}
            value={raza}
            onChange={setRaza}
            label="Raza"
            placeholder={especie === 'canino' ? 'Ej: Labrador, Criollo…' : 'Ej: Persa, Siamés, Criollo…'}
          />

          <Choice
            label="Sexo"
            value={sexo}
            onChange={setSexo}
            options={[
              { value: 'macho', label: 'Macho', icon: 'male' },
              { value: 'hembra', label: 'Hembra', icon: 'female' },
            ]}
          />

          <DateField
            label="Fecha de nacimiento (aproximada) *"
            value={fecha}
            onChange={setFecha}
            placeholder="Seleccionar en el calendario"
            minimumDate={new Date(1995, 0, 1)}
            helper={fecha ? `Edad: ${formatEdad(fecha)}. A partir de esta se genera la etapa de vida.` : 'Si no la conoces con exactitud, elige una fecha aproximada.'}
          />

          <Field
            label="Peso actual (kg)"
            placeholder="Ej: 12,5"
            keyboardType="decimal-pad"
            value={peso}
            onChangeText={setPeso}
          />

          <Choice
            label="Estado reproductivo"
            value={estado}
            onChange={setEstado}
            options={[
              { value: 'entero', label: 'Entero', icon: 'ellipse-outline' },
              { value: 'esterilizado', label: 'Esterilizado', icon: 'checkmark-circle-outline' },
            ]}
          />

          <Field
            label="¿Cuál es la razón por la cual escogiste el nombre?"
            placeholder="Opcional"
            value={razon}
            onChangeText={setRazon}
            multiline
          />

          <PrimaryButton title="Continuar" onPress={continuar} disabled={!valido} />
          {!valido ? <Text style={styles.hint}>Nombre y fecha de nacimiento son obligatorios.</Text> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.huge },
  hero: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  kicker: { ...typography.overline, color: colors.brandPrimary },
  title: { ...typography.h1, color: colors.textPrimary },
  label: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: '600' },
  choiceRow: { flexDirection: 'row', gap: spacing.sm },
  choice: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    paddingVertical: 14, borderRadius: 12, borderWidth: 1.5, borderColor: colors.borderDefault,
    backgroundColor: colors.surfacePrimary,
  },
  choiceActive: { backgroundColor: colors.brandPrimary, borderColor: colors.brandPrimary },
  choiceText: { ...typography.body, fontWeight: '600', color: colors.textSecondary },
  hint: { ...typography.caption, color: colors.textMuted, textAlign: 'center' },
});
