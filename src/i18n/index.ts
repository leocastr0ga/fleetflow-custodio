import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import ar from './ar.json'
import operationsEn from './areas/operations.en.json'
import operationsAr from './areas/operations.ar.json'
import networkEn from './areas/network.en.json'
import networkAr from './areas/network.ar.json'
import intelligenceEn from './areas/intelligence.en.json'
import intelligenceAr from './areas/intelligence.ar.json'

export type Lang = 'en' | 'ar'
export const LANG_STORAGE_KEY = 'fleetflow.lang'

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'ar') return fromUrl
  return window.localStorage.getItem(LANG_STORAGE_KEY) === 'ar' ? 'ar' : 'en'
}

/** `dir` and `lang` on <html>: ar is rtl, Latin digits (ar-u-nu-latn). */
export function applyDirection(lang: string) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
}

export function setLanguage(lang: Lang) {
  window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  void i18n.changeLanguage(lang)
  applyDirection(lang)
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { ...en, operations: operationsEn, network: networkEn, intelligence: intelligenceEn } },
    ar: { translation: { ...ar, operations: operationsAr, network: networkAr, intelligence: intelligenceAr } },
  },
  lng: initialLang(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

applyDirection(i18n.language)

export default i18n
