Panorama thumbnails for the gallery and Panoramas section.

Keep files here small, under about 300 KB. Do not commit full 360° panoramas
or cube-face sets to this repository.

The current panorama cards link to the original SkyPixel pages, because those
cube-face URLs cannot be loaded cross-origin by the viewer. Later, full
equirectangular files or multires tiles can be hosted on Cloudflare R2 and
referenced through ASSET_BASE_URL in src/config.js.
See the project README.
