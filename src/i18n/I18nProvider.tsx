import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { translations } from './translations'
import type { Locale } from './translations'
import { I18nContext } from './context'
import type { I18nContextValue } from './context'

function getInitialLocale(): Locale {
  try {
    const fromStorage = localStorage.getItem('locale')
    if (fromStorage === 'pt' || fromStorage === 'en') return fromStorage
  } catch {
    // armazenamento bloqueado: segue o idioma do navegador
  }

  const navLang = (navigator.language || '').toLowerCase()
  if (navLang.startsWith('pt')) return 'pt'
  if (navLang.startsWith('en')) return 'en'
  return 'pt'
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => getInitialLocale())

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem('locale', next)
    } catch {
      // sem armazenamento, a escolha vale só para esta visita
    }
  }, [])

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'pt' ? 'en' : 'pt')
  }, [locale, setLocale])

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title = translations[locale].title
  }, [locale])

  const value = useMemo<I18nContextValue>(() => {
    return {
      locale,
      setLocale,
      toggleLocale,
      t: translations[locale],
    }
  }, [locale, setLocale, toggleLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
