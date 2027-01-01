import { useEffect, useRef, useState } from 'react'
import 'pannellum/build/pannellum.css'
import 'pannellum/build/pannellum.js'
import { panoramaUrl } from '../utils/photoUrl.js'

function pannellumApi() {
  return window.pannellum
}

function equirectangularSrc(panorama) {
  if (panorama.url) return panorama.url
  if (panorama.file) return panoramaUrl(panorama.file)
  throw new Error('No panorama image is configured')
}

async function buildConfig(panorama) {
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
      title: panorama.title,
    }
  }

  if (panorama.type === 'cubemap') {
    if (!Array.isArray(panorama.cubeMap) || panorama.cubeMap.length !== 6) {
      throw new Error('Cubemap panoramas need six face URLs')
    }
    return {
      type: 'cubemap',
      cubeMap: panorama.cubeMap,
      autoLoad: true,
      showControls: true,
      compass: true,
      crossOrigin: 'anonymous',
      title: panorama.title,
    }
  }

  if (panorama.type === 'multires') {
    const configUrl = panoramaUrl(`${panorama.path}/config.json`)
    const response = await fetch(configUrl)
    if (!response.ok) {
      throw new Error(`Could not load ${configUrl}`)
    }
    const config = await response.json()
    return {
      ...config,
      autoLoad: true,
      showControls: true,
      title: panorama.title,
      multiRes: {
        ...config.multiRes,
        basePath: panoramaUrl(panorama.path),
      },
    }
  }

  throw new Error(`Unknown panorama type: ${panorama.type}`)
}

export default function PanoramaViewer({ panorama }) {
  const containerRef = useRef(null)
  const viewerRef = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setError('')

    async function mount() {
      if (!containerRef.current || !panorama) return
      try {
        const config = await buildConfig(panorama)
        if (cancelled || !containerRef.current) return
        const api = pannellumApi()
        if (!api?.viewer) {
          throw new Error('Pannellum failed to load')
        }
        viewerRef.current = api.viewer(containerRef.current, config)
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Could not open this panorama')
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
  }, [panorama])

  return (
    <div className="panorama-viewer-wrap">
      <div
        ref={containerRef}
        className="panorama-viewer"
        role="img"
        aria-label={panorama.alt || panorama.title}
      />
      {error ? (
        <p className="viewer-error" role="alert">
          {error}.{' '}
          {panorama.skyPixelUrl ? (
            <a href={panorama.skyPixelUrl} rel="noreferrer">
              View 360° on SkyPixel
            </a>
          ) : (
            'Check that the panorama files are in place.'
          )}
        </p>
      ) : null}
    </div>
  )
}
