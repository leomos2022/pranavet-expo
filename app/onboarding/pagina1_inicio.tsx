/**
 * PranaVet · Onboarding Página 1 — Inicio
 */

import React from 'react';
import { Alert, Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useVideoPlayer, VideoView } from 'expo-video';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { PRANAVET_TEXTOS } from '../../src/data/PranaVet_Textos';
import { useAppStore } from '../../src/store/AppStore';
import { resetDraft } from '../../src/store/onboardingDraft';
import { MarcaPranaVet } from '../../src/components/MarcaPranaVet';

const T = PRANAVET_TEXTOS.onboarding.pagina_1_inicio;
const VIDEO_SOURCE = require('../../assets/images/doganimation.mp4');
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export default function Pagina1Inicio() {
  const { data, loadDemo } = useAppStore();

  const player = useVideoPlayer(VIDEO_SOURCE, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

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
    <View style={styles.root}>
      <VideoView
        player={player}
        style={styles.video}
        contentFit="cover"
        nativeControls={false}
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.55)']}
        style={styles.scrim}
      />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.spacer} />
        <View style={styles.overlay}>
          <View style={styles.titleWrap}>
            <MarcaPranaVet
              color="#FFD600"
              fontSize={36}
              fontFamily="Fredoka_700Bold"
              style={styles.titleText}
            />
          </View>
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
            <Ionicons name="flask-outline" size={16} color="#FFFFFF" />
            <Text style={styles.demoText}>Entrar en modo demo (Bruno y Mishi)</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000000' },
  video: { ...StyleSheet.absoluteFill },
  scrim: { ...StyleSheet.absoluteFill },
  safe: { flex: 1, paddingHorizontal: spacing.xl, paddingVertical: spacing.xxl },
  spacer: { flex: 1 },
  overlay: { alignItems: 'center', gap: spacing.xs },
  titleWrap: {},
  titleText: { textShadowColor: '#5D3A1A', textShadowOffset: { width: 2, height: 2 }, textShadowRadius: 0 },
  cta: { gap: spacing.sm, width: '100%' },
  btnPrimary: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 14, paddingVertical: 16, alignItems: 'center', width: '100%', borderWidth: 1.5, borderColor: '#FFFFFF' },
  btnGhost: { borderRadius: 14, paddingVertical: 16, alignItems: 'center', width: '100%', borderWidth: 1.5, borderColor: '#FFFFFF' },
  btnPrimaryText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  btnGhostText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  demo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10 },
  demoText: { ...typography.bodySmall, color: '#FFFFFF', fontWeight: '600' },
  pressed: { opacity: 0.8 },
  slogan: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', lineHeight: 20, textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.6)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
});
