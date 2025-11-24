import _bg from "./bg.json";
import _ca from "./ca.json";
import _cs from "./cs.json";
import _da from "./da.json";
import _de from "./de.json";
import _el from "./el.json";
import _en from "./en.json";
import _es from "./es.json";
import _et from "./et.json";
import _fi from "./fi.json";
import _fr from "./fr.json";
import _ga from "./ga.json";
import _hr from "./hr.json";
import _hu from "./hu.json";
import _it from "./it.json";
import _ja from "./ja.json";
import _lt from "./lt.json";
import _lv from "./lv.json";
import _mt from "./mt.json";
import _nl from "./nl.json";
import _pl from "./pl.json";
import _pt from "./pt.json";
import _ro from "./ro.json";
import _sk from "./sk.json";
import _sl from "./sl.json";
import _sv from "./sv.json";
import { IBlockChain, ITranslations } from "./Type";

const blockChainTranslations: ITranslations = {
  en: _en,
  es: _es,
  ca: _ca,
  fr: _fr,
  pt: _pt,
  de: _de,
  it: _it,
  bg: _bg,
  cs: _cs,
  da: _da,
  el: _el,
  et: _et,
  fi: _fi,
  ga: _ga,
  hr: _hr,
  hu: _hu,
  ja: _ja,
  lt: _lt,
  lv: _lv,
  mt: _mt,
  nl: _nl,
  pl: _pl,
  ro: _ro,
  sk: _sk,
  sl: _sl,
  sv: _sv,
};

const getTranslation = (lang: string, key: keyof IBlockChain): string => {
  const translations = blockChainTranslations[lang as keyof ITranslations];
  if (!translations) {
    console.warn(`Language ${lang} not found. Falling back to English.`);
    return blockChainTranslations.en[key] || key;
  }
  return translations[key] || key;
};

export { blockChainTranslations, getTranslation };
