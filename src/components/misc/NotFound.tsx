import { useRouter } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { RouteName } from "~/utils";

/**
 * @author traj3ctory
 * @function @NotFound
 **/

const NotFound = () => {
  const { t } = useTranslation("common");
  const router = useRouter();

  const handleGoHome = () => router.navigate({ to: RouteName.WELCOME });

  const handleGoBack = () => window.history.back();

  return (
    <div className="min-h-screen flex_center">
      <div className="max-w-lg w-full text-center px-4 shadow-lg clamp-[p,4,8]">
        <h1 className="clamp-[text,3xl,6xl] font-bold mb-4">
          {t("not_found_title")}
        </h1>
        <p className="clamp-[text,base,lg] mb-8">{t("not_found_message")}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={handleGoHome}>{t("go_home")}</button>
          <button onClick={handleGoBack}>{t("go_back")}</button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
