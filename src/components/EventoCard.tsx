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
  MapPin,
} from 'lucide-react'
import type { Evento } from '../data/types'

const categoriaIcono: Record<Evento['categoria'], LucideIcon> = {
  museo: Landmark,
  espectaculo: Drama,
  gastronomia: UtensilsCrossed,
  naturaleza: Trees,
  traslado: Car,
  libre: Coffee,
  compras: ShoppingBag,
  arqueologia: Pyramid,
}

const categoriaLabel: Record<Evento['categoria'], string> = {
  museo: 'Museo',
  espectaculo: 'Espectáculo',
  gastronomia: 'Gastronomía',
  naturaleza: 'Naturaleza',
  traslado: 'Traslado',
  libre: 'Libre',
  compras: 'Compras',
  arqueologia: 'Arqueología',
}

const estadoLabel: Record<Evento['estado'], string> = {
  confirmado: 'Confirmado',
  opcional: 'Opcional',
  'pendiente-reserva': 'Reservar antes',
}

export function EventoCard({ evento, isLast = false }: { evento: Evento; isLast?: boolean }) {
  const CategoriaIcon = categoriaIcono[evento.categoria]

  return (
    <article className="rounded-2xl p-4 flex gap-4">
      {evento.horaInicio && (
        <div className="flex flex-col items-center w-16 shrink-0 pt-0.5 text-center">
          <span className="text-base font-semibold text-amber-400 leading-tight whitespace-nowrap">
            {evento.horaInicio}
          </span>
          {evento.horaFin && (
            <span className="text-xs font-medium text-amber-400/70 leading-tight whitespace-nowrap">
              {evento.horaFin}
            </span>
          )}
          {!evento.horaConfirmada && (
            <span className="text-[10px] text-white/40 mt-0.5">tentativo</span>
          )}
          {!isLast && <span className="flex-1 w-0.5 bg-amber-400/50 mt-2 -mb-4 rounded-full" />}
        </div>
      )}

      <div className="min-w-0 flex-1">
        {evento.estado !== 'confirmado' && evento.estado !== 'opcional' && (
          <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/70 mb-1.5">
            {estadoLabel[evento.estado]}
          </span>
        )}

        <h3 className="text-lg font-semibold leading-snug">
          {evento.nombre}
          {evento.estado === 'opcional' && (
            <span className="text-white/50 font-normal"> (Opcional)</span>
          )}
        </h3>
        <p className="mt-1 text-sm text-white/70 leading-relaxed">{evento.descripcion}</p>

        <div className="mt-3 space-y-1.5 text-sm">
          <div className="flex items-center gap-1.5 text-white/60">
            <CategoriaIcon className="size-4 shrink-0" />
            <span>{categoriaLabel[evento.categoria]}</span>
          </div>

          {evento.lugar?.mapsUrl && (
            <a
              href={evento.lugar.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-white underline underline-offset-2"
            >
              <MapPin className="size-4 shrink-0" />
              <span>{evento.lugar.nombre}</span>
            </a>
          )}
          {!evento.lugar?.mapsUrl && evento.lugar?.nombre && (
            <div className="flex items-center gap-1.5 text-white/60">
              <MapPin className="size-4 shrink-0" />
              <span>{evento.lugar.nombre}</span>
            </div>
          )}
        </div>

        {evento.referencias && evento.referencias.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {evento.referencias.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="text-white/50 hover:text-white underline underline-offset-2"
              >
                {ref.titulo} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
