import { createFileRoute, redirect } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import useUtilStore from "~/store/util";
import { RouteName } from "~/utils";

/**
 * @author traj3ctory
 * @function WelcomeRouteComponent
 */
function WelcomeRouteComponent() {
  const { t } = useTranslation("common");

  return (
    <div className="px-8 py-10 space-y-12">
      <header className="space-y-2">
        <h1 className="clamp-[text,base,4xl] font-semibold">
          {t("welcome_message")}
        </h1>
      </header>
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: WelcomeRouteComponent,
  beforeLoad: () => {
    const userUid = useUtilStore.getState().userUid;
    const isAuthenticated = useUtilStore.getState().isAuthenticated;

    // Redirect authenticated users
    if (isAuthenticated && userUid) {
      throw redirect({
        to: RouteName.WELCOME,
      });
    }
  },
});
