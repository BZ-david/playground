import type { Organization } from "~/types/organization";
import type { Review, ReviewStats } from "~/types/review";
import type { Errors } from "~/types/util";

export interface ProofPointMediaEvidence {
  name: string;
  url: string;
  type: string;
}
export interface ProofPointEvidence {
  file: string;
  evidenceName: string;
  pk: string;
  expirationDate: string;
}
export interface ProofPointCondition {
  value: string;
  type: string;
  typeDisplay: string;
  unit: string;
}

export interface ProductProofPoint {
  name: string;
  pk: string;
  shouldShowWidget?: boolean;
  description: string;
  expirationDate: string | null;
  icon: {
    value: string;
    icon: string;
    label: string;
  };
  mediaEvidences: ProofPointMediaEvidence[];
  createdAt?: string;
  conditions: ProofPointCondition[];
  evidences: ProofPointEvidence[];
  verifier: {
    pk?: string;
    name: string;
    description: string;
    logo: {
      url: string;
    };
  };
  verifierLogo: string | null;
}
export interface ProductMilestoneLocation {
  name: string;
}
export interface ProductMilestone {
  id: string;
  pk?: string;
  name: string;
  startDate: string | null;
  endDate: string | null;
  internalId: string;
  description: string;
  icon: string;
  location: ProductMilestoneLocation | null;
  createdAt: string;
  image: {
    url: string;
  };
  video: {
    url: string | null;
  };
  proofPoints: ProductProofPoint[];
}
export interface ProductJourney {
  name: string;
  milestones: ProductMilestone[];
}

export interface ProductImage {
  id: string;
  url: string;
  order: string;
}

export interface ProductLots {
  totalCount: number;
}

export interface RelatedProduct {
  pk: string;
  name: string;
  thumbnail: {
    url: string;
  };
}

export type TabsDetailLanguageTypes = Record<
  string,
  {
    de?: string;
    bg?: string;
    cs?: string;
    hr?: string;
    da?: string;
    sk?: string;
    sl?: string;
    et?: string;
    fi?: string;
    fr?: string;
    el?: string;
    hu?: string;
    en?: string;
    ga?: string;
    it?: string;
    lv?: string;
    lt?: string;
    mt?: string;
    nl?: string;
    pl?: string;
    pt?: string;
    ro?: string;
    sv?: string;
    ca?: string;
    eu?: string;
    gl?: string;
  }
>;

export interface TabsTechDetail {
  translated_subtext?: TabsDetailLanguageTypes;
  id?: string;
  title: string;
  description: string;
  image?: string;
  percent?: string;
  unit?: string;
  visible?: boolean;
  child?: boolean;
  link?: string;
  document?: string;
  translated_title?: TabsDetailLanguageTypes;
}
export interface ProductTabsPdfs {
  documents: TabsTechDetail[];
}
export interface ProductTabsRecomendations {
  recommendations: TabsTechDetail[];
}
export interface ProductTabsIngredients {
  ingredients: TabsTechDetail[];
}
export interface ProductTabsNutrients {
  title: string;
  description: string;
  amountPerServing: string;
  details: string;
  discountCalories: string;
  scaleFactor: string;
  ingredients?: string;
  calories: string;
  ingredientsFiltered: string;
}
export interface ProductTabsTechDetail {
  title: string;
  subtitle: string;
  footer: string;
  composition: string[];
  image: string | null;
  principalDetails: TabsTechDetail[];
  otherDetails: TabsTechDetail[];
}

export type ProductTabsType =
  | "recommendation_list"
  | "technical_detail"
  | "ingredient_list"
  | "nutrition_fact"
  | "sustainability";

export interface ProductTabs {
  pk: string;
  title: string;
  order: number;
  type: ProductTabsType;
  fileList: ProductTabsPdfs | null;
  technicalDetail: ProductTabsTechDetail | null;
  nutritionFact: ProductTabsNutrients | null;
  ingredientList: ProductTabsIngredients | null;
  recommendationList: ProductTabsRecomendations | null;
  sustainability?: boolean;
}
export interface ProductWorkflowVerifier {
  name: string;
  pk: string;
  logo: {
    url: string;
  };
  url: string;
}
export interface ProductWorkflow {
  name: string;
  description: string;
  verifier: ProductWorkflowVerifier;
}
export interface ProductExtraField {
  is_validation: boolean;
  name: string;
  required: boolean;
  value: string;
  visible: boolean;
  unit: string;
  internal_id: string;
}
export interface ProductStep {
  id: string;
  pk?: string;
  name: string;
  startDate: string | null;
  endDate: string | null;
  internalId: string;
  description: string;
  icon: string;
  location: ProductMilestoneLocation | null;
  createdAt: string;
  stepDate: string;
  image: {
    url: string;
  };
  video: {
    url: string | null;
  };
  extraFields: string | null;
  nftUrl?: string;
}

export interface Product {
  name: string;
  description: string;
  internalId: string;
  pk: string;
  brand: string;
  stagesHeader?: string;
  hideFromOrgMirror: boolean;
  isSustainable: boolean;
  lots: ProductLots;
  thumbnail: {
    url: string;
  };
  organization: Organization;
  images: ProductImage[];
  featuredProofPoints: ProductProofPoint[];
  journey: ProductJourney;
  reviews: {
    edges: Review[];
  };
  reviewStats: ReviewStats;
  translationStatus: string;
  tabs: ProductTabs[];
  steps: ProductStep[];
  workflow: ProductWorkflow;
}

export interface ProductData {
  product: {
    data: Product;
    error: string;
    errors: Errors;
    url: string;
  };
}

export interface RelatedProducts {
  products: RelatedProduct[];
}

export interface ProductRelatedData {
  relatedProducts: RelatedProducts;
}

export interface Image {
  url: string;
}

export interface IOrganizationSlim {
  name: string;
  logo: Image;
}

export interface Product {
  name: string;
  description: string;
  // images: Image[];
  images: ProductImage[];
  organization: Organization;
  translationStatus: string; // This is a JSON string
}

export interface ProductQueryResponse {
  product: {
    data: Product;
  };
}

export interface RelatedProduct {
  id: string;
  name: string;
}

export interface RelatedProductQueryResponse {
  relatedProducts: RelatedProduct[];
}
