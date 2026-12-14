import ca from './locales/ca.json'

/**
 * Augment react-i18next's type definitions with the shape of our
 * Catalan translation file so that useTranslation() keys are type-checked.
 */
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: {
      translation: typeof ca
    }
  }
}
