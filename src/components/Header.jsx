import { site } from '../data/site.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Header() {
  const { lang, setLang, t } = useLanguage()
  const nav = [
    { href: '#work', label: t('navWork') },
    { href: '#panoramas', label: t('navPanoramas') },
    { href: '#maps', label: t('navMaps') },
    { href: '#about', label: t('navAbout') },
    { href: '#contact', label: t('navContact') },
  ]

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <div className="header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            DA
          </span>
          <span className="brand-name">{site.name}</span>
        </a>
        <div className="header-tools">
          <nav className="site-nav" aria-label={t('navLabel')}>
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="lang-switch" role="group" aria-label={t('language')}>
            <button
              type="button"
              className={lang === 'sv' ? 'lang-button is-active' : 'lang-button'}
              aria-pressed={lang === 'sv'}
              onClick={() => setLang('sv')}
            >
              SV
            </button>
            <button
              type="button"
              className={lang === 'en' ? 'lang-button is-active' : 'lang-button'}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
