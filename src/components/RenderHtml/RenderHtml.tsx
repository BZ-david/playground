import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "~/lib/cn";

export interface RenderHtmlProps {
  text: string;
  align?: "left" | "center" | "right";
  margin?: string;
  wine?: boolean;
  className?: string;
}

/**
 * RenderHtml – Tailwind version (no styled-components)
 * Renders long HTML content with collapsible expand/collapse.
 * Props API preserved for drop-in replacement.
 */
export const RenderHtml = ({
  text,
  align = "left",
  margin = "0 0 1.25rem",
  wine = false,
  className,
}: RenderHtmlProps) => {
  const { t } = useTranslation("commons");

  const COLLAPSED_MAX_HEIGHT = 150;
  const [isVisible, setIsVisible] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [collapsedHeight, setCollapsedHeight] = useState(COLLAPSED_MAX_HEIGHT);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleText = () => setIsVisible((v) => !v);

  const checkOverflow = () => {
    const el = contentRef.current;
    if (!el) {
      setHasOverflow(false);
      setCollapsedHeight(COLLAPSED_MAX_HEIGHT);
      return;
    }

    const styles = window.getComputedStyle(el);
    const lhStr = styles.lineHeight;
    const fs = parseFloat(styles.fontSize) || 16;
    const lineHeight =
      lhStr === "normal" ? Math.round(fs * 1.6) : parseFloat(lhStr) || 24;

    const visibleLines = Math.max(
      1,
      Math.floor(COLLAPSED_MAX_HEIGHT / lineHeight)
    );
    const clampedHeight = visibleLines * lineHeight;
    setCollapsedHeight(clampedHeight);

    const over = el.scrollHeight > clampedHeight + 4;
    setHasOverflow(over);
  };

  useEffect(() => {
    // Use ResizeObserver when available for accurate detection of content changes
    let ro: ResizeObserver | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const doCheck = () => checkOverflow();

    if (typeof ResizeObserver !== "undefined" && contentRef.current) {
      const observed = contentRef.current;
      ro = new ResizeObserver(() => checkOverflow());
      ro.observe(observed);
      // defer initial check to next tick to avoid setState-in-effect warning
      timeoutId = setTimeout(doCheck, 0);
      return () => {
        if (ro && observed) ro.unobserve(observed);
        ro = null;
        if (timeoutId) clearTimeout(timeoutId);
      };
    }

    // fallback to window resize
    const onResize = () => checkOverflow();
    window.addEventListener("resize", onResize);
    timeoutId = setTimeout(doCheck, 0);
    return () => {
      window.removeEventListener("resize", onResize);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [text]);

  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  const containerClass = cn(
    "text-sm leading-[27px]",
    wine ? "text-wine-gray max-w-[475px]" : "text-black",
    alignClass,
    className
  );

  const wrapperClass = cn(
    "relative overflow-hidden",
    !isVisible && hasOverflow ? "max-h-[var(--collapsed-height)]" : "",
    isVisible ? "pt-3" : ""
  );

  const wrapperStyle =
    !isVisible && hasOverflow
      ? ({
          "--collapsed-height": `${collapsedHeight}px`,
        } as React.CSSProperties)
      : undefined;

  const contentClass = cn(
    "mb-2",
    "prose prose-sm",
    wine && "prose-headings:text-wine-primary"
  );

  return (
    <div className={containerClass} style={{ margin }}>
      <div className={wrapperClass} style={wrapperStyle}>
        {hasOverflow && isVisible && (
          <button
            onClick={toggleText}
            aria-label={t("content.seeLess") as string}
            className="absolute right-0 top-1 text-xs font-bold uppercase text-brand hover:text-brand-hover transition-colors"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 20%)",
              paddingLeft: "0.25rem",
            }}
          >
            {t("content.seeLess")}
          </button>
        )}
        <div
          ref={contentRef}
          className={contentClass}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      </div>
      {hasOverflow && !isVisible && (
        <button
          onClick={toggleText}
          className="block w-full text-right text-xs font-bold uppercase text-brand hover:text-brand-hover transition-colors"
        >
          {t("content.seeMore")}
        </button>
      )}
    </div>
  );
};

export default RenderHtml;
