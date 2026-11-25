/**
 * PranaVet · Onboarding Página 4 — Perfil tutor
 * ============================================
 * Ángela: "Pantalla 'Perfil tutor' como está actualmente."
 * Captura: ciudad, email, teléfono (todos opcionales salvo email).
 *
 * MEJORAS v2 (ingeniería senior):
 *  - KeyboardAvoidingView: el teclado no tapa NINGÚN input.
 *  - El campo activo queda siempre visible encima del teclado.
 *  - Inputs con altura fija, returnKeyType y foco automático al siguiente.
 *  - El CTA "Continuar" permanece accesible también con teclado abierto.
 *
 * TERMINOLOGÍA: "tutor" (no "dueño"/"propietario").
 */

import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../src/components/BackButton';
import { colors, spacing, typography } from '../../src/theme/colors';
import { PranaButton } from '../../src/components/PranaButton';
import { SectionHeader } from '../../src/components/SectionHeader';
import { PRANAVET_TEXTOS } from '../../src/data/PranaVet_Textos';
import { getDraft, updateDraft } from '../../src/store/onboardingDraft';

const T = PRANAVET_TEXTOS.onboarding.pagina_4_perfil_tutor;

export default function Pagina4PerfilTutor() {
  const [email, setEmail] = useState(getDraft().tutorEmail);
  const [ciudad, setCiudad] = useState(getDraft().tutorCiudad);
  const [telefono, setTelefono] = useState(getDraft().tutorTelefono);

  // Refs para avanzar el foco con la tecla "next"
  const emailRef = useRef<React.ElementRef<typeof TextInput>>(null);
  const ciudadRef = useRef<React.ElementRef<typeof TextInput>>(null);
  const telefonoRef = useRef<React.ElementRef<typeof TextInput>>(null);

  const continuar = () => {
    updateDraft({ tutorEmail: email.trim(), tutorCiudad: ciudad.trim(), tutorTelefono: telefono.trim() });
    router.push('/onboarding/pagina5_eleccion_especie');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}><BackButton /></View>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <SectionHeader
              kicker="Perfil del tutor"
              title="Cuéntanos sobre ti"
              subtitle="Estos datos nos ayudan a personalizar las recomendaciones de salud para tu compañero de vida."
            />
          </View>

          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label}>Correo electrónico</Text>
                <TextInput
                  ref={emailRef}
                  style={styles.input}
                  placeholder="tucorreo@ejemplo.com"
                  placeholderTextColor={colors.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => ciudadRef.current?.focus()}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Ciudad</Text>
                <TextInput
                  ref={ciudadRef}
                  style={styles.input}
                  placeholder="Bogotá, Cali, Medellín…"
                  placeholderTextColor={colors.textMuted}
                  value={ciudad}
                  onChangeText={setCiudad}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => telefonoRef.current?.focus()}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Teléfono</Text>
                <TextInput
                  ref={telefonoRef}
                  style={styles.input}
                  placeholder="+57 300 000 0000"
                  placeholderTextColor={colors.textMuted}
                  value={telefono}
                  onChangeText={setTelefono}
                  keyboardType="phone-pad"
                  returnKeyType="done"
                  onSubmitEditing={Keyboard.dismiss}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>

          <View style={styles.ctaWrap}>
            <PranaButton title="Continuar" onPress={continuar} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    paddingBottom: spacing.xxl + 60,
  },
  header: { marginBottom: spacing.xxl },
  form: { gap: spacing.lg, flexGrow: 1 },
  field: { gap: spacing.sm },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.surfacePrimary,
    borderWidth: 1.5,
    borderColor: colors.borderDefault,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    height: 52,
    ...typography.body,
    color: colors.textPrimary,
  },
  ctaWrap: {
    marginTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
});
