"use client";

import { motion } from "framer-motion";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import { Check } from "lucide-react";
import { Divider } from "@/components/astro/Divider";

export function WhatYouGet() {
  const locale = useJourneyStore((s) => s.locale);

  return (
    <section className="relative bg-cream-deep/30 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-light text-charcoal md:text-5xl"
          >
            {tr(t.landing.whatYouGetTitle, locale)}
          </motion.h2>
          <Divider className="mt-6 max-w-xs mx-auto" variant="diamond" />
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {t.landing.whatYouGet.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="flex items-start gap-4 rounded-2xl bg-cream/60 p-5 transition hover:bg-cream"
            >
              <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </div>
              <p
                className={`text-base leading-relaxed text-ink/85 ${
                  locale === "hi" ? "font-devanagari" : ""
                }`}
              >
                {tr(item, locale)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
