/**
 * PranaVet · Onboarding Página 1 — Inicio
 * - Comenzar: registro completo.
 * - Ya tengo cuenta: entra con el perfil guardado; si no existe, carga el
 *   perfil de demostración (sin login real todavía).
 * - Modo demo (equipo/cliente): carga Bruno y Mishi con historial.
 */

import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { PRANAVET_TEXTOS } from '../../src/data/PranaVet_Textos';
import { useAppStore } from '../../src/store/AppStore';
import { resetDraft } from '../../src/store/onboardingDraft';
import { MarcaPranaVet } from '../../src/components/MarcaPranaVet';
import { PersonajeInteractivo } from '../../src/components/PersonajeInteractivo';

const T = PRANAVET_TEXTOS.onboarding.pagina_1_inicio;

const CANINO_IMG = require('../../assets/images/canino.png');

export default function Pagina1Inicio() {
  const { data, loadDemo } = useAppStore();

  const yaTengoCuenta = () => {
    if (data.companeros.length) {
      router.replace('/(app)/home');
      return;
    }
    Alert.alert(
      'Inicio de sesión',
      'El inicio de sesión con cuenta estará disponible próximamente. ¿Deseas entrar con el perfil de demostración?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Entrar con demo', onPress: entrarDemo },
      ],
    );
  };

  const entrarDemo = () => {
    loadDemo();
    router.replace('/(app)/home');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <PersonajeInteractivo source={CANINO_IMG} size={300} />
        <MarcaPranaVet color={colors.brandPrimary} fontSize={30} fontFamily="Fredoka_700Bold" />
        <Text style={styles.slogan}>{T.slogan_opciones[0]}</Text>
      </View>

      <View style={styles.cta}>
        <Pressable
          style={({ pressed }) => [styles.btnPrimary, pressed && styles.pressed]}
          onPress={() => { resetDraft(); router.push('/onboarding/pagina2_hero'); }}
        >
          <Text style={styles.btnPrimaryText}>Comenzar</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.btnGhost, pressed && styles.pressed]} onPress={yaTengoCuenta}>
          <Text style={styles.btnGhostText}>Ya tengo cuenta</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.demo, pressed && styles.pressed]} onPress={entrarDemo}>
          <Ionicons name="flask-outline" size={16} color={colors.brandPrimary} />
          <Text style={styles.demoText}>Entrar en modo demo (Bruno y Mishi)</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F2E8CF', paddingHorizontal: spacing.xl, paddingVertical: spacing.xxl },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.lg },
  cta: { gap: spacing.md, width: '100%' },
  btnPrimary: { backgroundColor: colors.brandPrimary, borderRadius: 14, paddingVertical: 16, alignItems: 'center', width: '100%' },
  btnGhost: { borderRadius: 14, paddingVertical: 16, alignItems: 'center', width: '100%', borderWidth: 1.5, borderColor: colors.brandPrimary },
  btnPrimaryText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  btnGhostText: { fontSize: 16, fontWeight: '600', color: colors.brandPrimary },
  demo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10 },
  demoText: { ...typography.bodySmall, color: colors.brandPrimary, fontWeight: '600' },
  pressed: { opacity: 0.8 },
  slogan: { fontSize: 24, fontWeight: '700', color: colors.textPrimary, lineHeight: 32, textAlign: 'center' },
});
