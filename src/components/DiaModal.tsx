import { useEffect } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { Dia } from '../data/types'
import { EventoCard } from './EventoCard'

const fmtFecha = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function DiaModal({ dia, onClose }: { dia: Dia | null; onClose: () => void }) {
  useEffect(() => {
    if (!dia) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [dia, onClose])

  return (
    <AnimatePresence>
      {dia && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full md:max-w-lg h-[85svh] md:h-auto md:max-h-[80svh] overflow-y-auto rounded-t-2xl md:rounded-2xl bg-neutral-950 border border-white/10 shadow-2xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-neutral-950/95 backdrop-blur border-b border-white/10 p-5 md:p-6">
              <div className="min-w-0">
                <span className="text-white/60 text-sm font-medium tracking-wide first-letter:uppercase">
                  {fmtFecha.format(new Date(`${dia.fecha}T12:00:00`))}
                </span>
                <h2 className="mt-0.5 text-xl md:text-2xl font-bold leading-tight">{dia.nombre}</h2>
                {dia.resumen && <p className="mt-1 text-sm text-white/70">{dia.resumen}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="shrink-0 rounded-full p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 md:p-6 flex flex-col gap-4">
              {dia.eventos.map((evento, index) => (
                <EventoCard
                  key={evento.id}
                  evento={evento}
                  isLast={index === dia.eventos.length - 1}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
