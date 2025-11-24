import { createFileRoute } from "@tanstack/react-router";
import NotFound404Page from "~/components/error404";

export const Route = createFileRoute("/$")({
  component: NotFound404Page,
});
