import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { useEffect, useMemo } from "react";
import ReactGA from "react-ga4";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { client } from "~/graphql/client";
import { productQuery, relatedProductQuery } from "~/graphql/queries/product";
import { useMeta } from "~/hooks/useMeta";
import ProductDesktopView from "~/pages/products/_components/ProductDesktopView";
import ProductMobileView from "~/pages/products/_components/ProductMobileView";
import ProductSkeleton from "~/pages/products/_components/ProductSkeleton";
import { useAppStore } from "~/store";
import type {
  ProductQueryResponse,
  RelatedProductQueryResponse,
  RelatedProducts as RelatedProductsType,
} from "~/types/product";
// import ProofPointModal from '~/components/proof-point-modal';
// import ProofPointDetailModal from '~/components/proof-point-detail-modal';
// import MediaEvidenceModal from '~/components/media-evidence-modal';
// import EvidenceModal from '~/components/evidence-modal';
// import BlockchainDetailModal from '~/components/blockchain-detail-modal';
// import ReviewModal from '~/components/review-modal';
// import TranslateModal from '~/components/translate-modal';
// import { LANGUAGE_MAP } from '~/utils/misc';

// Adjusted route path to plural form to match incoming links (/products/:id)
export const Route = createFileRoute("/products/$productId/")({
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  // Removed unused i18n destructure to satisfy linter (language switching handled elsewhere)
  useTranslation("general");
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
    isLoading: loading,
    error,
  } = useQuery<ProductQueryResponse>({
    queryKey: ["product", productId, translateSelect],
    queryFn: () =>
      client.request(productQuery, {
        pk: productId,
        language:
          translateSelect?.find((lang) => lang.idProduct === productId)
            ?.short_name || "",
      }),
  });

  const {
    data: resRelatedProduct,
    isLoading: loadingRelated,
    error: errorRelated,
  } = useQuery<RelatedProductQueryResponse>({
    queryKey: ["relatedProduct", productId, translateSelect],
    queryFn: () =>
      client.request(relatedProductQuery, {
        id: productId,
        language:
          translateSelect?.find((lang) => lang.idProduct === productId)
            ?.short_name || "",
      }),
  });

  // Guard loading state changes to avoid infinite loop from new element ref each render
  useEffect(() => {
    const nextLoading = loading || loadingRelated;
    const currentLayout = useAppStore.getState().layout;
    if (currentLayout.loading === nextLoading) return;
    setLayoutState({
      loading: nextLoading,
      skeletonLoader: nextLoading ? (
        <ProductSkeleton matches={matches} />
      ) : undefined,
    });
  }, [loading, loadingRelated, matches, setLayoutState]);

  useEffect(() => {
    if (error || errorRelated) {
      setLayoutState({ errorType: "private" }); // Or a more specific error
    } else if (resProduct?.product?.data) {
      setLayoutState({ errorType: null });
    }
  }, [error, errorRelated, resProduct, setLayoutState]);

  useEffect(() => {
    if (resProduct?.product?.data) {
      const productData = resProduct.product.data;
      setLayoutState({
        pageType: "product",
        headerTitle: productData.name,
        headerAvatarUrl: productData.thumbnail?.url,
        headerBackLink: {
          // Corrected to singular organization route path
          to: `/organization/${productData.organization.pk}`,
          text: `Back to ${productData.organization.name}`,
        },
      });
    }
  }, [resProduct, setLayoutState]);

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "product",
    });
  }, []);

  useEffect(() => {
    if (resProduct?.product?.data) {
      setMobileNav("info");
      setMeta({
        title: resProduct.product.data.name,
        description: resProduct.product.data.description,
        image:
          resProduct.product.data.images.length > 0
            ? resProduct.product.data.images[0].url
            : "",
        url: window.location.href,
      });
    }
  }, [resProduct, setMobileNav, setMeta]);

  useEffect(() => {
    if (resProduct?.product?.data) {
      setOrganizationInfo({
        name: resProduct.product.data.organization.name,
        logo: resProduct.product.data.organization.logo.url,
      });
      setProduct(resProduct.product.data);
    }
  }, [resProduct, setOrganizationInfo, setProduct]);

  const $translationStatus = useMemo(() => {
    return resProduct?.product?.data?.translationStatus
      ? JSON.parse(resProduct.product.data.translationStatus)
      : {};
  }, [resProduct]);

  // Guard translation modal & avoid redundant setTranslations causing loops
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
    const productData = resProduct?.product?.data;
    if (!productData?.translationStatus) return;
    const selectLanguage = translateSelect.find(
      (l) => l.idProduct === productId
    );
    const hasMultiple = Object.keys($translationStatus).length > 1;
    const hasSingle = Object.keys($translationStatus).length === 1;

    if (hasSingle) {
      const singleLangKey = Object.keys($translationStatus)[0];
      if (!currentTranslations) {
        setTranslations($translationStatus);
      }
      const existing = translateSelect.find((l) => l.idProduct === productId);
      if (!existing) {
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
            idProduct: productId,
            idOrganization: "",
          },
        ]);
      }
      return;
    }

    if (hasMultiple && !selectLanguage) {
      // Only open once; check translate modal state
      if (!translate.isOpen) {
        openModal("translate", {
          isOpen: true,
          translations: $translationStatus,
          isHiddenClose: true,
        });
      }
    } else if (hasMultiple && selectLanguage) {
      if (currentTranslationsStr !== translationStatusStr) {
        setTranslations($translationStatus);
      }
    }
  }, [
    resProduct,
    productId,
    $translationStatus,
    translateSelect,
    translate.isOpen,
    openModal,
    setTranslations,
    setTranslateSelect,
    currentTranslationsStr,
    translationStatusStr,
  ]);

  if (
    loading ||
    loadingRelated ||
    error ||
    errorRelated ||
    !resProduct?.product?.data
  ) {
    return null; // Let layout handle skeleton/error
  }

  // Normalize related products to expected shape { products: [] }
  const relatedProductsNormalized: RelatedProductsType = {
    products: Array.isArray(resRelatedProduct?.relatedProducts)
      ? resRelatedProduct?.relatedProducts
      : [],
  };

  return (
    <>
      {matches ? (
        <ProductMobileView
          product={resProduct.product.data}
          relatedProducts={relatedProductsNormalized}
        />
      ) : (
        <ProductDesktopView
          product={resProduct.product.data}
          relatedProducts={relatedProductsNormalized}
        />
      )}
      {/* <ProofPointModal />
      <ProofPointDetailModal />
      <MediaEvidenceModal />
      <EvidenceModal />
      <BlockchainDetailModal />
      <ReviewModal />
      <TranslateModal
        refetch={handleRefetchQuery}
        type="product"
        id={productId}
      /> */}
    </>
  );
}
