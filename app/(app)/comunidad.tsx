/**
 * PranaVet · Comunidad "Compañeros de vida" — MVP navegable
 * Muestra cómo funcionará la hermandad: perfil, preguntas para alimentar la
 * comunidad (respuestas guardadas en el dispositivo), muro de ejemplo y grupos.
 * Publicar/compartir queda reservado al plan de pago (según documento).
 */

import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../src/theme/colors';
import { CompaneroHeader } from '../../src/components/CompaneroHeader';
import { EspecieIcon } from '../../src/components/EspecieIcon';
import { Card, CardTitle, Segmented } from '../../src/components/ui';
import { COMUNIDAD } from '../../src/data/contenido';
import { useAppStore } from '../../src/store/AppStore';

const C = colors.module.comunidad.accent;
type Tab = 'muro' | 'grupos' | 'historias';

// Publicaciones de demostración (contenido ficticio para la demo del MVP).
const DEMO_POSTS = [
  { autor: 'Laura · Medellín', companero: 'Luna', especie: 'felino' as const, texto: 'Luna cumplió 7 años hoy. Ya es adulto mayor y seguimos sus controles al día.', likes: 24 },
  { autor: 'Andrés · Bogotá', companero: 'Rocco', especie: 'canino' as const, texto: 'Primer mes registrando el peso de Rocco: la curva va subiendo como debe.', likes: 31 },
  { autor: 'Camila · Cali', companero: 'Mía', especie: 'felino' as const, texto: 'Cambiamos la arenera de lugar poco a poco y funcionó.', likes: 18 },
];

const GRUPOS = [
  { nombre: 'Caninos cachorros', icon: 'paw', miembros: 128 },
  { nombre: 'Felinos adultos mayores', icon: 'paw-outline', miembros: 64 },
  { nombre: 'Primera vez como tutor', icon: 'heart', miembros: 212 },
  { nombre: 'Socialización de animales', icon: 'people', miembros: 97 },
] as const;

export default function ComunidadScreen() {
  const { activo } = useAppStore();
  const [tab, setTab] = useState<Tab>('muro');
  const [respuestas, setRespuestas] = useState<Record<number, string>>({});
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {activo ? <CompaneroHeader kicker="COMUNIDAD" color={C} /> : null}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Ionicons name="people" size={26} color="#FFF" />
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Hermandad "Compañeros de vida"</Text>
            <Text style={styles.heroSub}>Conecta con tutores por ubicación, especie y edad de sus animales.</Text>
          </View>
        </View>

        <Segmented value={tab} onChange={setTab} color={C} options={[
          { value: 'muro', label: 'Muro', icon: 'newspaper-outline' },
          { value: 'grupos', label: 'Grupos', icon: 'grid-outline' },
          { value: 'historias', label: 'Tu historia', icon: 'create-outline' },
        ]} />

        {tab === 'muro' && (
          <>
            {DEMO_POSTS.map((p, i) => (
              <Card key={i}>
                <View style={styles.postHead}>
                  <EspecieIcon especie={p.especie} size="xs" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.postAutor}>{p.companero}</Text>
                    <Text style={styles.postMeta}>{p.autor}</Text>
                  </View>
                </View>
                <Text style={styles.postText}>{p.texto}</Text>
                <Pressable style={styles.like} onPress={() => setLiked((l) => ({ ...l, [i]: !l[i] }))}>
                  <Ionicons name={liked[i] ? 'heart' : 'heart-outline'} size={18} color={C} />
                  <Text style={styles.likeText}>{p.likes + (liked[i] ? 1 : 0)}</Text>
                </Pressable>
              </Card>
            ))}
            <View style={styles.lock}>
              <Ionicons name="lock-closed-outline" size={16} color={colors.textMuted} />
              <Text style={styles.lockText}>Con el plan gratuito puedes ver; para publicar y compartir se requiere el plan Pro.</Text>
            </View>
          </>
        )}

        {tab === 'grupos' && (
          <>
            <View style={styles.groups}>
              {GRUPOS.map((g) => (
                <View key={g.nombre} style={styles.group}>
                  <View style={styles.groupIcon}><Ionicons name={g.icon} size={20} color={C} /></View>
                  <Text style={styles.groupName}>{g.nombre}</Text>
                  <Text style={styles.groupMeta}>{g.miembros} miembros</Text>
                </View>
              ))}
            </View>
            <Card>
              <CardTitle icon="calendar-outline" title="Fechas especiales" color={C} />
              {COMUNIDAD.fechas.map((f) => (
                <View key={f.evento} style={styles.fecha}>
                  <EspecieIcon especie={f.especie} size="xs" />
                  <Text style={styles.fechaEvento}>{f.evento}</Text>
                  <Text style={styles.fechaDia}>{f.fecha}</Text>
                </View>
              ))}
            </Card>
            <Card>
              <CardTitle icon="sparkles-outline" title="Beneficios de un compañero de vida" color={C} />
              {COMUNIDAD.beneficios.map((b) => (
                <View key={b.texto} style={styles.benefit}>
                  <Ionicons name={b.icon as any} size={18} color={C} />
                  <Text style={styles.benefitText}>{b.texto}</Text>
                </View>
              ))}
            </Card>
          </>
        )}

        {tab === 'historias' && (
          <>
            <Text style={styles.small}>Las mejores respuestas se publican, previa aprobación.</Text>
            {COMUNIDAD.preguntas.map((q, i) => (
              <Card key={q}>
                <Text style={styles.q}>{q}</Text>
                <TextInput
                  style={styles.answer}
                  placeholder="Escribe tu respuesta…"
                  placeholderTextColor={colors.textMuted}
                  multiline
                  value={respuestas[i] ?? ''}
                  onChangeText={(t) => setRespuestas((r) => ({ ...r, [i]: t }))}
                />
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: spacing.huge, gap: spacing.lg },
  hero: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: C, borderRadius: 18, padding: spacing.lg },
  heroTitle: { ...typography.h4, color: '#FFF' },
  heroSub: { ...typography.bodySmall, color: '#FFFFFFD0' },
  postHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  postAutor: { ...typography.h4, color: colors.textPrimary },
  postMeta: { ...typography.caption, color: colors.textMuted },
  postText: { ...typography.body, color: colors.textPrimary, lineHeight: 22 },
  like: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start' },
  likeText: { ...typography.bodySmall, color: C, fontWeight: '700' },
  lock: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
  lockText: { ...typography.caption, color: colors.textMuted, flex: 1 },
  groups: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  group: { width: '48.5%', backgroundColor: colors.surfacePrimary, borderRadius: 16, padding: spacing.md, gap: 4, borderWidth: 1, borderColor: colors.borderSubtle },
  groupIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.module.comunidad.bg, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  groupName: { ...typography.bodySmall, fontWeight: '700', color: colors.textPrimary },
  groupMeta: { ...typography.caption, color: colors.textMuted },
  fecha: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  fechaEvento: { ...typography.body, color: colors.textPrimary, flex: 1 },
  fechaDia: { ...typography.bodySmall, fontWeight: '800', color: C },
  benefit: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  benefitText: { ...typography.bodySmall, color: colors.textSecondary, flex: 1, lineHeight: 20 },
  small: { ...typography.bodySmall, color: colors.textSecondary },
  q: { ...typography.h4, color: colors.textPrimary },
  answer: { minHeight: 80, borderWidth: 1.5, borderColor: colors.borderDefault, borderRadius: 12, padding: spacing.md, ...typography.body, color: colors.textPrimary, textAlignVertical: 'top' },
});
