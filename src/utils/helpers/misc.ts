import type { AxiosResponse } from "axios";
import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import type { IGetTypeFile, IMaybe, INotSure, ISelectOption } from "~/types";
import { dateFormats } from "../constants";
import { dayjs } from "./dateHelpers";
import { capitalizeWord } from "./stringHelpers";
/**
 * @function formatNumber
 * @description format a number to a string with commas
 */
const formatNumber = (num: number) =>
  num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") ?? 0;

/**
 * @function generateRandomUid
 * @description generate a random uid
 * @param {number} string
 * @param {number} subString
 */
const generateRandomUid = (string: number = 36, subString: number = 7) =>
  Math.random().toString(string).substring(subString);

/**
 * @function debounce
 * @description function to debounce a function
 */
const debounce = <T extends (...args: INotSure[]) => void>(
  func: T,
  wait: number
) => {
  let timeout: ReturnType<typeof setTimeout>;
  const debounced = (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };

  // Attach cancel method
  debounced.cancel = () => clearTimeout(timeout);

  return debounced;
};

/**
 * @function replaceObjectAtIndex
 * @description to replace object
 */
const replaceObjectAtIndex = (
  array: INotSure[],
  index: number,
  newObject: INotSure
) => {
  return array.map((item, i) => (i === index ? newObject : item));
};

/**
 * @function scrollToSection
 * @description to scroll to section
 */
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);

  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - 150;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  } else {
    console.warn(`Element with ID "${sectionId}" not found.`);
  }
}

/**
 * @function combineDataWithColors
 * @description to combine data with colors
 */
const combineDataWithColors = (data: INotSure[], colors: string[]) => {
  return data?.map((item: INotSure, index: number) => ({
    ...item,
    color: colors[index % colors?.length],
  }));
};

const twMerge = extendTailwindMerge<"clamp">({
  extend: {
    classGroups: {
      clamp: [
        (className: string) => /^clamp-\[[a-zA-Z0-9-]+,.*\]$/.test(className),
      ],
    },
    conflictingClassGroups: {
      clamp: ["clamp"],
    },
  },
});

/**
 * Utility function to merge Tailwind CSS classes safely.
 * @function cn
 * @returns {string} A merged class name string.
 */

const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));

const findScrollableAncestor = (element: HTMLElement | null): Element => {
  while (element) {
    const overflowY = window.getComputedStyle(element).overflowY;
    const isScrollable = overflowY === "auto" || overflowY === "scroll";

    if (isScrollable && element.scrollHeight > element.clientHeight) {
      return element; // Found a scrollable ancestor
    }

    element = element.parentElement;
  }

  return document.documentElement;
};

/**
 * Updates an array by removing or adding an item.
 * @param arr - The array to be updated.
 * @param item - The item to be removed or added.
 * @returns The updated array.
 * @description If the item is an object, it compares the object using the `isObjectEqual` helper function. If the object is found in the array, it removes it. If not, it adds the item to the array.
 *              If the item is not an object, it uses the Array.prototype.indexOf() method to search for the item in the array. If the item is found, it removes it. If not, it adds the item to the array.
 */
function updateArray(arr: INotSure, item: INotSure) {
  function isObjectEqual(obj1: INotSure, obj2: INotSure) {
    return (
      Object.keys(obj1).length === Object.keys(obj2).length &&
      Object.keys(obj1).every((key) => obj1[key] === obj2[key])
    );
  }
  if (typeof item === "object" && !Array.isArray(item)) {
    const index = arr.findIndex((obj: INotSure) => isObjectEqual(obj, item));
    if (index === -1) {
      arr.push(item);
    } else {
      arr.splice(index, 1);
    }
  } else {
    const index = arr.indexOf(item);
    if (index === -1) {
      arr.push(item);
    } else {
      arr.splice(index, 1);
    }
  }
  return arr;
}
/**
 * @function appSorter
 * @description Sorts an array of objects by the "name" property.
 */
const appSorter = <T>(
  array: T[],
  key: keyof T,
  order: "asc" | "desc" = "asc"
): T[] => {
  return [...array].sort((a, b) => {
    const valueA = a[key];
    const valueB = b[key];

    if (typeof valueA === "string" && typeof valueB === "string") {
      const result = valueA.localeCompare(valueB);
      return order === "desc" ? -result : result;
    }

    if (typeof valueA === "number" && typeof valueB === "number") {
      return order === "desc" ? valueB - valueA : valueA - valueB;
    }

    return 0;
  });
};

