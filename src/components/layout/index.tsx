import { Outlet } from "@tanstack/react-router";
import { Suspense } from "react";
import { LoadingScreen, Meta } from "~/components";
import { useMeta } from "~/hooks/useMeta";
import Header from "./Header";

/**
 * @function AppLayout
 * @description Simple app layout with Suspense and dynamic meta
 */
export default function AppLayout() {
  const meta = useMeta();

  return (
    <>
      <Meta {...meta} />
      <div className="min-h-screen bg-brand-background text-brand-text">
        <Header />
        <main className="container mx-auto p-4">
          <Suspense fallback={<LoadingScreen />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </>
  );
}
