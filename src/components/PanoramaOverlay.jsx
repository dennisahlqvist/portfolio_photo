import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatPanoramaDate, localizedField } from '../i18n/translations.js'
import PanoramaViewer from './PanoramaViewer.jsx'

export default function PanoramaOverlay({ panoramas, index, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  const panorama = panoramas[index]
  const { lang, t } = useLanguage()
  const title = localizedField(panorama, 'title', lang)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = originalOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  if (!panorama) return null

  return (
    <div className="lightbox" role="presentation" onClick={onClose}>
      <div
        className="lightbox-dialog panorama-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="panorama-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-toolbar">
          <p id="panorama-title" className="lightbox-title">
            {title}
          </p>
          <div className="panorama-toolbar-actions">
            <button type="button" className="icon-button" onClick={onPrev} aria-label={t('previousPanorama')}>
              {t('previous')}
            </button>
            <button type="button" className="icon-button" onClick={onNext} aria-label={t('nextPanorama')}>
              {t('next')}
            </button>
            <button
              ref={closeRef}
              type="button"
              className="icon-button"
              onClick={onClose}
              aria-label={t('closePanoramaViewer')}
            >
              {t('close')}
            </button>
          </div>
        </div>
        <PanoramaViewer panorama={panorama} />
        <p className="panorama-meta">
          {panorama.originalTitle} · {formatPanoramaDate(panorama, lang)} · {index + 1}/{panoramas.length}.
          {t('panoramaHint')}
          {panorama.skyPixelUrl ? (
            <>
              {' '}
              <a href={panorama.skyPixelUrl} rel="noreferrer">
                {t('viewOnSkyPixel')}
              </a>
            </>
          ) : null}
        </p>
      </div>
    </div>
  )
}
