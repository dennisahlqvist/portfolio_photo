import { site } from '../data/site.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Contact() {
  const { t } = useLanguage()
  const contacts = [
    {
      label: 'Instagram',
      href: site.links.instagram,
      detail: 'd.ahlqvist',
      note: t('contactInstagram'),
    },
    {
      label: 'LinkedIn',
      href: site.links.linkedin,
      detail: 'dennis-ahlqvist',
      note: t('contactLinkedin'),
    },
    {
      label: 'SkyPixel',
      href: site.links.skypixel,
      detail: 'djiuser-twfcuhqtj7lw',
      note: t('contactSkyPixel'),
    },
    {
      label: 'GitHub',
      href: site.links.github,
      detail: 'dennisahlqvist',
      note: t('contactGithub'),
    },
  ]

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="section-heading">
        <p className="eyebrow">{t('contactEyebrow')}</p>
        <h2 id="contact-heading">{t('contactTitle')}</h2>
        <p className="section-lead">{t('contactLead')}</p>
      </div>

      <ul className="contact-grid">
        {contacts.map((item) => (
          <li key={item.label}>
            <a className="contact-card" href={item.href} rel="noreferrer">
              <span className="contact-label">{item.label}</span>
              <span className="contact-detail">{item.detail}</span>
              <span className="contact-note">{item.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
