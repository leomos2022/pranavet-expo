/**
 * PranaVet · RazaPicker
 * ============================================
 * Selector de raza con autocompletado (estilo Duolingo):
 *  - Input editable que filtra mientras el tutor escribe.
 *  - Dropdown flotante con sugerencias (máx 8 resultados).
 *  - Estado vacío claro: "Sin coincidencias — usa el botón 'Otra raza'".
 *  - Cuando el tutor selecciona una raza, se cierra el dropdown y se muestra
 *    un check + peso orientativo (si la base lo trae).
 *
 * TERMINOLOGÍA: "canino"/"felino" en UI (no "perro"/"gato").
 * Datos: src/data/razas.ts (932 caninas + 135 felinas, Wikidata).
 */

import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Pressable,
  Keyboard,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/colors';
import {
  buscarRazas,
  capitalizarRaza,
  Raza,
  EspecieRaza,
} from '../data/razas';

type RazaPickerProps = {
  /** Especie del compañero de vida para filtrar el catálogo. */
  especie: EspecieRaza;
  /** Raza actualmente seleccionada (controlado). */
  value: string;
  /** Callback cuando cambia el valor (seleccionado o escrito libremente). */
  onChange: (raza: string) => void;
  /** Si la raza no aparece, se permite texto libre (default: true). */
  allowFreeText?: boolean;
  placeholder?: string;
  label?: string;
};

export function RazaPicker({
  especie,
  value,
  onChange,
  allowFreeText = true,
  placeholder = 'Escribe para buscar…',
  label,
}: RazaPickerProps) {
  const [query, setQuery] = useState(value);
  const [focused, setFocused] = useState(false);

  // Resync si el padre cambia value externamente
  React.useEffect(() => {
    if (!focused) setQuery(value);
  }, [value, focused]);

  const suggestions = useMemo<Raza[]>(() => {
    if (!focused) return [];
    return buscarRazas(especie, query, 8);
  }, [especie, query, focused]);

  const exactMatch = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.trim().toLowerCase();
    return suggestions.find((s) => s.nombre.toLowerCase() === q) ?? null;
  }, [query, suggestions]);

  const showDropdown = focused && suggestions.length > 0;

  const handleSelect = (raza: Raza) => {
    onChange(raza.nombre);
    setQuery(raza.nombre);
    setFocused(false);
    Keyboard.dismiss();
  };

  const handleBlur = () => {
    // Si escribió algo que no coincide, permitimos texto libre.
    if (allowFreeText && query.trim()) {
      onChange(query.trim());
    }
    setFocused(false);
  };

  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.inputWrap, focused && styles.inputWrapFocused]}>
        <Ionicons
          name="search-outline"
          size={18}
          color={focused ? colors.brandPrimary : colors.textMuted}
          style={styles.inputIcon}
        />
        <TextInput
          style={styles.input}
          value={query}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          onFocus={() => {
            setFocused(true);
            // Al enfocar, dejamos el texto actual para que siga filtrando
          }}
          onChangeText={(t) => {
            setQuery(t);
            if (allowFreeText) onChange(t);
          }}
          onBlur={handleBlur}
          autoCapitalize="words"
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 ? (
          <TouchableOpacity
            onPress={() => {
              setQuery('');
              onChange('');
              setFocused(true);
            }}
            accessibilityRole="button"
            accessibilityLabel="Limpiar"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ) : null}
        {exactMatch ? (
          <Ionicons
            name="checkmark-circle"
            size={20}
            color={colors.success}
            style={styles.checkIcon}
          />
        ) : null}
      </View>

      {showDropdown ? (
        <View style={styles.dropdown}>
          <FlatList
            data={suggestions}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled
            scrollEnabled
            keyExtractor={(item, idx) => `${item.nombre}-${idx}`}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
                onPress={() => handleSelect(item)}
              >
                <Text style={styles.itemName} numberOfLines={1}>
                  {capitalizarRaza(item.nombre)}
                </Text>
                {item.pesoKg ? (
                  <Text style={styles.itemMeta}>~{item.pesoKg} kg</Text>
                ) : null}
              </Pressable>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      ) : null}

      {focused && suggestions.length === 0 && query.trim() && allowFreeText ? (
        <View style={styles.noMatchRow}>
          <Ionicons name="information-circle-outline" size={16} color={colors.info} />
          <Text style={styles.noMatchText}>
            Sin coincidencias exactas. Puedes escribir el nombre libremente.
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfacePrimary,
    borderWidth: 1.5,
    borderColor: colors.borderDefault,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    height: 52,
  },
  inputWrapFocused: {
    borderColor: colors.brandPrimary,
    borderWidth: 2,
  },
  inputIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    padding: 0, // reset para evitar que el input agregue padding propio
    height: '100%',
    ...Platform.select({
      android: { textAlignVertical: 'center' },
    }),
  },
  checkIcon: {
    marginLeft: spacing.xs,
  },
  dropdown: {
    marginTop: spacing.xs,
    backgroundColor: colors.surfacePrimary,
    borderWidth: 1,
    borderColor: colors.borderDefault,
    borderRadius: 12,
    maxHeight: 260,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfacePrimary,
  },
  itemPressed: {
    backgroundColor: colors.module.animal.bg,
  },
  itemName: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  itemMeta: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  separator: {
    height: 1,
    backgroundColor: colors.borderSubtle,
    marginHorizontal: spacing.md,
  },
  noMatchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  noMatchText: {
    ...typography.caption,
    color: colors.info,
    flex: 1,
  },
});
