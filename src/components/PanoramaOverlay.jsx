import { useEffect, useRef } from 'react'
import PanoramaViewer from './PanoramaViewer.jsx'

export default function PanoramaOverlay({ panoramas, index, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  const panorama = panoramas[index]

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
            {panorama.title}
          </p>
          <div className="panorama-toolbar-actions">
            <button type="button" className="icon-button" onClick={onPrev} aria-label="Previous panorama">
              Previous
            </button>
            <button type="button" className="icon-button" onClick={onNext} aria-label="Next panorama">
              Next
            </button>
            <button
              ref={closeRef}
              type="button"
              className="icon-button"
              onClick={onClose}
              aria-label="Close panorama viewer"
            >
              Close
            </button>
          </div>
        </div>
        <PanoramaViewer panorama={panorama} />
        <p className="panorama-meta">
          {panorama.originalTitle} · {panorama.dateLabel} · {index + 1} of {panoramas.length}.
          Drag to look around. Escape closes the viewer.
          {panorama.skyPixelUrl ? (
            <>
              {' '}
              <a href={panorama.skyPixelUrl} rel="noreferrer">
                View on SkyPixel
              </a>
            </>
          ) : null}
        </p>
      </div>
    </div>
  )
}
