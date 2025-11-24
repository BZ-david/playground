import React from "react";
import { cn } from "~/lib/cn";
import { Text } from "~/components/text";

export type VersionDevice = "desktop" | "mobile" | "both";

export interface TranslateSelectorProps
  extends React.HTMLAttributes<HTMLDivElement> {
  language: string;
  avatarSrc?: string;
  icon?: React.ReactNode;
  type?: VersionDevice;
}

export const TranslateSelector: React.FC<TranslateSelectorProps> = ({
  language,
  avatarSrc,
  icon,
  type = "both",
  className,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "flex items-center gap-1 h-9 px-3 border border-brand-background/40 cursor-pointer",
        "hover:border-brand-blue",
        type === "desktop" && "hidden sm:flex",
        type === "mobile" && "sm:border-white sm:gap-2",
        className
      )}
      {...rest}
    >
      {avatarSrc && (
        <img
          src={avatarSrc}
          alt={language}
          className="w-5 h-5 rounded-full object-cover"
        />
      )}
      <Text
        preset="caption"
        weight="bold"
        className={cn(
          "text-brand-blue text-[12px] leading-3",
          "sm:text-white",
          type === "both" && "text-brand-blue [&+div_svg_path]:fill-brand-blue"
        )}
      >
        {language}
      </Text>
      {icon && (
        <div className="w-3 h-3 flex items-center justify-center">{icon}</div>
      )}
    </div>
  );
};

export default TranslateSelector;
