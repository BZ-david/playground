import { Outlet } from "@tanstack/react-router";
import { Suspense } from "react";
import Error404 from "~/components/error404";
import Loader from "~/components/loader";
import { BlockchainDetailModal } from "~/components/modals/BlockchainDetailModal";
import { EvidenceModal } from "~/components/modals/EvidenceModal";
import { MediaEvidenceModal } from "~/components/modals/MediaEvidenceModal";
import { ProofPointDetailModal } from "~/components/modals/ProofPointDetailModal";
import { ProofPointModal } from "~/components/modals/ProofPointModal";
import { ReviewModal } from "~/components/modals/ReviewModal";
import { TranslateModal } from "~/components/modals/TranslateModal";
import { useMeta } from "~/hooks/useMeta";
import { Meta } from "~/hooks/utils/Meta";
import { useAppStore } from "~/store";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function UnifiedLayout({ children }: { children?: React.ReactNode }) {
  const { loading, errorType, errorUrl, skeletonLoader } = useAppStore(
    (state) => state.layout
  );
  const meta = useMeta();

  if (errorType) {
    switch (errorType) {
      case "private":
        return <Error404 isPrivate errorUrl={errorUrl} />;
      case "pending_payment":
        return <Error404 issetProduct />;
      case "not_registered":
      case "invalid_uuid":
      default:
        return <Error404 />;
    }
  }

  if (loading) {
    return <>{skeletonLoader ? skeletonLoader : <Loader />}</>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-brand-background text-brand-text">
      <Meta {...meta} />
      <Header />
      <main className="flex-1 w-full max-w-screen-xl px-4 pb-8 pt-4 mx-auto md:px-6">
        <Suspense fallback={<Loader />}>{children ?? <Outlet />}</Suspense>
      </main>
      <Footer />

      <TranslateModal />
      <ProofPointModal />
      <ProofPointDetailModal />
      <EvidenceModal />
      <MediaEvidenceModal />
      <BlockchainDetailModal />
      <ReviewModal />
    </div>
  );
}
