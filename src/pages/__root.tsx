import { createRootRoute, Outlet } from "@tanstack/react-router";
import { ErrorBoundary, NotFound } from "~/components";
import { UnifiedLayout } from "~/components/layout/UnifiedLayout";
import { AppProvider } from "~/hooks";

function RootComponent() {
  return (
    <AppProvider>
      <UnifiedLayout>
        <Outlet />
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Error ratione,
        dicta, consectetur facilis quod autem cum perspiciatis perferendis odio
        ab cumque. Modi cum obcaecati non blanditiis, itaque incidunt magnam
        fugit.
      </UnifiedLayout>
    </AppProvider>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ErrorBoundary,
  notFoundComponent: () => <NotFound />,
});
