import { site } from '../data/site.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { photoUrl } from '../utils/photoUrl.js'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <img
        className="hero-image"
        src={photoUrl(site.hero.file)}
        alt={t('heroAlt')}
        width="1920"
        height="1080"
        fetchPriority="high"
      />
      <div className="hero-overlay" />
      <div className="hero-copy">
        <p className="eyebrow">{t('location')}</p>
        <h1 id="hero-heading">{site.name}</h1>
        <p className="hero-tagline">{t('tagline')}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            {t('viewWork')}
          </a>
          <a className="button button-ghost" href="#contact">
            {t('getInTouch')}
          </a>
        </div>
      </div>
    </section>
  )
}
