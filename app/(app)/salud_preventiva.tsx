/**
 * PranaVet · Salud Preventiva
 * Menú en grid (4 opciones visibles desde el inicio) y contenido solo de la
 * especie del compañero activo.
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';
import { colors, spacing, typography } from '../../src/theme/colors';
import { CompaneroHeader } from '../../src/components/CompaneroHeader';
import { ModuleGrid, GridItem } from '../../src/components/ModuleGrid';
import { useAppStore, useRegistros } from '../../src/store/AppStore';
import { SALUD } from '../../src/data/contenido';
import { Vacunacion } from '../../src/features/salud/Vacunacion';
import { Desparasitacion } from '../../src/features/salud/Desparasitacion';
import { SaludOral } from '../../src/features/salud/SaludOral';
import { HistoriaClinica } from '../../src/features/salud/HistoriaClinica';

type Sec = 'vacunacion' | 'desparasitacion' | 'oral' | 'historia';
const C = colors.module.salud.accent;

export default function SaludPreventivaScreen() {
  const { activo } = useAppStore();
  const vac = useRegistros('vacunas');
  const desp = useRegistros('desparasitaciones');
  const hist = useRegistros('historia');
  const [sec, setSec] = useState<Sec>('vacunacion');

  if (!activo) return <Redirect href="/onboarding/pagina1_inicio" />;

  const items: GridItem<Sec>[] = [
    { key: 'vacunacion', label: 'Vacunación', icon: 'shield-checkmark-outline', badge: vac.length ? String(vac.length) : undefined },
    { key: 'desparasitacion', label: 'Desparasitación', icon: 'bug-outline', badge: desp.length ? String(desp.length) : undefined },
    { key: 'oral', label: 'Salud oral', icon: 'sparkles-outline' },
    { key: 'historia', label: 'Historia clínica', icon: 'document-text-outline', badge: hist.length ? String(hist.length) : undefined },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CompaneroHeader kicker="SALUD PREVENTIVA" color={C} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>
        <Text style={styles.intro}>{SALUD.intro}</Text>
        <View style={styles.sticky}>
          <ModuleGrid items={items} value={sec} onChange={setSec} color={C} />
        </View>
        <View style={styles.content}>
          {sec === 'vacunacion' && <Vacunacion />}
          {sec === 'desparasitacion' && <Desparasitacion />}
          {sec === 'oral' && <SaludOral />}
          {sec === 'historia' && <HistoriaClinica />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing.huge },
  intro: { ...typography.bodySmall, color: colors.textSecondary, paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  sticky: { backgroundColor: colors.background, paddingBottom: spacing.md },
  content: { paddingHorizontal: spacing.lg },
});
