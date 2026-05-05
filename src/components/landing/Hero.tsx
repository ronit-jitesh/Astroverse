"use client";

import { motion } from "framer-motion";
import { LinkButton } from "@/components/astro/Button";
import { Mandala, StarField } from "@/components/astro/Mandala";
import { Logo } from "@/components/astro/Logo";
import { Divider } from "@/components/astro/Divider";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import { getOpeningShloka } from "@/lib/questions";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const locale = useJourneyStore((s) => s.locale);
  const shloka = getOpeningShloka(locale);

  return (
    <section className="relative overflow-hidden">
      <StarField count={28} />
      <div className="absolute inset-0 bg-kolam-soft opacity-[0.12]" aria-hidden="true" />
      <div className="vignette-cream absolute inset-0" aria-hidden="true" />

      <div className="absolute -right-40 -top-40 hidden md:block">
        <Mandala size={520} variant="lotus" rotate opacity={0.22} />
      </div>
      <div className="absolute -bottom-32 -left-40 hidden md:block">
        <Mandala size={460} variant="navagraha" rotate={false} opacity={0.20} />
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-16 pb-24 text-center md:pt-24 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="animate-float"
        >
          <Logo size="hero" href={null} className="mx-auto mb-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream-deep/40 px-4 py-1.5 text-xs font-medium tracking-wider text-maroon-deep uppercase"
        >
          <Sparkles className="h-3 w-3 text-gold-deep" />
          {tr(t.landing.badge, locale)}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display max-w-3xl text-5xl font-light leading-[1.05] tracking-tight text-charcoal md:text-7xl"
        >
          <span className="block">{tr(t.landing.heroTitle, locale)}</span>
          <span className="text-shimmer-gold mt-2 block">
            {tr(t.landing.heroTitle2, locale)}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className={`mt-8 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl ${
            locale === "hi" ? "font-devanagari" : ""
          }`}
        >
          {tr(t.landing.heroSub, locale)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-3"
        >
          <LinkButton href="/journey/birth" size="lg" variant="primary">
            {tr(t.landing.ctaPrimary, locale)}
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="#how" size="lg" variant="ghost">
            {tr(t.landing.ctaSecondary, locale)}
          </LinkButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="mt-5 text-sm text-muted"
        >
          {tr(t.landing.pricePill, locale)}
        </motion.p>

        <Divider variant="diamond" className="mt-20 max-w-md" />

        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-12 max-w-2xl"
        >
          <p
            className={`text-base italic leading-relaxed text-ink/75 md:text-lg ${
              locale === "hi" ? "font-devanagari" : "font-display"
            }`}
          >
            &ldquo;{shloka}&rdquo;
          </p>
        </motion.figure>
      </div>
    </section>
  );
}
