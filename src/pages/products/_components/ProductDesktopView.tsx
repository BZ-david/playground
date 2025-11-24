import type {
  Product,
  RelatedProducts as RelatedProductsType,
} from "~/types/product";
import { ProductInfoPanel, ProductJourneyPanel } from "./ProductPanels";

interface ProductDesktopViewProps {
  product: Product;
  relatedProducts: RelatedProductsType;
}

const ProductDesktopView = ({
  product,
  relatedProducts,
}: ProductDesktopViewProps) => {
  return (
    <div className="grid gap-10 md:grid-cols-3">
      <div className="md:col-span-2 space-y-8">
        <ProductInfoPanel product={product} relatedProducts={relatedProducts} />
      </div>
      <div className="md:col-span-1">
        <div className="sticky top-4 space-y-4">
          <ProductJourneyPanel product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductDesktopView;
