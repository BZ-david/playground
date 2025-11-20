import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "~/components";

export const Route = createFileRoute("/$")({
  component: NotFoundPage,
});

function NotFoundPage() {
  return <NotFound />;
}
