import type { Product, ProductProofPoint } from '~/types/product';
import type { Review, ReviewStats } from '~/types/review';
import type{ Errors } from '~/types/util';

export interface OrganizationTelephones {
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  id: string;
  description: string;
  telephone: string;
  pk: string;
}

export interface OrganizationProofPoints {
  node: ProductProofPoint;
}

export interface OrganizationSocial {
  handle: string;
  url: string;
  type: string;
  pk: string;
}

export interface Organization {
  name: string;
  description: string;
  telephoneTemp: string;
  telephones: OrganizationTelephones[];
  email: string;
  url: string;
  pk: string;
  socialChannels: OrganizationSocial[];
  taxId: string;
  products: Product[];
  logo: {
    url: string;
  };
  headImage: {
    url: string;
  };
  proofPoints: ProductProofPoint[];
  reviews: {
    edges: Review[];
  };
  reviewStats: ReviewStats;
  translationStatus: string;
}

export interface OrganizationData {
  organization: {
    data: Organization;
    error: string;
    errors: Errors;
  };
}
