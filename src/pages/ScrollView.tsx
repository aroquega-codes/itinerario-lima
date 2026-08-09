import { itinerario } from '../data/itinerario'
import { DiaSection } from '../components/DiaSection'
import { CoverSection } from '../components/CoverSection'
import { NAV_HEIGHT } from '../lib/layout'
import ReactLenis from 'lenis/react'

export default function ScrollView() {
  return (
    <main>
      <div style={{ height: NAV_HEIGHT }} />
      <ReactLenis root options={{allowNestedScroll: true}}>
        <CoverSection desde={itinerario[0].fecha} hasta={itinerario[itinerario.length - 1].fecha} />
        {itinerario.map((dia, i) => (
          <DiaSection key={dia.id} dia={dia} index={i} />
        ))}
      </ReactLenis>
    </main>
  )
}
