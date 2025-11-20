export const UrlQueryKeys = {
  PAGE: "page",
  PAGE_SIZE: "page_size",
  SEARCH: "search",
  SORT_BY: "sort_by",
  SORT_ORDER: "sort_order",
};

export const AppSize = {
  SMALL: "small",
  MIDDLE: "middle",
  LARGE: "large",
};

export const AppSkeletonType = {
  AVATAR: "avatar",
  BUTTON: "button",
  INPUT: "input",
  IMAGE: "image",
  NODE: "node",
};

export const AppStore = {
  AUTH: "auth",
  UTIL: "util",
  ONBOARDING: "onboarding",
  ADMIN: "admin",
  SOCKET: "socket",
  BORROWER: "borrower",
};

export const AppStorage = {
  COOKIES: "cookies",
  LOCAL: "local",
  SESSION: "session",
} as const;

export const SizeEnum = {
  SMALL: "small",
  MIDDLE: "middle",
  LARGE: "large",
} as const;

export const UserTypeEnum = {
  BORROWER: "borrower",
  INVESTOR: "investor",
  ADMIN: "admin",
} as const;

export const SkeletonType = {
  AVATAR: "avatar",
  BUTTON: "button",
  INPUT: "input",
  IMAGE: "image",
  NODE: "node",
} as const;

export const StoreEnum = {
  AUTH: "auth",
  UTIL: "util",
  APP: "app",
  COMMON: "common",
};

export const ThemeEnum = {
  LIGHT: "light",
  DARK: "dark",
};

export const DeviceEnum = {
  MOBILE: "mobile",
  IPAD: "ipad",
  IPAD_LG: "ipadLG",
  DESKTOP: "desktop",
  DESKTOP_SM: "desktopSM",
  DESKTOP_LG: "desktopLG",
};

export const InputTypeEnum = {
  TEXT: "text",
  PASSWORD: "password",
  OTP: "otp",
  EMAIL: "email",
  NUMBER: "number",
  TEL: "tel",
  URL: "url",
  DATE: "date",
  TIME: "time",
  DATETIME_LOCAL: "datetime-local",
  MONTH: "month",
  WEEK: "week",
  SEARCH: "search",
  COLOR: "color",
};

export const ChartEnum = {
  LINE: "line",
  COLUMN: "column",
  PIE: "pie",
  GAUGE: "gauge",
  DOUGHNUT: "doughnut",
  BAR: "bar",
};

export const HttpMethodType = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
  PATCH: "PATCH",
} as const;

export const senderType = {
  SENDER: "sender",
  RECEIVER: "receiver",
} as const;

export const AppNotificationType = {
  SUCCESS: "success",
  ERROR: "error",
  INFO: "info",
  WARNING: "warning",
} as const;

export const AppContentType = {
  JSON: "application/json",
  MULTIPART: "multipart/form-data",
} as const;

export const LoggerEnum = {
  INFO: "info",
  WARN: "warn",
  ERROR: "error",
  DEBUG: "debug",
} as const;

export const SocialAuthEnum = {
  GOOGLE: "google",
  FACEBOOK: "facebook",
  LINKEDIN: "linkedIn",
} as const;

export const dataSourceStatus = {
  APPROVED: "Approved",
  PENDING: "Pending",
  REJECTED: "Rejected",
} as const;

export const CreateOrEditEnum = {
  CREATE: "create",
  EDIT: "edit",
} as const;

export const EducationStatusEnum = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;

export const PaymentsEnum = {
  REPAYMENT: "repayment",
  UPCOMING: "upcoming",
  COMPLETED: "completed",
} as const;

export const offeringStatusEnum = {
  ACTIVE: "ACTIVE",
  LIVE: "LIVE",
  UPCOMING: "UPCOMING",

  DRAFT: "DRAFT",
  PENDING: "PENDING",
  DEFAULT: "DEFAULT",

  INACTIVE: "INACTIVE",
  CLOSED: "CLOSED",
} as const;

export * from "./types";
