import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { categoryLabel } from '../i18n/translations.js'
import { photoUrl } from '../utils/photoUrl.js'

export default function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const photo = photos[index]
  const { lang, t } = useLanguage()

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrev()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = originalOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose, onPrev, onNext])

  if (!photo) return null

  return (
    <div className="lightbox" role="presentation" onClick={onClose}>
      <div
        className="lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        aria-describedby="lightbox-meta"
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-toolbar">
          <p id="lightbox-title" className="lightbox-title">
            {photo.title}
          </p>
          <button
            ref={closeRef}
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label={t('closeImageViewer')}
          >
            {t('close')}
          </button>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="icon-button lightbox-nav"
            onClick={onPrev}
            aria-label={t('previousImage')}
          >
            {t('previous')}
          </button>
          <figure className="lightbox-figure">
            <img src={photoUrl(photo.file)} alt={photo.alt} />
            <figcaption id="lightbox-meta">
              {categoryLabel(photo.category, lang)} · {index + 1}/{photos.length}
              <span className="lightbox-hint"> {t('lightboxHint')}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="icon-button lightbox-nav"
            onClick={onNext}
            aria-label={t('nextImage')}
          >
            {t('next')}
          </button>
        </div>
      </div>
    </div>
  )
}
