/**
 * PranaVet · Bienestar (Físico / Mental) del compañero activo.
 * Acepta ?pilar=fisico|mental para abrir directo desde Inicio.
 */

import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, useLocalSearchParams } from 'expo-router';
import { colors, spacing } from '../../src/theme/colors';
import { CompaneroHeader } from '../../src/components/CompaneroHeader';
import { Segmented } from '../../src/components/ui';
import { useAppStore } from '../../src/store/AppStore';
import { Fisico } from '../../src/features/bienestar/Fisico';
import { Mental } from '../../src/features/bienestar/Mental';

type Pilar = 'fisico' | 'mental';

export default function BienestarScreen() {
  const { activo } = useAppStore();
  const params = useLocalSearchParams<{ pilar?: string }>();
  const [pilar, setPilar] = useState<Pilar>(params.pilar === 'mental' ? 'mental' : 'fisico');

  useEffect(() => {
    if (params.pilar === 'mental' || params.pilar === 'fisico') setPilar(params.pilar);
  }, [params.pilar]);

  if (!activo) return <Redirect href="/onboarding/pagina1_inicio" />;
  const color = pilar === 'fisico' ? colors.module.fisico.accent : colors.module.mental.accent;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CompaneroHeader kicker={pilar === 'fisico' ? 'BIENESTAR FÍSICO' : 'BIENESTAR MENTAL'} color={color} />
      <View style={styles.seg}>
        <Segmented
          value={pilar}
          onChange={setPilar}
          color={color}
          options={[
            { value: 'fisico', label: 'Físico', icon: 'fitness-outline' },
            { value: 'mental', label: 'Mental', icon: 'happy-outline' },
          ]}
        />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {pilar === 'fisico' ? <Fisico /> : <Mental />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  seg: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: spacing.huge },
});
