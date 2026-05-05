"use client";

import { motion } from "framer-motion";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import { Sparkles, KeyRound, ScrollText } from "lucide-react";
import { Divider } from "@/components/astro/Divider";

export function HowItWorks() {
  const locale = useJourneyStore((s) => s.locale);

  const steps = [
    {
      icon: Sparkles,
      title: t.landing.step1Title,
      desc: t.landing.step1Desc,
      number: "एक",
      numberRoman: "I",
    },
    {
      icon: KeyRound,
      title: t.landing.step2Title,
      desc: t.landing.step2Desc,
      number: "दो",
      numberRoman: "II",
    },
    {
      icon: ScrollText,
      title: t.landing.step3Title,
      desc: t.landing.step3Desc,
      number: "तीन",
      numberRoman: "III",
    },
  ];

  return (
    <section id="how" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-light text-charcoal md:text-5xl"
          >
            {tr(t.landing.threeStepsTitle, locale)}
          </motion.h2>
          <Divider className="mt-6 max-w-xs mx-auto" variant="diamond" />
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
                className="border-gold-leaf rounded-card relative overflow-hidden bg-cream/60 p-8 backdrop-blur-sm"
              >
                <div className="absolute -right-2 -top-2 font-display text-7xl font-light text-gold/20 select-none">
                  {step.numberRoman}
                </div>
                <div className="relative">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-cream-deep/60 text-maroon">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl text-charcoal">
                    {tr(step.title, locale)}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed text-ink/70 ${
                      locale === "hi" ? "font-devanagari" : ""
                    }`}
                  >
                    {tr(step.desc, locale)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
