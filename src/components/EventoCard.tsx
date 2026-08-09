import type { Evento } from '../data/types'
import { costoTotal } from '../data/types'
import { soles } from '../lib/aggregate'

const categoriaColor: Record<Evento['categoria'], string> = {
  museo: 'bg-sky-500/20 text-sky-300',
  espectaculo: 'bg-fuchsia-500/20 text-fuchsia-300',
  gastronomia: 'bg-amber-500/20 text-amber-300',
  naturaleza: 'bg-emerald-500/20 text-emerald-300',
  traslado: 'bg-neutral-500/20 text-neutral-300',
  libre: 'bg-indigo-500/20 text-indigo-300',
  compras: 'bg-pink-500/20 text-pink-300',
  arqueologia: 'bg-orange-500/20 text-orange-300',
}

const estadoLabel: Record<Evento['estado'], string> = {
  confirmado: 'Confirmado',
  opcional: 'Opcional',
  'pendiente-reserva': 'Reservar antes',
}

export function EventoCard({ evento }: { evento: Evento }) {
  const total = (evento.costos ?? []).reduce((sum, c) => sum + costoTotal(c), 0)

  return (
    <article className="rounded-2xl p-4">
      <div className="flex flex-wrap items-center gap-2 mb-1.5">
        <span className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${categoriaColor[evento.categoria]}`}>
          {evento.categoria}
        </span>
        {evento.estado !== 'confirmado' && (
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/70">
            {estadoLabel[evento.estado]}
          </span>
        )}
        {evento.horaInicio && (
          <span className="text-[11px] text-white/50 ml-auto">
            {evento.horaInicio}
            {evento.horaFin ? `–${evento.horaFin}` : ''}
            {!evento.horaConfirmada && ' (tentativo)'}
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold leading-snug">{evento.nombre}</h3>
      <p className="mt-1 text-sm text-white/70 leading-relaxed">{evento.descripcion}</p>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
        {evento.lugar?.mapsUrl && (
          <a
            href={evento.lugar.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sky-300 hover:text-sky-200 underline underline-offset-2"
          >
            📍 {evento.lugar.nombre}
          </a>
        )}
        {!evento.lugar?.mapsUrl && evento.lugar?.nombre && (
          <span className="text-white/50">📍 {evento.lugar.nombre}</span>
        )}
        {total > 0 && <span className="text-white/80 font-medium">{soles(total)}</span>}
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
    </article>
  )
}
