import React from "react";
import { cn } from "~/lib/cn";
import { Text } from "~/components/text";

export interface SealItemData {
  id: string;
  name: string;
  iconSrc?: string;
  onClick?: () => void;
}

export interface SealsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: SealItemData[];
}

export const Seals: React.FC<SealsProps> = ({ items, className, ...rest }) => {
  return (
    <div
      className={cn(
        "flex overflow-x-auto flex-nowrap mb-4 pb-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-transparent hover:scrollbar-thumb-gradient-start hover:scrollbar-track-brand-background/40",
        className
      )}
      {...rest}
    >
      {items.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={s.onClick}
          className="border border-brand-background/40 bg-white shadow-sm px-5 py-5 max-w-[8.5rem] mr-4 last:mr-0 flex-1 flex flex-col items-start transition-transform hover:-translate-y-1"
        >
          {s.iconSrc && (
            <img
              src={s.iconSrc}
              alt={s.name}
              className="w-14 mb-4 -ml-1"
              loading="lazy"
            />
          )}
          <Text
            preset="caption"
            transform="uppercase"
            weight="bold"
            className="text-brand-text/70 text-[10px] leading-4"
          >
            {s.name}
          </Text>
        </button>
      ))}
    </div>
  );
};

export default Seals;
