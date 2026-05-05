"use client";

import { motion } from "framer-motion";
import { Mandala } from "@/components/astro/Mandala";
import { Divider } from "@/components/astro/Divider";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";

export function GitaSection() {
  const locale = useJourneyStore((s) => s.locale);

  return (
    <section className="relative overflow-hidden bg-cream-deep/30 py-24 md:py-32">
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <Mandala size={700} variant="nakshatra" rotate opacity={0.18} />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.35em] text-gold-deep"
        >
          {tr(t.landing.gitaTitle, locale)}
        </motion.p>

        <Divider className="my-8 max-w-xs mx-auto" variant="om" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-devanagari text-2xl leading-relaxed text-maroon-deep md:text-3xl"
        >
          {t.landing.gitaSanskrit}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="font-display mt-4 text-lg italic text-gold-deep md:text-xl"
        >
          {t.landing.gitaTransliteration}
        </motion.p>

        <Divider className="my-8 max-w-xs mx-auto" variant="diamond" />

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`mx-auto max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl ${
            locale === "hi" ? "font-devanagari" : "font-display"
          }`}
        >
          &ldquo;{tr(t.landing.gitaMeaning, locale)}&rdquo;
        </motion.blockquote>
      </div>
    </section>
  );
}
