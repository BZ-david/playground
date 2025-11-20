import { useTranslation } from "react-i18next";

const WorkInProgress = () => {
  const { t } = useTranslation("common");

  return (
    <div className="h-[50dvh] flex_center">
      <div className="w-full md:w-[300px] h-[50px] mx-auto my-5 flex_center gap-4 font-semibold border-2 border-brand-blue rounded-lg text-brand-blue">
        {t("work_in_progress")}
      </div>
    </div>
  );
};

export default WorkInProgress;
