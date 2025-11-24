import { ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "~/lib/cn";

interface ModalBaseProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  hideClose?: boolean;
  size?: "sm" | "md" | "lg";
}

export function ModalBase({
  isOpen,
  onClose,
  children,
  hideClose,
  size = "md",
}: ModalBaseProps) {
  if (!isOpen) return null;
  const root = document.getElementById("root") || document.body;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={cn(
          "relative bg-white rounded shadow-md border border-gray-200 overflow-hidden",
          size === "sm" && "w-[380px] max-w-[92vw]",
          size === "md" && "w-[560px] max-w-[94vw]",
          size === "lg" && "w-[860px] max-w-[96vw]"
        )}
      >
        {!hideClose && (
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-600"
          >
            ×
          </button>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>,
    root
  );
}
