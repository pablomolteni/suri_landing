// Language context for the app. The language comes from the URL (see routes.js), so the
// prerendered HTML and the hydrated app always agree.
import { createContext, useContext } from 'react'
import es from './es.jsx'
import en from './en.jsx'
import * as faqsEs from '../content/faqs.js'
import * as faqsEn from '../content/faqs.en.js'
import { routes } from './routes.js'

const dicts = {
  es: { ...es, faqs: faqsEs },
  en: { ...en, faqs: faqsEn },
}

const LangContext = createContext('es')

export const LangProvider = LangContext.Provider
export const useLang = () => useContext(LangContext)
export const useT = () => dicts[useLang()]

// path('diagnostico') -> '/diagnostico' or '/en/diagnostic'
export function usePath() {
  const lang = useLang()
  return key => routes[key][lang]
}
