import axios, {
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import i18n from "~/i18n";
import type { IApiResponse, IAppRequest } from "~/types";
import { notify } from "~/utils/appNotification";
import { getValue } from "~/utils/appStorage";
import { clientToken } from "~/utils/constants";
import {
  AppContentType,
  AppNotificationType,
  HttpMethodType,
} from "~/utils/enums";
import { objectToFormData } from "~/utils/helpers";

const _baseURL = import.meta.env.VITE_API_URL;
export const _baseTimeOut = import.meta.env.VITE_API_TIMEOUT || 50_000;

const httpClient = axios.create({
  baseURL: _baseURL,
  withCredentials: false,
  headers: {
    Accept: AppContentType.JSON,
  },
  timeout: _baseTimeOut,
});

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  useToken?: boolean;
  useLocale?: boolean;
}

// Add a request interceptor to handle token logic
httpClient.interceptors.request.use(
  (config: CustomAxiosRequestConfig) => {
    const token = getValue(clientToken);
    if (token && token != null && token !== "null" && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.useLocale !== false) {
      config.headers["X-Lang"] = i18n.language;
    }

    if (
      config.headers?.["Content-Type"] &&
      config.headers?.["Content-Type"] === AppContentType.MULTIPART
    ) {
      config.headers["Content-Type"] = undefined;
      config.data =
        config.data instanceof FormData
          ? config.data
          : objectToFormData(config.data);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Global error handling for responses
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage =
      error?.response?.data?.message ||
      error?.message ||
      error ||
      "Something beyond our control happened";

    // Avoid noisy toasts when session is already invalid and caller will handle it
    if (errorMessage !== "Invalid session") {
      notify(AppNotificationType.ERROR, {
        message: "Error",
        description: errorMessage,
      });
    }

    return Promise.reject(error);
  }
);

/**
 * @function appRequest
 * @description Generic request function with improved type-safety and GET handling.
 * @author traj3ctory
 * @param useToken - Whether to include an auth token (default true).
 * @returns A promise resolving to the API response data or AxiosResponse for blobs.
 */

export const appRequest = async <T = unknown>({
  useToken = false,
  method = HttpMethodType.GET,
  ...config
}: IAppRequest): Promise<IApiResponse<T> | AxiosResponse<Blob>> => {
  if (!navigator.onLine)
    return Promise.reject(new Error("No internet connection"));

  const response: AxiosResponse<T> = await httpClient.request({
    ...config,
    method,
    useToken,
  } as CustomAxiosRequestConfig);

  if (config?.responseType === "blob") {
    return response as AxiosResponse<Blob>;
  }

  return response?.data as IApiResponse<T>;
};

export default appRequest;
