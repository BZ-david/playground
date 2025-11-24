import React from "react";
import { cn } from "~/lib/cn";
import { Text } from "~/components/text";

export interface MilestoneData {
  id: string;
  title: string;
  location?: string;
  iconSrc?: string;
  proofPoints?: React.ReactNode;
  imageSrc?: string;
}

export interface MilestoneListProps
  extends React.HTMLAttributes<HTMLDivElement> {
  milestones: MilestoneData[];
}

export const MilestoneList: React.FC<MilestoneListProps> = ({
  milestones,
  className,
  ...rest
}) => {
  if (!milestones.length) {
    return (
      <Text preset="caption" className="italic text-brand-text/70">
        No milestones
      </Text>
    );
  }
  return (
    <div className={cn("space-y-4", className)} {...rest}>
      {milestones.map((m) => (
        <div key={m.id} className="relative py-5 pl-12">
          <div className="absolute top-0 left-5 w-[2px] h-full bg-brand-blue-light" />
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-7 h-7 rounded-full bg-brand-blue flex items-center justify-center">
            {m.iconSrc && (
              <img
                src={m.iconSrc}
                alt="icon"
                className="w-4 filter invert-[93%] sepia-[100%] saturate-0 hue-rotate-[186deg] brightness-[104%] contrast-[101%]"
              />
            )}
          </div>
          <Text
            as="h4"
            weight="bold"
            className="text-base leading-6 mb-5 text-black relative z-10"
          >
            {m.title}
          </Text>
          {m.location && (
            <Text
              preset="body"
              className="text-sm leading-5 mb-5 text-brand-text/70 flex items-center gap-2"
            >
              <svg
                width={12}
                height={12}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {m.location}
            </Text>
          )}
          {m.imageSrc && (
            <img src={m.imageSrc} alt="milestone" className="max-w-full mb-4" />
          )}
          {m.proofPoints && <div className="mb-5">{m.proofPoints}</div>}
        </div>
      ))}
    </div>
  );
};

export default MilestoneList;
