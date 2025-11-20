import { useEffect, useRef } from "react";
import type { INotSure } from "~/types";

export function usePreserveScrollPosition<T extends HTMLElement>(
  containerRef: React.RefObject<T>,
  dependency: INotSure,
  shouldRestore: boolean = true
) {
  const scrollOffsetRef = useRef<number>(0);

  // Call this before you fetch more messages
  const recordScrollOffset = () => {
    const el = containerRef.current;
    if (!el) return;
    scrollOffsetRef.current = el.scrollHeight - el.scrollTop;
  };

  // Automatically restore scroll position after dependencies change
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !shouldRestore) return;

    el.scrollTop = el.scrollHeight - scrollOffsetRef.current;
  }, [containerRef, shouldRestore, dependency]); // Restore on deps change

  return {
    recordScrollOffset,
  };
}
