/**
 * Generates clearly marked SVG placeholders for the gallery.
 * These are abstract graphics, not photographs of real places.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'photos')
mkdirSync(outDir, { recursive: true })

const palettes = [
  { sky: '#1a2430', land: '#243044', accent: '#c4a574', mist: '#8aa0b8' },
  { sky: '#1c1a24', land: '#2c2838', accent: '#d4a574', mist: '#9a8aa8' },
  { sky: '#141c1c', land: '#1e2c2a', accent: '#b8c4a0', mist: '#7a9a90' },
  { sky: '#1a1814', land: '#2a261e', accent: '#e0b888', mist: '#a09078' },
  { sky: '#121820', land: '#1c2834', accent: '#7eb0c8', mist: '#6a8898' },
  { sky: '#1c1418', land: '#2c2028', accent: '#d09080', mist: '#a07878' },
  { sky: '#16181c', land: '#242830', accent: '#c8b890', mist: '#8890a0' },
  { sky: '#101418', land: '#1a2420', accent: '#90b8a8', mist: '#688878' },
  { sky: '#18141c', land: '#282430', accent: '#b0a0d0', mist: '#8878a0' },
  { sky: '#141810', land: '#22281c', accent: '#c8c080', mist: '#889070' },
]

function svg({ width, height, label, kind, palette, seed }) {
  const { sky, land, accent, mist } = palette
  const horizon = Math.round(height * (kind === 'panorama' ? 0.48 : 0.42))
  const grid = kind === 'map'
  const bands = []
  for (let i = 0; i < 7; i += 1) {
    const y = horizon + ((height - horizon) / 7) * i
    const shade = i % 2 === 0 ? land : sky
    bands.push(
      `<rect x="0" y="${y}" width="${width}" height="${(height - horizon) / 7 + 1}" fill="${shade}" opacity="${0.55 + (i % 3) * 0.1}"/>`,
    )
  }

  const hills = `
    <path d="M0 ${horizon + 20} C ${width * 0.2} ${horizon - 40}, ${width * 0.35} ${horizon + 50}, ${width * 0.55} ${horizon + 10} S ${width * 0.85} ${horizon - 30}, ${width} ${horizon + 24} L ${width} ${height} L 0 ${height} Z" fill="${land}"/>
    <path d="M0 ${horizon + 70} C ${width * 0.25} ${horizon + 20}, ${width * 0.5} ${horizon + 90}, ${width * 0.75} ${horizon + 40} S ${width} ${horizon + 80}, ${width} ${horizon + 60} L ${width} ${height} L 0 ${height} Z" fill="${sky}" opacity="0.55"/>
  `

  const mapGrid = grid
    ? Array.from({ length: 12 }, (_, i) => {
        const x = (width / 12) * i
        const y = (height / 8) * i
        return `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="${mist}" stroke-opacity="0.18"/><line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="${mist}" stroke-opacity="0.18"/>`
      }).join('')
    : ''

  const mesh = kind === 'model'
    ? `<polygon points="${width * 0.5},${height * 0.22} ${width * 0.72},${height * 0.62} ${width * 0.28},${height * 0.62}" fill="none" stroke="${accent}" stroke-width="2" opacity="0.7"/>
       <polygon points="${width * 0.5},${height * 0.22} ${width * 0.62},${height * 0.48} ${width * 0.38},${height * 0.48}" fill="${accent}" opacity="0.12"/>
       <line x1="${width * 0.5}" y1="${height * 0.22}" x2="${width * 0.5}" y2="${height * 0.62}" stroke="${accent}" stroke-opacity="0.45"/>`
    : ''

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="sky-${seed}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${sky}"/>
      <stop offset="100%" stop-color="${land}"/>
    </linearGradient>
    <radialGradient id="glow-${seed}" cx="70%" cy="18%" r="45%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#sky-${seed})"/>
  <rect width="${width}" height="${height}" fill="url(#glow-${seed})"/>
  ${bands.join('\n  ')}
  ${hills}
  ${mapGrid}
  ${mesh}
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-dasharray="10 8"/>
  <g transform="rotate(-18 ${width / 2} ${height / 2})">
    <text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="${accent}" fill-opacity="0.28" font-family="Georgia, serif" font-size="${Math.round(width / 9)}" letter-spacing="8">PLACEHOLDER</text>
  </g>
  <rect x="0" y="${height - 72}" width="${width}" height="72" fill="#0c0d0f" fill-opacity="0.72"/>
  <text x="32" y="${height - 40}" fill="#ece8e1" font-family="system-ui, sans-serif" font-size="22">${label}</text>
  <text x="32" y="${height - 16}" fill="${mist}" font-family="system-ui, sans-serif" font-size="14">Generated placeholder — not a photograph</text>
</svg>
`
}

const files = [
  { name: 'placeholder-hero.svg', width: 1920, height: 1080, label: 'Hero placeholder', kind: 'aerial', palette: palettes[0], seed: 'hero' },
  { name: 'placeholder-aerial-01.svg', width: 1600, height: 1000, label: 'Aerial placeholder 01', kind: 'aerial', palette: palettes[1], seed: 'a1' },
  { name: 'placeholder-aerial-02.svg', width: 1200, height: 1500, label: 'Aerial placeholder 02', kind: 'aerial', palette: palettes[2], seed: 'a2' },
  { name: 'placeholder-aerial-03.svg', width: 1200, height: 1600, label: 'Aerial placeholder 03', kind: 'aerial', palette: palettes[3], seed: 'a3' },
  { name: 'placeholder-aerial-04.svg', width: 1400, height: 1050, label: 'Aerial placeholder 04', kind: 'aerial', palette: palettes[4], seed: 'a4' },
  { name: 'placeholder-panorama-01.svg', width: 2100, height: 700, label: 'Panorama placeholder 01', kind: 'panorama', palette: palettes[5], seed: 'p1' },
  { name: 'placeholder-panorama-02.svg', width: 2100, height: 700, label: 'Panorama placeholder 02', kind: 'panorama', palette: palettes[6], seed: 'p2' },
  { name: 'placeholder-panorama-03.svg', width: 1600, height: 900, label: 'Panorama placeholder 03', kind: 'panorama', palette: palettes[7], seed: 'p3' },
  { name: 'placeholder-map-01.svg', width: 1400, height: 1400, label: 'Map placeholder 01', kind: 'map', palette: palettes[8], seed: 'm1' },
  { name: 'placeholder-map-02.svg', width: 1200, height: 1600, label: '3D model placeholder 01', kind: 'model', palette: palettes[9], seed: 'm2' },
  { name: 'placeholder-map-03.svg', width: 1400, height: 1050, label: 'Map placeholder 02', kind: 'map', palette: palettes[0], seed: 'm3' },
]

for (const file of files) {
  writeFileSync(join(outDir, file.name), svg(file))
}

writeFileSync(
  join(outDir, 'README.txt'),
  `Placeholder images for the portfolio gallery.

These SVG files are generated abstract graphics. They are not photographs,
and they do not depict real places.

To use your own work:
1. Export photos as JPG, PNG or WebP.
2. Copy them into this folder (public/photos/).
3. Edit src/data/photos.js so each entry's "file" matches the filename.
4. Update title, category and alt text.
5. Replace placeholder-hero.svg as well, and update src/data/site.js.

You can delete the placeholder-*.svg files once they are no longer referenced.
`,
)

console.log(`Wrote ${files.length} placeholders to ${outDir}`)
