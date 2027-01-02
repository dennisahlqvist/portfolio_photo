/**
 * Gallery catalogue — edit this file to add, remove or recategorise photos.
 *
 * 1. Put the image file in public/photos/
 * 2. Add an entry below with the filename, a title, a category and alt text.
 *
 * Categories currently used by the filter: Aerial, Panoramas, Maps & 3D
 * Panorama gallery tiles come from src/data/panoramas.js, not this file.
 * layout: 'default' | 'wide' | 'tall'  (optional; controls gallery span)
 * title_sv / alt_sv: optional Swedish title and alt text
 */
export const categories = ['Aerial', 'Panoramas', 'Maps & 3D']

export const photos = [
  {
    file: 'placeholder-aerial-01.svg',
    title: 'Placeholder — aerial 01',
    title_sv: 'Platshållare — flygbild 01',
    category: 'Aerial',
    alt: 'Placeholder for an aerial photograph. Replace with your own image.',
    alt_sv: 'Platshållare för ett flygfoto. Byt ut mot en egen bild.',
    layout: 'wide',
  },
  {
    file: 'placeholder-aerial-02.svg',
    title: 'Placeholder — aerial 02',
    title_sv: 'Platshållare — flygbild 02',
    category: 'Aerial',
    alt: 'Placeholder for an aerial photograph. Replace with your own image.',
    alt_sv: 'Platshållare för ett flygfoto. Byt ut mot en egen bild.',
  },
  {
    file: 'placeholder-aerial-03.svg',
    title: 'Placeholder — aerial 03',
    title_sv: 'Platshållare — flygbild 03',
    category: 'Aerial',
    alt: 'Placeholder for an aerial photograph. Replace with your own image.',
    alt_sv: 'Platshållare för ett flygfoto. Byt ut mot en egen bild.',
    layout: 'tall',
  },
  {
    file: 'placeholder-aerial-04.svg',
    title: 'Placeholder — aerial 04',
    title_sv: 'Platshållare — flygbild 04',
    category: 'Aerial',
    alt: 'Placeholder for an aerial photograph. Replace with your own image.',
    alt_sv: 'Platshållare för ett flygfoto. Byt ut mot en egen bild.',
  },
  {
    file: 'placeholder-map-01.svg',
    title: 'Placeholder — map 01',
    title_sv: 'Platshållare — karta 01',
    category: 'Maps & 3D',
    alt: 'Placeholder for a map or orthomosaic. Replace with your own image.',
    alt_sv: 'Platshållare för en karta eller ett ortomosaik. Byt ut mot en egen bild.',
  },
  {
    file: 'placeholder-map-02.svg',
    title: 'Placeholder — 3D model 01',
    title_sv: 'Platshållare — 3D-modell 01',
    category: 'Maps & 3D',
    alt: 'Placeholder for a 3D model render. Replace with your own image.',
    alt_sv: 'Platshållare för en 3D-modell. Byt ut mot en egen bild.',
    layout: 'tall',
  },
  {
    file: 'placeholder-map-03.svg',
    title: 'Placeholder — map 02',
    title_sv: 'Platshållare — karta 02',
    category: 'Maps & 3D',
    alt: 'Placeholder for a map or 3D model. Replace with your own image.',
    alt_sv: 'Platshållare för en karta eller 3D-modell. Byt ut mot en egen bild.',
  },
]
