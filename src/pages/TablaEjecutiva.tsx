import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronDown } from 'lucide-react'
import { itinerario } from '../data/itinerario'
import { costoTotal } from '../data/types'
import { costosConOrigen, totalIncluido, totalPorCategoria, soles, type CostoConOrigen } from '../lib/aggregate'
import { NAV_HEIGHT, PAGE_TOP_PADDING } from '../lib/layout'
import { useCosts } from '../state/CostsContext'

const categoriaLabel: Record<string, string> = {
  entrada: 'Entradas',
  comida: 'Comida',
  transporte: 'Transporte',
  alojamiento: 'Alojamiento',
  otros: 'Otros',
}

type GroupBy = 'dia' | 'categoria'
type SortBy = 'dia-asc' | 'dia-desc' | 'precio-desc' | 'precio-asc'

const groupOptions: { value: GroupBy; label: string }[] = [
  { value: 'dia', label: 'Día' },
  { value: 'categoria', label: 'Categoría' },
]

const sortOptions: { value: SortBy; label: string }[] = [
  { value: 'dia-asc', label: 'Día: más próximo' },
  { value: 'dia-desc', label: 'Día: más lejano' },
  { value: 'precio-desc', label: 'Precio: mayor a menor' },
  { value: 'precio-asc', label: 'Precio: menor a mayor' },
]

const formatoFecha = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

