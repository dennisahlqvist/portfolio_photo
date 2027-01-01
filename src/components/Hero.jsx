import { site } from '../data/site.js'
import { photoUrl } from '../utils/photoUrl.js'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <img
        className="hero-image"
        src={photoUrl(site.hero.file)}
        alt={site.hero.alt}
        width="1920"
        height="1080"
        fetchPriority="high"
      />
      <div className="hero-overlay" />
      <div className="hero-copy">
        <p className="eyebrow">{site.location}</p>
        <h1 id="hero-heading">{site.name}</h1>
        <p className="hero-tagline">{site.tagline}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            View work
          </a>
          <a className="button button-ghost" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
