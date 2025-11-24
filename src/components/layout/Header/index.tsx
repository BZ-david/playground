import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Avatar } from "~/components/avatar";
import { TranslateSelector } from "~/components/translate-selector";
import { useAppStore } from "~/store";

export function Header() {
  const { t } = useTranslation();
  const layout = useAppStore((s) => s.layout);
  const organization = useAppStore((s) => s.organization);
  const toggleMobileMenu = useAppStore((s) => s.toggleMobileMenu);

  const renderTitleAndAvatar = () => {
    switch (layout?.pageType) {
      case "product":
      case "lot":
        return (
          <>
            <Avatar
              size={45}
              src={layout?.headerAvatarUrl}
              alt={layout?.headerTitle || ""}
              text={layout?.headerTitle || ""}
            />
            <div className="ml-4 flex flex-col md:flex-row md:items-center">
              <span className="font-bold uppercase text-black">
                {layout?.headerTitle}
              </span>
              {organization?.name && (
                <>
                  <span className="hidden md:block mx-2 text-gray-300">|</span>
                  <Link
                    to={layout?.headerBackLink?.to || "/"}
                    className="text-sm md:text-base"
                  >
                    {organization?.name}
                  </Link>
                </>
              )}
            </div>
          </>
        );
      case "organization":
        return (
          <>
            <Avatar
              size={45}
              src={organization?.logo?.url}
              alt={organization?.name || ""}
              text={organization?.name || ""}
            />
            <div className="ml-4 flex flex-col md:flex-row md:items-center">
              <span className="font-bold uppercase text-black">
                {organization?.name}
              </span>
              {layout?.headerBackLink && (
                <>
                  <span className="hidden md:block mx-2 text-gray-300">|</span>
                  <Link
                    to={layout?.headerBackLink?.to}
                    className="text-sm md:text-base"
                  >
                    {t("header.content.backToProduct")}
                  </Link>
                </>
              )}
            </div>
          </>
        );
      case "winery":
      default:
        return (
          <div className="ml-4">
            <span className="font-bold uppercase text-black">
              {layout?.headerTitle}
            </span>
          </div>
        );
    }
  };

  return (
    <header className="h-20 border-b border-gray-200 fixed w-full z-40 bg-white md:relative landscape:hidden md:landscape:block">
      <div className="w-full h-full flex justify-between items-center max-w-full mx-auto px-4 md:max-w-[calc(100%-5rem)] md:px-0">
        <div className="flex items-center">{renderTitleAndAvatar()}</div>
        <div className="hidden md:flex items-center">
          <TranslateSelector type="desktop" language="en" />
        </div>
        <button
          onClick={toggleMobileMenu}
          className="md:hidden flex items-center justify-center w-8 h-8 text-2xl"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
