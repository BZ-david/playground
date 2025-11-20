import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useRegisterSW } from "virtual:pwa-register/react";
import { AiOutlineReload } from "~/assets/icons";
import appImages from "~/assets/images";
import { appName } from "~/utils";

const AUTO_REFRESH_MS = 10_000;

/**
 * @author traj3ctory
 * @function NewVersionPrompt
 */
function NewVersionPrompt() {
  const { t } = useTranslation("common");
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log("SW Registered:", r);
      r?.update().catch(() => {});
      if (r?.waiting) setNeedRefresh(true);
    },
    onRegisterError(error) {
      console.log("SW registration error:", error);
    },
    onNeedRefresh() {
      setNeedRefresh(true);
    },
  });

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration?.waiting) {
          setNeedRefresh(true);
        }
      });
    }
  }, [setNeedRefresh]);

  // Check manually for waiting SW on mount (some browsers skip onNeedRefresh)
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg?.waiting) {
          console.log("Found waiting service worker on load");
          setNeedRefresh(true);
        }
      });
    }
  }, [setNeedRefresh]);

  useEffect(() => {
    if (!needRefresh) return;
    const id = window.setTimeout(() => {
      console.log("Auto refreshing for new update...");
      updateServiceWorker(true);
    }, AUTO_REFRESH_MS);
    return () => clearTimeout(id);
  }, [needRefresh, updateServiceWorker]);

  if (!needRefresh) return null;

  const handleReload = () => updateServiceWorker(true);
  const handleClose = () => setNeedRefresh(false);

  return (
    <div
      aria-live="polite"
      className="fixed inset-x-0 bottom-6 flex justify-center pointer-events-none z-50"
    >
      <div
        role="status"
        className="pointer-events-auto flex flex-col w-[22rem] mx-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-md shadow-lg p-4 items-center gap-4 transition transform duration-300 ease-out"
      >
        <div className="flex gap-2 items-center">
          <div className="w-12 h-12 border-2 border-sky-500 rounded-full flex items-center justify-center ring-2 ring-white">
            <img src={appImages.brand} alt={appName} width={40} height={40} />
          </div>
          <div className="">
            <div className="text-slate-900 text-sm flex flex-col gap-1 text-center">
              <strong>{appName}</strong>
              <p>{t("new_version_available")}</p>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              {t("reload_to_update")}
            </p>
            <p className="text-xs opacity-90">
              {t("auto_update_in_seconds", { seconds: AUTO_REFRESH_MS / 1000 })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleClose}
            className="text-sm text-slate-600 hover:text-slate-800 px-3 py-1 rounded-sm focus:outline-none border border-gray-500 hover:border-gray-300"
            aria-label={t("close_update_notification")}
          >
            {t("close_update_notification")}
          </button>
          {needRefresh && (
            <button className="!py-1 !rounded-sm !px-8" onClick={handleReload}>
              <AiOutlineReload />
              {t("reload")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewVersionPrompt;
