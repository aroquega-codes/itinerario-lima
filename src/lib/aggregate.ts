import type { Dia, Evento, Costo } from '../data/types'
import { costoTotal, costosDeDia } from '../data/types'

export interface CostoConOrigen {
  costo: Costo
  dia: Dia
  evento?: Evento
}

export function costosConOrigen(itinerario: Dia[]): CostoConOrigen[] {
  const filas: CostoConOrigen[] = []
  for (const dia of itinerario) {
    for (const evento of dia.eventos) {
      for (const costo of evento.costos ?? []) filas.push({ costo, dia, evento })
    }
    for (const costo of dia.costosOperativos ?? []) filas.push({ costo, dia })
  }
  return filas
}

export function totalIncluido(costos: Costo[], incluido: Record<string, boolean>): number {
  return costos.reduce((sum, c) => (incluido[c.id] ?? c.incluido ? sum + costoTotal(c) : sum), 0)
}

export function totalPorCategoria(
  filas: CostoConOrigen[],
  incluido: Record<string, boolean>,
): Record<string, number> {
  const totales: Record<string, number> = {}
  for (const { costo } of filas) {
    if (!(incluido[costo.id] ?? costo.incluido)) continue
    totales[costo.categoria] = (totales[costo.categoria] ?? 0) + costoTotal(costo)
  }
  return totales
}

export function totalPorDia(dia: Dia, incluido: Record<string, boolean>): number {
  return totalIncluido(costosDeDia(dia), incluido)
}

const formatoSoles = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
  maximumFractionDigits: 0,
})

export function soles(valor: number): string {
  return formatoSoles.format(valor)
}
