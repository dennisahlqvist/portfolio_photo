import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { orthophotoUrl } from '../utils/photoUrl.js'

function FitBounds({ bounds }) {
  const map = useMap()
  useEffect(() => {
    if (bounds) map.fitBounds(bounds, { padding: [24, 24] })
  }, [bounds, map])
  return null
}

export default function OrthoMap({ layer }) {
  const [opacity, setOpacity] = useState(layer.opacity ?? 0.8)
  const [missingTiles, setMissingTiles] = useState(false)

  const tileUrl = useMemo(
    () => `${orthophotoUrl(layer.tiles)}/{z}/{x}/{y}.png`,
    [layer.tiles],
  )

  useEffect(() => {
    setOpacity(layer.opacity ?? 0.8)
    setMissingTiles(false)
  }, [layer])

  return (
    <div className="ortho-map-block">
      <div className="ortho-toolbar">
        <label className="opacity-control" htmlFor={`opacity-${layer.id}`}>
          Overlay opacity
          <input
            id={`opacity-${layer.id}`}
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={opacity}
            onChange={(event) => setOpacity(Number(event.target.value))}
          />
          <span>{Math.round(opacity * 100)}%</span>
        </label>
      </div>

      <MapContainer
        className="ortho-map"
        center={layer.center}
        zoom={layer.zoom}
        scrollWheelZoom={false}
        aria-label={`Map showing ${layer.title}`}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <TileLayer
          url={tileUrl}
          opacity={opacity}
          minZoom={layer.minZoom}
          maxZoom={layer.maxZoom}
          tms={layer.scheme === 'tms'}
          bounds={layer.bounds}
          attribution={layer.attribution}
          eventHandlers={{
            tileerror: () => setMissingTiles(true),
          }}
        />
        <FitBounds bounds={layer.bounds} />
      </MapContainer>

      {missingTiles ? (
        <p className="map-fallback" role="status">
          Some orthophoto tiles could not be loaded. The OpenStreetMap base layer is still
          shown. Add tiles under <code>public/orthophotos/{layer.tiles}/</code> or point
          <code> ASSET_BASE_URL</code> at the host that serves them.
        </p>
      ) : null}
    </div>
  )
}
