import { Outlet } from "@tanstack/react-router";
import { Suspense } from "react";
import { LoadingScreen, Meta } from "~/components";
import { useMeta } from "~/hooks/useMeta";
/**
 * @function AppLayout
 * @description Simple app layout with Suspense and dynamic meta
 */
export default function AppLayout() {
  const meta = useMeta();

  return (
    <>
      <Meta {...meta} />
      <div className="relative flex min-h-screen flex-col bg-brand-background text-brand-text">
        <main className="mx-auto w-full max-w-screen-xl flex-1 px-4 pb-8 pt-4 md:px-6">
          <Suspense fallback={<LoadingScreen />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </>
  );
}
