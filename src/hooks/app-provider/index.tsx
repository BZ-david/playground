import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type React from "react";
import { Suspense, type JSX } from "react";
import { HelmetProvider } from "react-helmet-async";
import { I18nextProvider } from "react-i18next";
import { LoadingScreen, NewVersionPrompt, OfflineBanner } from "~/components";
import { ThemeProvider, useOnlineStatus } from "~/hooks";
import i18n from "~/i18n";
import "~/styles/global.css";
import { QueryProvider } from "../query-provider";

/**
 * @author traj3ctory
 * @function AppProvider
 * @description Main application provider that wraps the entire app with necessary providers
 */

// Utility to compose providers
function composeProviders(
  ...providers: Array<(props: { children: React.ReactNode }) => JSX.Element>
) {
  return providers.reduceRight(
    (Accumulator, Provider) =>
      ({ children }) =>
        <Provider>{<Accumulator>{children}</Accumulator>}</Provider>,
    ({ children }) => <>{children}</>
  );
}

// AppProviders composed
const AppProviders = composeProviders(
  // NotificationProvider,
  ThemeProvider,
  (props) => <QueryProvider>{props.children}</QueryProvider>
);

function TanstackDebugger() {
  if (import.meta.env.DEV) {
    return (
      <>
        <TanStackRouterDevtools position="bottom-right" />
        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-left"
        />
      </>
    );
  }
  return null;
}

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isOnline = useOnlineStatus();

  return (
    <HelmetProvider>
      <I18nextProvider i18n={i18n}>
        <AppProviders>
          {!isOnline && <OfflineBanner />}
          <Suspense fallback={<LoadingScreen />}>
            {children}
            <TanstackDebugger />
              <NewVersionPrompt />
          </Suspense>
        </AppProviders>
      </I18nextProvider>
    </HelmetProvider>
  );
}
