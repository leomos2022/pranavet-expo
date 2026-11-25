/**
 * PranaVet · Entrada
 * Si ya hay un compañero registrado → Home. Si no → onboarding.
 */

import 'react-native-gesture-handler';
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAppStore } from '../src/store/AppStore';
import { colors } from '../src/theme/colors';

export default function Index() {
  const { ready, data } = useAppStore();
  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.brandDark }}>
        <ActivityIndicator color="#FFF" />
      </View>
    );
  }
  return <Redirect href={data.companeros.length ? '/(app)/home' : '/onboarding/pagina1_inicio'} />;
}
