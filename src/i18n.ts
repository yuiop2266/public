import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enText from './locales/en/translate.json';
import koText from './locales/ko/translate.json';

const resources = {
  en: {
    translation: enText
  },
  ko: {
    translation: koText
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ko', // 초기 언어 설정
    fallbackLng: 'en',

    interpolation: {
      escapeValue: false // React XSS 방지 처리 이미 되어 있음
    }
  });

export default i18n;
