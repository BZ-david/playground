import React from "react";
import { cn } from "~/lib/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  lines?: number; // for stacked skeleton lines
  lineGap?: string;
}

const pulseClass =
  "animate-[pulse_1.2s_ease-in-out_infinite] bg-gradient-to-r from-[#f0f0f0] via-[#f8f8f8] to-[#f0f0f0] bg-[length:400%_400%]";

// keyframes via inline style injection fallback (Tailwind custom not yet defined)
export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height = "1.25rem",
  radius = 0,
  lines = 1,
  lineGap = "0.5rem",
  className,
  style,
  ...rest
}) => {
  if (lines > 1) {
    return (
      <div
        className={cn("flex flex-col", className)}
        style={{ gap: lineGap }}
        {...rest}
      >
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn("inline-block w-full", pulseClass)}
            style={{
              height,
              borderRadius: radius,
              width,
              animation: "pulse 1.2s ease-in-out infinite",
              ...style,
            }}
          />
        ))}
        <style>{`@keyframes pulse {0%{background-position:0% 0%}100%{background-position:-135% 0%}}`}</style>
      </div>
    );
  }
  return (
    <div
      className={cn("inline-block", pulseClass, className)}
      style={{
        height,
        width,
        borderRadius: radius,
        animation: "pulse 1.2s ease-in-out infinite",
        ...style,
      }}
      {...rest}
    >
      <span className="opacity-0">&nbsp;</span>
      <style>{`@keyframes pulse {0%{background-position:0% 0%}100%{background-position:-135% 0%}}`}</style>
    </div>
  );
};

export default Skeleton;
