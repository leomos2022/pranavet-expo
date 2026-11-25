/**
 * PranaVet · Onboarding Página 3 — Bienvenida
 * Ángela: "Como está actualmente, pantalla 'Bienvenida…'".
 * Captura el nombre del tutor para personalizar el saludo.
 */

import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../src/components/BackButton';
import { colors, spacing, typography } from '../../src/theme/colors';
import { PranaButton } from '../../src/components/PranaButton';
import { SectionHeader } from '../../src/components/SectionHeader';
import { PRANAVET_TEXTOS } from '../../src/data/PranaVet_Textos';
import { getDraft, updateDraft } from '../../src/store/onboardingDraft';

const T = PRANAVET_TEXTOS.onboarding.pagina_3_bienvenida;

export default function Pagina3Bienvenida() {
  const [nombre, setNombre] = useState(getDraft().tutorNombre);

  const continuar = () => {
    updateDraft({ tutorNombre: nombre.trim() });
    router.push('/onboarding/pagina4_perfil_tutor');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}><BackButton /></View>
      <View style={styles.header}>
        <SectionHeader
          kicker="Bienvenida"
          title="¡Hola! ¿Cómo te llamas?"
          subtitle="PranaVet es tu entorno digital de salud preventiva. Vamos a configurar tu espacio."
        />
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Tu nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu nombre"
          placeholderTextColor={colors.textMuted}
          value={nombre}
          onChangeText={setNombre}
          autoCapitalize="words"
          returnKeyType="next"
        />
      </View>

      <View style={styles.ctaWrap}>
        <PranaButton
          title="Continuar"
          disabled={false}
          onPress={continuar}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
  },
  header: {
    marginBottom: spacing.xxl,
  },
  form: {
    flex: 1,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
  },
  ctaWrap: {},
});
