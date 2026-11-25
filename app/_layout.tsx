/**
 * PranaVet · Layout raíz (Expo Router)
 * Envuelve toda la app en el store global (compañeros + registros).
 */

import { Stack } from 'expo-router';
import { AppStoreProvider } from '../src/store/AppStore';
import { colors } from '../src/theme/colors';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts, Fredoka_400Regular, Fredoka_700Bold } from '@expo-google-fonts/fredoka';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fredoka_400Regular,
    Fredoka_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppStoreProvider>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(app)" />
        </Stack>
      </AppStoreProvider>
    </GestureHandlerRootView>
  );
}
