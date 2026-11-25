/**
 * PranaVet · Piezas de UI compartidas (pantallas de módulo).
 */

import React, { useState } from 'react';
import { LayoutAnimation, Platform, Pressable, StyleSheet, Text, TextInput, TextInputProps, UIManager, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme/colors';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type IconName = keyof typeof Ionicons.glyphMap;

/* ---------- Card ---------- */
export function Card({ children, style, accent }: { children: React.ReactNode; style?: ViewStyle; accent?: string }) {
  return (
    <View style={[styles.card, accent ? { borderLeftWidth: 3, borderLeftColor: accent } : null, style]}>
      {children}
    </View>
  );
}

export function CardTitle({ icon, title, color = colors.textPrimary, right }: {
  icon?: IconName; title: string; color?: string; right?: React.ReactNode;
}) {
  return (
    <View style={styles.cardTitleRow}>
      {icon ? (
        <View style={[styles.cardTitleIcon, { backgroundColor: color + '18' }]}>
          <Ionicons name={icon} size={18} color={color} />
        </View>
      ) : null}
      <Text style={styles.cardTitle}>{title}</Text>
      {right}
    </View>
  );
}

export function Body({ children, muted }: { children: React.ReactNode; muted?: boolean }) {
  return <Text style={[styles.body, muted && { color: colors.textMuted }]}>{children}</Text>;
}

export function Bullet({ text, color = colors.textMuted }: { text: string; color?: string }) {
  return (
    <View style={styles.bulletRow}>
      <View style={[styles.bulletDot, { backgroundColor: color }]} />
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
}

export function Numbered({ n, text, color }: { n: number; text: string; color: string }) {
  return (
    <View style={styles.bulletRow}>
      <View style={[styles.numCircle, { backgroundColor: color + '18' }]}>
        <Text style={[styles.numText, { color }]}>{n}</Text>
      </View>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
}

/* ---------- Callout ---------- */
type Tone = 'info' | 'warning' | 'success' | 'danger';
const TONES: Record<Tone, { bg: string; fg: string; icon: IconName }> = {
  info: { bg: colors.infoBg, fg: colors.infoInk, icon: 'information-circle' },
  warning: { bg: colors.warningBg, fg: colors.warningInk, icon: 'alert-circle' },
  success: { bg: colors.successBg, fg: colors.successInk, icon: 'checkmark-circle' },
  danger: { bg: colors.errorBg, fg: colors.errorInk, icon: 'warning' },
};
export function Callout({ text, tone = 'info', icon, title }: { text: string; tone?: Tone; icon?: IconName; title?: string }) {
  const t = TONES[tone];
  return (
    <View style={[styles.callout, { backgroundColor: t.bg }]}>
      <Ionicons name={icon ?? t.icon} size={18} color={t.fg} style={{ marginTop: 1 }} />
      <View style={{ flex: 1, gap: 2 }}>
        {title ? <Text style={[styles.calloutTitle, { color: t.fg }]}>{title}</Text> : null}
        <Text style={[styles.calloutText, { color: t.fg }]}>{text}</Text>
      </View>
    </View>
  );
}

/* ---------- Accordion ---------- */
export function Accordion({ title, icon, color = colors.brandPrimary, children, defaultOpen = false, badge }: {
  title: string; icon?: IconName; color?: string; children: React.ReactNode; defaultOpen?: boolean; badge?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <View style={styles.card}>
      <Pressable
        style={styles.accHeader}
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setOpen((v) => !v);
        }}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        {icon ? (
          <View style={[styles.cardTitleIcon, { backgroundColor: color + '18' }]}>
            <Ionicons name={icon} size={18} color={color} />
          </View>
        ) : null}
        <Text style={styles.cardTitle}>{title}</Text>
        {badge ? <View style={[styles.badge, { backgroundColor: color }]}><Text style={styles.badgeText}>{badge}</Text></View> : null}
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textMuted} />
      </Pressable>
      {open ? <View style={styles.accBody}>{children}</View> : null}
    </View>
  );
}

/* ---------- Segmented ---------- */
export function Segmented<T extends string>({ options, value, onChange, color = colors.brandPrimary }: {
  options: { value: T; label: string; icon?: IconName }[]; value: T; onChange: (v: T) => void; color?: string;
}) {
  return (
    <View style={styles.seg}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable key={o.value} style={[styles.segBtn, active && { backgroundColor: color }]} onPress={() => onChange(o.value)}>
            {o.icon ? <Ionicons name={o.icon} size={15} color={active ? '#FFF' : colors.textSecondary} /> : null}
            <Text style={[styles.segText, active && { color: '#FFF' }]} numberOfLines={1}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- Form ---------- */
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput placeholderTextColor={colors.textMuted} {...props} style={[styles.input, props.multiline && { height: 88, paddingTop: 12, textAlignVertical: 'top' }, props.style]} />
    </View>
  );
}

