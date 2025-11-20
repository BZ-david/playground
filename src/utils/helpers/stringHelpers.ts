import { getValue } from "../appStorage";
import { appName, clientDetail } from "../constants";

/**
 * @function capitalizeWord
 * @author traj3ctory
 * @param {string} word
 * @return {string}
 */

export const capitalizeWord = (word: string): string => {
  if (typeof word !== "string") return "";

  const words = word.split(" ");
  const capitalizedWords = words.map(
    (w) => w.charAt(0).toUpperCase() + w.slice(1)
  );

  return capitalizedWords.join(" ");
};
// ============================================

/**
 * @function getPageTitle
 * @param {string} title
 * @returns {string}
 */

export const getPageTitle = (title: string = appName): string => {
  const userData = getValue(clientDetail);
  const user =
    typeof userData === "string" && userData.trim() !== ""
      ? JSON.parse(userData)
      : null;

  if (user) {
    if (user.role === "admin" || user.role === "staff") {
      return `Admin | ${title} Page`;
    }
    if (user.role === "teacher") {
      return `Teacher | ${title} Page`;
    }
    if (user.role === "student") {
      return `Student | ${user.first_name}'s ${title} Page`;
    }
  }

  return user?.first_name
    ? `${user?.first_name}'s ${title} Page`
    : `${title || appName} | 184GTC`;
};

// ============================================

/**
 * @function @generateAbbreviation
 * @param {string} title
 * @returns {string}
 * @description generate a 2 letter abbreviation from course title
 */

export const generateAbbreviation = (input: string): string => {
  // Ensure the input is not empty
  if (!input?.trim()) {
    return "";
  }

  // Split the input by spaces
  const words = input?.trim()?.split(" ");

  // Initialize the abbreviation
  let abbreviation = "";

  // Iterate through the words
  for (const word of words) {
    // Take the first character of each word and convert it to uppercase
    abbreviation += word?.charAt(0).toUpperCase();

    // If the abbreviation reaches a length of 2, break
    if (abbreviation.length === 2) {
      break;
    }
  }

  // If the abbreviation is empty at this point, use the first character of the input
  if (!abbreviation) {
    return input?.charAt(0)?.toUpperCase();
  }

  return abbreviation;
};

// ============================================

/**
 * @function kebabToTitle
 * @description convert kebab-case string to Title Case
 */

export const kebabToTitle = (arg: string) =>
  arg
    .split("-")
    .filter(Boolean)
    .map((w) => capitalizeWord(w))
    .join(" ") ?? arg;
/**
 * @function maxWord
 * @description trim a string to a maximum number of words
 * TODO: add a tooltip to show the full string
 */

export const maxWord = (str: string, max = 15) => {
  return str?.length > max ? `${str.substring(0, max)}...` : str;
};
