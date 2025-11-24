import { AuthProvider } from "./auth";
import { useAppInfiniteQuery, useAppMutate, useAppQuery } from "./queries";
import { ThemeProvider } from "./theme";
import { default as useBeforeUnload } from "./utils/useBeforeUnload";
import { default as useBreakPoints } from "./utils/useBreakPoints";
import { default as useEffectOnce } from "./utils/useEffectOnce";
import useIntersection from "./utils/useIntersection";
import useModal from "./utils/useModal";
import { default as useOnlineStatus } from "./utils/useOnlineStatus";
import { usePreserveScrollPosition } from "./utils/usePreserveScrollPosition";

import AppProvider from "./app-provider";

export {
  AppProvider,
  AuthProvider,
  ThemeProvider,
  useAppInfiniteQuery,
  useAppMutate,
  useAppQuery,
  useBeforeUnload,
  useBreakPoints,
  useEffectOnce,
  useIntersection,
  useModal,
  useOnlineStatus,
  usePreserveScrollPosition,
};
