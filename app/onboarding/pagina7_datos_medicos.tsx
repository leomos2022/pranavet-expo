/**
 * PranaVet · Onboarding Página 7 — Datos médicos
 * - Etapa de vida calculada (enunciado único de Ángela para todas las etapas).
 * - Última vacunación: fecha + códigos del sticker (solo de la especie del perfil).
 * - Última desparasitación interna y externa: fecha + producto.
 * Al continuar se crea el compañero y sus registros iniciales en el store.
 */

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../src/components/BackButton';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { DateField } from '../../src/components/DateField';
import { Callout, Card, CardTitle, Field, PrimaryButton } from '../../src/components/ui';
import { SALUD } from '../../src/data/contenido';
import { getDraft, parsePeso, resetDraft, updateDraft } from '../../src/store/onboardingDraft';
import { useAppStore } from '../../src/store/AppStore';
import { calcularEtapa } from '../../src/utils/etapaVida';
import { formatEdad, hoyISO } from '../../src/utils/fechas';

const SALUD_COLOR = colors.module.salud.accent;

export default function Pagina7DatosMedicos() {
  const d = getDraft();
  const { setTutor, addCompanero, addRegistro } = useAppStore();
  const vac = SALUD.vacunacion.porEspecie[d.especie];
  const peso = parsePeso(d.pesoKg);
  const etapa = calcularEtapa(d.especie, d.fechaNacimiento, peso);

  const [fechaVacuna, setFechaVacuna] = useState<string | null>(d.fechaVacuna);
  const [codigos, setCodigos] = useState<string[]>(d.codigosVacuna);
  const [fechaInt, setFechaInt] = useState<string | null>(d.fechaDespInt);
  const [prodInt, setProdInt] = useState(d.productoDespInt);
  const [fechaExt, setFechaExt] = useState<string | null>(d.fechaDespExt);
  const [prodExt, setProdExt] = useState(d.productoDespExt);

  const toggle = (c: string) =>
    setCodigos((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const finalizar = () => {
    updateDraft({
      fechaVacuna, codigosVacuna: codigos, fechaDespInt: fechaInt, productoDespInt: prodInt,
      fechaDespExt: fechaExt, productoDespExt: prodExt,
    });
    const f = getDraft();
    if (f.tutorNombre || f.tutorEmail) {
      setTutor({ nombre: f.tutorNombre, email: f.tutorEmail, ciudad: f.tutorCiudad, telefono: f.tutorTelefono });
    }
    const peso = parsePeso(f.pesoKg);
    addCompanero({
      nombre: f.nombre,
      especie: f.especie,
      raza: f.raza,
      sexo: f.sexo,
      fecha_nacimiento: f.fechaNacimiento,
      estado_reproductivo: f.estadoReproductivo,
      razon_nombre: f.razonNombre,
      peso_inicial_kg: peso,
    });
    // addRegistro usa el compañero activo (recién creado).
    if (peso) addRegistro('pesos', { fecha: hoyISO(), peso_kg: peso });
    if (fechaVacuna) addRegistro('vacunas', { fecha: fechaVacuna, codigos, observaciones: '' });
    if (fechaInt) addRegistro('desparasitaciones', { tipo: 'interna', fecha: fechaInt, producto: prodInt || 'Sin especificar' });
    if (fechaExt) addRegistro('desparasitaciones', { tipo: 'externa', fecha: fechaExt, producto: prodExt || 'Sin especificar' });

    resetDraft();
    router.replace('/onboarding/pagina8_listo');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}><BackButton /></View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View>
            <Text style={styles.kicker}>DATOS MÉDICOS</Text>
            <Text style={styles.title}>Salud de {d.nombre || 'tu compañero'}</Text>
          </View>

          {/* Etapa de vida */}
          <View style={styles.etapaCard}>
            <View style={styles.etapaIcon}>
              <Ionicons name="hourglass-outline" size={22} color="#FFF" />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.etapaLabel}>Etapa de vida</Text>
              <Text style={styles.etapaValue}>{etapa ?? 'Sin fecha de nacimiento'}</Text>
              {d.fechaNacimiento ? <Text style={styles.etapaSub}>{formatEdad(d.fechaNacimiento)}</Text> : null}
            </View>
          </View>
          <Text style={styles.etapaTexto}>{SALUD.etapaVida}</Text>

          {/* Vacunación */}
          <Card accent={SALUD_COLOR}>
            <CardTitle icon="shield-checkmark-outline" title="Última vacunación" color={SALUD_COLOR} />
            <Text style={styles.body}>{vac.prevencion}</Text>
            <DateField label="Fecha de la última vacuna" value={fechaVacuna} onChange={setFechaVacuna} />
            <View style={{ gap: spacing.xs }}>
              <Text style={styles.label}>Códigos que contiene el sticker</Text>
              <View style={styles.chips}>
                {vac.vacunas.map((v) => {
                  const on = codigos.includes(v.codigo);
                  return (
                    <Pressable key={v.codigo} onPress={() => toggle(v.codigo)} style={[styles.chip, on && styles.chipOn]}>
                      {on ? <Ionicons name="checkmark" size={14} color="#FFF" /> : null}
                      <Text style={[styles.chipCode, on && { color: '#FFF' }]}>{v.codigo}</Text>
                      <Text style={[styles.chipName, on && { color: '#FFFD' }]} numberOfLines={1}>{v.nombre}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </Card>

          {/* Desparasitación */}
          <Card accent={SALUD_COLOR}>
            <CardTitle icon="bug-outline" title="Última desparasitación" color={SALUD_COLOR} />
            <Text style={styles.subhead}>Interna (parásitos intestinales)</Text>
            <DateField label="Fecha" value={fechaInt} onChange={setFechaInt} />
            <Field label="Producto" placeholder="Nombre comercial" value={prodInt} onChangeText={setProdInt} />
            <View style={styles.divider} />
            <Text style={styles.subhead}>Externa (pulgas y garrapatas)</Text>
            <DateField label="Fecha" value={fechaExt} onChange={setFechaExt} />
            <Field label="Producto" placeholder="Ej: Simparica" value={prodExt} onChangeText={setProdExt} />
          </Card>

          <Callout tone="info" text="Con estas fechas calcularemos el plan vacunal y de desparasitación. Si no las tienes ahora, puedes registrarlas después en Salud Preventiva." />

          <PrimaryButton title="Finalizar registro" onPress={finalizar} icon="checkmark-circle-outline" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.huge },
  kicker: { ...typography.overline, color: SALUD_COLOR },
  title: { ...typography.h1, color: colors.textPrimary },
  etapaCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: colors.brandDark, borderRadius: 18, padding: spacing.lg,
  },
  etapaIcon: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.brandPrimary, alignItems: 'center', justifyContent: 'center' },
  etapaLabel: { ...typography.caption, color: colors.brandRose, textTransform: 'uppercase', letterSpacing: 1 },
  etapaValue: { ...typography.h2, color: '#FFF' },
  etapaSub: { ...typography.bodySmall, color: '#FFFFFFB0' },
  etapaTexto: { ...typography.bodySmall, color: colors.textSecondary, fontStyle: 'italic', marginTop: -spacing.sm, paddingHorizontal: spacing.xs },
  body: { ...typography.body, color: colors.textSecondary, lineHeight: 22 },
  label: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: '600' },
  subhead: { ...typography.bodySmall, fontWeight: '700', color: colors.textPrimary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 9,
    borderRadius: 10, borderWidth: 1.5, borderColor: colors.borderDefault, backgroundColor: colors.surfacePrimary, maxWidth: '100%',
  },
  chipOn: { backgroundColor: SALUD_COLOR, borderColor: SALUD_COLOR },
  chipCode: { ...typography.bodySmall, fontWeight: '800', color: SALUD_COLOR },
  chipName: { ...typography.caption, color: colors.textSecondary, flexShrink: 1 },
  divider: { height: 1, backgroundColor: colors.borderSubtle },
});
