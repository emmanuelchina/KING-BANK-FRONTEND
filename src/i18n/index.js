import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./en.json";
import de from "./de.json";
import fr from "./fr.json";
import es from "./es.json";
import zh from "./zh.json";

i18n
  .use(LanguageDetector) // detects browser language
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      de: { translation: de },
      fr: { translation: fr},
      es: { translation: es },
      zh: { translation: zh },
    },
    fallbackLng: "en", // default language if detection fails
    interpolation: {
      escapeValue: false, // React already escapes
    },
    detection: {
      order: ["localStorage", "navigator"], // check localStorage first, then browser
      caches: ["localStorage"], // persist language selection
    },
  });

export default i18n;
