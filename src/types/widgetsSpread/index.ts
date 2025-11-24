import type { Organization } from "~/types/organization";
import type {
  Product,
  ProofPointCondition,
  ProofPointEvidence,
  ProofPointMediaEvidence,
} from "~/types/product";
import type { Errors } from "~/types/util";

export interface Widget {
  name: string;
  pk: string;
  shouldShowWidget: boolean;
  description: string;
  icon: {
    value: string;
    icon: string;
    label: string;
  };
  product: Product;
  organization: Organization;
  mediaEvidences: ProofPointMediaEvidence[];
  createdAt: string;
  conditions: ProofPointCondition[];
  evidences: ProofPointEvidence[];
  verifier: {
    name: string;
    description: string;
    logo: {
      url: string;
    };
  };
}

export interface WidgetSpreadData {
  widget: Widget;
  errors: Errors;
}
