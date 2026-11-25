/**
 * PranaVet · Store global
 * ------------------------
 * - Fuente de verdad local: AsyncStorage (la app funciona sin conexión).
 * - Sincronización best-effort con Supabase (tablas companeros + registros).
 *   Si una tabla no existe aún o falla la red, se registra un warning y la app
 *   sigue funcionando con los datos locales.
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';
import { AppData, Companero, EMPTY_DATA, ListaKey, Tutor } from './types';
import { buildDemoData } from './demoData';

const STORAGE_KEY = 'pranavet:data:v1';

export function uid(): string {
  // UUID v4 suficiente para identificadores locales y para Supabase (uuid).
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

// Mapeo colección local → tabla Supabase
const TABLAS: Record<ListaKey, string> = {
  pesos: 'registros_peso',
  condiciones: 'registros_condicion',
  vacunas: 'registros_vacuna',
  desparasitaciones: 'registros_desparasitacion',
  limpiezas: 'registros_limpieza_dental',
  historia: 'registros_historia',
  documentos: 'documentos_clinicos',
  conductas: 'registros_conducta',
};

async function syncUpsert(tabla: string, row: object) {
  if (!supabase) return;
  const { error } = await supabase.from(tabla).upsert(row);
  if (error) console.warn(`[sync] ${tabla}:`, error.message);
}

async function syncDelete(tabla: string, id: string) {
  if (!supabase) return;
  const { error } = await supabase.from(tabla).delete().eq('id', id);
  if (error) console.warn(`[sync] delete ${tabla}:`, error.message);
}

type Store = {
  data: AppData;
  ready: boolean;
  activo: Companero | null;
  setTutor: (t: Tutor) => void;
  addCompanero: (c: Omit<Companero, 'id' | 'created_at'>) => Companero;
  setActivo: (id: string) => void;
  addRegistro: <K extends ListaKey>(key: K, row: Omit<AppData[K][number], 'id' | 'companero_id'>) => void;
  removeRegistro: (key: ListaKey, id: string) => void;
  setAlimento: (tipoIndex: number) => void;
  toggleCepillado: () => void;
  resetAll: () => Promise<void>;
  loadDemo: () => void;
};

const Ctx = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(EMPTY_DATA);
  const [ready, setReady] = useState(false);
  const dataRef = useRef(data);
  dataRef.current = data;

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setData({ ...EMPTY_DATA, ...JSON.parse(raw) });
      })
      .catch((e) => console.warn('[store] load', e))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch((e) =>
      console.warn('[store] save', e),
    );
  }, [data, ready]);

  const activo = useMemo(
    () => data.companeros.find((c) => c.id === data.activoId) ?? data.companeros[0] ?? null,
    [data.companeros, data.activoId],
  );

  const setTutor = useCallback((t: Tutor) => setData((d) => ({ ...d, tutor: t })), []);

  const addCompanero = useCallback((c: Omit<Companero, 'id' | 'created_at'>) => {
    const nuevo: Companero = { ...c, id: uid(), created_at: new Date().toISOString() };
    setData((d) => ({ ...d, companeros: [...d.companeros, nuevo], activoId: nuevo.id }));
    syncUpsert('companeros', {
      id: nuevo.id,
      nombre: nuevo.nombre,
      especie: nuevo.especie,
      raza: nuevo.raza || null,
      sexo: nuevo.sexo,
      fecha_nacimiento: nuevo.fecha_nacimiento,
      estado_reproductivo: nuevo.estado_reproductivo,
    });
    return nuevo;
  }, []);

  const setActivo = useCallback((id: string) => setData((d) => ({ ...d, activoId: id })), []);

  const addRegistro = useCallback(
    <K extends ListaKey>(key: K, row: Omit<AppData[K][number], 'id' | 'companero_id'>) => {
      const companeroId = dataRef.current.activoId ?? dataRef.current.companeros[0]?.id;
      if (!companeroId) return;
      const full = { ...row, id: uid(), companero_id: companeroId } as AppData[K][number];
      setData((d) => ({ ...d, [key]: [...(d[key] as unknown[]), full] }));
      if (!companeroId.startsWith('demo-')) syncUpsert(TABLAS[key], full);
    },
    [],
  );

  const removeRegistro = useCallback((key: ListaKey, id: string) => {
    setData((d) => ({
      ...d,
      [key]: (d[key] as { id: string }[]).filter((r) => r.id !== id),
    }));
    if (!id.startsWith('demo-')) syncDelete(TABLAS[key], id);
  }, []);

  const setAlimento = useCallback((tipoIndex: number) => {
    setData((d) => {
      const id = d.activoId;
      if (!id) return d;
      return {
        ...d,
        alimentos: [...d.alimentos.filter((a) => a.companero_id !== id), { companero_id: id, tipo_index: tipoIndex }],
      };
    });
  }, []);

  const toggleCepillado = useCallback(() => {
    setData((d) => {
      const id = d.activoId;
      if (!id) return d;
      return { ...d, alertaCepillado: { ...d.alertaCepillado, [id]: !d.alertaCepillado[id] } };
    });
  }, []);

  const resetAll = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setData(EMPTY_DATA);
  }, []);

  // Datos de demostración: solo locales, no se sincronizan con Supabase.
  const loadDemo = useCallback(() => setData(buildDemoData()), []);

  const value = useMemo<Store>(
    () => ({ data, ready, activo, setTutor, addCompanero, setActivo, addRegistro, removeRegistro, setAlimento, toggleCepillado, resetAll, loadDemo }),
    [data, ready, activo, setTutor, addCompanero, setActivo, addRegistro, removeRegistro, setAlimento, toggleCepillado, resetAll, loadDemo],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppStore debe usarse dentro de AppStoreProvider');
  return ctx;
}

/** Registros del compañero activo para una colección, ordenados por fecha ascendente. */
export function useRegistros<K extends ListaKey>(key: K): AppData[K] {
  const { data, activo } = useAppStore();
  return useMemo(() => {
    if (!activo) return [] as unknown as AppData[K];
    return (data[key] as { companero_id: string; fecha: string }[])
      .filter((r) => r.companero_id === activo.id)
      .sort((a, b) => a.fecha.localeCompare(b.fecha)) as unknown as AppData[K];
  }, [data, key, activo]);
}
