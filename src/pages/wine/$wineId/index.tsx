import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import ReactGA from "react-ga4";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { client } from "~/graphql/client";
import { wineQuery } from "~/graphql/queries/wine";
import { useMeta } from "~/hooks/useMeta";
import ProductSkeleton from "~/pages/products/_components/ProductSkeleton";
import { useAppStore } from "~/store";
import type { ProductQueryResponse } from "~/types/product";

export const Route = createFileRoute("/wine/$wineId/")({
  component: WinePage,
});

function WinePage() {
  const { wineId } = Route.useParams();
  const { i18n } = useTranslation("general");
  const { setMeta } = useMeta();

  const {
    translateSelect,
    setProduct,
    setOrganizationInfo,
    setMobileNav,
    openModal,
    setTranslations,
    setTranslateSelect,
    setLayoutState,
    translate,
  } = useAppStore();

  const matches = useMediaQuery({ query: "(max-width: 768px)" });
  const {
    data: resProduct,
    isLoading,
    error,
    refetch,
  } = useQuery<ProductQueryResponse>({
    queryKey: ["wine", wineId, translateSelect],
    queryFn: () =>
      client.request(wineQuery, {
        pk: wineId,
        language:
          translateSelect?.find((lang) => lang.idProduct === wineId)
            ?.short_name || "",
      }),
    enabled: !!wineId,
  });

  useEffect(() => {
    const current = useAppStore.getState().layout;
    const hideOrgData = resProduct?.product?.data?.hideFromOrgMirror;
    const orgLogoUrl = resProduct?.product?.data?.organization?.logo.url;
    if (
      current.loading === isLoading &&
      current.hideOrgData === hideOrgData &&
      current.orgLogoUrl === orgLogoUrl
    ) {
      return;
    }
    setLayoutState({
      loading: isLoading,
      skeletonLoader: isLoading ? (
        <ProductSkeleton matches={matches} />
      ) : undefined,
      hideOrgData,
      orgLogoUrl,
    });
  }, [isLoading, matches, resProduct, setLayoutState]);

  useEffect(() => {
    const product = resProduct?.product?.data;
    if (error || (resProduct && !product)) {
      setLayoutState({
        errorType:
          resProduct?.product?.errors?.message ||
          resProduct?.product?.error ||
          "private",
        errorUrl: resProduct?.product?.url,
      });
    } else if (product) {
      setLayoutState({ errorType: null });
    }
  }, [error, resProduct, setLayoutState]);

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "wine",
    });
  }, []);

  useEffect(() => {
    if (resProduct?.product?.data) {
      const product = resProduct.product.data;
      setMobileNav("info");
      setMeta({
        title: product.name,
        description: product.description,
        image: product.images.length > 0 ? product.images[0].url : "",
        url: window.location.href,
      });
    }
  }, [resProduct, setMobileNav, setMeta]);

  useEffect(() => {
    if (resProduct?.product?.data) {
      const product = resProduct.product.data;
      setOrganizationInfo({
        name: product.organization.name,
        logo: product.organization.logo.url,
      });
      setProduct(product);
    }
  }, [resProduct, setOrganizationInfo, setProduct]);

  const $translationStatus = useMemo(() => {
    return resProduct?.product?.data?.translationStatus
      ? JSON.parse(resProduct.product.data.translationStatus)
      : {};
  }, [resProduct]);

  const currentTranslations = translate.translations;
  const currentTranslationsStr = useMemo(
    () => (currentTranslations ? JSON.stringify(currentTranslations) : null),
    [currentTranslations]
  );
  const translationStatusStr = useMemo(
    () => JSON.stringify($translationStatus),
    [$translationStatus]
  );
  useEffect(() => {
    const selectLanguage = translateSelect.find(
      (lang) => lang.idProduct === wineId
    );

    if ($translationStatus && Object.keys($translationStatus).length === 1) {
      const singleLangKey = Object.keys($translationStatus)[0];
      if (!currentTranslations) {
        setTranslations($translationStatus);
      }

      if (!selectLanguage) {
        setTranslateSelect([
          ...translateSelect,
          {
            short_name: singleLangKey,
            long_name:
              singleLangKey === "en"
                ? "English"
                : singleLangKey === "es"
                ? "Spanish"
                : "",
            idProduct: wineId,
            idOrganization: "",
          },
        ]);
      }
      return;
    }

    if (!selectLanguage && Object.keys($translationStatus).length > 1) {
      openModal("translate", {
        isOpen: true,
        translations: $translationStatus,
        isHiddenClose: true,
      });
    } else if (selectLanguage && Object.keys($translationStatus).length > 1) {
      if (currentTranslationsStr !== translationStatusStr) {
        setTranslations($translationStatus);
      }
    }
  }, [
    translateSelect,
    resProduct,
    wineId,
    $translationStatus,
    i18n,
    openModal,
    setTranslations,
    setTranslateSelect,
    currentTranslationsStr,
    translationStatusStr,
  ]);

  const product = useAppStore((s) => s.product);

  if (isLoading || error || !product) {
    return null;
  }

  // TODO: Re-implement the wine-specific components like CycleLife, Pictures, Seals, Tabs, Tags
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}

export default WinePage;
