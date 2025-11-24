import React from "react";
import { cn } from "~/lib/cn";

export interface SocialShareItem {
  id: string;
  href?: string;
  onClick?: () => void;
  icon: React.ReactNode;
  label?: string;
}

export interface SocialShareProps extends React.HTMLAttributes<HTMLDivElement> {
  items: SocialShareItem[];
  mobileLayout?: boolean;
  copiedText?: string;
}

export const SocialShare: React.FC<SocialShareProps> = ({
  items,
  mobileLayout,
  copiedText,
  className,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center mb-4",
        mobileLayout &&
          "grid grid-rows-[3.25rem] auto-rows-[3.25rem] justify-center gap-0",
        className
      )}
      {...rest}
    >
      {items.map((it) => {
        const content = (
          <span className="w-4 h-4 flex items-center justify-center text-white">
            {it.icon}
          </span>
        );
        const commonClasses = cn(
          "w-8 h-8 flex items-center justify-center rounded-full mr-3 mb-4 last:mr-0 shadow-md bg-brand-blue hover:bg-wine-black transition-all hover:-translate-y-1 hover:shadow-lg"
        );
        if (it.href) {
          return (
            <a
              key={it.id}
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              className={commonClasses}
            >
              {content}
            </a>
          );
        }
        return (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            className={commonClasses}
          >
            {content}
          </button>
        );
      })}
      {copiedText && (
        <p className="m-0 text-brand-blue font-medium text-sm">{copiedText}</p>
      )}
    </div>
  );
};

export default SocialShare;
