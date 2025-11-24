import React from "react";
import { cn } from "~/lib/cn";

export interface StarRatingProps extends React.HTMLAttributes<HTMLDivElement> {
  ratingPercent: number; // 0 - 100
  sizeClass?: string;
  hearts?: boolean; // use hearts instead of stars per legacy
}

// We emulate gradient fill by layering text elements and clipping
export const StarRating: React.FC<StarRatingProps> = ({
  ratingPercent,
  sizeClass = "text-base leading-4",
  hearts = true,
  className,
  ...rest
}) => {
  const symbols = hearts ? "❤ ❤ ❤ ❤ ❤" : "★ ★ ★ ★ ★";
  return (
    <div
      className={cn(
        "inline-block font-[Times] tracking-[3px]",
        sizeClass,
        className
      )}
      {...rest}
    >
      <span className="sr-only">
        Rating: {Math.round(ratingPercent / 20)} / 5
      </span>
      <span
        aria-hidden
        className="relative inline-block"
        style={{
          background: `linear-gradient(90deg,var(--brand-danger,#E7204E) ${ratingPercent}%, #ededee ${ratingPercent}%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {symbols}
      </span>
    </div>
  );
};

export default StarRating;
