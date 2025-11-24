import React from "react";
import * as Fa from "react-icons/fa";
import * as Fi from "react-icons/fi";
import * as Hi from "react-icons/hi2";
import * as Md from "react-icons/md";
import * as Ri from "react-icons/ri";

// Basic union of icon packs we might use. Extend mapping as needed.
const iconPacks: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  link: Fi.FiLink || Ri.RiLinksFill,
  external: Fi.FiExternalLink,
  share: Ri.RiShareForwardFill,
  info: Hi.HiInformationCircle,
  close: Fi.FiX,
  rotatePhone: Md.MdScreenRotation || Fi.FiRefreshCcw,
  facebook: Fa.FaFacebook,
  instagram: Fa.FaInstagram,
  youtube: Fa.FaYoutube,
  linkedin: Fa.FaLinkedin,
  twitter: Fa.FaTwitter,
};

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Icon component: Tries react-icons mapping first, falls back to /assets/icons/{name}.svg image.
 */
export function Icon({ name, size = 16, className = "", ...rest }: IconProps) {
  const PackIcon = iconPacks[name];

  if (PackIcon) {
    return <PackIcon size={size} className={className} />;
  }

  // Fallback to static asset svg under public/icons or assets/icons
  const possiblePaths = [
    `/icons/${name}.svg`, // public/icons
    `/assets/icons/${name}.svg`, // alternate pattern
  ];

  return (
    <span className={className} {...rest}>
      <img
        src={possiblePaths[0]}
        alt={name}
        width={size}
        height={size}
        onError={(e) => {
          const img = e.currentTarget as HTMLImageElement;
          if (img.src.endsWith(possiblePaths[0])) {
            img.src = possiblePaths[1];
          }
        }}
      />
    </span>
  );
}

export default Icon;
