import { createFileRoute } from "@tanstack/react-router";

/**
 * @author traj3ctory
 * @function WelcomeRouteComponent
 */
function WelcomeRouteComponent() {
  return (
    <div className="p-6">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum libero
      debitis, deleniti soluta praesentium neque at iste a perspiciatis fugit
      suscipit excepturi ea harum ratione eum incidunt. Officiis, cum eius.
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: WelcomeRouteComponent,
});
