import { useTranslation } from "react-i18next";
import appImages from "~/assets/images";

const ErrorBoundary = ({ error }: { error: Error }) => {
  const { t, i18n } = useTranslation("common");

  // Guard against rendering before i18n initialization to avoid repeated missing key logs / loops
  if (!i18n.isInitialized) {
    return (
      <div className="h-screen flex_center">
        <div className="flex_center flex-col clamp-[p,2,6] rounded-sm">
          <p className="text-sm italic">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex_center">
      <div className="shadow-lg flex_center flex-col clamp-[p,2,6] rounded-sm">
        <img
          src={appImages.sad}
          alt="Error"
          width={100}
          height={100}
          className="mb-4"
        />
        <h2 className="clamp-[text,lg,2xl] font-semibold">
          {t("error_boundary_message")}
        </h2>
        <p className="italic text-sm">{error.message}</p>
      </div>
    </div>
  );
};

export default ErrorBoundary;
