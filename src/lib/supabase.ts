/**
 * PranaVet · Cliente Supabase
 * --------------------------------
 * Lee las credenciales desde las variables de entorno Expo (EXPO_PUBLIC_*).
 *
 * Antes de arrancar:
 *   1. Copia .env.example a .env
 *   2. Reemplaza EXPO_PUBLIC_SUPABASE_URL y EXPO_PUBLIC_SUPABASE_ANON_KEY
 *
 * Si las credenciales no están configuradas, el cliente se inicializa con
 * valores vacíos y las queries devolverán un array vacío (graceful degradation).
 * Esto permite que la app abra y se navegue aunque Supabase no esté conectado,
 * lo cual es útil para la demo de diciembre.
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

const isConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Storage compatible con web (static export) y nativo
const getStorage = () => {
  if (Platform.OS === 'web') {
    // En web static export, usar storage en memoria para evitar acceso a window/localStorage durante SSR
    const memoryStore: Record<string, string> = {};
    return {
      getItem: async (key: string) => memoryStore[key] ?? null,
      setItem: async (key: string, value: string) => { memoryStore[key] = value; },
      removeItem: async (key: string) => { delete memoryStore[key]; },
    };
  }
  return AsyncStorage;
};

let client: SupabaseClient | null = null;

if (isConfigured) {
  client = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      storage: getStorage(),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Cliente Supabase. Puede ser null si las credenciales no están configuradas.
 * Los consumidores deben usar el helper `supabase()` o los helpers de fetch
 * de este módulo, que ya manejan el caso null.
 */
export const supabase = client;

/**
 * Helper para los componentes: devuelve true si Supabase está configurado.
 * Úsalo para mostrar un aviso en la UI cuando la app esté en modo offline.
 */
export const isSupabaseConfigured = isConfigured;

/**
 * Wrapper de consulta que devuelve [] si Supabase no está configurado.
 * Uso:
 *   const razas = await safeQuery(() => supabase!.from('razas').select('*'));
 */
export async function safeQuery<T>(
  fn: () => Promise<{ data: T | null; error: { message: string } | null }>
): Promise<T> {
  if (!client) return [] as unknown as T;
  try {
    const { data, error } = await fn();
    if (error) {
      console.warn('[Supabase] query error:', error.message);
      return [] as unknown as T;
    }
    return (data ?? []) as T;
  } catch (e) {
    console.warn('[Supabase] query exception:', e);
    return [] as unknown as T;
  }
}
