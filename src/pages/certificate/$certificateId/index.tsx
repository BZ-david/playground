import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import ReactGA from "react-ga4";
// TODO: integrate stepsProductQuery & print logic.

export const Route = createFileRoute("/certificate/$certificateId/")({
  component: CertificatePage,
});

function CertificatePage() {
  const { certificateId } = Route.useParams();
  return null;
  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "certificate",
    });
  }, []);

  return (
    <div className="px-6 py-8 space-y-4">
      <h1 className="text-2xl font-semibold">Certificate {certificateId}</h1>
      <p className="text-sm text-muted-foreground">
        Workflow steps & print view migration pending.
      </p>
    </div>
  );
}

export default CertificatePage;
