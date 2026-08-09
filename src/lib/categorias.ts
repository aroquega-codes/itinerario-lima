import type { LucideIcon } from 'lucide-react'
import {
  Landmark,
  Drama,
  UtensilsCrossed,
  Trees,
  Car,
  Coffee,
  ShoppingBag,
  Pyramid,
} from 'lucide-react'
import type { CategoriaEvento } from '../data/types'

export const categoriaIcono: Record<CategoriaEvento, LucideIcon> = {
  museo: Landmark,
  espectaculo: Drama,
  gastronomia: UtensilsCrossed,
  naturaleza: Trees,
  traslado: Car,
  libre: Coffee,
  compras: ShoppingBag,
  arqueologia: Pyramid,
}

export const categoriaLabel: Record<CategoriaEvento, string> = {
  museo: 'Museo',
  espectaculo: 'Espectáculo',
  gastronomia: 'Gastronomía',
  naturaleza: 'Naturaleza',
  traslado: 'Traslado',
  libre: 'Libre',
  compras: 'Compras',
  arqueologia: 'Arqueología',
}

/** Clases de color (texto) por categoría, usadas para el ícono/subrayado representativo del día en el calendario. */
export const categoriaColor: Record<CategoriaEvento, string> = {
  museo: 'text-fuchsia-300',
  espectaculo: 'text-purple-300',
  gastronomia: 'text-amber-300',
  naturaleza: 'text-emerald-300',
  traslado: 'text-sky-300',
  libre: 'text-cyan-300',
  compras: 'text-pink-300',
  arqueologia: 'text-orange-300',
}

export const categoriaBorde: Record<CategoriaEvento, string> = {
  museo: 'border-fuchsia-300',
  espectaculo: 'border-purple-300',
  gastronomia: 'border-amber-300',
  naturaleza: 'border-emerald-300',
  traslado: 'border-sky-300',
  libre: 'border-cyan-300',
  compras: 'border-pink-300',
  arqueologia: 'border-orange-300',
}

/** El evento que mejor representa el día: el primero con imagen (héroe visual), o si no hay, el primero de la lista. */
export function eventoPrincipal<T extends { imagen?: string }>(eventos: T[]): T | undefined {
  return eventos.find((e) => e.imagen) ?? eventos[0]
}
