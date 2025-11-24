import React from "react";
import { cn } from "~/lib/cn";

export type ButtonVariant = "gradient" | "outline" | "clean" | "wine";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  widthSize?: string;
  outlineColor?:
    | "brand"
    | "magenta"
    | "turquoise"
    | "info"
    | "success"
    | "error"
    | "warning";
  loading?: boolean;
}

const baseBtn =
  "relative inline-flex items-center justify-center whitespace-nowrap select-none font-bold text-[15px] leading-[21px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:opacity-60 disabled:cursor-not-allowed";

// Map legacy outline color names to Tailwind hex tokens
const outlineColorMap: Record<string, string> = {
  brand: "text-brand-blue border-brand-blue",
  magenta: "text-wine-black border-wine-black",
  turquoise: "text-[#009B97] border-[#009B97]",
  info: "text-brand-blue border-brand-blue",
  success: "text-[#009B97] border-[#009B97]",
  error: "text-[#E7204E] border-[#E7204E]",
  warning: "text-[#F0C505] border-[#F0C505]",
};

const getVariantClasses = (
  variant: ButtonVariant,
  outlineColor: string | undefined
): string => {
  switch (variant) {
    case "gradient":
      return "group shadow-button px-6 py-2 rounded-sm text-white";
    case "outline": {
      const color = outlineColorMap[outlineColor ?? "brand"];
      return cn(
        "px-6 py-2 rounded-sm border-2 bg-transparent shadow-none transition-colors",
        color,
        "hover:border-wine-black hover:text-wine-black"
      );
    }
    case "wine":
      return "px-6 py-2 rounded-lg bg-wine-black text-white hover:bg-gradient-to-r hover:from-wine-black hover:to-brand-blue-light";
    case "clean":
      return "bg-transparent border-0 text-left px-2 py-1";
    default:
      return "px-6 py-2";
  }
};

export const Button: React.FC<ButtonProps> = ({
  className,
  style,
  widthSize,
  loading,
  disabled,
  variant = "gradient",
  outlineColor = "brand",
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={cn(
        baseBtn,
        getVariantClasses(variant, outlineColor),
        className
      )}
      style={{ minWidth: widthSize ?? undefined, ...style }}
    >
      {variant === "gradient" && (
        <>
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-gradient-start to-gradient-end transition-opacity duration-200 group-hover:opacity-0"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-gradient-hover-start to-gradient-hover-end opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </>
      )}
      <span className={cn("relative z-10", loading && "opacity-80")}>
        {children}
      </span>
    </button>
  );
};

// Backwards compatibility exports
export const GradientButton = (props: ButtonProps) => (
  <Button {...props} variant="gradient" />
);
export const OutlineButton = (props: ButtonProps) => (
  <Button {...props} variant="outline" />
);
export const CleanButton = (props: ButtonProps) => (
  <Button {...props} variant="clean" />
);

export default Button;
