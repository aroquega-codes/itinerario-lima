import { itinerario } from '../data/itinerario'
import { DiaSection } from '../components/DiaSection'
import ReactLenis from 'lenis/react'

export default function ScrollView() {
  return (
    <main>
      <div className='h-14'/>
      <ReactLenis root options={{allowNestedScroll: true}}>
        {itinerario.map((dia, i) => (
          <DiaSection key={dia.id} dia={dia} index={i} />
        ))}
      </ReactLenis>
    </main>
  )
}
