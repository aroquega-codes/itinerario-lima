import { itinerario } from '../data/itinerario'
import { costoTotal } from '../data/types'
import { costosConOrigen, totalIncluido, totalPorCategoria, soles } from '../lib/aggregate'
import { PAGE_TOP_PADDING } from '../lib/layout'
import { useCosts } from '../state/CostsContext'

const categoriaLabel: Record<string, string> = {
  entrada: 'Entradas',
  comida: 'Comida',
  transporte: 'Transporte',
  alojamiento: 'Alojamiento',
  otros: 'Otros',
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

  return (
    <main style={{ paddingTop: PAGE_TOP_PADDING }} className="pb-24 px-4 md:px-8 max-w-6xl mx-auto">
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
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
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

      <div className="overflow-x-auto rounded-2xl border border-white/10">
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
            {filas.map(({ costo, dia, evento }) => {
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
          </tbody>
        </table>
      </div>
    </main>
  )
}
