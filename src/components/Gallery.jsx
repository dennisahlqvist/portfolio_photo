import { useMemo, useState } from 'react'
import { categories, photos } from '../data/photos.js'
import { canViewPanorama, panoramas } from '../data/panoramas.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { categoryLabel, localizedField } from '../i18n/translations.js'
import { site } from '../data/site.js'
import { panoramaUrl, photoUrl } from '../utils/photoUrl.js'
import Lightbox from './Lightbox.jsx'

const filters = ['All', ...categories]

function galleryItems(lang) {
  const stills = photos.map((photo) => ({
    ...photo,
    kind: 'photo',
    title: localizedField(photo, 'title', lang),
    alt: localizedField(photo, 'alt', lang) || photo.alt,
    src: photoUrl(photo.file),
  }))
  const panoItems = panoramas.map((panorama) => ({
    kind: 'panorama',
    file: panorama.preview || panorama.file || panorama.id,
    title: localizedField(panorama, 'title', lang),
    category: 'Panoramas',
    alt: localizedField(panorama, 'alt', lang) || panorama.alt,
    panoramaId: panorama.id,
    viewable: canViewPanorama(panorama),
    skyPixelUrl: panorama.skyPixelUrl,
    src: panoramaUrl(panorama.preview || panorama.file),
  }))
  return [...stills, ...panoItems]
}

export default function Gallery({ onOpenPanorama }) {
  const { lang, t } = useLanguage()
  const [active, setActive] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const items = useMemo(() => galleryItems(lang), [lang])

  const visible = useMemo(
    () => (active === 'All' ? items : items.filter((item) => item.category === active)),
    [active, items],
  )

  const lightboxPhotos = visible.filter((item) => item.kind === 'photo')

  function openAt(item) {
    if (item.kind === 'panorama') {
      if (!item.viewable) {
        if (item.skyPixelUrl) window.open(item.skyPixelUrl, '_blank', 'noopener,noreferrer')
        return
      }
      const index = panoramas
        .filter(canViewPanorama)
        .findIndex((panorama) => panorama.id === item.panoramaId)
      if (index >= 0) onOpenPanorama(index)
      return
    }
    const index = lightboxPhotos.findIndex((photo) => photo.file === item.file)
    if (index >= 0) setLightboxIndex(index)
  }

  function closeLightbox() {
    setLightboxIndex(null)
  }

  function showPrev() {
    setLightboxIndex((current) => (current === 0 ? lightboxPhotos.length - 1 : current - 1))
  }

  function showNext() {
    setLightboxIndex((current) => (current === lightboxPhotos.length - 1 ? 0 : current + 1))
  }

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="section-heading">
        <p className="eyebrow">{t('galleryEyebrow')}</p>
        <h2 id="work-heading">{t('galleryTitle')}</h2>
        <p className="section-lead">{t('galleryLead')}</p>
      </div>

      <div className="filters" role="group" aria-label={t('filterGallery')}>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={filter === active ? 'filter is-active' : 'filter'}
            aria-pressed={filter === active}
            onClick={() => {
              setActive(filter)
              setLightboxIndex(null)
            }}
          >
            {categoryLabel(filter, lang)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty-state">{t('galleryEmpty')}</p>
      ) : (
        <ul className="gallery-grid">
          {visible.map((item) => (
            <li
              key={`${item.kind}-${item.file}`}
              className={`gallery-item layout-${item.layout || 'default'}`}
            >
              {item.kind === 'panorama' && !item.viewable ? (
                <a
                  className="gallery-open"
                  href={item.skyPixelUrl}
                  rel="noreferrer"
                  aria-label={t('viewSkyPixelNamed', { title: item.title })}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <span className="gallery-caption">
                    <span className="gallery-title">{item.title}</span>
                    <span className="gallery-category gallery-sky-link">{t('viewSkyPixel')}</span>
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  className="gallery-open"
                  onClick={() => openAt(item)}
                  aria-label={
                    item.kind === 'panorama'
                      ? t('openPanorama', { title: item.title })
                      : t('viewFullSize', { title: item.title })
                  }
                >
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <span className="gallery-caption">
                    <span className="gallery-title">{item.title}</span>
                    <span className="gallery-category">{categoryLabel(item.category, lang)}</span>
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="gallery-album">
        <a
          className="button button-primary"
          href={site.links.lightroom}
          target="_blank"
          rel="noreferrer"
        >
          {t('lightroomAlbum')}
        </a>
      </p>

      {lightboxIndex !== null && lightboxPhotos[lightboxIndex] ? (
        <Lightbox
          photos={lightboxPhotos}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={showPrev}
          onNext={showNext}
        />
      ) : null}
    </section>
  )
}
