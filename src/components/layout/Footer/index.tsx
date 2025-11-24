import { useTranslation } from "react-i18next";
import LogoImage from "~/assets/images/logo.png";
import { Icon } from "~/components/Icon";

const SOCIAL_LINKS = [
  {
    iconName: "facebook",
    link: "https://www.facebook.com/swearitsoftware/",
  },
  {
    iconName: "instagram",
    link: "https://www.instagram.com/swearit_/",
  },
  {
    iconName: "youtube",
    link: "https://www.youtube.com/channel/UC-smPk49x3o90Di00egGQPg",
  },
  {
    iconName: "linkedin",
    link: "https://www.linkedin.com/in/swearit/",
  },
  {
    iconName: "twitter",
    link: "https://twitter.com/swearit_",
  },
];

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 sm:hidden landscape:hidden">
      <div className="max-w-[calc(100%-5rem)] mx-auto">
        <div className="pt-10 flex flex-col items-center">
          <a
            href="https://swearit.io"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-brand hover:text-active transition-colors"
          >
            {t("footer.content.aboutSwearit")}
          </a>
          <div className="w-48 mt-5 flex justify-between">
            {SOCIAL_LINKS.map((socialLink) => (
              <a
                href={socialLink.link}
                key={socialLink.link}
                target="_blank"
                rel="noreferrer"
                className="text-brand hover:text-active transition-colors"
              >
                <Icon
                  name={`lucide/${socialLink.iconName}`}
                  className="w-5 h-5"
                />
              </a>
            ))}
          </div>
        </div>
        <div className="w-full flex justify-between items-center py-4">
          <div className="flex items-center justify-start min-w-[200px]">
            <img src={LogoImage} alt="Swearit" className="w-10 mr-2" />
            <span className="text-sm font-bold">© {year}</span>
          </div>
          <div className="flex justify-center">
            <a
              href="mailto:hello@swearit.io"
              className="text-sm font-semibold text-brand hover:text-active transition-colors"
            >
              hello@swearit.io
            </a>
          </div>
          <div className="flex items-center justify-end min-w-[200px]">
            <a
              href="https://swearit.io/legal"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-brand hover:text-active transition-colors"
            >
              {t("footer.content.legal")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
