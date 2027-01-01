import { site } from '../data/site.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <p>
        {site.name} · {t('location')}
      </p>
      <p className="footer-note">{t('footerNote')}</p>
    </footer>
  )
}
