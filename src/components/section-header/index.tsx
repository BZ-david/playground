import React from "react";
import { cn } from "~/lib/cn";
import { Text } from "~/components/text";

export interface SectionHeaderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string | React.ReactNode;
  right?: React.ReactNode;
  heightClass?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  right,
  heightClass = "h-20",
  className,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "flex items-center w-full",
        heightClass,
        Boolean(right) && "justify-between",
        !right && "justify-start",
        className
      )}
      {...rest}
    >
      <Text
        preset="label"
        transform="uppercase"
        weight="bold"
        className="text-black"
      >
        {title}
      </Text>
      {right}
    </div>
  );
};

export default SectionHeader;
