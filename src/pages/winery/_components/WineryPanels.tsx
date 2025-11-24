import { Icon } from "~/components/Icon";
import RenderHtml from "~/components/render-html";
import Seals from "~/components/seals";
import SocialShare from "~/components/social-share";
import type { Organization } from "~/types";
import type { Product, ProductProofPoint } from "~/types/product";
import Catalog from "./Catalog";

interface WineryHeaderPanelProps {
  organization: Organization;
  isMobile: boolean;
}

export function WineryHeaderPanel({
  organization,
  isMobile,
}: WineryHeaderPanelProps) {
  if (!organization) return null;
  return (
    <div className="space-y-6">
      {!isMobile && organization.headImage && (
        <div>
          <img
            src={organization.headImage.url}
            alt={organization.name}
            className="w-full rounded-lg object-cover"
          />
        </div>
      )}
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          {organization.name}
        </h1>
        <div className="h-px w-full bg-border mb-4" />
        {organization.url && (
          <a
            href={organization.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-medium"
          >
            <Icon name="link" />
            {organization.url
              .replace("https://", "")
              .replace("http://", "")
              .replace("www.", "")}
          </a>
        )}
      </div>
      {organization.description && (
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <RenderHtml html={organization.description} />
        </div>
      )}
      {organization.proofPoints?.length > 0 && (
        <div>
          <Seals
            items={organization.proofPoints.map((pp: ProductProofPoint) => ({
              id: pp.pk,
              name: pp.name,
              iconSrc: pp.icon.icon,
            }))}
          />
        </div>
      )}
      {isMobile && organization.headImage && (
        <div>
          <img
            src={organization.headImage.url}
            alt={organization.name}
            className="w-full rounded-lg object-cover"
          />
        </div>
      )}
      <SocialShare items={[]} />
    </div>
  );
}

interface WineryCatalogPanelProps {
  products: Product[];
  organizationName: string;
}

export function WineryCatalogPanel({
  products,
  organizationName,
}: WineryCatalogPanelProps) {
  if (!products || products.length === 0) return null;
  return (
    <div className="mt-12">
      <Catalog products={products} organizationName={organizationName} />
    </div>
  );
}
