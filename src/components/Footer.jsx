import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {site.name} · {site.location}
      </p>
      <p className="footer-note">Aerial photography, mapping and photogrammetry</p>
    </footer>
  )
}
