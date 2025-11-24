import { useTranslation } from "react-i18next";
import Background from "~/assets/images/background.png";
import BackgroundPrivate from "~/assets/images/errorPrivate.jpg";

interface Error404Props {
  isPrivate?: boolean;
  issetProduct?: boolean;
  issetLot?: boolean;
  isNotQrUsed?: boolean;
  errorUrl?: string;
}

function NotFound404Page({
  isPrivate,
  issetProduct,
  issetLot,
  isNotQrUsed,
  errorUrl,
}: Error404Props) {
  const { t } = useTranslation("error404");

  const getErrorContent = () => {
    if (isNotQrUsed) {
      return {
        title: t("inProgress.title", "In process"),
        description: t(
          "inProgress.description",
          "We are working on it, we are almost there!"
        ),
        linkText: t("inProgress.link", "Go to Swearit.io"),
        linkHref: "https://swearit.io/",
      };
    }
    if (isPrivate) {
      return {
        title: t("inProgress.title", "In process"),
        description: t(
          "inProgress.description",
          "We are working on it, we are almost there!"
        ),
        linkText: errorUrl ? `Go to ${errorUrl}` : "",
        linkHref: errorUrl,
      };
    }
    if (issetProduct || issetLot) {
      return {
        title: t("private.title", "It's private"),
        description: t(
          "private.description",
          `This ${issetProduct ? "product" : "lot"} cannot be shown`
        ),
        linkText: t("private.link", "Go to Swearit.io"),
        linkHref: "https://swearit.io/",
      };
    }
    return {
      title: t("notFound.title", "404"),
      description: t(
        "notFound.description",
        "Oops! We can't find what you are looking for."
      ),
      linkText: t("notFound.link", "Go to Swearit.io"),
      linkHref: "https://swearit.io/",
    };
  };

  const { title, description, linkText, linkHref } = getErrorContent();
  const bgImage = isPrivate ? BackgroundPrivate : Background;

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-white shadow-lg p-10 text-center">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="mb-6" dangerouslySetInnerHTML={{ __html: description }} />
        {linkText && linkHref && (
          <a
            href={linkHref}
            className="bg-gradient-to-r from-blue-500 to-teal-400 text-white px-6 py-2 rounded"
          >
            {linkText}
          </a>
        )}
      </div>
    </div>
  );
}

export default NotFound404Page;
