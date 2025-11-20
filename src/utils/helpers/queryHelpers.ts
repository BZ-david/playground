import type { IGenericObject, INotSure } from "~/types";

/**
 * @function generateApiQuery
 * @description generate a query string from an object
 * @param {Object} params
 * @returns {string}
 */

export const generateApiQuery = (params: IGenericObject): string => {
  const queryParams: INotSure = {}; // Create an empty object

  // Iterate through the params and add non-empty values to queryParams
  for (const key in params) {
    if (params[key]) {
      queryParams[key] = params[key];
    }
  }

  // Convert the queryParams object to a URL-encoded string
  const query = new URLSearchParams(queryParams).toString();
  return `?${query}`;
};

// ============================================

/**
 * @function parseApiQuery
 * @description parse a query string into an object
 * @param {string} queryString
 * @returns {IGenericObject}
 */
export const parseApiQuery = (queryString: string): IGenericObject => {
  const params = new URLSearchParams(queryString);
  const result: IGenericObject = {};

  // Iterate through the params and add them to the result object
  params.forEach((value, key) => {
    result[key] = value;
  });

  return result;
};


/**
 * @function appendQueryParams
 * @description Appends query parameters to a URL.
 * @param url - The base URL.
 * @param params - An object containing key-value pairs for the query parameters.
 * @returns The URL with query parameters appended.
 */
export const appendQueryParams = (
  url: string,
  params: Record<string, INotSure>
): string => {
  if (!params || Object.keys(params).length === 0) {
    return url;
  }

  // Create a URLSearchParams object and append the params
  const queryParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value != null) {
      queryParams.append(key, String(value));
    }
  }

  // Append the query string to the URL
  const queryString = queryParams.toString();
  return `${url}${url.includes("?") ? "&" : "?"}${queryString}`;
};

/**
 * @function removeEmptyStringKeys
 * @description Removes all keys with empty string values from an object.
 */
export const removeEmptyStringKeys = (obj: INotSure) => {
  const newObj: { [key: string]: string } = {};
  let allValuesEmpty = true;

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];

      if (value.trim() !== "") {
        newObj[key] = value;
        allValuesEmpty = false;
      }
    }
  }

  return allValuesEmpty ? null : newObj;
};