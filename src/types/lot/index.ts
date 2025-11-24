import type {
  Product,
  ProductJourney,
  ProductProofPoint,
  ProductStep,
  ProductWorkflow,
} from "~/types/product";
import type { Review, ReviewStats } from "~/types/review";
import type { Errors } from "~/types/util";

export interface Lot {
  pk: string;
  id: string;
  internalId: string;
  isPublic: boolean;
  journey: ProductJourney;
  product: Product;
  featuredProofPoints: ProductProofPoint[];
  reviews: {
    edges: Review[];
  };
  reviewStats: ReviewStats;
  steps: ProductStep[];
  workflow: ProductWorkflow;
  createdAt: string;
}

export interface LotData {
  productLot: {
    data: Lot;
    error: string;
    url: string;
    errors: Errors;
  };
}
