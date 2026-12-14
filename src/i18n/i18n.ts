import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ca from './locales/ca.json'

/**
 * i18next configuration.
 * Single language: Catalan (ca). Adding more locales later means importing
 * another JSON file and adding it to the `resources` map.
 */
i18n.use(initReactI18next).init({
  resources: {
    ca: { translation: ca },
  },
  lng: 'ca',
  fallbackLng: 'ca',
  interpolation: {
    // React already escapes values — no need for i18next to do it.
    escapeValue: false,
  },
})

export default i18n
