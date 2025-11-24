import _ from "lodash";
import SectionHeader from "~/components/section-header";
import { useAppStore } from "~/store";
import type { Product, RelatedProducts } from "~/types/product";
import { ProductInfoPanel, ProductJourneyPanel } from "./ProductPanels";

interface ProductMobileViewProps {
  product: Product;
  relatedProducts: RelatedProducts;
}

const ProductMobileView = ({
  product,
  relatedProducts,
}: ProductMobileViewProps) => {
  const tab = useAppStore((state) => state.tab);

  return (
    <div>
      {!_.isEmpty(product) && (
        <div>
          {(() => {
            switch (tab) {
              case "info":
                return (
                  <ProductInfoPanel
                    product={product}
                    relatedProducts={relatedProducts}
                  />
                );
              case "reviews":
                return (
                  <>
                    {product && (
                      // <CustomerReviews
                      //   reviewStats={product.reviewStats}
                      //   reviews={product.reviews.edges}
                      // />
                      <></>
                    )}
                  </>
                );
              case "share":
                return (
                  <div>
                    <SectionHeader title="COMPARTIR" />
                  </div>
                );
              default:
                return <ProductJourneyPanel product={product} />;
            }
          })()}
        </div>
      )}
    </div>
  );
};

export default ProductMobileView;
