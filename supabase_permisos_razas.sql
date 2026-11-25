-- ============================================================================
-- PranaVet · Permisos para tabla razas + RLS
-- Ejecutar en: Dashboard → SQL Editor → New query
-- ============================================================================

-- Habilitar RLS
ALTER TABLE public.razas ENABLE ROW LEVEL SECURITY;

-- Política de lectura pública (tabla de referencia)
DROP POLICY IF EXISTS "razas_select_anon" ON public.razas;
CREATE POLICY "razas_select_anon"
  ON public.razas FOR SELECT
  TO anon, authenticated
  USING (true);

-- Grant
GRANT SELECT ON public.razas TO anon;

-- Verificar estructura de la tabla razas
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'razas'
ORDER BY ordinal_position;
