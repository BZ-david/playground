import appImages from "~/assets/images";
import type { IMaybe } from "~/types";

export const properCase = (str: IMaybe<string>) => {
  if (!str) return "";

  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * @function slugify
 * @description Converts a string into a URL-safe slug.
 * @param {Maybe<string>} input - The input string to be slugified.
 * @returns {string} - The slugified string.
 */
export const slugify = (input: IMaybe<string>): string => {
  if (!input) return "";
  return (
    input
      ?.toString()
      ?.trim()
      ?.toLowerCase()
      // replace slashes and backslashes with a space
      ?.replace(/[\\/]+/g, " ")
      // remove any character that is not a letter, number, space or hyphen
      ?.replace(/[^a-z0-9\s-]/g, "")
      // replace multiple spaces/hyphens with a single space
      ?.replace(/[\s-]+/g, " ")
      // replace spaces with hyphens
      ?.replace(/\s+/g, "-")
  );
};

export const maxText = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max)}...` : text;

export const LANGUAGE_MAP: Record<string, { icon: string; lang: string }> = {
  fr: {
    icon: appImages.FlagFrance,
    lang: "en-US",
  },
  es: {
    icon: appImages.FlagSpanish,
    lang: "es-ES",
  },
  ca: {
    icon: appImages.FlagCatalan,
    lang: "es-ES",
  },
  pt: {
    icon: appImages.FlagPortugal,
    lang: "en-US",
  },
  de: {
    icon: appImages.FlagGermany,
    lang: "en-US",
  },
  it: {
    icon: appImages.FlagItaly,
    lang: "en-US",
  },
  en: {
    icon: appImages.FlagEnglish,
    lang: "en-US",
  },
  sv: {
    icon: appImages.FlagSweden,
    lang: "en-US",
  },
  bg: {
    icon: appImages.FlagBulgarian,
    lang: "en-US",
  },
  cs: {
    icon: appImages.FlagCzech,
    lang: "en-US",
  },
  hr: {
    icon: appImages.FlagCroatian,
    lang: "en-US",
  },
  da: {
    icon: appImages.FlagDanish,
    lang: "en-US",
  },
  sk: {
    icon: appImages.FlagSlovak,
    lang: "en-US",
  },
  sl: {
    icon: appImages.FlagSlovenian,
    lang: "en-US",
  },
  et: {
    icon: appImages.FlagEstonian,
    lang: "en-US",
  },
  fi: {
    icon: appImages.FlagFinnish,
    lang: "en-US",
  },
  el: {
    icon: appImages.FlagGreek,
    lang: "en-US",
  },
  hu: {
    icon: appImages.FlagHungarian,
    lang: "en-US",
  },
  ga: {
    icon: appImages.FlagIrish,
    lang: "en-US",
  },
  lv: {
    icon: appImages.FlagLatvian,
    lang: "en-US",
  },
  lt: {
    icon: appImages.FlagLithuanian,
    lang: "en-US",
  },
  mt: {
    icon: appImages.FlagMaltese,
    lang: "en-US",
  },
  nl: {
    icon: appImages.FlagDutch,
    lang: "en-US",
  },
  pl: {
    icon: appImages.FlagPolish,
    lang: "en-US",
  },
  ro: {
    icon: appImages.FlagRomanian,
    lang: "en-US",
  },
  eu: {
    icon: appImages.FlagBasque,
    lang: "en-US",
  },
  gl: {
    icon: appImages.FlagGalician,
    lang: "en-US",
  },
  ja: {
    icon: appImages.FlagJapan,
    lang: "en-US",
  },
};
