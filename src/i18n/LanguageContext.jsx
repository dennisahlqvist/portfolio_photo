import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  LANG_KEY,
  detectLanguage,
  translate,
} from './translations.js'

const LanguageContext = createContext(null)

function applyDocumentLanguage(lang) {
  document.documentElement.lang = lang
  document.title = translate(lang, 'metaTitle')
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', translate(lang, 'metaDescription'))
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => detectLanguage())

  useEffect(() => {
    applyDocumentLanguage(lang)
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // The site still works if storage is unavailable.
    }
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang: (next) => {
        if (next === 'sv' || next === 'en') setLangState(next)
      },
      t: (key, vars) => translate(lang, key, vars),
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used within LanguageProvider')
  return value
}
