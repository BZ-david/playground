import React from "react";
import { cn } from "~/lib/cn";

export interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  fullScreen?: boolean;
  imageSrc?: string;
  alt?: string;
  sizeRem?: number; // for image max-width
}

export const Loader: React.FC<LoaderProps> = ({
  fullScreen = true,
  imageSrc,
  alt = "loading",
  sizeRem = 18.75,
  className,
  children,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-brand-primary/5",
        fullScreen ? "w-screen h-screen" : "w-full h-full",
        className
      )}
      {...rest}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={alt}
          style={{ maxWidth: `${sizeRem}rem` }}
          className="animate-pulse"
        />
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-blue/30 border-t-brand-blue rounded-full animate-spin" />
          {children && (
            <span className="text-sm text-brand-blue font-medium">
              {children}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Loader;
