"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useJourneyStore } from "@/lib/store";

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export function ProgressBar({ current, total, className }: ProgressBarProps) {
  const locale = useJourneyStore((s) => s.locale);
  const percent = ((current + 1) / total) * 100;

  return (
    <div className={cn("w-full", className)}>
      {/* Step indicators */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          {locale === "hi"
            ? `प्रश्न ${current + 1} / ${total}`
            : `Question ${current + 1} of ${total}`}
        </p>
        <p className="text-xs text-gold-deep font-medium">
          {Math.round(percent)}%
        </p>
      </div>

      {/* Progress bar */}
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-gold/15">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-maroon via-gold to-gold-deep"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Dot indicators */}
      <div className="mt-4 flex justify-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <motion.div
            key={i}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === current
                ? "w-6 bg-maroon"
                : i < current
                  ? "w-1.5 bg-gold"
                  : "w-1.5 bg-gold/25"
            )}
            animate={{
              scale: i === current ? 1 : 0.9,
            }}
          />
        ))}
      </div>
    </div>
  );
}
