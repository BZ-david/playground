import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import ca from "./locales/ca";
import en from "./locales/en";
import es from "./locales/es";

const resources = {
  ca,
  en,
  es,
};

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: {
      "en-US": ["en"],
      default: ["es"],
    },
    resources,
    ns: ["common"],
    defaultNS: "common",
    returnObjects: true,
    debug: import.meta.env.DEV,
    react: {
      useSuspense: false,
    },
  });

i18next.languages = ["es", "en", "ca"];

export default i18next;
