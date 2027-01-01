import { assetUrl } from '../config.js'

export function photoUrl(file) {
  return assetUrl(`photos/${file}`)
}

export function panoramaUrl(path) {
  return assetUrl(`panoramas/${path}`)
}

export function orthophotoUrl(path) {
  return assetUrl(`orthophotos/${path}`)
}
