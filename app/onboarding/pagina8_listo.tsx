/**
 * PranaVet · Onboarding Página 8 — "¡{nombre} está listo!"
 * Predisposiciones raciales (Supabase) + plan vacunal + plan de desparasitación
 * con la próxima fecha calculada según el registro y la etapa de vida.
 */

import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { EspecieIcon } from '../../src/components/EspecieIcon';
import { PredisposicionCard } from '../../src/components/PredisposicionCard';
import { Callout, Card, CardTitle, PrimaryButton } from '../../src/components/ui';
import { useAppStore, useRegistros } from '../../src/store/AppStore';
import { buscarRazaEnBD, getPredisposicionesPorRaza, type Predisposicion } from '../../src/lib/predisposiciones';
import { calcularEtapa, proximaDespInterna, proximaDespExterna, proximaVacuna } from '../../src/utils/etapaVida';
import { formatFecha, relativoDias } from '../../src/utils/fechas';
import { SALUD } from '../../src/data/contenido';

const SALUD_COLOR = colors.module.salud.accent;

function PlanRow({ label, ultima, proxima }: { label: string; ultima: string | null; proxima: string | null }) {
  return (
    <View style={styles.planRow}>
      <Text style={styles.planLabel}>{label}</Text>
      <View style={styles.planCols}>
        <View style={styles.planCol}>
          <Text style={styles.planColLabel}>Última aplicación</Text>
          <Text style={styles.planColValue}>{ultima ? formatFecha(ultima) : 'Sin registro'}</Text>
        </View>
        <View style={[styles.planCol, styles.planColNext]}>
          <Text style={styles.planColLabel}>Próxima</Text>
          <Text style={[styles.planColValue, { color: SALUD_COLOR }]}>{proxima ? formatFecha(proxima) : '—'}</Text>
          {proxima ? <Text style={styles.planRel}>{relativoDias(proxima)}</Text> : null}
        </View>
      </View>
    </View>
  );
}

