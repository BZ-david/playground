import React from "react";
import { cn } from "~/lib/cn";

export type ModalSize = "small" | "medium" | "big";

const sizeMap: Record<ModalSize, string> = {
  small: "max-w-[575px]",
  medium: "max-w-[768px]",
  big: "max-w-[1200px]",
};

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  size?: ModalSize;
  backdropColorClass?: string; // allow overriding backdrop tint
  paddingClass?: string;
  heading?: React.ReactNode;
  headingBetween?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  size = "medium",
  backdropColorClass = "bg-brand-blue/90 dark:bg-neutral-800/90",
  paddingClass = "px-8",
  heading,
  headingBetween,
  className,
  children,
  ...rest
}) => {
  if (!isOpen) return null;
  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto",
        backdropColorClass
      )}
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div className="w-full h-full absolute inset-0" aria-hidden />
      <div
        className={cn(
          "relative w-full mx-auto mt-24 bg-white dark:bg-neutral-900 shadow-lg rounded-lg focus:outline-none",
          sizeMap[size],
          "w-[90%] sm:w-[80%] md:w-auto",
          paddingClass,
          className
        )}
        onClick={(e) => e.stopPropagation()}
        {...rest}
      >
        {heading && (
          <h3
            className={cn(
              "text-[12px] leading-[12px] font-bold tracking-[1.13px] uppercase pt-6 pb-6 border-b border-brand-warning/40 flex",
              headingBetween ? "items-center justify-between" : ""
            )}
          >
            {heading}
            <button
              type="button"
              onClick={onClose}
              className="ml-4 inline-flex items-center justify-center text-white hover:text-brand-success transition-transform hover:scale-110"
              aria-label="Close modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </h3>
        )}
        <div className="py-8">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
