import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  variant?: "line" | "diamond" | "om";
}

/**
 * Vedic-styled divider with optional centre ornament.
 */
export function Divider({ className, variant = "diamond" }: DividerProps) {
  return (
    <div className={cn("flex w-full items-center justify-center gap-4", className)} aria-hidden="true">
      <div className="divider-vedic flex-1" />
      {variant === "diamond" && <DiamondOrnament />}
      {variant === "om" && <OmOrnament />}
      <div className="divider-vedic flex-1" />
    </div>
  );
}

function DiamondOrnament() {
  return (
    <svg width="40" height="12" viewBox="0 0 40 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 6 L10 6" stroke="#C9A961" strokeWidth="0.8" />
      <path d="M30 6 L38 6" stroke="#C9A961" strokeWidth="0.8" />
      <path d="M20 1 L25 6 L20 11 L15 6 Z" stroke="#C9A961" strokeWidth="0.8" fill="none" />
      <circle cx="20" cy="6" r="1.5" fill="#C9A961" />
    </svg>
  );
}

function OmOrnament() {
  return (
    <span className="font-display text-xl text-gold-deep" aria-hidden="true">
      ॐ
    </span>
  );
}
