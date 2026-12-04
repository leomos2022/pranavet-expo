/**
 * PranaVet · Entrada
 * Splash animado con logo-animado.mp4 a pantalla completa.
 * Al terminar el video (y tener datos listos) redirige a Home o onboarding.
 */

import 'react-native-gesture-handler';
import { Redirect } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { useAppStore } from '../src/store/AppStore';
import { colors } from '../src/theme/colors';

const VIDEO_SOURCE = require('../assets/images/logo-animado.mp4');

export default function Index() {
  const { ready, data } = useAppStore();
  const [finished, setFinished] = useState(false);

  const player = useVideoPlayer(VIDEO_SOURCE, (p) => {
    p.loop = false;
    p.play();
  });

  useEffect(() => {
    const sub = player.addListener('playToEnd', () => setFinished(true));
    return () => sub.remove();
  }, [player]);

  if (!ready || !finished) {
    return (
      <View style={styles.container}>
        <VideoView
          player={player}
          style={styles.video}
          contentFit="cover"
          nativeControls={false}
        />
        {!ready && (
          <View style={styles.loader}>
            <ActivityIndicator color="#FFF" />
          </View>
        )}
      </View>
    );
  }

  return <Redirect href={data.companeros.length ? '/(app)/home' : '/onboarding/pagina1_inicio'} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.brandDark },
  video: { ...StyleSheet.absoluteFill },
  loader: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
