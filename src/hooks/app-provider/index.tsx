import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type React from "react";
import { Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import { I18nextProvider } from "react-i18next";
import { LoadingScreen, OfflineBanner } from "~/components";
import { ThemeProvider, useOnlineStatus } from "~/hooks";
import i18n from "~/i18n";
import "~/styles/global.css";

/**
 * @author traj3ctory
 * @function AppProvider
 * @description Main application provider that wraps the entire app with necessary providers
 */

function QueryDebugger() {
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

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isOnline = useOnlineStatus();

  return (
    <ThemeProvider>
      <HelmetProvider>
        <I18nextProvider i18n={i18n}>
          <QueryClientProvider client={queryClient}>
            {!isOnline && <OfflineBanner />}
            <Suspense fallback={<LoadingScreen />}>
              {children}
              <QueryDebugger />
              {/* <NewVersionPrompt /> */}
            </Suspense>
          </QueryClientProvider>
        </I18nextProvider>
      </HelmetProvider>
    </ThemeProvider>
  );
}
