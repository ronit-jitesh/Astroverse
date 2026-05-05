"use client";

import { motion } from "framer-motion";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import { Mandala } from "@/components/astro/Mandala";
import { LinkButton } from "@/components/astro/Button";
import { ArrowRight } from "lucide-react";

export function EarlyAdopter() {
  const locale = useJourneyStore((s) => s.locale);

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute -bottom-40 -right-40 hidden md:block">
        <Mandala size={500} variant="navagraha" opacity={0.22} />
      </div>

      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="border-gold-leaf-strong rounded-card relative overflow-hidden bg-gradient-to-br from-cream-deep/80 to-cream p-10 text-center md:p-16"
        >
          <div className="absolute inset-0 bg-kolam-soft opacity-[0.13]" aria-hidden="true" />

          <div className="relative">
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-gold-deep">
              ✦ Limited Founding Offer ✦
            </p>
            <h2 className="font-display text-4xl font-light text-maroon-deep md:text-5xl">
              {tr(t.landing.earlyAdopterTitle, locale)}
            </h2>
            <p
              className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/75 md:text-lg ${
                locale === "hi" ? "font-devanagari" : ""
              }`}
            >
              {tr(t.landing.earlyAdopterDesc, locale)}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <LinkButton href="/journey/birth" size="lg" variant="primary">
                {tr(t.landing.finalCta, locale)}
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
            </div>
            <p className="mt-4 text-sm text-muted">{tr(t.landing.finalCtaSub, locale)}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
