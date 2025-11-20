import axios, {
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import type { IApiResponse, IAppRequest, IMaybe } from "~/types";
import { notify } from "~/utils/appNotification";
import { clearAppCookies, getValue, storeValue } from "~/utils/appStorage";
import {
  clientRefreshToken,
  clientToken,
  oneHrExpiryTime,
} from "~/utils/constants";
import {
  AppContentType,
  AppNotificationType,
  HttpMethodType,
} from "~/utils/enums";

const _baseURL = import.meta.env.VITE_API_URL;
export const _baseTimeOut = import.meta.env.VITE_API_TIMEOUT || 50_000;

/**
 * @function logoutUser
 * @description Function to logout user and redirect to login
 */
const logoutUser = () => {
  clearAppCookies();
  notify(AppNotificationType.ERROR, {
    message: "Session Expired",
    description: "Please login again to continue.",
  });
};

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
}

// Add a request interceptor to handle token logic
httpClient.interceptors.request.use(
  async (config: CustomAxiosRequestConfig) => {
    // Skip token logic if useToken is explicitly set to false

    const publicEndpoints = ["auth/login", "auth/refresh"];
    if (
      config.useToken === false ||
      (config.url &&
        publicEndpoints.some((endpoint) => config.url?.includes(endpoint)))
    ) {
      console.log("Skipping token logic for this request");
      return config;
    }

    const accessToken = getValue<IMaybe<string>>(clientToken);
    const refreshToken = getValue<IMaybe<string>>(clientRefreshToken);

    // If both tokens are missing, block authenticated requests early
    if (!accessToken && !refreshToken) {
      console.log("No tokens found, logging out user");
      clearAppCookies();
      // window.location.href = "/";
      return Promise.reject(new Error("Invalid session"));
    }

    // If access token is expired but refresh token exists, refresh tokens
    if (!accessToken && refreshToken) {
      try {
        console.log("Access token expired, refreshing... 🤔, please wErk🤣");

        // Call refresh token API
        const refreshResponse = await axios.post(`${_baseURL}auth/refresh`, {
          refresh: refreshToken,
        });
        console.log(
          "Refresh response =>",
          "New token received for the next 1 hour ✅"
        );
        const newToken = refreshResponse.data?.data?.token;
        if (newToken?.value && newToken?.lifetime) {
          // Convert lifetime to number if needed
          let tokenLifetime = newToken.lifetime;
          if (typeof tokenLifetime === "string") {
            tokenLifetime = parseInt(tokenLifetime, 10);
          }
          if (!tokenLifetime || isNaN(tokenLifetime)) {
            tokenLifetime = oneHrExpiryTime;
          }
          // Store the new access token
          storeValue({
            key: clientToken,
            value: newToken.value,
            _expiryTime: tokenLifetime,
          });

          // Use new access token for this request
          config.headers.Authorization = `Bearer ${newToken.value}`;
          console.log("Access token refreshed successfully 😎");
        } else {
          console.log("Invalid refresh response, logging out user 😂");
          logoutUser();
          return Promise.reject(new Error("Failed to refresh tokens"));
        }
      } catch (error) {
        console.error("Token refresh failed 😂", error);
        // Token refresh failed, logout user
        logoutUser();
        return Promise.reject(
          new Error("Session expired. Please login again. 😏")
        );
      }
    } else if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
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
  useToken = true,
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
