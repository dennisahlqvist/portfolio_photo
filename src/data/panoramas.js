/**
 * Panorama catalogue.
 *
 * type: 'link'
 *   - card opens the SkyPixel page. Used when the full 360 image cannot be
 *     loaded cross-origin by the viewer.
 * type: 'equirectangular'
 *   - file: image in public/panoramas/, served through ASSET_BASE_URL
 *   - url: optional absolute image URL, used instead of file
 * type: 'multires'
 *   - path: folder with config.json and tiles from generate.py
 *
 * title_sv / alt_sv: optional Swedish title and alt text
 * preview: thumbnail filename in public/panoramas/ (keep under about 300 KB)
 * Full panorama files should stay off GitHub. Host them later via ASSET_BASE_URL.
 */
export const panoramas = [
  {
    id: "tall-ships-races-mariehamn-2024-07-24",
    title: "Tall Ships Races, Mariehamn, July 2024",
    title_sv: "Tall Ships Races, Mariehamn, juli 2024",
    originalTitle: "Tall Ships Races Mariehamn 2024-07-24",
    date: "2024-07-24",
    dateLabel: "24 July 2024",
    type: 'link',
    preview: "tall-ships-races-mariehamn-2024-07-24.jpg",
    alt: "Little-planet preview of the 360° panorama Tall Ships Races, Mariehamn, July 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Tall Ships Races, Mariehamn, juli 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/tall-ships-races-mariehamn-2024-07-24",
  },
  {
    id: "2024-05-27-notvikstornet",
    title: "Notvikstornet, May 2024",
    title_sv: "Notvikstornet, maj 2024",
    originalTitle: "2024-05-27 Notvikstornet",
    date: "2024-05-27",
    dateLabel: "27 May 2024",
    type: 'link',
    preview: "2024-05-27-notvikstornet.jpg",
    alt: "Little-planet preview of the 360° panorama Notvikstornet, May 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Notvikstornet, maj 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/2024-05-27-notvikstornet",
  },
  {
    id: "2024-05-27-notvikstornet-inside",
    title: "Notvikstornet inside, May 2024",
    title_sv: "Notvikstornet, insidan, maj 2024",
    originalTitle: "2024-05-27 Notvikstornet Inside",
    date: "2024-05-27",
    dateLabel: "27 May 2024",
    type: 'link',
    preview: "2024-05-27-notvikstornet-inside.jpg",
    alt: "Little-planet preview of the 360° panorama Notvikstornet inside, May 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Notvikstornet, insidan, maj 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/2024-05-27-notvikstornet-inside",
  },
  {
    id: "f-rjsundet-sunset",
    title: "Färjsundet sunset, May 2024",
    title_sv: "Färjsundet, solnedgång, maj 2024",
    originalTitle: "Färjsundet Sunset",
    date: "2024-05-13",
    dateLabel: "Uploaded 13 May 2024",
    type: 'link',
    preview: "f-rjsundet-sunset.jpg",
    alt: "Little-planet preview of the 360° panorama Färjsundet sunset, May 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Färjsundet, solnedgång, maj 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/f-rjsundet-sunset",
  },
  {
    id: "2024-05-07-batnabben-soluppgang",
    title: "Batnabben sunrise, May 2024",
    title_sv: "Batnabben, soluppgång, maj 2024",
    originalTitle: "2024-05-07 Batnabben Soluppgang",
    date: "2024-05-07",
    dateLabel: "7 May 2024",
    type: 'link',
    preview: "2024-05-07-batnabben-soluppgang.jpg",
    alt: "Little-planet preview of the 360° panorama Batnabben sunrise, May 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Batnabben, soluppgång, maj 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/2024-05-07-batnabben-soluppgang",
  },
  {
    id: "pano-0001-pano-0033-2cb3bfac-6140-4f5e-a1f7-9ccf88eaf7c2",
    title: "Pano 0001–0033, April 2024",
    title_sv: "Pano 0001–0033, april 2024",
    originalTitle: "PANO_0001 - PANO_0033",
    date: "2024-04-28",
    dateLabel: "Uploaded 28 April 2024",
    type: 'link',
    preview: "pano-0001-pano-0033-2cb3bfac-6140-4f5e-a1f7-9ccf88eaf7c2.jpg",
    alt: "Little-planet preview of the 360° panorama Pano 0001–0033, April 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Pano 0001–0033, april 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/pano-0001-pano-0033-2cb3bfac-6140-4f5e-a1f7-9ccf88eaf7c2",
  },
  {
    id: "pano-0001-pano-0033-2-1",
    title: "Pano 0001–0033 (2), February 2024",
    title_sv: "Pano 0001–0033 (2), februari 2024",
    originalTitle: "PANO_0001 - PANO_0033_2_1",
    date: "2024-02-06",
    dateLabel: "Uploaded 6 February 2024",
    type: 'link',
    preview: "pano-0001-pano-0033-2-1.jpg",
    alt: "Little-planet preview of the 360° panorama Pano 0001–0033 (2), February 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Pano 0001–0033 (2), februari 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/pano-0001-pano-0033-2-1",
  },
  {
    id: "jan-karlsg-rden-january-2024",
    title: "Jan Karlsgården, January 2024",
    title_sv: "Jan Karlsgården, januari 2024",
    originalTitle: "Jan Karlsgården January 2024",
    date: "2024-01",
    dateLabel: "January 2024",
    type: 'link',
    preview: "jan-karlsg-rden-january-2024.jpg",
    alt: "Little-planet preview of the 360° panorama Jan Karlsgården, January 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Jan Karlsgården, januari 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/jan-karlsg-rden-january-2024",
  },
  {
    id: "15000x7500-test-pano",
    title: "Mariehamn East Harbor, January 2024",
    title_sv: "Mariehamn East Harbor, januari 2024",
    originalTitle: "Mariehamn East Harbor January 2024",
    date: "2024-01",
    dateLabel: "January 2024",
    type: 'link',
    preview: "15000x7500-test-pano.jpg",
    alt: "Little-planet preview of the 360° panorama Mariehamn East Harbor, January 2024.",
    alt_sv: "Förhandsvisning av 360°-panoramat Mariehamn East Harbor, januari 2024.",
    skyPixelUrl: "https://www.skypixel.com/photo360s/15000x7500-test-pano",
  },
]

export function getPanorama(id) {
  return panoramas.find((panorama) => panorama.id === id) || null
}

export function canViewPanorama(panorama) {
  return panorama.type === 'cubemap' || panorama.type === 'equirectangular' || panorama.type === 'multires'
}
