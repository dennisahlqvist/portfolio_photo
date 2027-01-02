import { useEffect, useRef, useState } from 'react'
import 'pannellum/build/pannellum.css'
import 'pannellum/build/pannellum.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizedField } from '../i18n/translations.js'
import { panoramaUrl } from '../utils/photoUrl.js'

function pannellumApi() {
  return window.pannellum
}

function equirectangularSrc(panorama) {
  if (panorama.url) return panorama.url
  if (panorama.file) return panoramaUrl(panorama.file)
  throw new Error('missing-image')
}

async function buildConfig(panorama, t, title) {
  if (panorama.type === 'equirectangular') {
    return {
      type: 'equirectangular',
      panorama: equirectangularSrc(panorama),
      autoLoad: true,
      showControls: true,
      compass: true,
      crossOrigin: 'anonymous',
      haov: panorama.haov ?? 360,
      vaov: panorama.vaov ?? 180,
      title,
    }
  }

  if (panorama.type === 'cubemap') {
    if (!Array.isArray(panorama.cubeMap) || panorama.cubeMap.length !== 6) {
      throw new Error(t('panoramaCubemapError'))
    }
    return {
      type: 'cubemap',
      cubeMap: panorama.cubeMap,
      autoLoad: true,
      showControls: true,
      compass: true,
      crossOrigin: 'anonymous',
      title,
    }
  }

  if (panorama.type === 'multires') {
    const configUrl = panoramaUrl(`${panorama.path}/config.json`)
    const response = await fetch(configUrl)
    if (!response.ok) {
      throw new Error(t('panoramaConfigError', { url: configUrl }))
    }
    const config = await response.json()
    return {
      ...config,
      autoLoad: true,
      showControls: true,
      title,
      multiRes: {
        ...config.multiRes,
        basePath: panoramaUrl(panorama.path),
      },
    }
  }

  throw new Error(t('panoramaUnknownType', { type: panorama.type }))
}

export default function PanoramaViewer({ panorama }) {
  const containerRef = useRef(null)
  const viewerRef = useRef(null)
  const [error, setError] = useState('')
  const { lang, t } = useLanguage()
  const title = localizedField(panorama, 'title', lang)

  useEffect(() => {
    let cancelled = false
    setError('')

    async function mount() {
      if (!containerRef.current || !panorama) return
      try {
        const config = await buildConfig(panorama, t, title)
        if (cancelled || !containerRef.current) return
        const api = pannellumApi()
        if (!api?.viewer) {
          throw new Error(t('pannellumMissing'))
        }
        viewerRef.current = api.viewer(containerRef.current, config)
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error && err.message === 'missing-image'
              ? t('panoramaMissingImage')
              : err instanceof Error
                ? err.message
                : t('panoramaLoadError')
          setError(message)
        }
      }
    }

    mount()

    return () => {
      cancelled = true
      if (viewerRef.current) {
        viewerRef.current.destroy()
        viewerRef.current = null
      }
    }
  }, [panorama, t, title])

  return (
    <div className="panorama-viewer-wrap">
      <div
        ref={containerRef}
        className="panorama-viewer"
        role="img"
        aria-label={localizedField(panorama, 'alt', lang) || title}
      />
      {error ? (
        <p className="viewer-error" role="alert">
          {error}.{' '}
          {panorama.skyPixelUrl ? (
            <a href={panorama.skyPixelUrl} rel="noreferrer">
              {t('viewSkyPixel')}
            </a>
          ) : (
            t('panoramaViewerFallback')
          )}
        </p>
      ) : null}
    </div>
  )
}
