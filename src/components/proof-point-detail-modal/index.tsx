import React from "react";
import { cn } from "~/lib/cn";
import Modal from "~/components/modal";
import { Text } from "~/components/text";

export interface ProofPointDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  iconSrc?: string;
  verifiedText?: string;
  contentTitle?: string;
  contentText?: string;
  evidences?: Array<{ label: string; href?: string; onClick?: () => void }>;
  wine?: boolean;
  action?: React.ReactNode;
  children?: React.ReactNode;
}

export const ProofPointDetailModal: React.FC<ProofPointDetailModalProps> = ({
  isOpen,
  onClose,
  name,
  iconSrc,
  verifiedText,
  contentTitle,
  contentText,
  evidences,
  wine,
  action,
  children,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="small"
      heading={null}
      paddingClass="px-6"
      className={cn(wine && "text-wine-black")}
    >
      <div
        className={cn(
          "pb-5 mb-6 relative",
          !wine &&
            "after:absolute after:left-0 after:right-0 after:mx-auto after:bottom-0 after:w-44 after:h-px after:bg-brand-text/30"
        )}
      >
        {iconSrc && (
          <img src={iconSrc} alt="icon" className="w-8 mx-auto mb-2" />
        )}
        <Text
          as="h3"
          weight="bold"
          transform={wine ? "capitalize" : "uppercase"}
          className={cn(
            wine ? "text-4xl leading-[3rem] font-serif" : "text-lg leading-8",
            "text-center mb-2"
          )}
        >
          {name}
        </Text>
        {verifiedText && (
          <Text
            preset="caption"
            className={cn(
              wine ? "font-normal mb-2" : "uppercase font-bold mb-2",
              wine ? "text-wine-black" : "text-brand-success"
            )}
          >
            {verifiedText}
          </Text>
        )}
      </div>
      <div className="text-center">
        {contentTitle && (
          <Text
            as="h4"
            weight="bold"
            transform={wine ? "capitalize" : "uppercase"}
            className={cn("mb-4", wine ? "text-lg font-serif" : "text-sm")}
          >
            {contentTitle}
          </Text>
        )}
        {contentText && (
          <Text preset="caption" className="text-brand-text mb-10">
            {contentText}
          </Text>
        )}
        {evidences && evidences.length > 0 && (
          <div className="flex flex-col items-center justify-center mb-10">
            {evidences.map((ev) => {
              if (ev.href) {
                return (
                  <a
                    href={ev.href}
                    className="font-bold text-sm leading-4 mb-2 text-brand-blue hover:text-wine-black"
                    key={ev.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {ev.label}
                  </a>
                );
              }
              return (
                <button
                  type="button"
                  onClick={ev.onClick}
                  key={ev.label}
                  className="font-bold text-sm leading-4 mb-2 text-brand-blue hover:text-wine-black"
                >
                  {ev.label}
                </button>
              );
            })}
          </div>
        )}
        {action && (
          <div className="flex items-center justify-center mb-4">{action}</div>
        )}
        {children}
      </div>
    </Modal>
  );
};

export default ProofPointDetailModal;
