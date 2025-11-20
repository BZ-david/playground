import React from "react";
import { cn } from "~/lib/cn";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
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
};

const baseBtn =
  "inline-flex items-center justify-center whitespace-nowrap select-none transition-colors duration-200 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed";

export const GradientButton: React.FC<ButtonProps> = ({
  className,
  style,
  widthSize,
  loading,
  disabled,
  children,
  ...props
}) => {
  const gradient = "linear-gradient(90deg, #4E63A5 0%, #8298D5 100%)"; // from DSI tokens
  const gradientHover = "linear-gradient(90deg, #651366 0%, #4E63A5 100%)";

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={cn(
        baseBtn,
        "text-white font-bold text-[15px] leading-[21px] px-6 py-2 rounded-sm shadow-button",
        className
      )}
      style={{
        background: gradient,
        minWidth: widthSize ?? undefined,
        ...style,
      }}
      onMouseEnter={(e) => {
        if (disabled || loading) return;
        (e.currentTarget as HTMLButtonElement).style.background = gradientHover;
      }}
      onMouseLeave={(e) => {
        if (disabled || loading) return;
        (e.currentTarget as HTMLButtonElement).style.background = gradient;
      }}
    >
      {children}
    </button>
  );
};

export const OutlineButton: React.FC<ButtonProps> = ({
  className,
  outlineColor = "brand",
  widthSize,
  children,
  ...props
}) => {
  const colorMap: Record<string, string> = {
    brand: "#4E63A5",
    magenta: "#651366",
    turquoise: "#009B97",
    info: "#4E63A5",
    success: "#009B97",
    error: "#E7204E",
    warning: "#F0C505",
  };
  const color = colorMap[outlineColor] ?? colorMap.brand;
  return (
    <button
      {...props}
      className={cn(
        baseBtn,
        "font-bold text-[15px] leading-[21px] px-6 py-2 rounded-sm",
        className
      )}
      style={{
        border: `2px solid ${color}`,
        color,
        minWidth: widthSize ?? undefined,
        boxShadow: "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.border =
          "2px solid #651366";
        (e.currentTarget as HTMLButtonElement).style.color = "#651366";
      }}
      onMouseLeave={(e) => {
        (
          e.currentTarget as HTMLButtonElement
        ).style.border = `2px solid ${color}`;
        (e.currentTarget as HTMLButtonElement).style.color = color;
      }}
    >
      {children}
    </button>
  );
};

export const CleanButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({ className, children, ...props }) => {
  return (
    <button
      {...props}
      className={cn(
        baseBtn,
        "bg-transparent border-0 text-left outline-[var(--athens-gray,#dddddf)]",
        className
      )}
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {children}
    </button>
  );
};

// Legacy-compatible default export
const AppButton = GradientButton;
export default AppButton;
