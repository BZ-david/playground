import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import ReactGA from "react-ga4";
import { useMediaQuery } from "react-responsive";
import { organizationQuery } from "~/graphql/queries/organization";
import { useMeta } from "~/hooks/useMeta";
import {
  WineryCatalogPanel,
  WineryHeaderPanel,
} from "~/pages/winery/_components/WineryPanels";
import { useAppStore } from "~/store";

// Reuses Winery panels; TODO: create dedicated Organization panels if layout differs.
export const Route = createFileRoute("/organization/$organizationId/")({
  component: OrganizationPage,
});

function OrganizationPage() {
  const { organizationId } = Route.useParams();
  const { setMeta } = useMeta();
  const {
    translateSelect,
    openModal,
    setTranslations,
    setOrganization,
    setOrganizationInfo,
    setMobileNav,
    setLayoutState,
    translate,
  } = useAppStore();
  const isMobile = useMediaQuery({ query: "(max-width: 920px)" });
return null;
  const {
    data: resOrganization,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["organization", organizationId, translateSelect],
    queryFn: () =>
      organizationQuery({
        pk: organizationId,
        language:
          translateSelect && translateSelect.length > 0
            ? translateSelect.find(
                (lang) => lang.idOrganization === organizationId
              )?.short_name || ""
            : "",
      }),
  });

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "organization",
    });
  }, []);

  useEffect(() => {
    const org = resOrganization?.organization?.data;
    if (!org) return;
    setMobileNav("info");
    setMeta({
      title: org.name,
      description: org.description,
      image: org.logo?.url || "",
      url: window.location.href,
    });
    setOrganizationInfo({ name: org.name, logo: org.logo?.url || "" });
    setOrganization(org);
  }, [
    resOrganization,
    setMeta,
    setOrganization,
    setOrganizationInfo,
    setMobileNav,
  ]);

  // Guard translation modal with deep equality to prevent loops
  useEffect(() => {
    const org = resOrganization?.organization?.data;
    if (!org?.translationStatus) return;
    const parsed = JSON.parse(org.translationStatus);
    const selectLanguage = translateSelect.find(
      (l) => l.idOrganization === organizationId
    );
    const parsedStr = JSON.stringify(parsed);
    const current = useAppStore.getState().translate.translations;
    const currentStr = current ? JSON.stringify(current) : null;
    const hasMultiple = Object.keys(parsed).length > 1;
    const hasSingle = Object.keys(parsed).length === 1;

    if (hasSingle) {
      if (parsedStr !== currentStr) {
        setTranslations(parsed);
      }
      const existing = translateSelect.find(
        (l) => l.idOrganization === organizationId
      );
      if (!existing) {
        const singleKey = Object.keys(parsed)[0];
        const longName =
          singleKey === "en"
            ? "English"
            : singleKey === "es"
            ? "Spanish"
            : singleKey;
        useAppStore.setState({
          translateSelect: [
            ...translateSelect,
            {
              short_name: singleKey,
              long_name: longName,
              idProduct: "",
              idOrganization: organizationId,
            },
          ],
        });
      }
      return;
    }

    if (hasMultiple && !selectLanguage) {
      if (!useAppStore.getState().translate.isOpen) {
        openModal("translate", {
          isOpen: true,
          translations: parsed,
          isHiddenClose: true,
        });
      }
    } else if (hasMultiple && selectLanguage) {
      if (parsedStr !== currentStr) {
        setTranslations(parsed);
      }
    }
  }, [
    resOrganization,
    translateSelect,
    organizationId,
    openModal,
    setTranslations,
  ]);

  // Map layout header state for organization pages
  useEffect(() => {
    const org = resOrganization?.organization?.data;
    if (!org) return;
    setLayoutState({
      pageType: "organization",
      headerTitle: org.name,
      headerAvatarUrl: org.logo?.url,
      headerBackLink: undefined,
    });
  }, [resOrganization, setLayoutState]);

  // Propagate loading & error to global layout for skeleton / fallback
  useEffect(() => {
    setLayoutState({
      loading: isLoading,
      errorType: error ? "private" : null,
    });
  }, [isLoading, error, setLayoutState]);

  if (isLoading) return <div>Loading organization...</div>;
  if (error) return <div>Error loading organization</div>;

  const organization = resOrganization?.organization?.data;
  if (!organization) return <div>Private or unavailable organization</div>;

  return (
    <div className="w-full">
      <div className="mx-auto max-w-screen-xl px-4 md:px-6">
        <WineryHeaderPanel organization={organization} isMobile={isMobile} />
        <WineryCatalogPanel
          products={organization?.products || []}
          organizationName={organization?.name || ""}
        />
      </div>
      {/* TODO: Reinstate organization-specific modals after unified modal refactor */}
    </div>
  );
}

export default OrganizationPage;
