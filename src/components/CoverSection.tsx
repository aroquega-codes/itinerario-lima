import { ChevronDown } from 'lucide-react'
import { NAV_HEIGHT } from '../lib/layout'

const fmtFecha = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long' })
const fmtAnio = new Intl.DateTimeFormat('es-PE', { year: 'numeric' })

export function CoverSection({ desde, hasta }: { desde: string; hasta: string }) {
  const inicio = new Date(`${desde}T12:00:00`)
  const fin = new Date(`${hasta}T12:00:00`)
  const rango = `${fmtFecha.format(inicio)} – ${fmtFecha.format(fin)}, ${fmtAnio.format(fin)}`

  return (
    <section
      className="relative flex flex-col items-center justify-center gap-4 border-b border-white/10 bg-black text-center px-6"
      style={{ minHeight: `calc(100svh - ${NAV_HEIGHT}px)` }}
    >
      <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight first-letter:uppercase">
        De viaje por Lima
      </h1>
      <p className="text-white/50 text-sm md:text-base font-medium tracking-wide">{rango}</p>

      <ChevronDown
        className="absolute bottom-8 text-white/80 animate-bounce"
        size={28}
        strokeWidth={2}
      />
    </section>
  )
}
