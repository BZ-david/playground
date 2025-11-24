import React from "react";
import { cn } from "~/lib/cn";

export type TextPreset = "body" | "label" | "link" | "caption" | "overline";

export interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: keyof JSX.IntrinsicElements;
  preset?: TextPreset;
  weight?: string;
  align?: "left" | "center" | "right" | "justify";
  gradient?: boolean;
  italic?: boolean;
  inline?: boolean;
  transform?: "uppercase" | "lowercase" | "capitalize" | "none";
  colorClass?: string;
}

const presetClasses: Record<TextPreset, string> = {
  body: "text-sm leading-6",
  label: "text-xs leading-4 tracking-wide font-semibold uppercase",
  link: "text-sm leading-5 text-brand-blue hover:text-wine-black transition-colors",
  caption: "text-[11px] leading-4 text-brand-text/70",
  overline: "text-[10px] leading-4 tracking-wider uppercase",
};

export const gradientTextClass =
  "bg-gradient-to-r from-[#00a79c] to-[#38b44b] bg-clip-text text-transparent";

export const Text: React.FC<TextProps> = ({
  as: Component = "span",
  preset = "body",
  weight,
  align = "left",
  gradient,
  italic,
  inline,
  transform = "none",
  colorClass = "text-brand-text",
  className,
  children,
  ...rest
}) => {
  return (
    <Component
      className={cn(
        presetClasses[preset],
        weight && `font-${weight}`,
        italic && "italic",
        inline && "inline",
        transform !== "none" && transform,
        gradient && gradientTextClass,
        !gradient && colorClass,
        align === "center" && "text-center",
        align === "right" && "text-right",
        align === "justify" && "text-justify",
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Text;
