# Dennis Ahlqvist — photography portfolio

Static portfolio site for Dennis Ahlqvist’s drone and photography work. Built with React, Vite and plain JavaScript. There is no backend.

The production site is meant to live at [https://dennisahlqvist.github.io/portfolio_photo/](https://dennisahlqvist.github.io/portfolio_photo/).

## Local development

```bash
npm install
npm run dev
```

Vite is configured with `base: '/portfolio_photo/'`, so the dev server is at [http://localhost:5173/portfolio_photo/](http://localhost:5173/portfolio_photo/).

```bash
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/`.

## Add your own photos

The gallery is driven by [`src/data/photos.js`](src/data/photos.js). Images live in [`public/photos/`](public/photos/).

The files currently in `public/photos/` are generated placeholders. They are abstract graphics marked **PLACEHOLDER**, not photographs of real places.

1. Export your photographs as JPG, PNG or WebP. Keep file sizes reasonable for the web (for example, long edge around 2000–2500 px).
2. Copy the files into `public/photos/`.
3. Open `src/data/photos.js` and edit the `photos` array. Each entry needs:
   - `file` — the filename inside `public/photos/` (for example `harbour-sunrise.jpg`)
   - `title` — caption shown in the gallery and lightbox
   - `category` — one of `Aerial`, `Panoramas`, or `Maps & 3D` (or add a new category to the `categories` list)
   - `alt` — a short description for screen readers
   - `layout` — optional: `'wide'`, `'tall'`, or omit for the default tile
4. Replace the hero image as well: put the file in `public/photos/` and set `hero.file` and `hero.alt` in [`src/data/site.js`](src/data/site.js).
5. Delete unused `placeholder-*.svg` files.
6. Run `npm run dev` and check the gallery, filters and lightbox.

Panorama tiles in the gallery come from [`src/data/panoramas.js`](src/data/panoramas.js). Clicking one opens the 360 viewer.

To regenerate the still-image placeholder graphics:

```bash
node scripts/generate-placeholders.mjs
```

## Asset base URL

[`src/config.js`](src/config.js) has a single `ASSET_BASE_URL` setting. Leave it empty to serve `photos/`, `panoramas/` and `orthophotos/` from this site. To move large files to Cloudflare R2 later, set it to the bucket’s public URL with a trailing slash and keep the same folder layout. No other code changes are needed.

If the files are on another origin, enable CORS on that bucket so the browser can load panorama images and map tiles.

## Panoramas

The Panoramas section uses [Pannellum](https://pannellum.org/). Do not commit full 360° files to this repository. Keep only small thumbnails in `public/panoramas/`, each under about 300 KB.

The current entries use `type: 'link'`. SkyPixel’s public cube-face URLs load without an `Origin` header, but they return 403 when a browser sends a cross-origin `Origin` header, which Pannellum’s WebGL viewer does. Each card therefore shows a local thumbnail and opens the original panorama on SkyPixel.

Each entry in `src/data/panoramas.js` can also be:

- `type: 'equirectangular'` — a 2:1 image referenced by `file` (served through `ASSET_BASE_URL`) or by an absolute `url`
- `type: 'multires'` — a folder with `config.json` and tiles from Pannellum’s `generate.py`, again served through `ASSET_BASE_URL`

When the full files move to Cloudflare R2, put them in the same `panoramas/` layout and set `ASSET_BASE_URL`. Thumbnails can stay in the repo.

### Make a multires tileset from a Hugin panorama

1. In Hugin, stitch the panorama and export a full equirectangular image (usually a 2:1 JPG).
2. Install the generator dependencies (Ubuntu example):

   ```bash
   sudo apt install hugin-tools python3-pil python3-numpy
   ```

3. Generate the tileset. This repo includes a current copy of Pannellum’s script at `scripts/pannellum-generate.py` (the copy inside the `pannellum` npm package can fail on modern Pillow):

   ```bash
   python3 scripts/pannellum-generate.py path/to/panorama.jpg -o public/panoramas/my-pano -a
   ```

   `generate.py` calls `nona` from Hugin to build cube faces, then writes `config.json` and the numbered tile folders.

4. Optionally add a preview JPG in `public/panoramas/`.
5. Add an entry to `src/data/panoramas.js`:

   ```js
   {
     id: 'my-pano',
     title: 'Harbour at dusk',
     type: 'multires',
     path: 'my-pano',
     preview: 'my-pano-preview.jpg',
     alt: '360° panorama over the harbour at dusk',
   }
   ```

For a single equirectangular file, skip `generate.py`, put the JPG in `public/panoramas/`, and use `type: 'equirectangular'` with `file: 'my-pano.jpg'`.

## Orthophotos

The Maps section uses Leaflet, an OpenStreetMap base layer, and XYZ/TMS overlays for WebODM orthophotos. Map entries live in [`src/data/orthophotos.js`](src/data/orthophotos.js).

### Export a WebODM orthophoto and tile it

1. In WebODM, open the task and download the orthophoto GeoTIFF (`odm_orthophoto.tif`).
2. Install GDAL (`sudo apt install gdal-bin` on Ubuntu).
3. Tile the GeoTIFF. Use `--xyz` if you want Leaflet’s default tile order; omit it for TMS (gdal2tiles’ default) and set `scheme: 'tms'` in the data file.

   ```bash
   gdal2tiles.py --xyz -z 14-20 -w none odm_orthophoto.tif public/orthophotos/my-map/
   ```

   The output is `public/orthophotos/my-map/{z}/{x}/{y}.png`.

4. Add an entry to `src/data/orthophotos.js` with `tiles`, `scheme`, `bounds`, `center`, `zoom`, zoom range and default opacity. Bounds are `[[south, west], [north, east]]` in WGS84.

The sample overlay is a generated placeholder centred on Åland, not a survey product. If tiles are missing, the map still shows OpenStreetMap and a short fallback note.

## GitHub Pages limits and when to move tiles to R2

GitHub Pages publishes a static site of at most **1 GB**. GitHub blocks individual files larger than **100 MiB** (and warns above 50 MiB). Multires panorama tilesets and gdal2tiles pyramids add up quickly.

Keep the site on GitHub Pages while the built `dist/` folder stays comfortably under 1 GB and no single file approaches 100 MiB. Move panorama tiles, orthophoto tiles and other large files to Cloudflare R2 when:

- the published site is getting close to 1 GB, or
- you want the repository and Pages deploy to stay small, or
- you need a custom domain / CDN in front of the heavy assets.

After the files are on R2, set `ASSET_BASE_URL` in `src/config.js` and leave the data files unchanged.

## Deploy to GitHub Pages

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and deploys it on every push to `main`.

One-time setup in the GitHub repository:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab).

When the workflow finishes, the site is published at [https://dennisahlqvist.github.io/portfolio_photo/](https://dennisahlqvist.github.io/portfolio_photo/).

If the repository is renamed, update `base` in [`vite.config.js`](vite.config.js) to `'/<new-repo-name>/'`.
