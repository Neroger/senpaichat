// src/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Çeviri dosyalarını import et
import trTranslation from './locales/tr/translation.json';
import enTranslation from './locales/en/translation.json';

// i18n yapılandırması
i18n
  .use(initReactI18next)
  .init({
    resources: {
      tr: { translation: trTranslation },
      en: { translation: enTranslation }
    },
    lng: 'tr', // Başlangıç dili
    fallbackLng: 'en', // Yedek dil
    
    interpolation: {
      escapeValue: false // React zaten XSS koruması sağlıyor
    }
  });

export default i18n;