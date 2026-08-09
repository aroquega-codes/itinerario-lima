import { itinerario } from '../data/itinerario'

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

  return (
    <main className="pt-24 pb-16 px-4 md:px-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Agosto 2026</h1>
      <p className="text-white/60 mb-8">Viaje activo del 12 al 26 · el resto del mes aparece atenuado.</p>

      <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-semibold text-white/50 uppercase tracking-wide">
        {DIAS_SEMANA.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {semanas.flatMap((semana, si) =>
          semana.map((numDia, di) => {
            if (numDia === null) return <div key={`${si}-${di}`} />
            const dia = eventosPorDia.get(numDia)
            const activo = numDia >= 12 && numDia <= 26

            return (
              <div
                key={numDia}
                className={`min-h-28 rounded-xl border p-2 flex flex-col gap-1 transition-opacity ${
                  activo
                    ? 'border-white/15 bg-white/5'
                    : 'border-white/5 bg-white/[0.02] opacity-35'
                }`}
              >
                <span className={`text-sm font-semibold ${activo ? 'text-white' : 'text-white/40'}`}>
                  {numDia}
                </span>
                {dia && (
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] leading-tight font-medium text-fuchsia-300">
                      {dia.nombre}
                    </span>
                    {dia.eventos.slice(0, 2).map((e) => (
                      <span key={e.id} className="text-[10px] leading-tight text-white/60 truncate">
                        {e.horaInicio ? `${e.horaInicio} ` : ''}
                        {e.nombre}
                      </span>
                    ))}
                    {dia.eventos.length > 2 && (
                      <span className="text-[10px] text-white/40">+{dia.eventos.length - 2} más</span>
                    )}
                  </div>
                )}
              </div>
            )
          }),
        )}
      </div>
    </main>
  )
}
