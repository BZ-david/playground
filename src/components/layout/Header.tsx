import { useTranslation } from "react-i18next";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useTheme } from "~/hooks/theme/useTheme";

/**
 * @function Header
 * @description Simple header with theme switcher
 */
export default function Header() {
  const { t, i18n } = useTranslation("common");
  const { theme, handleToggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between p-4 bg-surface border-b border-border">
      <h1 className="text-xl font-bold text-primary">{t("app_name")}</h1>
      <div className="flex items-center gap-3">
        <label htmlFor="lang" className="sr-only">
          {t("language")}
        </label>
        <select
          id="lang"
          value={i18n.language}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          className="rounded-md border border-border bg-surface px-2 py-1 text-sm text-text hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
          <option value="en">EN</option>
          <option value="es">ES</option>
          <option value="ca">CA</option>
        </select>
        <button
          onClick={handleToggleTheme}
          className="p-2 rounded-full hover:bg-muted transition-colors"
          aria-label={t("toggle_theme")}
          title={t("toggle_theme")}
        >
          {theme === "light" ? (
            <MdDarkMode className="w-6 h-6 text-text" />
          ) : (
            <MdLightMode className="w-6 h-6 text-text" />
          )}
        </button>
      </div>
    </header>
  );
}
