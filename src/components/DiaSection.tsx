import type { Dia } from '../data/types'
import { EventoCard } from './EventoCard'
import { totalPorDia } from '../lib/aggregate'
import { soles } from '../lib/aggregate'
import { useCosts } from '../state/CostsContext'
import { costosDeDia } from '../data/types'
import { HERO_COLOR } from '../data/heroColors'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const fmtFecha = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function DiaSection({ dia, index }: { dia: Dia; index: number }) {
  const { incluido } = useCosts()

  const NAV_HEIGHT = 56 // h-14 = 3.5rem = 56px

  const ref = useRef(null)

  // departure
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", `end ${NAV_HEIGHT}px`],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0])

  // arrival
  const { scrollYProgress: entranceProgress } = useScroll({
    target: ref,
    offset: ["start end", `start ${NAV_HEIGHT}px`],
  })
  const imageScale = useTransform(entranceProgress, [0, 0.7, 1], [1.05, 1.05, 1])

  const eventoPrincipal = dia.eventos.find((e) => e.imagen) ?? dia.eventos[0]
  const fecha = fmtFecha.format(new Date(`${dia.fecha}T12:00:00`))
  const total = totalPorDia(dia, incluido)
  const tieneCostos = costosDeDia(dia).length > 0
  const colorDominante = HERO_COLOR[dia.id] ?? '#2a1e42'

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    console.log(dia.id, latest)
  })

  return (
    <motion.section
      id={dia.id}
      ref={ref}
      className="min-h-[max(300px,100svh)] md:min-h-svh grid md:grid-cols-[1.05fr_1fr] border-b border-white/10 bg-black"
      style={{ opacity }}
    >
      <div
        className="relative flex items-end h-[70svh] md:h-auto md:min-h-svh p-6 md:p-10 overflow-hidden z-10"
        style={{ backgroundColor: colorDominante }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: eventoPrincipal?.imagen
              ? `linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.75) 100%), url(${eventoPrincipal.imagen})`
              : 'linear-gradient(160deg, #2a1e42 0%, #16171d 100%)',
            scale: imageScale,
          }}
        />

        <div className="relative">
          <span className="text-white/60 text-sm font-medium tracking-wide">
            Día {index + 1} · {fecha} (Progreso {scrollYProgress.get()})
          </span>
          <h2
            className="mt-1 text-3xl md:text-5xl font-bold text-white leading-tight"
          >
            {dia.nombre}
          </h2>
          <div className="overflow-hidden">
            {dia.resumen && <p className="mt-2 text-white/70 max-w-md">{dia.resumen}</p>}
            {tieneCostos && (
              <p className="mt-4 text-sm text-white/50">
                Estimado del día:{' '}
                <span className="text-white/90 font-semibold">{soles(total)}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 md:p-8 flex flex-col gap-4 md:overflow-y-auto md:max-h-sv">
        {dia.eventos.map((evento) => (
          <EventoCard key={evento.id} evento={evento} />
        ))}
      </div>
    </motion.section>
  )
}
