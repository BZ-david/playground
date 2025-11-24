import React from "react";
import { cn } from "~/lib/cn";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label: React.FC<LabelProps> = ({
  className,
  children,
  ...rest
}) => (
  <label
    className={cn(
      "text-[10px] leading-[10px] font-bold pl-4 text-brand-text/70 mb-1 uppercase",
      className
    )}
    {...rest}
  >
    {children}
  </label>
);

export default Label;
