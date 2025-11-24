import { useLocation } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import MilestoneList from "~/components/milestone-list";
import ProductTabs from "~/components/product-tabs";
import RenderHtml from "~/components/render-html";
import Seals from "~/components/seals";
import SectionHeader from "~/components/section-header";
import { useAppStore } from "~/store";
import type {
  Product,
  RelatedProducts as RelatedProductsType,
} from "~/types/product";
import MilestoneProofPoints from "./MilestoneProofPoints";

interface ProductInfoPanelProps {
  product: Product;
  relatedProducts: RelatedProductsType;
}

export function ProductInfoPanel({
  product,
  relatedProducts,
}: ProductInfoPanelProps) {
  const { t } = useTranslation("product");
  const location = useLocation();
  const lotInternalId = useAppStore((state) => state.lotInternalId);

  return (
    <div>
      <SectionHeader title={t("header.productInfo")} />
      {product?.featuredProofPoints?.length > 0 && (
        <Seals
          items={product.featuredProofPoints.map((fp) => ({
            id: fp.pk,
            name: fp.name,
            iconSrc: fp.icon.icon,
          }))}
        />
      )}
      {location.pathname.includes("/lot/") && (
        <div className="mt-6 space-y-2">
          <h3 className="text-lg font-semibold">{t("content.productLots")}</h3>
          <p className="text-sm text-muted-foreground">{lotInternalId}</p>
        </div>
      )}
      {product?.description && (
        <div className="mt-6 space-y-3">
          <h3 className="text-lg font-semibold">
            {t("content.productDescription")}
          </h3>
          <RenderHtml html={product.description} />
        </div>
      )}
      {product?.images?.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-lg font-semibold">
            {t("content.productImages")}
          </h3>
          {/* <ProductImages images={product.images} /> */}
        </div>
      )}
      {product?.tabs?.length > 0 && (
        <div className="mt-8">
          <ProductTabs
            items={product.tabs.map((tab) => ({
              id: tab.pk,
              label: tab.title,
              content: tab.type,
            }))}
          />
        </div>
      )}
      {relatedProducts?.products?.length > 0 && (
        <div className="mt-8 space-y-3">
          <h3 className="text-lg font-semibold">
            {t("content.productRelated")}
          </h3>
          {/* <RelatedProducts products={relatedProducts.products} /> */}
        </div>
      )}
    </div>
  );
}

interface ProductJourneyPanelProps {
  product: Product;
}

export function ProductJourneyPanel({ product }: ProductJourneyPanelProps) {
  const { t } = useTranslation("product");
  return (
    <div>
      <SectionHeader
        title={product?.stagesHeader || t("header.productJourney")}
      />
      {product?.journey && (
        <div className="mt-4">
          <MilestoneList
            milestones={product.journey.milestones.map((m) => ({
              id: m.id,
              title: m.name,
              location: m.location?.name ?? "",
              iconSrc: m.icon,
              proofPoints: <MilestoneProofPoints proofPoints={m.proofPoints} />,
              imageSrc: m.image.url,
            }))}
          />
        </div>
      )}
    </div>
  );
}
