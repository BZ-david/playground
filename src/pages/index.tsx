import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Calendar } from "~/components/ui/calendar";
import useUtilStore from "~/store/util";
import { RouteName } from "~/utils";

/**
 * @author traj3ctory
 * @function WelcomeRouteComponent
 */
function WelcomeRouteComponent() {
  const { t } = useTranslation("common");
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="px-8 py-10 space-y-12">
      <header className="space-y-2">
        <h1 className="clamp-[text,base,4xl] font-semibold">
          {t("welcome_message")}
        </h1>
      </header>

      <main>
        <h2 className="mb-6">Calendar:</h2>

        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          // captionLayout="dropdown"
          numberOfMonths={1}
          className="border"
          showOutsideDays={false}
        />
      </main>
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
