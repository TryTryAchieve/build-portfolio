"use client";

import { type TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", id, required, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
        >
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          required={required}
          className={`
            w-full bg-surface-container-lowest border px-4 py-2.5
            text-on-surface placeholder:text-outline font-body text-sm
            focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-y min-h-[100px]
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? "border-error" : "border-outline-variant"} ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-error text-xs font-mono flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">error</span>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export default Textarea;
