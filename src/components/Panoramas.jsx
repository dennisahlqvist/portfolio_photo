import { canViewPanorama, panoramas } from '../data/panoramas.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatPanoramaDate, localizedField } from '../i18n/translations.js'
import { panoramaUrl } from '../utils/photoUrl.js'

export default function Panoramas({ onOpen }) {
  const { lang, t } = useLanguage()

  return (
    <section className="section section-alt" id="panoramas" aria-labelledby="panoramas-heading">
      <div className="section-heading">
        <p className="eyebrow">{t('panoramasEyebrow')}</p>
        <h2 id="panoramas-heading">{t('panoramasTitle')}</h2>
        <p className="section-lead">{t('panoramasLead')}</p>
      </div>

      <ul className="pano-grid">
        {panoramas.map((panorama) => {
          const viewable = canViewPanorama(panorama)
          const viewIndex = panoramas.filter(canViewPanorama).findIndex((item) => item.id === panorama.id)
          const title = localizedField(panorama, 'title', lang)
          const body = (
            <>
              <img
                src={panoramaUrl(panorama.preview)}
                alt={localizedField(panorama, 'alt', lang) || panorama.alt}
                loading="lazy"
              />
              <span className="pano-card-copy">
                <span>
                  <span className="gallery-title">{title}</span>
                  <span className="pano-date">{formatPanoramaDate(panorama, lang)}</span>
                </span>
                <span className="gallery-category">
                  {viewable ? '360°' : 'SkyPixel'}
                </span>
              </span>
            </>
          )

          return (
            <li key={panorama.id}>
              {viewable ? (
                <button
                  type="button"
                  className="pano-card"
                  onClick={() => onOpen(viewIndex)}
                  aria-label={t('openPanorama', { title })}
                >
                  {body}
                </button>
              ) : (
                <a
                  className="pano-card"
                  href={panorama.skyPixelUrl}
                  rel="noreferrer"
                  aria-label={t('viewSkyPixelNamed', { title })}
                >
                  {body}
                  <span className="pano-link-label">{t('viewSkyPixel')}</span>
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