export default function Pagina8Listo() {
  const { activo } = useAppStore();
  const vacunas = useRegistros('vacunas');
  const desps = useRegistros('desparasitaciones');
  const pesos = useRegistros('pesos');
  const [loading, setLoading] = useState(true);
  const [preds, setPreds] = useState<Predisposicion[]>([]);
  const [razaEncontrada, setRazaEncontrada] = useState<string | null>(null);

  useEffect(() => {
    if (!activo?.raza) { setLoading(false); return; }
    let vivo = true;
    buscarRazaEnBD(activo.raza, activo.especie)
      .then(async (r) => {
        if (!r || !vivo) return;
        setRazaEncontrada(r.nombre);
        const p = await getPredisposicionesPorRaza(r.id, activo.especie);
        if (vivo) setPreds(p.filter((x) => x.raza_id !== null));
      })
      .finally(() => vivo && setLoading(false));
    return () => { vivo = false; };
  }, [activo?.id]);

  if (!activo) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ padding: spacing.lg }}>
          <PrimaryButton title="Ir al inicio" onPress={() => router.replace('/(app)/home')} />
        </View>
      </SafeAreaView>
    );
  }

  const ultimaVac = vacunas.at(-1);
  const ultimaInt = desps.filter((x) => x.tipo === 'interna').at(-1);
  const ultimaExt = desps.filter((x) => x.tipo === 'externa').at(-1);
  const etapa = calcularEtapa(activo.especie, activo.fecha_nacimiento, activo.peso_inicial_kg);
  const vacEspecie = SALUD.vacunacion.porEspecie[activo.especie].vacunas;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.check}><Ionicons name="checkmark" size={36} color="#FFF" /></View>
          <EspecieIcon especie={activo.especie} size="md" />
          <Text style={styles.title}>¡{activo.nombre} está listo!</Text>
          <Text style={styles.sub}>
            {[activo.raza, etapa].filter(Boolean).join(' · ')}
          </Text>
        </View>

        <Card accent={colors.brandPrimary}>
          <CardTitle icon="git-network-outline" title="Predisposiciones raciales detectadas" color={colors.brandPrimary}
            right={preds.length ? <Text style={styles.count}>{preds.length}</Text> : null} />
          {loading ? (
            <ActivityIndicator color={colors.brandPrimary} />
          ) : preds.length > 0 ? (
            <View>
              {razaEncontrada ? <Text style={styles.razaMatch}>Según la raza {razaEncontrada}</Text> : null}
              {preds.slice(0, 4).map((p) => <PredisposicionCard key={p.id} item={p} />)}
              {preds.length > 4 ? <Text style={styles.mas}>+{preds.length - 4} más en el perfil de {activo.nombre}</Text> : null}
            </View>
          ) : (
            <Callout tone="info" text={activo.raza ? `No hay predisposiciones registradas para "${activo.raza}" en la base de datos validada.` : 'No registraste raza. Puedes agregarla después en el perfil.'} />
          )}
        </Card>

        <Card accent={SALUD_COLOR}>
          <CardTitle icon="shield-checkmark-outline" title="Plan vacunal" color={SALUD_COLOR} />
          <PlanRow label="Vacunas esenciales" ultima={ultimaVac?.fecha ?? null} proxima={ultimaVac ? proximaVacuna(ultimaVac.fecha) : null} />
          <View style={styles.vacList}>
            {vacEspecie.map((v) => {
              const aplicada = ultimaVac?.codigos.includes(v.codigo);
              return (
                <View key={v.codigo} style={styles.vacItem}>
                  <Ionicons name={aplicada ? 'checkmark-circle' : 'ellipse-outline'} size={16} color={aplicada ? SALUD_COLOR : colors.textMuted} />
                  <Text style={styles.vacCode}>{v.codigo}</Text>
                  <Text style={styles.vacName} numberOfLines={1}>{v.nombre}</Text>
                </View>
              );
            })}
          </View>
        </Card>

        <Card accent={SALUD_COLOR}>
          <CardTitle icon="bug-outline" title="Plan de desparasitación" color={SALUD_COLOR} />
          <PlanRow label="Interna" ultima={ultimaInt?.fecha ?? null}
            proxima={ultimaInt ? proximaDespInterna(ultimaInt.fecha, activo.fecha_nacimiento) : null} />
          <PlanRow label="Externa" ultima={ultimaExt?.fecha ?? null}
            proxima={ultimaExt ? proximaDespExterna(ultimaExt.fecha, ultimaExt.vigencia_dias) : null} />
          {ultimaExt && !ultimaExt.vigencia_dias ? (
            <Callout tone="warning" text="Para calcular la próxima desparasitación externa registra la vigencia del producto en Salud Preventiva." />
          ) : null}
        </Card>

        <PrimaryButton title={`Ir al perfil de ${activo.nombre}`} onPress={() => router.replace('/(app)/home')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.huge },
  hero: { alignItems: 'center', gap: spacing.sm, paddingTop: spacing.md },
  check: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.display, color: colors.textPrimary, textAlign: 'center' },
  sub: { ...typography.body, color: colors.textSecondary },
  count: { ...typography.bodySmall, fontWeight: '800', color: colors.brandPrimary },
  razaMatch: { ...typography.caption, color: colors.textMuted, marginBottom: spacing.sm, textTransform: 'capitalize' },
  mas: { ...typography.bodySmall, color: colors.textMuted, textAlign: 'center' },
  planRow: { gap: spacing.xs },
  planLabel: { ...typography.bodySmall, fontWeight: '700', color: colors.textPrimary },
  planCols: { flexDirection: 'row', gap: spacing.sm },
  planCol: { flex: 1, backgroundColor: colors.surfaceSecondary, borderRadius: 12, padding: spacing.md, gap: 2 },
  planColNext: { backgroundColor: colors.module.salud.bg },
  planColLabel: { ...typography.caption, color: colors.textMuted },
  planColValue: { ...typography.h4, color: colors.textPrimary },
  planRel: { ...typography.caption, color: SALUD_COLOR, fontWeight: '600' },
  vacList: { gap: 6 },
  vacItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  vacCode: { ...typography.bodySmall, fontWeight: '800', color: colors.textPrimary, minWidth: 92 },
  vacName: { ...typography.bodySmall, color: colors.textSecondary, flex: 1 },
});
