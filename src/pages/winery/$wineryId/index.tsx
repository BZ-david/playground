import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import ReactGA from "react-ga4";
import { useMediaQuery } from "react-responsive";
import { client } from "~/graphql/client";
import { organizationQuery } from "~/graphql/queries/organization";
import { useMeta } from "~/hooks/useMeta";
import {
  WineryCatalogPanel,
  WineryHeaderPanel,
} from "~/pages/winery/_components/WineryPanels";
import { useAppStore } from "~/store";
import type { OrganizationQueryResponse } from "~/types/organization";

export const Route = createFileRoute("/winery/$wineryId/")({
  component: WineryPage,
});

function WineryPage() {
  const { wineryId } = Route.useParams();
  const { setMeta } = useMeta();
  const {
    translateSelect,
    setOrganization,
    setOrganizationInfo,
    setMobileNav,
    openModal,
    setTranslations,
    setLayoutState,
  } = useAppStore();

  const isMobile = useMediaQuery({ query: "(max-width: 920px)" });
  const {
    data: resOrganization,
    isLoading,
    error,
  } = useQuery<OrganizationQueryResponse>({
    queryKey: ["organization", wineryId, translateSelect],
    queryFn: () =>
      client.request(organizationQuery, {
        pk: wineryId,
        language:
          translateSelect?.find((lang) => lang.idOrganization === wineryId)
            ?.short_name || "",
      }),
  });

  useEffect(() => {
    const current = useAppStore.getState().layout;
    if (current.loading === isLoading) return;
    setLayoutState({ loading: isLoading });
  }, [isLoading, setLayoutState]);

  useEffect(() => {
    const org = resOrganization?.organization?.data;
    if (error || (resOrganization && !org)) {
      setLayoutState({ errorType: "private" });
    } else if (org) {
      setLayoutState({ errorType: null });
    }
  }, [error, resOrganization, setLayoutState]);

  // Analytics
  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "winery",
    });
  }, []);

  // Meta + org state
  useEffect(() => {
    if (resOrganization?.organization?.data) {
      const org = resOrganization.organization.data;
      setMobileNav("info");
      setMeta({
        title: org.name,
        description: org.description,
        image: org.logo?.url || "",
        url: window.location.href,
      });
      setOrganizationInfo({ name: org.name, logo: org.logo.url });
      setOrganization(org);
      setLayoutState({
        orgLogoUrl: org.logo?.url,
        pageType: "winery",
        headerTitle: org.name,
        headerAvatarUrl: org.logo?.url,
      });
    }
  }, [
    resOrganization,
    setMeta,
    setOrganization,
    setOrganizationInfo,
    setMobileNav,
    setLayoutState,
  ]);

  // Translation handling with deep equality guard
  useEffect(() => {
    const org = resOrganization?.organization?.data;
    if (!org?.translationStatus) return;
    const parsed = JSON.parse(org.translationStatus);
    const selectLanguage = translateSelect.find(
      (l) => l.idOrganization === wineryId
    );
    const parsedStr = JSON.stringify(parsed);
    const current = useAppStore.getState().translate.translations;
    const currentStr = current ? JSON.stringify(current) : null;

    if (!selectLanguage && Object.keys(parsed).length > 1) {
      if (!useAppStore.getState().translate.isOpen) {
        openModal("translate", {
          isOpen: true,
          translations: parsed,
          isHiddenClose: true,
        });
      }
    } else if (
      selectLanguage &&
      Object.keys(parsed).length > 1 &&
      parsedStr !== currentStr
    ) {
      setTranslations(parsed);
    }
  }, [resOrganization, translateSelect, wineryId, openModal, setTranslations]);

  if (isLoading || error || !resOrganization?.organization?.data) {
    return null; // Let the layout handle loading/error states
  }

  const organization = resOrganization.organization.data;

  return (
    <div className="w-full">
      <div className="mx-auto max-w-screen-xl px-4 md:px-6">
        <WineryHeaderPanel organization={organization} isMobile={isMobile} />
        <WineryCatalogPanel
          products={organization?.products || []}
          organizationName={organization?.name || ""}
        />
      </div>
      {/* TODO: Reintroduce modal components after unified modal pattern is finalized */}
    </div>
  );
}

export default WineryPage;
