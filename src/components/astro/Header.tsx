"use client";

import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import Link from "next/link";
import { useJourneyStore } from "@/lib/store";
import { tr, t } from "@/lib/i18n";

export function Header({ minimal = false }: { minimal?: boolean }) {
  const locale = useJourneyStore((s) => s.locale);

  return (
    <header className="sticky top-0 z-50 w-full glass-cream border-b border-gold/15">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Logo size="sm" />
        <div className="flex items-center gap-3">
          <LanguageToggle compact />
          {/* Auth is parked during beta — friends go straight to the form. */}
          {!minimal && (
            <Link
              href="/journey/birth"
              className="btn-vedic rounded-full bg-maroon px-5 py-2 text-sm font-medium text-cream"
            >
              {tr(t.nav.journey, locale)}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
