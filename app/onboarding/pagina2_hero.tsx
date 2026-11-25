/**
 * PranaVet · Onboarding Página 2 — Hero
 */

import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../src/components/BackButton';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { PRANAVET_TEXTOS } from '../../src/data/PranaVet_Textos';

const T = PRANAVET_TEXTOS.onboarding.pagina_2_hero;

const PILARES = [
  { icon: 'shield-checkmark-outline', label: 'Salud Preventiva', color: colors.module.salud.accent },
  { icon: 'fitness-outline',          label: 'Bienestar Físico',  color: colors.module.fisico.accent },
  { icon: 'happy-outline',            label: 'Bienestar Mental',  color: colors.module.mental.accent },
  { icon: 'people-outline',           label: 'Comunidad',         color: colors.module.comunidad.accent },
] as const;

export default function Pagina2Hero() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}><BackButton /></View>
      {/* Cabecera con íconos de especie */}
      <View style={styles.heroSection}>
        <View style={styles.especiesRow}>
          <View style={[styles.especieCard, { backgroundColor: colors.module.animal.bg }]}>
            <Ionicons name="paw" size={36} color={colors.brandPrimary} />
            <Text style={styles.especieLabel}>Canino</Text>
            <Text style={styles.especieCientifico}>Canis familiaris</Text>
          </View>
          <View style={[styles.especieCard, { backgroundColor: colors.module.mental.bg }]}>
            <Ionicons name="paw-outline" size={36} color={colors.brandDark} />
            <Text style={styles.especieLabel}>Felino</Text>
            <Text style={styles.especieCientifico}>Felis catus</Text>
          </View>
        </View>

        <View style={styles.subtitleBox}>
          <Text style={styles.kicker}>Bienvenido</Text>
          <Text style={styles.subtitle}>{T.subtitulo}</Text>
        </View>
      </View>

      {/* Pilares */}
      <View style={styles.pilaresGrid}>
        {PILARES.map((p) => (
          <View key={p.label} style={styles.pilarItem}>
            <View style={[styles.pilarIcon, { backgroundColor: p.color + '18' }]}>
              <Ionicons name={p.icon as any} size={22} color={p.color} />
            </View>
            <Text style={styles.pilarLabel}>{p.label}</Text>
          </View>
        ))}
      </View>

      {/* CTA */}
      <View style={styles.ctaWrap}>
        <Pressable
          style={({ pressed }) => [styles.btnPrimary, pressed && { opacity: 0.85 }]}
          onPress={() => router.push('/onboarding/pagina3_bienvenida')}
        >
          <Text style={styles.btnPrimaryText}>{T.boton_primario}</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.btnGhost, pressed && { opacity: 0.75 }]}
          onPress={() => router.push('/(app)/home')}
        >
          <Text style={styles.btnGhostText}>{T.boton_secundario}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  heroSection: { flex: 1, justifyContent: 'center', gap: spacing.xl },
  especiesRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  especieCard: {
    flex: 1,
    borderRadius: 20,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  especieLabel: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  especieCientifico: {
    ...typography.caption,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  subtitleBox: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  kicker: {
    ...typography.overline,
    color: colors.brandPrimary,
    letterSpacing: 2,
  },
  subtitle: {
    ...typography.h2,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 30,
  },
  pilaresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  pilarItem: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfacePrimary,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  pilarIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pilarLabel: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
  },
  ctaWrap: { gap: spacing.sm },
  btnPrimary: {
    backgroundColor: colors.brandPrimary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnGhost: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnPrimaryText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  btnGhostText: { fontSize: 16, fontWeight: '600', color: colors.brandPrimary },
});
