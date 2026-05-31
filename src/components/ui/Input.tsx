"use client";

import { type InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, required, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
          >
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          required={required}
          className={`
            w-full bg-surface-container-lowest border px-4 py-2.5
            text-on-surface placeholder:text-outline font-body text-sm
            focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all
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

Input.displayName = "Input";
export default Input;
