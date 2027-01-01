import { site } from '../data/site.js'

const nav = [
  { href: '#work', label: 'Work' },
  { href: '#panoramas', label: 'Panoramas' },
  { href: '#maps', label: 'Maps' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            DA
          </span>
          <span className="brand-name">{site.name}</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
