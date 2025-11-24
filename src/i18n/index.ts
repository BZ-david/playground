import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./translations-en.json";
import es from "./translations-es.json";

// Single namespace 'translations' loading bundled resources (Option B parity)
i18next.use(initReactI18next).init({
  fallbackLng: { "en-US": ["en"], default: ["es"] },
  ns: ["translations"],
  defaultNS: "translations",
  resources: {
    en: { translations: en },
    es: { translations: es },
  },
  returnObjects: true,
  debug: import.meta.env.DEV,
  interpolation: { escapeValue: false },
  react: { useSuspense: true },
});

i18next.languages = ["es", "en"];

export default i18next;
