/**
 * Panorama catalogue.
 *
 * type: 'equirectangular'
 *   - file: single image in public/panoramas/ (JPG or PNG, 2:1 for a full 360)
 *
 * type: 'multires'
 *   - path: folder in public/panoramas/ that contains config.json and tiles
 *     produced by Pannellum's utils/multires/generate.py
 *
 * preview: optional thumbnail filename in public/panoramas/
 * gallery: set false to hide the entry from the photo gallery
 */
export const panoramas = [
  {
    id: 'placeholder-equirect',
    title: 'Placeholder — equirectangular panorama',
    type: 'equirectangular',
    file: 'placeholder-equirect.jpg',
    preview: 'placeholder-equirect-preview.jpg',
    alt: 'Placeholder equirectangular panorama. Replace with your own 360 image.',
    haov: 360,
    vaov: 180,
  },
  {
    id: 'placeholder-multires',
    title: 'Placeholder — multires panorama',
    type: 'multires',
    path: 'placeholder-multires',
    preview: 'placeholder-multires-preview.jpg',
    alt: 'Placeholder multiresolution panorama tileset. Replace with your own Hugin panorama.',
  },
]

export function getPanorama(id) {
  return panoramas.find((panorama) => panorama.id === id) || null
}
