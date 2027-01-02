import { site } from '../data/site.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function About() {
  const { t } = useLanguage()
  const skills = [
    t('skillAerial'),
    t('skillWaypoints'),
    t('skillPhotogrammetry'),
    t('skillLightroom'),
    t('skillHugin'),
  ]

  return (
    <section className="section section-alt" id="about" aria-labelledby="about-heading">
      <div className="section-heading">
        <p className="eyebrow">{t('aboutEyebrow')}</p>
        <h2 id="about-heading">{t('aboutTitle')}</h2>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p>{t('aboutIntro', { name: site.name, location: t('location') })}</p>
          <p>{t('aboutCertificate')}</p>
          <p>
            {t('aboutOsm')}{' '}
            <a href={site.links.osm} rel="noreferrer">
              {t('aboutOsmLink')}
            </a>
            .
          </p>
        </div>

        <dl className="fact-list">
          <div>
            <dt>{t('factCertificate')}</dt>
            <dd>{t('factCertificateValue')}</dd>
          </div>
          <div>
            <dt>{t('factFlightTime')}</dt>
            <dd>{t('factFlightTimeValue')}</dd>
          </div>
          <div>
            <dt>{t('factAircraft')}</dt>
            <dd>{t('factAircraftValue')}</dd>
          </div>
          <div>
            <dt>{t('factBasedIn')}</dt>
            <dd>{t('location')}</dd>
          </div>
        </dl>
      </div>

      <div className="skills">
        <h3>{t('skillsTitle')}</h3>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
          <li>
            {t('skillOsm')} (
            <a href={site.links.osm} rel="noreferrer">
              openstreetmap.org/user/Walkingmage
            </a>
            )
          </li>
        </ul>
      </div>
    </section>
  )
}
