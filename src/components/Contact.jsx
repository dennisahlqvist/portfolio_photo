import { site } from '../data/site.js'

const contacts = [
  {
    label: 'Instagram',
    href: site.links.instagram,
    detail: 'd.ahlqvist',
    note: 'Photographs and a direct way to get in touch',
  },
  {
    label: 'LinkedIn',
    href: site.links.linkedin,
    detail: 'dennis-ahlqvist',
    note: 'Professional profile and messages',
  },
  {
    label: 'SkyPixel',
    href: site.links.skypixel,
    detail: 'djiuser-twfcuhqtj7lw',
    note: 'Drone photos and 360° panoramas',
  },
  {
    label: 'GitHub',
    href: site.links.github,
    detail: 'dennisahlqvist',
    note: 'Code and other projects',
  },
]

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading">Get in touch</h2>
        <p className="section-lead">
          Reach out on Instagram or LinkedIn. GitHub is listed for other projects.
        </p>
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
