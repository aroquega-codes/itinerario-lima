import { useState } from 'react'
import { itinerario } from '../data/itinerario'
import type { Dia } from '../data/types'
import { categoriaBorde, categoriaColor, categoriaIcono, eventoPrincipal } from '../lib/categorias'
import { PAGE_TOP_PADDING } from '../lib/layout'
import { DiaModal } from '../components/DiaModal'

const ANIO = 2026
const MES = 7 // agosto (0-indexado)
const DIAS_SEMANA = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

const eventosPorDia = new Map(
  itinerario.map((dia) => [Number(dia.fecha.slice(-2)), dia]),
)

function construirGrilla(): (number | null)[][] {
  const primerDia = new Date(ANIO, MES, 1)
  const totalDias = new Date(ANIO, MES + 1, 0).getDate()
  // getDay(): 0=domingo..6=sábado -> lo convertimos a lunes=0..domingo=6
  const offset = (primerDia.getDay() + 6) % 7

  const celdas: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: totalDias }, (_, i) => i + 1),
  ]
  while (celdas.length % 7 !== 0) celdas.push(null)

  const semanas: (number | null)[][] = []
  for (let i = 0; i < celdas.length; i += 7) semanas.push(celdas.slice(i, i + 7))
  return semanas
}

export default function CalendarView() {
  const semanas = construirGrilla()
  const [diaSeleccionado, setDiaSeleccionado] = useState<Dia | null>(null)

  return (
    <main style={{ paddingTop: PAGE_TOP_PADDING }} className="pb-16 px-4 md:px-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Agosto 2026</h1>
      <p className="text-sm text-white/60 mb-8">
        Calendario del viaje de actividades desde el 12 hasta el 26 de Agosto.
      </p>

      <div className="grid grid-cols-7 gap-1.5 md:gap-2 mb-2 text-center text-[11px] md:text-xs font-semibold text-white/50 uppercase tracking-wide">
        {DIAS_SEMANA.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5 md:gap-2">
        {semanas.flatMap((semana, si) =>
          semana.map((numDia, di) => {
            if (numDia === null) return <div key={`${si}-${di}`} />

            const dia = eventosPorDia.get(numDia)
            const activo = numDia >= 12 && numDia <= 26
            const principal = dia ? eventoPrincipal(dia.eventos) : undefined
            const Icono = principal ? categoriaIcono[principal.categoria] : null
            const color = principal ? categoriaColor[principal.categoria] : ''
            const tieneEvento = activo && Boolean(dia)

            return (
              <button
                key={numDia}
                type="button"
                disabled={!tieneEvento}
                onClick={() => dia && setDiaSeleccionado(dia)}
                className={`aspect-square rounded-lg md:rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-colors ${tieneEvento
                    ? 'border-white/10 bg-white/[0.06] active:bg-white/10 md:hover:bg-white/10 cursor-pointer'
                    : activo
                      ? 'border-white/5 bg-white/[0.02]'
                      : 'border-white/5 bg-white/[0.02] opacity-30'
                  } ${tieneEvento ? `border-b-2 ${categoriaBorde[principal!.categoria]}` : ''}`}
              >
                <span
                  className={`text-xs md:text-sm font-semibold leading-none ${activo ? 'text-white' : 'text-white/40'
                    }`}
                >
                  {numDia}
                </span>
                {Icono && <Icono className={`size-3.5 md:size-4 ${color}`} />}
              </button>
            )
          }),
        )}
      </div>
      <p className='text-white/60 text-sm text-center'>
        Selecciona la fecha para conocer más del detalle
      </p>

      <DiaModal dia={diaSeleccionado} onClose={() => setDiaSeleccionado(null)} />
    </main>
  )
}
