import React, { useState } from "react";
import { cn } from "~/lib/cn";
import { Text } from "~/components/text";

export interface TabItem {
  id: string;
  label: string | React.ReactNode;
  content: React.ReactNode;
}

export interface ProductTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TabItem[];
  fullWidth?: boolean;
  initialId?: string;
  headerClass?: string;
  bodyClass?: string;
}

export const ProductTabs: React.FC<ProductTabsProps> = ({
  items,
  fullWidth,
  initialId,
  headerClass,
  bodyClass,
  className,
  ...rest
}) => {
  const [active, setActive] = useState(
    initialId || (items.length ? items[0].id : "")
  );
  return (
    <div className={cn("mb-8", className)} {...rest}>
      <div
        className={cn(
          "flex relative top-px border-t border-b border-brand-background/40 bg-brand-background/30",
          headerClass
        )}
        role="tablist"
      >
        {items.map((t, i) => {
          const isActive = t.id === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(t.id)}
              className={cn(
                "h-[60px] px-8 flex items-center justify-center cursor-pointer text-[10px] font-bold uppercase border-r border-b border-t border-brand-background/40 bg-brand-background/30 hover:bg-white",
                i === 0 && "border-l border-brand-background/40",
                isActive &&
                  "text-wine-black bg-white border-b-transparent [&:not(:first-child)]:-mb-px",
                fullWidth && "flex-1"
              )}
            >
              <Text
                as="span"
                preset="overline"
                weight="bold"
                className={cn("tracking-[1px]", isActive && "text-wine-black")}
              >
                {t.label}
              </Text>
            </button>
          );
        })}
      </div>
      <div
        className={cn(
          "border border-brand-background/40 p-4 bg-white",
          bodyClass
        )}
      >
        {items.map((t) => (
          <div
            key={t.id}
            role="tabpanel"
            hidden={t.id !== active}
            className="w-full"
          >
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductTabs;
