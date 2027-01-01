/**
 * Orthophoto overlays for the Maps section.
 *
 * tiles: folder under public/orthophotos/ that contains {z}/{x}/{y}.png
 *        (gdal2tiles output).
 * scheme: 'xyz' (gdal2tiles --xyz, Leaflet default) or 'tms' (gdal2tiles default).
 * bounds: [[south, west], [north, east]] in WGS84.
 * center: [lat, lng]
 */
export const orthophotos = [
  {
    id: 'placeholder-ortho',
    title: 'Placeholder orthophoto',
    title_sv: 'Platshållare för ortofoto',
    tiles: 'placeholder-ortho',
    scheme: 'xyz',
    minZoom: 13,
    maxZoom: 16,
    opacity: 0.75,
    bounds: [
      [60.09, 19.92],
      [60.112, 19.96],
    ],
    center: [60.101, 19.94],
    zoom: 14,
    attribution: 'Placeholder overlay — not a survey product',
    attribution_sv: 'Platshållaröverlagring — inte en kartläggning',
  },
]
