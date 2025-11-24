export const appName = "Swearit Dashboard";
export const projectId = "DSI";
export const appVersion = `${projectId}_app_version`;
export const appCopyRight = `© ${new Date().getFullYear()} ${appName}, All rights reserved.`;
export const clientToken = `${projectId}_user_token`;
export const clientRefreshToken = `${projectId}_user_refresh_token`;
export const clientDetail = `${projectId}_user_data`;
export const clientTheme = `${projectId}_user_theme`;
export const clientRoute = `${projectId}_user_route`;
export const clientNavKey = `${projectId}_user_nav_key`;

export const oneHrExpiryTime = 1 * 60 * 60; // 1 hour in seconds (3600)
// export const oneHrExpiryTime = 1 * 10; // 10 seconds (10) testing purposes
export const oneDayExpiryTime = 24 * 60 * 60; // 1 day in seconds (86400)
export const expiryTime = 7 * 24 * 60 * 60; // 7 days in seconds (604800)
export const maxExpiryTime = 92 * 24 * 60 * 60; // 92 days in seconds (7948800)

export const linkedInClientKey = import.meta.env.VITE_LINKEDIN_CLIENT_KEY || "";
export const linkedInClientSecret =
  import.meta.env.VITE_LINKEDIN_CLIENT_SECRET || "";
export const googleClientKey = import.meta.env.VITE_GOOGLE_CLIENT_KEY || "";
export const faceBookClientKey = import.meta.env.VITE_FACEBOOK_CLIENT_KEY || "";
export const facebookClientId = import.meta.env.VITE_FACEBOOK_CLIENT_ID || "";

const origin = window.location.origin;
export const redirectUri = `${origin}/auth/login`;
export const redirectUriRegisterOrg = `${origin}/onboarding/organization/registration`;
export const redirectUriRegisterTalent = `${origin}/onboarding/talent/registration`;

export const urlRegex = /(https?:\/\/[^\s]+)/g; // /(http(s)?:\/\/)(www\.)?([a-zA-Z0-9]+)\.([a-zA-Z0-9]{2,})/
export const simpleUrlRegex =
  /^(?:https?:\/\/)?(?:www\.)?[\w.-]{3,}\.[a-zA-Z]{2,}.*$/;

export const dateFormats = {
  DATE: "MM-DD-YYYY",
  DATE_ALT: "DD MMM, YYYY",
  DATE_TIME: "MM-DD-YYYY hh:mm A",
  DATE_TIME_2: "MMM-DD-YYYY hh:mm A",
  TIME: "hh:mm A",
  YEAR: "YYYY",
  HHMMSS: "HH:mm:ss",
  HHMM: "HH:mm",
  DDMMM: "DD MMMM",
  MMMYYYY: "MMMM YYYY",
  MMDDYYYY: "MM-DD-YYYY",
  YYYYMMDD: "YYYY-MM-DD",
  MMMDYYYY: "MMM D, YYYY",
};

export const chartColors = ["#0472EE", "#33C8C8", "#19BD56", "#F7D034"];
export const chartColorsLong = [
  "#9B70FF",
  "#FFAC2B",
  "#F64F64",
  "#FF8042",
  "#00A085",
  "#FF5733",
  "#800080",
  "#3CB371",
  "#4CAF50",
  "#2698EB",
  "#00A085",
  "#FF5733",
  "#800080",
  "#3CB371",
  "#4CAF50",
];

export const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

export const isProd = import.meta.env.MODE === "production";
export const isDev = import.meta.env.MODE === "development";

export const pageSize5 = 5;
export const pageSize8 = 8;
export const pageSize10 = 10;
export const pageSize12 = 12;
export const pageSize14 = 14;
export const pageSize20 = 20;
export const pageSize30 = 30;
export const pageSize40 = 40;
export const pageSize50 = 50;
export const pageSize100 = 100;

export const MAX_COUNT = 10;
export const defaultPageSize = pageSize10;
export const defaultMaxMediaSize = 1 * 1024 * 1024; // 1MB
export const defaultMaxFileSizeText = "1MB";

export const pageSizeOption = [
  pageSize5.toString(),
  pageSize10.toString(),
  pageSize20.toString(),
  pageSize30.toString(),
  pageSize50.toString(),
  pageSize100.toString(),
];

export const yesOrNoChoiceEnum = {
  YES: "yes",
  NO: "no",
};

export const ERRORS = {
  private: "private",
  pending_payment: "pending_payment",
  not_registered: "not_registered",
  invalid_uuid: "invalid_uuid",
} as const;

export type ErrorCode = (typeof ERRORS)[keyof typeof ERRORS];

export function isKnownError(code?: string | null): code is ErrorCode {
  if (!code) return false;
  return Object.values(ERRORS).includes(code as ErrorCode);
}
