import { useLocation, useNavigate } from "@tanstack/react-router";
import { type ReactNode, createContext, useEffect } from "react";
import useUtilStore from "~/store/util";
import type { IMaybe, IUser } from "~/types";
import { UserTypeEnum } from "~/utils/enums";
import AppLogger from "~/utils/logger";
import RouteName from "~/utils/routeName";

interface IAuthState {
  token: IMaybe<string>;
  user: IMaybe<IUser>;
  isAuthenticated: boolean;
}

interface IProps {
  children: ReactNode;
}

const initialAuthState: IAuthState = {
  token: null,
  user: null,
  isAuthenticated: false,
};

const hasAccessToRoute = (userRole: string, route: string): boolean => {
  const allowedRoutes: Record<string, string[]> = {
    [UserTypeEnum.INVESTOR]: [`/${UserTypeEnum.INVESTOR}`],
    [UserTypeEnum.BORROWER]: [`/${UserTypeEnum.BORROWER}`],
    [UserTypeEnum.ADMIN]: [`/${UserTypeEnum.ADMIN}`],
  };
  return allowedRoutes[userRole]?.some((r) => route.startsWith(r)) ?? false;
};

const AuthContext = createContext<IAuthState>(initialAuthState);

export const AuthProvider = ({ children }: IProps) => {
  const token = useUtilStore((s) => s.token);
  const user = useUtilStore((s) => s.user);
  const userType = useUtilStore((s) => s.userType);
  const isAuthenticated = useUtilStore((s) => s.isAuthenticated);
  const isLoggingOut = useUtilStore((s) => s.isLoggingOut);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fullPath = location.pathname;
    if (!isAuthenticated || !user?.uid || !userType) {
      if (isLoggingOut) {
        AppLogger.info("User is logging out, not redirecting");
        navigate({ to: RouteName.WELCOME, replace: true });
        return;
      }
      AppLogger.info("Redirecting to login page");
      navigate({
        to: RouteName.LOGIN,
        search: { redirect: fullPath },
        replace: true,
      });
      return;
    }

    if (hasAccessToRoute(userType, fullPath)) return;

    if (userType === UserTypeEnum.BORROWER) {
      AppLogger.info("Redirecting borrower to borrowers dashboard");
      navigate({ to: RouteName.OVERVIEW });
      return;
    }
    if (userType === UserTypeEnum.INVESTOR) {
      AppLogger.info("Redirecting investor to investors dashboard");
      navigate({ to: RouteName.INVESTOR_OFFERINGS });
      return;
    }
    if (userType === UserTypeEnum.ADMIN) {
      AppLogger.info("Redirecting admin to admin dashboard");
      navigate({ to: RouteName.ADMIN_DASHBOARD });
      return;
    }
    AppLogger.info("User type not recognized, redirecting to home");
    navigate({ to: RouteName.WELCOME, replace: true });
  }, [
    isAuthenticated,
    userType,
    navigate,
    location.pathname,
    isLoggingOut,
    user,
  ]);

  const authContextValue: IAuthState = {
    token,
    user,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};
