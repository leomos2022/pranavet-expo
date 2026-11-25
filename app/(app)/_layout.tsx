/**
 * PranaVet · Layout del grupo (app) — Tab Bar inferior
 * --------------------------------
 * Cuatro pestañas, alineadas a los pilares PranaVet:
 *   1. Inicio     (home)        — Resumen / accesos rápidos
 *   2. Salud      (salud_preventiva) — Vacunación, desparasitación, oral, historia clínica
 *   3. Bienestar  (bienestar)   — Físico + Mental (combinado)
 *   4. Comunidad  (comunidad)   — Hermandad "Compañeros de vida" (postpuesto a enero)
 */

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';

type IconName = keyof typeof Ionicons.glyphMap;

function TabIcon({ name, color }: { name: IconName; color: unknown }) {
  return <Ionicons name={name} size={24} color={String(color)} />;
}

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.textInverse,
        headerTitleStyle: { fontWeight: '600' },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => <TabIcon name="home-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="salud_preventiva"
        options={{
          title: 'Salud',
          tabBarIcon: ({ color }) => <TabIcon name="medkit-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="bienestar"
        options={{
          title: 'Bienestar',
          tabBarIcon: ({ color }) => <TabIcon name="paw-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="comunidad"
        options={{
          title: 'Comunidad',
          tabBarIcon: ({ color }) => <TabIcon name="people-outline" color={color} />,
        }}
      />
    </Tabs>
  );
}
