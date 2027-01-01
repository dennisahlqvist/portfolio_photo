/**
 * Base URL for photos, panoramas and map tiles.
 *
 * Leave this empty to serve files from the site itself (public/ → dist/).
 * To move large files to Cloudflare R2 later, set this to the bucket's public
 * URL with a trailing slash, for example:
 *
 *   export const ASSET_BASE_URL = 'https://assets.example.com/'
 *
 * Keep the same folder layout under that URL: photos/, panoramas/, orthophotos/.
 */
export const ASSET_BASE_URL = ''

export function assetUrl(path) {
  const base = ASSET_BASE_URL || import.meta.env.BASE_URL
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${String(path).replace(/^\//, '')}`
}
