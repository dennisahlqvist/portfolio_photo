import { useState } from 'react'
import { orthophotos } from '../data/orthophotos.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizedField } from '../i18n/translations.js'
import OrthoMap from './OrthoMap.jsx'

export default function Maps() {
  const { lang, t } = useLanguage()
  const [activeId, setActiveId] = useState(orthophotos[0]?.id)
  const active = orthophotos.find((layer) => layer.id === activeId) || orthophotos[0]

  return (
    <section className="section" id="maps" aria-labelledby="maps-heading">
      <div className="section-heading">
        <p className="eyebrow">{t('mapsEyebrow')}</p>
        <h2 id="maps-heading">{t('mapsTitle')}</h2>
        <p className="section-lead">{t('mapsLead')}</p>
      </div>

      {orthophotos.length > 1 ? (
        <div className="filters" role="group" aria-label={t('chooseOrthophoto')}>
          {orthophotos.map((layer) => (
            <button
              key={layer.id}
              type="button"
              className={layer.id === active.id ? 'filter is-active' : 'filter'}
              aria-pressed={layer.id === active.id}
              onClick={() => setActiveId(layer.id)}
            >
              {localizedField(layer, 'title', lang)}
            </button>
          ))}
        </div>
      ) : null}

      {active ? (
        <OrthoMap key={active.id} layer={active} />
      ) : (
        <p className="empty-state">{t('mapsEmpty')}</p>
      )}
    </section>
  )
}
