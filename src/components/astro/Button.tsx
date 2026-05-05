import { ButtonHTMLAttributes, forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

const baseStyles =
  "btn-vedic inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-maroon text-cream hover:bg-maroon-deep",
  secondary: "bg-gold text-maroon-deep hover:bg-gold-deep hover:text-cream",
  ghost: "bg-transparent text-maroon hover:bg-maroon/5",
  outline: "border border-gold/40 bg-transparent text-maroon hover:bg-cream-deep/40",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-base",
  lg: "h-14 px-8 text-base md:text-lg",
};

export const Button = forwardRef<
  HTMLButtonElement,
  BaseProps & ButtonHTMLAttributes<HTMLButtonElement>
>(function Button({ variant = "primary", size = "md", className, children, ...rest }, ref) {
  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
});

interface LinkButtonProps extends BaseProps {
  href: string;
  prefetch?: boolean;
  target?: string;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  prefetch,
  target,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      target={target}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}
