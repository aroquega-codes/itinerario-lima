import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { itinerario } from '../data/itinerario'
import { costosDeDia } from '../data/types'

const STORAGE_KEY = 'itinerario-lima:costos-incluidos'

function todosLosCostos() {
  return itinerario.flatMap((dia) => costosDeDia(dia).map((costo) => ({ dia, costo })))
}

function estadoInicial(): Record<string, boolean> {
  const base: Record<string, boolean> = {}
  for (const { costo } of todosLosCostos()) base[costo.id] = costo.incluido
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    if (guardado) return { ...base, ...JSON.parse(guardado) }
  } catch {
    // localStorage no disponible, seguimos con el default
  }
  return base
}

interface CostsContextValue {
  incluido: Record<string, boolean>
  toggle: (costoId: string) => void
  reset: () => void
}

const CostsContext = createContext<CostsContextValue | null>(null)

export function CostsProvider({ children }: { children: ReactNode }) {
  const [incluido, setIncluido] = useState<Record<string, boolean>>(estadoInicial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(incluido))
    } catch {
      // ignorar si no hay almacenamiento disponible
    }
  }, [incluido])

  const value = useMemo<CostsContextValue>(
    () => ({
      incluido,
      toggle: (costoId) => setIncluido((prev) => ({ ...prev, [costoId]: !prev[costoId] })),
      reset: () => setIncluido(estadoInicial()),
    }),
    [incluido],
  )

  return <CostsContext.Provider value={value}>{children}</CostsContext.Provider>
}

export function useCosts() {
  const ctx = useContext(CostsContext)
  if (!ctx) throw new Error('useCosts debe usarse dentro de <CostsProvider>')
  return ctx
}
