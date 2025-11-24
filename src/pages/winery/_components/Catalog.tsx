import { Link } from "@tanstack/react-router";
import placeholderImage from "~/assets/images/placeholder255x255.png";
import type { Product } from "~/types/product";

interface CatalogProps {
  products: Product[];
  organizationName: string;
}

const Catalog = ({ products, organizationName }: CatalogProps) => {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-2xl font-bold my-4">Catálogo</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product.pk} className="border rounded-lg overflow-hidden">
            <img
              src={
                product.images && product.images.length === 0
                  ? placeholderImage
                  : product.images[0].url
              }
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <p className="text-sm text-gray-500">{organizationName}</p>
              <Link
                to="/product/$productId"
                params={{ productId: product.pk }}
                className="text-lg font-semibold hover:text-blue-500"
              >
                {product.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;
