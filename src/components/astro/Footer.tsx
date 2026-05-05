"use client";

import { Divider } from "./Divider";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";

export function Footer() {
  const locale = useJourneyStore((s) => s.locale);

  return (
    <footer className="mt-32 border-t border-gold/15 bg-cream-deep/30 py-12">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Divider variant="om" />
        <p className="mt-6 text-xs leading-relaxed text-muted">
          {tr(t.common.disclaimer, locale)}
        </p>
        <p className="mt-4 font-display text-sm text-maroon">
          © {new Date().getFullYear()} Astroverse · Made with reverence in India
        </p>
      </div>
    </footer>
  );
}
