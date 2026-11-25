-- ============================================================================
-- PranaVet · Setup inicial de Supabase
-- Ejecutar en: Dashboard → SQL Editor → New query
-- ============================================================================

-- 1. Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- TABLA: predisposiciones
-- 315 filas: 199 caninos + 116 felinos
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.predisposiciones (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  especie       TEXT NOT NULL CHECK (especie IN ('canino', 'felino')),
  raza          TEXT NOT NULL,
  enfermedad    TEXT NOT NULL,
  notas_lectura_rapida  TEXT,
  factor_riesgo         TEXT,
  factor_protector      TEXT,
  riesgo_potencial      TEXT,
  edad_presentacion     TEXT,
  observaciones         TEXT,
  aplica_a_todas        BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- TABLA: etapas_vida_caninas
-- 16 filas: 4 etapas × 4 tamaños
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.etapas_vida_caninas (
  id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  etapa                TEXT NOT NULL,
  tamano               TEXT NOT NULL CHECK (tamano IN ('miniatura', 'pequeno', 'mediano', 'grande')),
  peso_min_kg          NUMERIC,
  peso_max_kg          NUMERIC,
  edad_min_meses       INTEGER,
  edad_max_meses       INTEGER,
  comentario           TEXT,
  pruebas_a_programar  TEXT
);

-- ============================================================================
-- TABLA: companeros (compañeros de vida registrados por el tutor)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.companeros (
  id                     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tutor_id               UUID,
  nombre                 TEXT NOT NULL,
  especie                TEXT NOT NULL CHECK (especie IN ('canino', 'felino')),
  raza                   TEXT,
  sexo                   TEXT CHECK (sexo IN ('macho', 'hembra')),
  fecha_nacimiento       DATE,
  estado_reproductivo    TEXT,
  fecha_ultima_vacuna    DATE,
  tipo_ultima_vacuna     TEXT,
  fecha_desp_interna     DATE,
  fecha_desp_externa     DATE,
  created_at             TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.predisposiciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.etapas_vida_caninas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companeros ENABLE ROW LEVEL SECURITY;

-- DROP previo por si ya existían (idempotente)
DROP POLICY IF EXISTS "predisposiciones_select_anon"      ON public.predisposiciones;
DROP POLICY IF EXISTS "etapas_vida_caninas_select_anon"   ON public.etapas_vida_caninas;
DROP POLICY IF EXISTS "companeros_insert_anon"             ON public.companeros;
DROP POLICY IF EXISTS "companeros_select_anon"             ON public.companeros;

-- Políticas de lectura pública (datos de referencia)
CREATE POLICY "predisposiciones_select_anon"
  ON public.predisposiciones FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "etapas_vida_caninas_select_anon"
  ON public.etapas_vida_caninas FOR SELECT
  TO anon, authenticated
  USING (true);

-- Políticas para companeros
CREATE POLICY "companeros_insert_anon"
  ON public.companeros FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "companeros_select_anon"
  ON public.companeros FOR SELECT
  TO anon, authenticated
  USING (true);

-- ============================================================================
-- GRANTs
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON public.predisposiciones TO anon;
GRANT SELECT ON public.etapas_vida_caninas TO anon;
GRANT SELECT, INSERT ON public.companeros TO anon;
