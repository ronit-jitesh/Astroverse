import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  className?: string;
  href?: string | null;
}

/**
 * The full Astroverse logo — mandala symbol + wordmark in one image.
 * Sized by width; height scales proportionally.
 *
 * sm   = header nav (140px wide)
 * md   = auth page top (200px wide)
 * lg   = footer / section (260px wide)
 * xl   = preview / confirm (320px wide)
 * hero = landing hero (400px wide)
 */
const sizeMap = {
  sm:   { width: 140, height: 70 },
  md:   { width: 200, height: 100 },
  lg:   { width: 260, height: 130 },
  xl:   { width: 320, height: 160 },
  hero: { width: 400, height: 200 },
} as const;

export function Logo({ size = "md", className, href = "/" }: LogoProps) {
  const dims = sizeMap[size];
  const inner = (
    <div className={cn("flex items-center justify-center", className)}>
      <Image
        src="/assets/logo.png"
        alt="Astroverse"
        width={dims.width * 2}
        height={dims.height * 2}
        className="object-contain"
        style={{ width: dims.width, height: "auto" }}
        priority
      />
    </div>
  );

  if (!href) return inner;
  return <Link href={href} aria-label="Astroverse home">{inner}</Link>;
}

/**
 * Just the logo mark — used where only the mandala symbol is needed
 * (e.g. auth page top bar, favicon-like contexts).
 * For the full logo with wordmark, use <Logo /> instead.
 */
export function LogoMark({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/assets/logo.png"
      alt="Astroverse"
      width={size * 4}
      height={size * 2}
      className={cn("object-contain", className)}
      style={{ width: size * 2, height: "auto" }}
      priority
    />
  );
}