function fechaLegible(fechaISO: string): string {
  const texto = formatoFecha.format(new Date(`${fechaISO}T00:00:00`))
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

function compararFilas(a: CostoConOrigen, b: CostoConOrigen, sortBy: SortBy): number {
  switch (sortBy) {
    case 'precio-asc':
      return costoTotal(a.costo) - costoTotal(b.costo)
    case 'precio-desc':
      return costoTotal(b.costo) - costoTotal(a.costo)
    case 'dia-desc':
      return b.dia.fecha.localeCompare(a.dia.fecha)
    case 'dia-asc':
    default:
      return a.dia.fecha.localeCompare(b.dia.fecha)
  }
}

interface GrupoFilas {
  key: string
  label: string
  sublabel?: string
  filas: CostoConOrigen[]
}

function agruparFilas(filas: CostoConOrigen[], groupBy: GroupBy, sortBy: SortBy): GrupoFilas[] {
  const claves: { key: string; label: string; sublabel?: string }[] =
    groupBy === 'dia'
      ? [
          ...new Map(
            filas.map((f) => [
              f.dia.id,
              { key: f.dia.id, label: fechaLegible(f.dia.fecha), sublabel: f.dia.nombre },
            ]),
          ).values(),
        ]
      : Object.keys(categoriaLabel)
          .filter((cat) => filas.some((f) => f.costo.categoria === cat))
          .map((cat) => ({ key: cat, label: categoriaLabel[cat] ?? cat }))

  return claves.map(({ key, label, sublabel }) => ({
    key,
    label,
    sublabel,
    filas: filas
      .filter((f) => (groupBy === 'dia' ? f.dia.id === key : f.costo.categoria === key))
      .sort((a, b) => compararFilas(a, b, sortBy)),
  }))
}

export default function TablaEjecutiva() {
  const { incluido, toggle, reset } = useCosts()
  const filas = costosConOrigen(itinerario)
  const total = totalIncluido(
    filas.map((f) => f.costo),
    incluido,
  )
  const porCategoria = totalPorCategoria(filas, incluido)
  const sinConfirmar = filas.filter((f) => !f.costo.confirmado && (incluido[f.costo.id] ?? f.costo.incluido))

  const totalCardRef = useRef<HTMLDivElement>(null)
  const [showStickyTotal, setShowStickyTotal] = useState(false)
  const [groupBy, setGroupBy] = useState<GroupBy>('dia')
  const [sortBy, setSortBy] = useState<SortBy>('dia-asc')
  const grupos = agruparFilas(filas, groupBy, sortBy)

  useEffect(() => {
    const el = totalCardRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setShowStickyTotal(!entry.isIntersecting), {
      rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <main style={{ paddingTop: PAGE_TOP_PADDING }} className="pb-10 px-4 md:px-8 max-w-6xl mx-auto">
      <AnimatePresence>
        {showStickyTotal && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ top: NAV_HEIGHT }}
            className="md:hidden fixed inset-x-0 z-40 flex items-center justify-between gap-2 pl-4 pr-8 h-12 bg-black/40 backdrop-blur-md border-b border-white/10"
          >
            <span className="text-xs uppercase tracking-wide text-white/50">Total estimado</span>
            <span className="text-base font-bold">{soles(total)}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Tabla ejecutiva de costos</h1>
          <p className="text-white/60 mt-1">
            Desmarca lo que no quieran hacer para ver cómo cambia el presupuesto total.
          </p>
        </div>
        <button
          onClick={reset}
          className="text-sm px-3 py-1.5 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-colors"
        >
          Restablecer selección
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div ref={totalCardRef} className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-wide text-white/50">Total estimado</p>
          <p className="text-2xl font-bold mt-1">{soles(total)}</p>
        </div>
        {Object.entries(porCategoria).map(([cat, valor]) => (
          <div key={cat} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wide text-white/50">{categoriaLabel[cat] ?? cat}</p>
            <p className="text-2xl font-bold mt-1">{soles(valor)}</p>
          </div>
        ))}
      </div>

      {sinConfirmar.length > 0 && (
        <p className="text-xs text-amber-300/80 mb-4">
          ⚠ {sinConfirmar.length} costo(s) incluidos son estimados sin confirmar (precio no verificado en fuente oficial).
        </p>
      )}

      {/* Controles de agrupación y orden */}
      <div className="flex flex-wrap items-end gap-3 mb-4">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-white/50">Agrupar por</span>
          <div className="relative">
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as GroupBy)}
              className="appearance-none text-xs font-medium rounded-full border border-white/10 bg-white/5 pl-3 pr-8 py-1.5 text-white/70 outline-none focus:border-white/30"
            >
              {groupOptions.map((opcion) => (
                <option key={opcion.value} value={opcion.value} className="bg-black">
                  {opcion.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-white/50" />
          </div>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-white/50">Ordenar por</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="appearance-none text-xs font-medium rounded-full border border-white/10 bg-white/5 pl-3 pr-8 py-1.5 text-white/70 outline-none focus:border-white/30"
            >
              {sortOptions.map((opcion) => (
                <option key={opcion.value} value={opcion.value} className="bg-black">
                  {opcion.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-white/50" />
          </div>
        </label>
      </div>

      {/* Tabla: solo desktop/tablet */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/5 text-white/60 text-left">
            <tr>
              <th className="px-3 py-2 font-medium">Incluir</th>
              <th className="px-3 py-2 font-medium">Día</th>
              <th className="px-3 py-2 font-medium">Concepto</th>
              <th className="px-3 py-2 font-medium">Categoría</th>
              <th className="px-3 py-2 font-medium text-right">Costo unit.</th>
              <th className="px-3 py-2 font-medium text-right">Cant.</th>
              <th className="px-3 py-2 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {grupos.map((grupo) => (
              <Fragment key={grupo.key}>
                <tr className="border-t border-white/10 bg-white/[0.03]">
                  <td colSpan={7} className="px-3 py-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/50">{grupo.label}</p>
                    {grupo.sublabel && <p className="mt-0.5 text-xs text-white/40">{grupo.sublabel}</p>}
                  </td>
                </tr>
                {grupo.filas.map(({ costo, dia, evento }) => {
                  const activo = incluido[costo.id] ?? costo.incluido
                  return (
                    <tr
                      key={costo.id}
                      className={`border-t border-white/5 ${activo ? '' : 'opacity-40'}`}
                    >
                      <td className="px-3 py-2">
                        <input
                          type="checkbox"
                          checked={activo}
                          onChange={() => toggle(costo.id)}
                          className="size-4 accent-fuchsia-500"
                        />
                      </td>
                      <td className="px-3 py-2 text-white/60 whitespace-nowrap">{dia.nombre}</td>
                      <td className="px-3 py-2">
                        {costo.concepto}
                        {evento && <span className="text-white/40"> · {evento.nombre}</span>}
                        {!costo.confirmado && (
                          <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                            estimado
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-white/60">{categoriaLabel[costo.categoria] ?? costo.categoria}</td>
                      <td className="px-3 py-2 text-right">{soles(costo.costoUnitario)}</td>
                      <td className="px-3 py-2 text-right">{costo.cantidad}</td>
                      <td className="px-3 py-2 text-right font-medium">{soles(costoTotal(costo))}</td>
                    </tr>
                  )
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lista de cards: solo mobile */}
      <div className="flex flex-col gap-4 md:hidden">
        {grupos.map((grupo) => (
          <div key={grupo.key} className="flex flex-col gap-2">
            <div className="px-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/50">{grupo.label}</p>
              {grupo.sublabel && <p className="mt-0.5 text-xs text-white/40">{grupo.sublabel}</p>}
            </div>
            {grupo.filas.map(({ costo }) => {
              const activo = incluido[costo.id] ?? costo.incluido
              return (
                <button
                  key={costo.id}
                  type="button"
                  onClick={() => toggle(costo.id)}
                  className={`w-full text-left rounded-2xl border border-white/10 p-3.5 h-24 flex gap-3 items-start overflow-hidden transition-colors ${
                    activo ? 'bg-white/5' : 'bg-white/[0.02] opacity-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border ${
                      activo ? 'border-amber-400 bg-amber-400/20 text-amber-300' : 'border-white/20 text-transparent'
                    }`}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <div className="flex-1 min-w-0 h-full flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium leading-snug line-clamp-2">{costo.concepto}</p>
                      <p className="mt-1 text-xs text-white/50">{categoriaLabel[costo.categoria] ?? costo.categoria}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-semibold">{soles(costoTotal(costo))}</p>
                      {costo.cantidad > 1 && (
                        <p className="mt-1 text-xs text-white/50">
                          {costo.cantidad} × {soles(costo.costoUnitario)}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </main>
  )
}
