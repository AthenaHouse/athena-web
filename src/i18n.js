import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationEN from './locales/en/translation.json';
import translationPL from './locales/pl/translation.json';

const SUPPORTED = ['pl', 'en'];
const DEFAULT_LANGUAGE = 'pl';

const readStoredLanguage = () => {
  try {
    const stored = window.localStorage.getItem('language');
    return SUPPORTED.includes(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: translationEN },
      pl: { translation: translationPL },
    },
    lng: readStoredLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

document.documentElement.lang = i18n.language;

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
  try {
    window.localStorage.setItem('language', lng);
  } catch {
    // Storage can be unavailable (private mode); the language still switches for this session.
  }
});

export default i18n;
