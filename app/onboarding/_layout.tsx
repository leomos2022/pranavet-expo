/**
 * PranaVet · Layout del grupo Onboarding
 * Stack simple sin header (cada pantalla dibuja su propio encabezado).
 */

import { Stack } from 'expo-router';
import { colors } from '../../src/theme/colors';

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    />
  );
}