const objectToFormData = (
  obj: Record<string, unknown>,
  formData: FormData = new FormData(),
  parentKey?: string
) => {
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;

    const value = obj[key];
    const fullKey = parentKey ? `${parentKey}[${key}]` : key;
    if (value instanceof File || value instanceof Blob) {
      formData.append(fullKey, value);
    } else if (dayjs.isDayjs(value)) {
      formData.append(fullKey, value.format(dateFormats.MMDDYYYY));
    } else if (value instanceof Date) {
      formData.append(fullKey, dayjs(value).format(dateFormats.MMDDYYYY));
    } else if (Array.isArray(value)) {
      value.forEach((item) => {
        if (typeof item === "object" && item !== null) {
          objectToFormData(item, formData, fullKey);
        } else {
          formData.append(fullKey, String(item));
        }
      });
    } else if (typeof value === "object" && value !== null) {
      objectToFormData(value as Record<string, unknown>, formData, fullKey);
    } else if (value) {
      formData.append(fullKey, String(value));
    }
  }

  return formData;
};

const formDataToObject = (formData: FormData) => {
  const obj: Record<string, unknown> = {};

  formData.forEach((value, rawKey) => {
    // Split keys like "user[address][city]" into ["user", "address", "city"]
    const keys = rawKey.replace(/\]/g, "").split("[");

    let current: Record<string, unknown> = obj;

    keys.forEach((key, index) => {
      const isLast = index === keys.length - 1;

      if (isLast) {
        // Handle multiple values -> array
        if (current[key] !== undefined) {
          if (Array.isArray(current[key])) {
            current[key].push(value);
          } else {
            current[key] = [current[key], value];
          }
        } else {
          current[key] = value;
        }
      } else {
        if (!current[key] || typeof current[key] !== "object") {
          // Detect if next key looks like an array index
          const nextKey = keys[index + 1];
          current[key] = /^\d+$/.test(nextKey) ? [] : {};
        }
        current = current[key] as Record<string, unknown>;
      }
    });
  });

  return obj;
};

/**
 * @function removeEmptyStrings
 * @description Removes all empty strings from an array of strings
 */
const removeEmptyStrings = (arr: string[]) => {
  return arr.filter((item) => item !== "");
};

/**
 * @function convertDataToOptions
 * @description to return options;
 */
const convertDataToOptions = (data: INotSure[], labelKey?: string) => {
  const options = data?.map((x: INotSure) => {
    return {
      label: labelKey ? capitalizeWord(x?.[labelKey]) : capitalizeWord(x?.name),
      value: x.uid,
    };
  });

  return options;
};

/**
 * @function filterObjectsByValues
 * @description to filter select options
 */
function filterObjectsByValues(
  stringArray: string[],
  objectArray: ISelectOption[]
) {
  const objectValues = new Set(objectArray?.map((obj) => obj?.value));
  return stringArray?.filter((str) => objectValues?.has(str));
}

/**
 * @function convertStringsArrayToOptions
 * @description to return options;
 */
const convertStringsArrayToOptions = (data: string[]) => {
  const options = data?.map((x: string) => {
    return {
      label: capitalizeWord(x),
      value: x,
    };
  });

  return options;
};

/**
 * @function formatNumberShort
 * @description to format numbers to short;
 */
const formatNumberShort = (num: number) => {
  if (num >= 1e9) return `${(num / 1e9).toFixed(0)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(0)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(0)}k`;
  return num.toString();
};

/**
 * @function formatCompactNumber
 * @description to format numbers to short;
 */
