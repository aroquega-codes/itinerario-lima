export type CategoriaEvento =
  | 'museo'
  | 'espectaculo'
  | 'gastronomia'
  | 'naturaleza'
  | 'traslado'
  | 'libre'
  | 'compras'
  | 'arqueologia'

export type EstadoEvento = 'confirmado' | 'opcional' | 'pendiente-reserva'

export type CategoriaCosto =
  | 'entrada'
  | 'comida'
  | 'transporte'
  | 'alojamiento'
  | 'otros'

export interface Referencia {
  titulo: string
  url: string
}

export interface Lugar {
  nombre: string
  direccion?: string
  mapsUrl?: string
}

export interface Costo {
  id: string
  concepto: string
  costoUnitario: number
  cantidad: number
  categoria: CategoriaCosto
  /** true = se cuenta en los totales por defecto; el usuario puede desactivarlo en la tabla ejecutiva */
  incluido: boolean
  /** true si el precio viene de una fuente confirmada; false si es un estimado a validar */
  confirmado: boolean
  notas?: string
}

export interface Evento {
  id: string
  nombre: string
  horaInicio?: string
  horaFin?: string
  /** false = horario tentativo, se marca distinto en la UI */
  horaConfirmada: boolean
  descripcion: string
  lugar?: Lugar
  imagen?: string
  referencias?: Referencia[]
  categoria: CategoriaEvento
  estado: EstadoEvento
  costos?: Costo[]
}

export interface Dia {
  id: string
  fecha: string // ISO yyyy-mm-dd
  nombre: string
  resumen?: string
  eventos: Evento[]
  /** gastos del día no atados a un evento puntual (almuerzo libre, taxis, etc.) */
  costosOperativos?: Costo[]
}

export function costoTotal(c: Costo): number {
  return c.costoUnitario * c.cantidad
}

export function costosDeDia(dia: Dia): Costo[] {
  return [...dia.eventos.flatMap((e) => e.costos ?? []), ...(dia.costosOperativos ?? [])]
}
