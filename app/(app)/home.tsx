/**
 * PranaVet · Inicio — Perfil del compañero de vida activo
 * Resumen vivo: etapa de vida, último peso, próximas fechas y accesos.
 */

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { CompaneroHeader } from '../../src/components/CompaneroHeader';
import { Callout, Card, CardTitle, Stat } from '../../src/components/ui';
import { useResumen } from '../../src/hooks/useResumen';
import { useAppStore } from '../../src/store/AppStore';
import { SALUD } from '../../src/data/contenido';
import { formatFecha, relativoDias, diasHasta } from '../../src/utils/fechas';

const MODULOS = [
  { titulo: 'Salud Preventiva', desc: 'Vacunación, desparasitación, salud oral, historia clínica', icon: 'shield-checkmark', color: colors.module.salud.accent, bg: colors.module.salud.bg, ruta: '/(app)/salud_preventiva' },
  { titulo: 'Bienestar Físico', desc: 'Peso, condición corporal, nutrición, agua y actividad', icon: 'fitness', color: colors.module.fisico.accent, bg: '#FFEDD5', ruta: '/(app)/bienestar?pilar=fisico' },
  { titulo: 'Bienestar Mental', desc: 'Estado mental, comunicación y comportamiento', icon: 'happy', color: colors.module.mental.accent, bg: colors.module.mental.bg, ruta: '/(app)/bienestar?pilar=mental' },
  { titulo: 'Comunidad', desc: 'Hermandad "Compañeros de vida"', icon: 'people', color: colors.module.comunidad.accent, bg: colors.module.comunidad.bg, ruta: '/(app)/comunidad' },
] as const;

export default function HomeScreen() {
  const { data } = useAppStore();
  const r = useResumen();

  if (!data.companeros.length || !r) return <Redirect href="/onboarding/pagina1_inicio" />;

  const proxima = r.pendientes[0];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CompaneroHeader kicker={data.tutor?.nombre ? `HOLA, ${data.tutor.nombre.toUpperCase()}` : 'MI COMPAÑERO DE VIDA'} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.stats}>
          <Stat label="Etapa de vida" value={r.etapa ?? '—'} icon="hourglass-outline" color={colors.brandDark} />
          <Stat
            label="Último peso"
            value={r.ultimoPeso ? `${r.ultimoPeso.peso_kg} kg` : '—'}
            sub={r.ultimoPeso ? formatFecha(r.ultimoPeso.fecha) : 'Sin registro'}
            icon="scale-outline"
            color={colors.module.fisico.accent}
          />
        </View>
        <Text style={styles.etapaTexto}>{SALUD.etapaVida}</Text>

        {/* Próximos cuidados */}
        <Card>
          <CardTitle icon="notifications-outline" title="Próximos cuidados" color={colors.brandPrimary} />
          {r.pendientes.length === 0 ? (
            <Callout tone="info" text="Registra vacunas, desparasitaciones y peso para generar el plan de cuidados." />
          ) : (
            r.pendientes.map((p) => {
              const d = diasHasta(p.fecha);
              const tone = d < 0 ? colors.error : d <= 7 ? colors.warning : colors.module.salud.accent;
              return (
                <Pressable
                  key={p.id}
                  style={styles.pend}
                  onPress={() => router.push(p.modulo === 'salud' ? '/(app)/salud_preventiva' : '/(app)/bienestar?pilar=fisico')}
                >
                  <View style={[styles.pendIcon, { backgroundColor: tone + '18' }]}>
                    <Ionicons name={p.icon as any} size={18} color={tone} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.pendTitle}>{p.titulo}</Text>
                    <Text style={styles.pendDate}>{formatFecha(p.fecha)}</Text>
                  </View>
                  <Text style={[styles.pendRel, { color: tone }]}>{relativoDias(p.fecha)}</Text>
                </Pressable>
              );
            })
          )}
          {proxima && diasHasta(proxima.fecha) < 0 ? (
            <Callout tone="danger" text={`${proxima.titulo} está vencida. Consulta con tu médico veterinario.`} />
          ) : null}
        </Card>

        {/* Módulos */}
        <View style={styles.grid}>
          {MODULOS.map((m) => (
            <Pressable
              key={m.titulo}
              style={({ pressed }) => [styles.mod, { backgroundColor: m.bg }, pressed && { transform: [{ scale: 0.98 }] }]}
              onPress={() => router.push(m.ruta as any)}
            >
              <View style={[styles.modIcon, { backgroundColor: m.color }]}>
                <Ionicons name={m.icon} size={22} color="#FFF" />
              </View>
              <Text style={[styles.modTitle, { color: m.color }]}>{m.titulo}</Text>
              <Text style={styles.modDesc} numberOfLines={3}>{m.desc}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: spacing.huge, gap: spacing.lg },
  stats: { flexDirection: 'row', gap: spacing.sm },
  etapaTexto: { ...typography.caption, color: colors.textMuted, fontStyle: 'italic', marginTop: -spacing.sm },
  pend: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pendIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  pendTitle: { ...typography.body, fontWeight: '600', color: colors.textPrimary },
  pendDate: { ...typography.caption, color: colors.textSecondary },
  pendRel: { ...typography.caption, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  mod: { width: '48.5%', borderRadius: 18, padding: spacing.lg, gap: spacing.sm, minHeight: 150 },
  modIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  modTitle: { ...typography.h4, fontWeight: '700' },
  modDesc: { ...typography.caption, color: colors.textSecondary, lineHeight: 17 },
});
