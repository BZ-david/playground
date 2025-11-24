import React from "react";
import { cn } from "~/lib/cn";

export interface LoaderSpinnerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  marginClass?: string;
}

export const LoaderSpinner: React.FC<LoaderSpinnerProps> = ({
  message,
  marginClass = "mt-5",
  className,
  ...rest
}) => {
  return (
    <div className={cn("flex items-center", marginClass)} {...rest}>
      <div className={cn("relative w-[22px] h-[22px] mr-2", className)}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="box-border block absolute w-[22px] h-[22px] rounded-full border-4 border-brand-blue border-t-transparent animate-spin"
            style={{ animationDelay: `${-0.15 * (3 - i)}s` }}
          />
        ))}
      </div>
      {message && <p className="text-[12px] text-brand-blue">{message}</p>}
    </div>
  );
};

export default LoaderSpinner;
