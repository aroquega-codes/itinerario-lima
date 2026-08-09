import type { Dia } from '../data/types'
import { EventoCard } from './EventoCard'
import { HERO_COLOR } from '../data/heroColors'
import { eventoPrincipal } from '../lib/categorias'
import { NAV_HEIGHT } from '../lib/layout'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const fmtFecha = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function DiaSection({ dia, index }: { dia: Dia; index: number }) {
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
  const titleOpacity = useTransform(entranceProgress, [0, 0.7, 1], [0, 0, 1])

  const principal = eventoPrincipal(dia.eventos)
  const fecha = fmtFecha.format(new Date(`${dia.fecha}T12:00:00`))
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
        className="relative flex items-end h-[80svh] md:h-auto md:min-h-svh md:p-10 overflow-hidden z-10"
        style={{ backgroundColor: colorDominante }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: principal?.imagen
              ? `linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.75) 100%), url(${principal.imagen})`
              : 'linear-gradient(160deg, #2a1e42 0%, #16171d 100%)',
            scale: imageScale,
          }}
        />

        <motion.div className="relative bg-black/40 p-6" style={{opacity: titleOpacity}}>
          <span className="inline-block text-white/60 text-sm font-medium tracking-wide first-letter:uppercase">
            {fecha}
          </span>
          <h2
            className="mt-1 text-3xl md:text-5xl font-bold text-white leading-tight"
          >
            {dia.nombre}
          </h2>
          <div className="overflow-hidden">
            {dia.resumen && <p className="mt-2 text-white/80 max-w-md">{dia.resumen}</p>}
          </div>
        </motion.div>
      </div>

      <div className="p-5 md:p-8 flex flex-col gap-4 md:overflow-y-auto md:max-h-sv">
        {dia.eventos.map((evento, index) => (
          <EventoCard
            key={evento.id}
            evento={evento}
            isLast={index === dia.eventos.length - 1}
          />
        ))}
      </div>
    </motion.section>
  )
}
