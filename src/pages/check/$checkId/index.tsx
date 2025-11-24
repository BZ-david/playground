import { createFileRoute } from "@tanstack/react-router";
// TODO: integrate qrQuery via react-query; perform conditional redirects.

export const Route = createFileRoute("/check/$checkId/")({
  component: CheckPage,
});

function CheckPage() {
  const { checkId } = Route.useParams();
  return null;
  // Placeholder: once qr data is loaded, issue redirect with throw redirect({ to: ... })
  return (
    <div className="px-6 py-8 space-y-4">
      <h1 className="text-2xl font-semibold">Checking QR {checkId}</h1>
      <p className="text-sm text-muted-foreground">
        QR resolution logic migration pending.
      </p>
    </div>
  );
}

export default CheckPage;
