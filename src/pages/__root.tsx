import { createRootRoute } from "@tanstack/react-router";
import { AppLayout, ErrorBoundary, NotFound } from "~/components";
import { AppProvider } from "~/hooks";

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ErrorBoundary,
  notFoundComponent: () => <NotFound />,
});

/**
 * @author traj3ctory
 * @function RootComponent
 */
function RootComponent() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
