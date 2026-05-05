"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Divider } from "./Divider";

interface ShlokaCardProps {
  sanskrit?: string;
  transliteration?: string;
  meaningEn?: string;
  meaningHi?: string;
  attribution?: string;
  locale?: string;
  className?: string;
  variant?: "card" | "inline";
}

export function ShlokaCard({
  sanskrit,
  transliteration,
  meaningEn,
  meaningHi,
  attribution,
  locale = "en",
  className,
  variant = "card",
}: ShlokaCardProps) {
  const meaning = locale === "hi" && meaningHi ? meaningHi : meaningEn;

  const wrapperClass =
    variant === "card"
      ? "border-gold-leaf rounded-card bg-cream-deep/40 p-8 md:p-10"
      : "py-8";

  return (
    <motion.figure
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn("relative mx-auto max-w-2xl text-center", wrapperClass, className)}
    >
      {sanskrit && (
        <p className="font-devanagari text-xl leading-relaxed text-maroon-deep md:text-2xl">
          {sanskrit}
        </p>
      )}
      {transliteration && (
        <p className="mt-3 font-display text-base italic text-gold-deep md:text-lg">
          {transliteration}
        </p>
      )}
      {meaning && (
        <>
          <Divider className="my-5" variant="diamond" />
          <blockquote
            className={cn(
              "mx-auto max-w-xl text-base leading-relaxed text-ink/80 md:text-lg",
              locale === "hi" && "font-devanagari",
            )}
          >
            &ldquo;{meaning}&rdquo;
          </blockquote>
        </>
      )}
      {attribution && (
        <figcaption className="mt-4 text-xs uppercase tracking-[0.25em] text-muted">
          {attribution}
        </figcaption>
      )}
    </motion.figure>
  );
}
