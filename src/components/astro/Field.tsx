"use client";

import { InputHTMLAttributes, forwardRef, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  helper?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, helper, error, required, children, className }: FieldProps) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-xs font-medium uppercase tracking-wider text-ink/70">
        {label}
        {required && <span className="ml-1 text-maroon">*</span>}
      </span>
      {children}
      {helper && !error && <span className="text-xs text-muted">{helper}</span>}
      {error && <span className="text-xs text-maroon">{error}</span>}
    </label>
  );
}

const baseInputClasses =
  "h-12 w-full rounded-xl border border-gold/30 bg-cream px-4 text-base text-charcoal placeholder:text-muted/60 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 disabled:opacity-50";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...rest }, ref) {
    return <input ref={ref} className={cn(baseInputClasses, className)} {...rest} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className, children, ...rest }, ref) {
    return (
      <select
        ref={ref}
        className={cn(baseInputClasses, "appearance-none pr-10", className)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23A88845' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
        }}
        {...rest}
      >
        {children}
      </select>
    );
  },
);
