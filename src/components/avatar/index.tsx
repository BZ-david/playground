import React from "react";
import { cn } from "~/lib/cn";

export type AvatarSize = "tiny" | "small" | "medium" | "large" | number;

function dimension(size: AvatarSize): number {
  switch (size) {
    case "tiny":
      return 27;
    case "small":
      return 56;
    case "medium":
      return 81;
    case "large":
      return 100;
    default:
      return typeof size === "number" ? size : 56;
  }
}

function font(size: AvatarSize): number {
  switch (size) {
    case "tiny":
      return 10;
    case "small":
      return 14;
    case "medium":
      return 16;
    case "large":
      return 18;
    default:
      return typeof size === "number" ? Math.round(size / 3) : 14;
  }
}

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  src?: string;
  alt?: string;
  colorClass?: string; // tailwind color utility for background in text avatar
  text?: string; // fallback initials
  ring?: boolean; // show status ring
  ringColorClass?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  size = "small",
  src,
  alt = "avatar",
  colorClass = "bg-brand-blue",
  text,
  ring = false,
  ringColorClass = "ring-2 ring-brand-blue-light",
  className,
  ...rest
}) => {
  const dim = dimension(size);
  const fontSize = font(size);
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-full overflow-hidden select-none",
        ring && ringColorClass,
        className
      )}
      style={{ width: dim, height: dim }}
      {...rest}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      ) : (
        <span
          className={cn(
            "flex w-full h-full items-center justify-center text-white font-bold uppercase",
            colorClass
          )}
          style={{ fontSize }}
        >
          {text?.slice(0, 2) ?? ""}
        </span>
      )}
    </div>
  );
};

export default Avatar;
