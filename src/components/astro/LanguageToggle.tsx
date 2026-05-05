"use client";

import { useJourneyStore } from "@/lib/store";
import { supportedLocales, localeMeta } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className, compact = false }: { className?: string; compact?: boolean }) {
  const locale = useJourneyStore((s) => s.locale);
  const setLocale = useJourneyStore((s) => s.setLocale);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-gold/30 bg-cream-deep/40 p-1 backdrop-blur",
        className,
      )}
      role="tablist"
      aria-label="Language"
    >
      {supportedLocales.map((loc) => {
        const active = loc === locale;
        const meta = localeMeta[loc];
        return (
          <button
            key={loc}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setLocale(loc)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-all",
              active
                ? "bg-maroon text-cream shadow-sm"
                : "text-ink/60 hover:text-maroon",
            )}
          >
            {compact ? meta.flag : meta.native}
          </button>
        );
      })}
    </div>
  );
}
