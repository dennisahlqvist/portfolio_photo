import { useState } from 'react'
import { orthophotos } from '../data/orthophotos.js'
import OrthoMap from './OrthoMap.jsx'

export default function Maps() {
  const [activeId, setActiveId] = useState(orthophotos[0]?.id)
  const active = orthophotos.find((layer) => layer.id === activeId) || orthophotos[0]

  return (
    <section className="section" id="maps" aria-labelledby="maps-heading">
      <div className="section-heading">
        <p className="eyebrow">Maps</p>
        <h2 id="maps-heading">Orthophotos</h2>
        <p className="section-lead">
          WebODM orthophotos can be overlaid on OpenStreetMap. The sample layer is a
          generated placeholder centred on Åland, not a survey product.
        </p>
      </div>

      {orthophotos.length > 1 ? (
        <div className="filters" role="group" aria-label="Choose an orthophoto">
          {orthophotos.map((layer) => (
            <button
              key={layer.id}
              type="button"
              className={layer.id === active.id ? 'filter is-active' : 'filter'}
              aria-pressed={layer.id === active.id}
              onClick={() => setActiveId(layer.id)}
            >
              {layer.title}
            </button>
          ))}
        </div>
      ) : null}

      {active ? <OrthoMap key={active.id} layer={active} /> : <p className="empty-state">No maps yet.</p>}
    </section>
  )
}