const formatCompactNumber = (number: number): string => {
  const absNumber = Math.abs(number);
  const sign = number < 0 ? "-" : "";

  if (absNumber < 1000) {
    return sign + absNumber.toString();
  } else if (absNumber >= 1000 && absNumber < 1_000_000) {
    return sign + (absNumber / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  } else if (absNumber >= 1_000_000 && absNumber < 1_000_000_000) {
    return sign + (absNumber / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  } else if (absNumber >= 1_000_000_000 && absNumber < 1_000_000_000_000) {
    return (
      sign + (absNumber / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B"
    );
  } else {
    return (
      sign +
      (absNumber / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "") +
      "T"
    );
  }
};

const maskEmail = (email: string) =>
  email.length < 3
    ? email
    : email.replace(
        /^(.)(.*)(@.*)$/,
        (_, a, b, c) => a + "*".repeat(b.length) + c
      );

/**
 * @function hasCommonStrings
 * @description to compare strings array
 */
const hasCommonStrings = (arr: string[], mainArr: string[]) =>
  arr.some((item: string) => mainArr.includes(item));

/**
 * @function removeCommonStrings
 * @description to remove common strings
 */
const removeCommonStrings = (arr1: string[], mainArr: string[]) =>
  mainArr.filter((item) => !arr1.includes(item));

function truncateText(text: string, maxLength = 30) {
  if (typeof text !== "string") return "";
  return text.length > maxLength ? text.slice(0, maxLength) + "…" : text;
}

/**
 * @function getPageTitle
 * @description to get page title for header
 */
function getPageTitleHeader({
  isDynamic,
  lastSegment,
  secondLastSegment,
  storePageTitle,
}: {
  isDynamic: boolean;
  lastSegment: string;
  secondLastSegment: IMaybe<string>;
  storePageTitle: string;
}) {
  if (isDynamic) {
    return capitalizeWord(secondLastSegment || lastSegment);
  }
  if (storePageTitle === "") {
    return lastSegment.split("-").map(capitalizeWord).join(" ");
  }
  return storePageTitle;
}

/**
 * @function extractFilenameAndDownload
 * @description to extract filename and download
 */
function extractFilenameAndDownload(data: AxiosResponse<Blob>) {
  // Extract filename from headers
  const disposition = data.headers["content-disposition"];
  let filename = "FM_payments";
  if (disposition && disposition.includes("filename=")) {
    filename = disposition.split("filename=")[1].replace(/['"]/g, "");
  }

  // Get MIME type from response headers
  const mimeType = data.headers["content-type"] || "application/octet-stream";

  const url = window.URL.createObjectURL(
    new Blob([data.data], { type: mimeType })
  );
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
    window.URL.revokeObjectURL(url);
  }, 1000); // Delay removal to ensure download triggers
}

/**
 * @function snakeToTitleCase
 * @description to convert snake case to title case
 */
const snakeToTitleCase = (str: string) => {
  return str.replace(/_/g, " ").replace(/\b\w/g, (char) => char);
};

export const getInitials = (name: string) => {
  const nameArray = name.split(" ");

  return [nameArray[0][0], nameArray[1] ? nameArray[1][0] : nameArray[0][1]]
    .join("")
    .toUpperCase();
};

const getPercentage = (rating: number, maxValue: number) => {
  return (rating / maxValue) * 100;
};

const getTypeFile: (type: string) => IGetTypeFile | undefined = (
  type: string
) => {
  if (type.includes("pdf")) {
    return {
      name: "pdf",
      contentType: type,
    };
  } else if (
    type.includes("png") ||
    type.includes("jpg") ||
    type.includes("jpeg") ||
    type.includes("gif")
  ) {
    return {
      name: "image",
      contentType: type,
    };
  } else if (
    type.includes("mp4") ||
    type.includes("ogg") ||
    type.includes("webm")
  ) {
    return {
      name: "video",
      contentType: type,
    };
  }
};

export {
  appSorter,
  capitalizeWord,
  cn,
  combineDataWithColors,
  convertDataToOptions,
  convertStringsArrayToOptions,
  debounce,
  extractFilenameAndDownload,
  filterObjectsByValues,
  findScrollableAncestor,
  formatCompactNumber,
  formatNumber,
  formatNumberShort,
  formDataToObject,
  generateRandomUid,
  getPageTitleHeader,
  getPercentage,
  getTypeFile,
  hasCommonStrings,
  maskEmail,
  objectToFormData,
  removeCommonStrings,
  removeEmptyStrings,
  replaceObjectAtIndex,
  scrollToSection,
  snakeToTitleCase,
  truncateText,
  updateArray,
};
