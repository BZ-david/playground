const ApiUrl = {
  // Auth endpoints
  AUTH: {
    LOGIN: "auth/login/",
    LOGOUT: "auth/logout/",
    REFRESH: "auth/refresh/",
    SEND_OTP: "auth/send-otp/",
  },

  // Blogs
  BLOGS: (() => {
    const BASE = "blogs/";
    return {
      BASE,
      GET_BY_ID: (id: string) => `${BASE}${id}/`,
      UPDATE: (id: string) => `${BASE}${id}/`,
      DELETE: (id: string) => `${BASE}${id}/`,
    };
  })(),
};

export default ApiUrl;
