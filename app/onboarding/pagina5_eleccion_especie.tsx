/**
 * PranaVet · Onboarding Página 5 — Elección de especie
 */

import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../src/components/BackButton';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { PRANAVET_TEXTOS } from '../../src/data/PranaVet_Textos';
import { updateDraft } from '../../src/store/onboardingDraft';
import { PersonajeInteractivo } from '../../src/components/PersonajeInteractivo';

type Especie = 'canino' | 'felino';
const T = PRANAVET_TEXTOS.onboarding.pagina_5_eleccion_especie;

const CANINO_IMG = require('../../assets/images/canino.png');
const FELINO_IMG = require('../../assets/images/felino.png');

const ESPECIE_IMG: Record<Especie, number> = {
  canino: CANINO_IMG,
  felino: FELINO_IMG,
};

type EspecieData = {
  nombre_comun: string;
  nombre_cientifico: string;
  descripcion_corta?: string;
  beneficios?: string;
  amuleto?: string;
  naturaleza?: string;
  historia?: string;
};

const ESPECIE_META: Record<Especie, { icon: string; color: string; bg: string }> = {
  canino: { icon: 'paw',         color: colors.brandPrimary, bg: colors.module.animal.bg },
  felino: { icon: 'paw-outline', color: colors.brandDark,    bg: colors.module.mental.bg },
};

export default function Pagina5EleccionEspecie() {
  const [especie, setEspecie] = useState<Especie | null>(null);

  const continuar = () => {
    if (!especie) return;
    updateDraft({ especie });
    router.push('/onboarding/pagina6_datos_companero');
  };

  const renderCard = (tipo: Especie) => {
    const data = T[tipo] as EspecieData;
    const meta = ESPECIE_META[tipo];
    const sel  = especie === tipo;

    return (
      <Pressable
        key={tipo}
        style={[styles.card, sel && { borderColor: meta.color, backgroundColor: meta.bg }]}
        onPress={() => setEspecie(tipo)}
      >
        {/* Header */}
        <View style={styles.cardHeader}>
          <View style={[styles.iconCircle, { backgroundColor: sel ? meta.color : colors.surfaceTertiary }]}>
            <Ionicons name={meta.icon as any} size={28} color={sel ? '#FFF' : colors.textSecondary} />
          </View>
          <View style={styles.cardHeaderText}>
            <Text style={styles.cardNombre}>{data.nombre_comun}</Text>
            <Text style={styles.cardCientifico}>{data.nombre_cientifico}</Text>
          </View>
          <Ionicons
            name={sel ? 'checkmark-circle' : 'ellipse-outline'}
            size={24}
            color={sel ? meta.color : colors.borderDefault}
          />
        </View>

        {/* Descripción */}
        {data.descripcion_corta ? (
          <Text style={styles.cardDesc}>{data.descripcion_corta}</Text>
        ) : null}

        {/* Beneficios o amuleto */}
        {(data.beneficios || data.amuleto) ? (
          <Text style={styles.cardBeneficio}>
            {data.beneficios ?? data.amuleto}
          </Text>
        ) : null}

        {/* Historia — colapsada en un callout */}
        {data.historia ? (
          <View style={[styles.historiaBox, { backgroundColor: sel ? meta.color + '18' : colors.surfaceTertiary }]}>
            <Ionicons name="time-outline" size={14} color={colors.textMuted} />
            <Text style={styles.historiaText}>{data.historia}</Text>
          </View>
        ) : null}
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}><BackButton /></View>
      <View style={styles.header}>
        <Text style={styles.kicker}>REGISTRO</Text>
        <Text style={styles.title}>{T.encabezado}</Text>
        <Text style={styles.sub}>Selecciona la especie de tu compañero de vida.</Text>
      </View>

      {especie && (
        <View style={styles.previewWrap}>
          <PersonajeInteractivo source={ESPECIE_IMG[especie]} size={180} />
        </View>
      )}

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {(['canino', 'felino'] as Especie[]).map(renderCard)}
      </ScrollView>

      <View style={styles.ctaWrap}>
        <Pressable
          style={[styles.btnPrimary, !especie && styles.btnDisabled]}
          onPress={continuar}
          disabled={!especie}
        >
          <Text style={styles.btnPrimaryText}>{T.boton_continuar}</Text>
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
  },
  header: { paddingTop: spacing.lg, marginBottom: spacing.md, gap: spacing.xs },
  kicker: { ...typography.overline, color: colors.brandPrimary, letterSpacing: 1.5 },
  title:  { ...typography.h1, color: colors.textPrimary },
  sub:    { ...typography.body, color: colors.textSecondary },
  scroll: { gap: spacing.md, paddingBottom: spacing.xl },
  card: {
    backgroundColor: colors.surfacePrimary,
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.borderDefault,
    gap: spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderText: { flex: 1 },
  cardNombre: { ...typography.h2, color: colors.textPrimary },
  cardCientifico: { ...typography.caption, color: colors.textSecondary, fontStyle: 'italic' },
  cardDesc: { ...typography.body, color: colors.textPrimary },
  cardBeneficio: { ...typography.bodySmall, color: colors.textSecondary, lineHeight: 20 },
  historiaBox: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: 10,
    alignItems: 'flex-start',
  },
  historiaText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontStyle: 'italic',
    flex: 1,
    lineHeight: 18,
  },
  ctaWrap: { paddingVertical: spacing.md },
  previewWrap: { alignItems: 'center', marginVertical: spacing.md },
  btnPrimary: {
    backgroundColor: colors.brandPrimary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnDisabled: { opacity: 0.4 },
  btnPrimaryText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});