export function PrimaryButton({ title, onPress, disabled, color = colors.brandPrimary, icon }: {
  title: string; onPress: () => void; disabled?: boolean; color?: string; icon?: IconName;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.btn, { backgroundColor: color }, (disabled) && { opacity: 0.4 }, pressed && { opacity: 0.85 }]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
    >
      {icon ? <Ionicons name={icon} size={18} color="#FFF" /> : null}
      <Text style={styles.btnText}>{title}</Text>
    </Pressable>
  );
}

export function GhostButton({ title, onPress, color = colors.brandPrimary, icon }: {
  title: string; onPress: () => void; color?: string; icon?: IconName;
}) {
  return (
    <Pressable style={({ pressed }) => [styles.ghost, { borderColor: color + '40' }, pressed && { opacity: 0.7 }]} onPress={onPress}>
      {icon ? <Ionicons name={icon} size={18} color={color} /> : null}
      <Text style={[styles.ghostText, { color }]}>{title}</Text>
    </Pressable>
  );
}

/* ---------- Stat ---------- */
export function Stat({ label, value, sub, color = colors.textPrimary, icon }: {
  label: string; value: string; sub?: string; color?: string; icon?: IconName;
}) {
  return (
    <View style={styles.stat}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        {icon ? <Ionicons name={icon} size={13} color={colors.textMuted} /> : null}
        <Text style={styles.statLabel} numberOfLines={1}>{label}</Text>
      </View>
      <Text style={[styles.statValue, { color }]} numberOfLines={1} adjustsFontSizeToFit>{value}</Text>
      {sub ? <Text style={styles.statSub} numberOfLines={2}>{sub}</Text> : null}
    </View>
  );
}

/* ---------- Empty ---------- */
export function EmptyState({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={styles.empty}>
      <Ionicons name={icon} size={28} color={colors.textMuted} />
      <Text style={styles.emptyText}>{text}</Text>
    </View>
  );
}

/* ---------- Registro row ---------- */
export function RecordRow({ title, subtitle, meta, onDelete, color = colors.brandPrimary }: {
  title: string; subtitle?: string; meta?: string; onDelete?: () => void; color?: string;
}) {
  return (
    <View style={styles.recRow}>
      <View style={[styles.recDot, { backgroundColor: color }]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.recTitle}>{title}</Text>
        {subtitle ? <Text style={styles.recSub}>{subtitle}</Text> : null}
        {meta ? <Text style={[styles.recMeta, { color }]}>{meta}</Text> : null}
      </View>
      {onDelete ? (
        <Pressable onPress={onDelete} hitSlop={10} accessibilityLabel="Eliminar registro">
          <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfacePrimary,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  cardTitleIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { ...typography.h4, color: colors.textPrimary, flex: 1 },
  body: { ...typography.body, color: colors.textSecondary, lineHeight: 22 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  bulletDot: { width: 6, height: 6, borderRadius: 3, marginTop: 8 },
  bulletText: { ...typography.body, color: colors.textSecondary, flex: 1, lineHeight: 22 },
  numCircle: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  numText: { ...typography.caption, fontWeight: '700' },
  callout: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg },
  calloutTitle: { ...typography.bodySmall, fontWeight: '700' },
  calloutText: { ...typography.bodySmall, lineHeight: 20 },
  accHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  accBody: { gap: spacing.md },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeText: { ...typography.caption, color: '#FFF', fontWeight: '700' },
  seg: { flexDirection: 'row', backgroundColor: colors.surfaceTertiary, borderRadius: 12, padding: 4, gap: 4 },
  segBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, borderRadius: 9 },
  segText: { ...typography.bodySmall, fontWeight: '600', color: colors.textSecondary },
  label: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: '600' },
  input: {
    backgroundColor: colors.surfacePrimary, borderWidth: 1.5, borderColor: colors.borderDefault,
    borderRadius: 12, paddingHorizontal: spacing.md, height: 52, ...typography.bodyLg, color: colors.textPrimary,
  },
  btn: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center', borderRadius: 14, paddingVertical: 15 },
  btnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  ghost: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center', borderRadius: 14, paddingVertical: 13, borderWidth: 1.5 },
  ghostText: { fontSize: 15, fontWeight: '600' },
  stat: { flex: 1, backgroundColor: colors.surfaceSecondary, borderRadius: radius.lg, padding: spacing.md, gap: 2 },
  statLabel: { ...typography.caption, color: colors.textMuted, flexShrink: 1 },
  statValue: { fontSize: 20, fontWeight: '800' },
  statSub: { ...typography.caption, color: colors.textSecondary },
  empty: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.lg },
  emptyText: { ...typography.bodySmall, color: colors.textMuted, textAlign: 'center' },
  recRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
  recDot: { width: 8, height: 8, borderRadius: 4 },
  recTitle: { ...typography.body, color: colors.textPrimary, fontWeight: '600' },
  recSub: { ...typography.bodySmall, color: colors.textSecondary },
  recMeta: { ...typography.caption, fontWeight: '600', marginTop: 2 },
});
