import Cookies from "js-cookie";
import type { IMaybe } from "~/types";
import {
  clientDetail,
  clientNavKey,
  clientRefreshToken,
  clientRoute,
  clientToken,
  expiryTime,
} from "~/utils/constants";
import { AppStorage, type IAppStorage } from "~/utils/enums";

/**
 * @function parseStoredValue
 * @description Parses a stored value from cookies or local storage.
 */
const parseStoredValue = <T>(value: string | null): IMaybe<T> => {
  if (!value) return null;

  try {
    const parsed = JSON.parse(value);
    return parsed as T;
  } catch {
    return value as unknown as T;
  }
};

/**
 * @function storeValue
 * @description function to store values by key in the web cookie storage
 */
export const storeValue = <T = unknown>({
  key,
  value,
  _expiryTime = expiryTime,
}: {
  key: string;
  value: T;
  _expiryTime?: number;
}) => {
  const stringValue = typeof value === "string" ? value : JSON.stringify(value);
  const expiryInDays = _expiryTime / (24 * 60 * 60);
  Cookies.set(key, stringValue, { expires: expiryInDays, secure: true });
};

/**
 * @function getValue
 * @description function to get values by key in the web cookie storage
 */
export const getValue = <T>(key: string): IMaybe<T> => {
  try {
    const value = Cookies.get(key) ?? null;
    return parseStoredValue<T>(value);
  } catch (error) {
    console.warn(`Error retrieving ${key} from cookies:`, error);
    return null;
  }
};

/**
 * @function removeValue
 * @description function to remove values by key in the web cookie storage
 */
export const removeValue = (key: string) => Cookies.remove(key);

/**
 * @function clearAppCookies
 * @description Clears all application-related cookies.
 */
export const clearAppCookies = () => {
  const $appKeys = [
    clientToken,
    clientRefreshToken,
    clientDetail,
    clientNavKey,
    clientRoute,
  ];
  $appKeys.forEach((key) => Cookies.remove(key));
  $appKeys.forEach((key) => localStorage.removeItem(key));
};

/**
 * @function storeLSValue
 * @description Stores a value in local storage by key.
 */
export const storeLSValue = <T = unknown>({
  key,
  value,
}: {
  key: string;
  value: T;
}) => {
  const stringValue = typeof value === "string" ? value : JSON.stringify(value);
  localStorage.setItem(key, stringValue);
};

/**
 * @function getLSValue
 * @description Retrieves a value from local storage by key.
 */
export const getLSValue = <T>(key: string): T | null => {
  try {
    const value = localStorage.getItem(key);
    return parseStoredValue<T>(value);
  } catch (error) {
    console.warn(`Error retrieving ${key} from localStorage:`, error);
    return null;
  }
};

/**
 * @function updateStoredValue
 * @description Updates a specific value in an object or array stored in cookies or local storage.
 * If the key does not exist, it initializes with an empty array or object.
 */
export const updateStoredValue = <T = unknown>({
  key,
  updater,
  storageType,
}: {
  key: string;
  updater: (prevValue: T) => T;
  storageType: IAppStorage;
}): void => {
  let storedValue: T;

  if (storageType === AppStorage.COOKIES) {
    const cookieValue = Cookies.get(key);
    storedValue = cookieValue ? (JSON.parse(cookieValue) as T) : ({} as T);
  } else {
    const lsValue = localStorage.getItem(key);
    storedValue = lsValue ? (JSON.parse(lsValue) as T) : ({} as T);
  }

  const updatedValue = updater(storedValue);

  if (storageType === AppStorage.COOKIES) {
    Cookies.set(key, JSON.stringify(updatedValue), { expires: expiryTime });
  } else {
    localStorage.setItem(key, JSON.stringify(updatedValue));
  }
};
