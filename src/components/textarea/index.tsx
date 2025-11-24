import React from "react";
import { cn } from "~/lib/cn";

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string | boolean;
  label?: string;
  helperText?: string;
  containerClass?: string;
  resize?: boolean;
}

const baseTextArea =
  "w-full appearance-none bg-white border border-brand-background/40 px-4 py-3 text-sm leading-6 text-black placeholder:text-brand-text/50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/30 outline-none transition disabled:opacity-60 disabled:cursor-not-allowed";

export const TextArea: React.FC<TextAreaProps> = ({
  error,
  label,
  helperText,
  className,
  containerClass,
  resize = false,
  ...rest
}) => {
  return (
    <div className={cn("flex flex-col gap-2", containerClass)}>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wide text-brand-text">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          baseTextArea,
          !resize && "resize-none",
          error &&
            "border-brand-danger focus:border-brand-danger focus:ring-brand-danger/40",
          className
        )}
        {...rest}
      />
      {helperText && !error && (
        <p className="text-[11px] text-brand-info/70 leading-4">{helperText}</p>
      )}
      {error && (
        <p className="text-[11px] text-brand-danger leading-4">
          {typeof error === "string" ? error : "Invalid value"}
        </p>
      )}
    </div>
  );
};

export default TextArea;
