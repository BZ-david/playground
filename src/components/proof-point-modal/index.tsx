import React from "react";
import { cn } from "~/lib/cn";
import Modal from "~/components/modal";
import { Text } from "~/components/text";

export interface ProofPointModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  iconSrc?: string;
  verifiedText?: string;
  expirationDate?: string;
  contentTitle?: string;
  logoSrc?: string;
  wine?: boolean;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export const ProofPointModal: React.FC<ProofPointModalProps> = ({
  isOpen,
  onClose,
  name,
  iconSrc,
  verifiedText,
  expirationDate,
  contentTitle,
  logoSrc,
  wine,
  actions,
  children,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="small"
      className={cn(wine && "text-wine-black")}
      heading={null}
      paddingClass="px-6"
    >
      <div
        className={cn(
          "pb-6 mb-6 relative",
          !wine &&
            "after:absolute after:left-0 after:right-0 after:mx-auto after:bottom-0 after:w-44 after:h-px after:bg-brand-text/30"
        )}
      >
        {iconSrc && (
          <img src={iconSrc} alt="icon" className="w-8 mx-auto mb-2" />
        )}
        <Text
          as="h3"
          preset="body"
          weight="bold"
          transform={wine ? "capitalize" : "uppercase"}
          className={cn(
            wine ? "text-4xl leading-[3rem] font-serif" : "text-lg leading-8",
            "flex flex-col items-center justify-center text-center mb-2"
          )}
        >
          {name}
        </Text>
        {verifiedText && (
          <Text preset="caption" className="text-brand-text text-center mb-2">
            {verifiedText}
          </Text>
        )}
        {expirationDate && (
          <Text preset="caption" className="text-brand-text text-center mb-4">
            {expirationDate}
          </Text>
        )}
      </div>
      <div className="text-center">
        {contentTitle && (
          <Text
            as="h4"
            preset="body"
            weight="bold"
            className="text-sm leading-6 mb-4 text-black text-center"
          >
            {contentTitle}
          </Text>
        )}
        {logoSrc && (
          <img
            src={logoSrc}
            alt="logo"
            className="w-24 mx-auto mb-4"
            loading="lazy"
          />
        )}
        {actions && (
          <div className="flex items-center justify-center mb-8">{actions}</div>
        )}
        {children}
      </div>
    </Modal>
  );
};

export default ProofPointModal;
