import { create, type StateCreator } from "zustand";
import { devtools } from "zustand/middleware";
import type { ILoginResponse, IMaybe, IUser } from "~/types";
import {
  clientDetail,
  clientNavKey,
  clientRefreshToken,
  clientTheme,
  clientToken,
  oneDayExpiryTime,
  oneHrExpiryTime,
  StoreEnum,
  ThemeEnum,
  UserTypeEnum,
  type IThemeEnum,
  type IUserTypeEnum,
} from "~/utils";
import { clearAppCookies, getValue, storeValue } from "~/utils/appStorage";

export interface UtilState {
  isAuthenticated: boolean;
  isDark: boolean;
  user: IMaybe<IUser>;
  token: IMaybe<string>;
  refreshToken?: IMaybe<string>;
  userUid?: IMaybe<string>;
  userType: IMaybe<IUserTypeEnum>;
  theme: IThemeEnum;
  isLoading: boolean;
  sideNavKey: string;
  logoutModal: boolean;
  isLoggingOut: boolean;
  pageTitle: string;
}

export interface UtilAction {
  storeLogin: (payload: ILoginResponse) => void;
  storeLogout: () => void;
  toggleTheme: (value?: keyof typeof ThemeEnum) => void;
  setIsLoading: (isLoading: boolean) => void;
  setSideNavKey: (key: string) => void;
  setLogoutModal: (logoutModal: boolean) => void;
  resetLogoutFlag: () => void;
  setPageTitle: (title: string) => void;
}

export type UtilAppState = UtilState & UtilAction;

const getInitialState = (): Required<
  Pick<
    UtilState,
    | "isAuthenticated"
    | "isDark"
    | "user"
    | "token"
    | "refreshToken"
    | "userUid"
    | "userType"
    | "theme"
    | "sideNavKey"
  >
> => {
  const storedNavKey = getValue<string>(clientNavKey);
  const storedToken = getValue<string>(clientToken);
  const storedRefreshToken = getValue<string>(clientRefreshToken);
  const storedUser = getValue<IMaybe<IUser>>(clientDetail);
  const storedTheme = getValue<IThemeEnum>(clientTheme);

  // Detect initial theme based on stored or prefers-color-scheme
  const getInitialTheme = (): IThemeEnum => {
    if (storedTheme) return storedTheme;
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? ThemeEnum.DARK
        : ThemeEnum.LIGHT;
    }
    return ThemeEnum.LIGHT;
  };

  const initialTheme = getInitialTheme();

  return {
    isAuthenticated: Boolean(
      !!storedToken &&
        (storedUser?.account_type === UserTypeEnum.ADMIN ||
          storedUser?.onboarded)
    ),
    token: storedToken || null,
    refreshToken: storedRefreshToken || null,
    user: storedUser ? storedUser : null,
    userUid: storedToken && storedUser ? storedUser?.uid || null : null,
    userType:
      !!storedToken && storedUser?.account_type
        ? storedUser?.account_type
        : null,
    sideNavKey: storedNavKey || "dashboard",
    theme: initialTheme,
    isDark: initialTheme === ThemeEnum.DARK,
  };
};

const storeCreator: StateCreator<UtilAppState> = (set) => ({
  ...getInitialState(),
  isLoading: false,
  logoutModal: false,
  isLoggingOut: false,
  pageTitle: "",

  setPageTitle: (title) => set({ pageTitle: title }),
  setIsLoading: (isLoading) => set({ isLoading }),
  storeLogin: (payload: ILoginResponse) => {
    const accessToken = payload?.tokens?.access;
    const refreshToken = payload?.tokens?.refresh;
    const _user = payload?.user;
    const _userType = _user?.account_type;

    if (accessToken && refreshToken) {
      set({
        token: accessToken.value,
        refreshToken: refreshToken.value,
      });
      storeValue({
        key: clientToken,
        value: accessToken.value,
        _expiryTime: oneHrExpiryTime,
      });

      storeValue({
        key: clientRefreshToken,
        value: refreshToken.value,
        _expiryTime: refreshToken?.lifetime || oneDayExpiryTime,
      });
    }

    if (!accessToken || !refreshToken || !_user) return;

    storeValue({
      key: clientNavKey,
      value: "default",
    });

    set({
      user: _user,
      token: accessToken.value,
      refreshToken: refreshToken.value,
      isAuthenticated:
        !!accessToken &&
        (_user.account_type === UserTypeEnum.ADMIN || _user.onboarded),
      userUid: _user?.uid || null,
      userType: _userType?.toLocaleLowerCase() as IUserTypeEnum,
      isLoggingOut: false,
    });

    storeValue({ key: clientDetail, value: JSON.stringify(_user) });
  },
  storeLogout: () => {
    clearAppCookies();
    set({
      isAuthenticated: false,
      user: null,
      token: null,
      refreshToken: null,
      userUid: null,
      userType: null,
      isLoggingOut: true,
      sideNavKey: "dashboard",
    });
  },
  toggleTheme: (value?: IThemeEnum) =>
    set((state) => ({
      theme:
        value ??
        (state.theme === ThemeEnum.LIGHT ? ThemeEnum.DARK : ThemeEnum.LIGHT),
    })),
  setSideNavKey: (sideNavKey) => {
    set({ sideNavKey });
    storeValue({ key: clientNavKey, value: sideNavKey });
  },
  setLogoutModal: (logoutModal) => set({ logoutModal }),
  resetLogoutFlag: () => set({ isLoggingOut: false }),
});

const useUtilStore = create<UtilAppState>(
  devtools(storeCreator, {
    name: StoreEnum.UTIL,
    enabled: import.meta.env.DEV,
  }) as StateCreator<UtilAppState>
);

export default useUtilStore;
