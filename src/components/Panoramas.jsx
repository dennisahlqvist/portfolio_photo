import { canViewPanorama, panoramas } from '../data/panoramas.js'
import { panoramaUrl } from '../utils/photoUrl.js'

export default function Panoramas({ onOpen }) {
  return (
    <section className="section section-alt" id="panoramas" aria-labelledby="panoramas-heading">
      <div className="section-heading">
        <p className="eyebrow">360°</p>
        <h2 id="panoramas-heading">Panoramas</h2>
        <p className="section-lead">
          360° panoramas from Åland. Each card opens the original panorama on SkyPixel.
        </p>
      </div>

      <ul className="pano-grid">
        {panoramas.map((panorama) => {
          const viewable = canViewPanorama(panorama)
          const viewIndex = panoramas.filter(canViewPanorama).findIndex((item) => item.id === panorama.id)
          const body = (
            <>
              <img
                src={panoramaUrl(panorama.preview)}
                alt={panorama.alt}
                loading="lazy"
              />
              <span className="pano-card-copy">
                <span>
                  <span className="gallery-title">{panorama.title}</span>
                  <span className="pano-date">{panorama.dateLabel}</span>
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
                  aria-label={`Open ${panorama.title} in the panorama viewer`}
                >
                  {body}
                </button>
              ) : (
                <a
                  className="pano-card"
                  href={panorama.skyPixelUrl}
                  rel="noreferrer"
                  aria-label={`View 360° on SkyPixel: ${panorama.title}`}
                >
                  {body}
                  <span className="pano-link-label">View 360° on SkyPixel</span>
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
