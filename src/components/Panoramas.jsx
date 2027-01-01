import { panoramas } from '../data/panoramas.js'
import { panoramaUrl } from '../utils/photoUrl.js'

export default function Panoramas({ onOpen }) {
  return (
    <section className="section section-alt" id="panoramas" aria-labelledby="panoramas-heading">
      <div className="section-heading">
        <p className="eyebrow">360°</p>
        <h2 id="panoramas-heading">Panoramas</h2>
        <p className="section-lead">
          Open a panorama to look around. Samples below are generated placeholders, not
          photographs.
        </p>
      </div>

      <ul className="pano-grid">
        {panoramas.map((panorama, index) => (
          <li key={panorama.id}>
            <button
              type="button"
              className="pano-card"
              onClick={() => onOpen(index)}
              aria-label={`Open ${panorama.title} in the panorama viewer`}
            >
              <img
                src={panoramaUrl(panorama.preview || panorama.file)}
                alt={panorama.alt}
                loading="lazy"
              />
              <span className="pano-card-copy">
                <span className="gallery-title">{panorama.title}</span>
                <span className="gallery-category">
                  {panorama.type === 'multires' ? 'Multires' : 'Equirectangular'}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
