-- ============================================================================
-- PranaVet · Tablas de registros por compañero de vida
-- Ejecutar en: Supabase Dashboard → SQL Editor → New query
--
-- NOTA DE SEGURIDAD (MVP/demo): las políticas permiten leer/escribir con la
-- clave pública porque aún no hay login. Antes de producción: activar Supabase
-- Auth, llenar companeros.tutor_id = auth.uid() y restringir las políticas.
-- ============================================================================

ALTER TABLE public.companeros ADD COLUMN IF NOT EXISTS razon_nombre TEXT;
ALTER TABLE public.companeros ADD COLUMN IF NOT EXISTS peso_inicial_kg NUMERIC;

CREATE TABLE IF NOT EXISTS public.registros_peso (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, peso_kg NUMERIC NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registros_condicion (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, puntuacion SMALLINT NOT NULL CHECK (puntuacion BETWEEN 1 AND 5), created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registros_vacuna (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, codigos TEXT[] NOT NULL DEFAULT '{}', observaciones TEXT, created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registros_desparasitacion (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('interna','externa')), fecha DATE NOT NULL, producto TEXT NOT NULL,
  observaciones TEXT, cobertura TEXT CHECK (cobertura IN ('pulgas','pulgas_garrapatas')), vigencia_dias INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registros_limpieza_dental (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, observaciones TEXT, tratamiento TEXT, created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registros_historia (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, tipo TEXT NOT NULL CHECK (tipo IN ('diagnostico','tratamiento','control')),
  titulo TEXT NOT NULL, detalle TEXT, veterinario TEXT, created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.documentos_clinicos (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, tipo TEXT NOT NULL, uri TEXT NOT NULL, nombre TEXT, created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registros_conducta (
  id UUID PRIMARY KEY, companero_id UUID NOT NULL REFERENCES public.companeros(id) ON DELETE CASCADE,
  fecha DATE NOT NULL, conductas SMALLINT[] NOT NULL DEFAULT '{}', created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS + políticas demo (anon) ------------------------------------------------
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'companeros','registros_peso','registros_condicion','registros_vacuna',
    'registros_desparasitacion','registros_limpieza_dental','registros_historia',
    'documentos_clinicos','registros_conducta'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', t || '_demo_all', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)', t || '_demo_all', t);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO anon', t);
  END LOOP;
END $$;
