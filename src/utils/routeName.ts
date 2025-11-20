const AUTH = "/auth/";
const ONBOARDING = "/onboarding/";

export const RouteName = {
  WELCOME: "/",

  //========================= Auth/Onboarding routes
  LOGIN: `${AUTH}login`,
  FORGOT_PASSWORD: `${AUTH}forgot-password`,
  RESET_PASSWORD: `${AUTH}reset-password`,
  ONBOARDING,
  SIGN_UP: `${ONBOARDING}sign-up`,
  VERIFY_EMAIL: `${ONBOARDING}verify-email`,
};

export default RouteName;
