/**
 * PranaVet · Resumen calculado del compañero activo
 * (próximas fechas, último peso, etapa de vida) para Home y módulos.
 */

import { useMemo } from 'react';
import { useAppStore, useRegistros } from '../store/AppStore';
import {
  calcularEtapa, proximaDespExterna, proximaDespInterna, proximoPesaje, proximaVacuna,
} from '../utils/etapaVida';

export type Pendiente = { id: string; titulo: string; fecha: string; icon: string; modulo: 'salud' | 'fisico' };

export function useResumen() {
  const { activo } = useAppStore();
  const pesos = useRegistros('pesos');
  const vacunas = useRegistros('vacunas');
  const desps = useRegistros('desparasitaciones');

  return useMemo(() => {
    if (!activo) return null;
    const ultimoPeso = pesos.at(-1) ?? null;
    const etapa = calcularEtapa(activo.especie, activo.fecha_nacimiento, activo.peso_inicial_kg);
    const ultVac = vacunas.at(-1);
    const ultInt = desps.filter((d) => d.tipo === 'interna').at(-1);
    const ultExt = desps.filter((d) => d.tipo === 'externa').at(-1);

    const pendientes: Pendiente[] = [];
    if (ultVac) pendientes.push({ id: 'vac', titulo: 'Revacunación', fecha: proximaVacuna(ultVac.fecha), icon: 'shield-checkmark-outline', modulo: 'salud' });
    if (ultInt) pendientes.push({ id: 'int', titulo: 'Desparasitación interna', fecha: proximaDespInterna(ultInt.fecha, activo.fecha_nacimiento), icon: 'bug-outline', modulo: 'salud' });
    const extNext = ultExt ? proximaDespExterna(ultExt.fecha, ultExt.vigencia_dias) : null;
    if (extNext) pendientes.push({ id: 'ext', titulo: 'Desparasitación externa', fecha: extNext, icon: 'bug-outline', modulo: 'salud' });
    if (ultimoPeso) pendientes.push({ id: 'peso', titulo: 'Control de peso', fecha: proximoPesaje(ultimoPeso.fecha, etapa), icon: 'scale-outline', modulo: 'fisico' });
    pendientes.sort((a, b) => a.fecha.localeCompare(b.fecha));

    return { activo, etapa, ultimoPeso, pendientes, sinVacuna: !ultVac, sinDesp: !ultInt && !ultExt };
  }, [activo, pesos, vacunas, desps]);
}
