import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import ReactGA from "react-ga4";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { client } from "~/graphql/client";
import { lotQuery } from "~/graphql/queries/lot";
import { useMeta } from "~/hooks/useMeta";
import ProductDesktopView from "~/pages/products/_components/ProductDesktopView";
import ProductMobileView from "~/pages/products/_components/ProductMobileView";
import ProductSkeleton from "~/pages/products/_components/ProductSkeleton";
import { useAppStore } from "~/store";
import type { LotQueryResponse } from "~/types/lot";

export const Route = createFileRoute("/lot/$lotId/")({
  component: LotPage,
});

function LotPage() {
  const { lotId } = Route.useParams();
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
    setLotId,
    setInternalId,
  } = useAppStore();

  const matches = useMediaQuery({ query: "(max-width: 768px)" });

  const {
    data: resProductLot,
    isLoading,
    error,
  } = useQuery<LotQueryResponse>({
    queryKey: ["lot", lotId, translateSelect],
    queryFn: () =>
      client.request(lotQuery, {
        pk: lotId,
        language:
          translateSelect?.find(
            (lang) =>
              lang.idProduct === resProductLot?.productLot?.data?.product.pk
          )?.short_name || "",
      }),
    enabled: !!lotId,
  });

  useEffect(() => {
    const current = useAppStore.getState().layout;
    if (current.loading === isLoading) return;
    setLayoutState({
      loading: isLoading,
      skeletonLoader: isLoading ? (
        <ProductSkeleton matches={matches} />
      ) : undefined,
    });
  }, [isLoading, matches, setLayoutState]);

  useEffect(() => {
    const lot = resProductLot?.productLot?.data;
    if (error || (resProductLot && !lot)) {
      setLayoutState({
        errorType:
          resProductLot?.productLot?.errors?.message ||
          resProductLot?.productLot?.error ||
          "private",
      });
    } else if (lot) {
      setLayoutState({ errorType: null });
    }
  }, [error, resProductLot, setLayoutState]);

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "lots",
    });
  }, []);

  useEffect(() => {
    if (!resProductLot?.productLot?.data) return;

    const lot = resProductLot.productLot.data;
    setMobileNav("info");
    setMeta({
      title: lot.product.name,
      description: lot.product.description,
      image: lot.product.images.length > 0 ? lot.product.images[0].url : "",
      url: window.location.href,
    });
  }, [resProductLot, setMobileNav, setMeta]);

  useEffect(() => {
    if (!resProductLot?.productLot?.data) return;

    const lot = resProductLot.productLot.data;
    setOrganizationInfo({
      name: lot.product.organization.name,
      logo: lot.product.organization.logo.url,
    });
    setProduct({
      ...lot.product,
      journey: lot.journey,
      featuredProofPoints: lot.featuredProofPoints,
      reviewStats: lot.reviewStats,
      reviews: lot.reviews,
    });
    setLotId(lot.pk);
    setInternalId(lot.internalId);
  }, [resProductLot, setOrganizationInfo, setProduct, setLotId, setInternalId]);

  const $translationStatus = useMemo(() => {
    return resProductLot?.productLot?.data?.product.translationStatus
      ? JSON.parse(resProductLot.productLot.data.product.translationStatus)
      : {};
  }, [resProductLot]);

  useEffect(() => {
    const productPk = resProductLot?.productLot?.data?.product.pk;
    if (!productPk) return;

    const selectLanguage = translateSelect.find(
      (lang) => lang.idProduct === productPk
    );

    const parsedStr = JSON.stringify($translationStatus);
    const current = useAppStore.getState().translate.translations;
    const currentStr = current ? JSON.stringify(current) : null;

    if ($translationStatus && Object.keys($translationStatus).length === 1) {
      const singleLangKey = Object.keys($translationStatus)[0];
      if (parsedStr !== currentStr) {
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
            idProduct: productPk,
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
      if (parsedStr !== currentStr) {
        setTranslations($translationStatus);
      }
    }
  }, [
    translateSelect,
    resProductLot,
    $translationStatus,
    i18n,
    openModal,
    setTranslations,
    setTranslateSelect,
  ]);

  const product = useAppStore((s) => s.product);

  if (isLoading || error || !resProductLot?.productLot?.data || !product) {
    return null; // Let layout handle skeleton/error
  }

  return (
    <>
      {matches ? (
        <ProductMobileView
          product={product}
          relatedProducts={{ products: [] }}
        />
      ) : (
        <ProductDesktopView
          product={product}
          relatedProducts={{ products: [] }}
        />
      )}
    </>
  );
}

export default LotPage;
