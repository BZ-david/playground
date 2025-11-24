import React, { useState, useRef, useEffect } from "react";
import { cn } from "~/lib/cn";

export interface RenderHtmlProps extends React.HTMLAttributes<HTMLDivElement> {
  html: string;
  collapsedHeight?: number;
  initiallyCollapsed?: boolean;
  align?: "left" | "center" | "right";
  wine?: boolean;
  showToggle?: boolean;
}

export const RenderHtml: React.FC<RenderHtmlProps> = ({
  html,
  collapsedHeight = 160,
  initiallyCollapsed = true,
  align = "left",
  wine,
  showToggle = true,
  className,
  ...rest
}) => {
  const [collapsed, setCollapsed] = useState(initiallyCollapsed);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [needsCollapse, setNeedsCollapse] = useState(false);
  useEffect(() => {
    if (contentRef.current && initiallyCollapsed) {
      setNeedsCollapse(contentRef.current.scrollHeight > collapsedHeight);
    }
  }, [html, collapsedHeight, initiallyCollapsed]);

  return (
    <div
      className={cn(
        "text-sm leading-7 w-full",
        wine && "text-wine-black max-w-[475px]",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className
      )}
      {...rest}
    >
      <div
        className={cn("relative", collapsed && needsCollapse && "mb-2")}
        style={
          collapsed && needsCollapse
            ? { maxHeight: collapsedHeight, overflow: "hidden" }
            : undefined
        }
      >
        <div ref={contentRef} dangerouslySetInnerHTML={{ __html: html }} />
        {collapsed && needsCollapse && (
          <div className="absolute left-0 right-0 bottom-0 h-[60%] bg-gradient-to-b from-white/0 via-white/60 to-white" />
        )}
        {!collapsed && needsCollapse && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            className="absolute top-0 right-0 text-[12px] font-bold uppercase tracking-wide bg-gradient-to-l from-white to-white/0 pl-1 text-brand-blue hover:text-wine-black"
          >
            Collapse
          </button>
        )}
      </div>
      {showToggle && needsCollapse && collapsed && (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className={cn(
            "block w-full text-right text-[12px] font-bold uppercase tracking-wide text-brand-blue hover:text-wine-black transition-colors"
          )}
        >
          Read more
        </button>
      )}
    </div>
  );
};

export default RenderHtml;
