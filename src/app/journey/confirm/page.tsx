"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/astro/Header";
import { Footer } from "@/components/astro/Footer";
import { LinkButton } from "@/components/astro/Button";
import { Mandala, StarField } from "@/components/astro/Mandala";
import { Divider } from "@/components/astro/Divider";
import { ShlokaCard } from "@/components/astro/ShlokaCard";
import { Logo } from "@/components/astro/Logo";
import { useJourneyStore } from "@/lib/store";
import { t, tr, trWith } from "@/lib/i18n";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Mail, Home, ScrollText, Hash, Sparkles, Clock } from "lucide-react";

function ConfirmContent() {
  const locale = useJourneyStore((s) => s.locale);
  const birth = useJourneyStore((s) => s.birth);
  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");

  // Fall back to sessionStorage if no ?id= (e.g. user refreshes the confirm page)
  const [submissionId, setSubmissionId] = useState<string | null>(idFromQuery);
  useEffect(() => {
    if (!submissionId && typeof sessionStorage !== "undefined") {
      const stored = sessionStorage.getItem("astroverse:lastSubmissionId");
      if (stored) setSubmissionId(stored);
    }
  }, [submissionId]);

  const shortRef = submissionId ? submissionId.slice(0, 8).toUpperCase() : null;

  return (
    <>
      <Header minimal />
      <main className="relative min-h-screen overflow-hidden">
        <StarField count={24} />
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <Mandala size={600} variant="lotus" rotate opacity={0.20} />
        </div>

        <div className="relative mx-auto max-w-2xl px-6 py-16 md:py-28">
          {/* Success */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
              className="relative mb-8"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gold/25 to-gold/10 ring-4 ring-gold/20">
                <CheckCircle2 className="h-12 w-12 text-gold-deep" strokeWidth={1.5} />
              </div>
              <motion.div
                className="absolute -inset-3 rounded-full border-2 border-gold/20"
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            <Logo size="md" href={null} />

            <h1 className="mt-2 font-display text-4xl font-light text-charcoal md:text-5xl">
              {tr(t.confirm.title, locale)}
            </h1>

            <p
              className={`mt-4 max-w-lg text-base leading-relaxed text-ink/70 ${
                locale === "hi" ? "font-devanagari" : ""
              }`}
            >
              {trWith(t.confirm.sub, locale, {
                name: birth.fullName || (locale === "hi" ? "मित्र" : "friend"),
                email: birth.email || "—",
              })}
            </p>
          </motion.div>

          {shortRef && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mx-auto mt-8 inline-flex w-full items-center justify-center"
            >
              <div className="border-gold-leaf inline-flex items-center gap-2 rounded-full bg-cream-deep/40 px-5 py-2 text-sm">
                <Hash className="h-3.5 w-3.5 text-gold-deep" />
                <span className="text-xs uppercase tracking-wider text-muted">
                  {tr(t.confirm.referenceLabel, locale)}
                </span>
                <span className="font-mono text-sm font-medium text-maroon-deep">{shortRef}</span>
              </div>
            </motion.div>
          )}

          <Divider className="my-10 max-w-xs mx-auto" variant="om" />

          {/* What happens next */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <h2 className="text-center text-xs uppercase tracking-[0.3em] text-gold-deep">
              {tr(t.confirm.nextSteps, locale)}
            </h2>
            <div className="mt-6 space-y-5">
              {t.confirm.nextStepsList.map((step, i) => (
                <TimelineItem
                  key={i}
                  index={i + 1}
                  icon={
                    i === 0 ? (
                      <ScrollText className="h-5 w-5" />
                    ) : i === 1 ? (
                      <Sparkles className="h-5 w-5" />
                    ) : (
                      <Mail className="h-5 w-5" />
                    )
                  }
                  text={tr(step, locale)}
                  locale={locale}
                />
              ))}
            </div>
          </motion.div>

          <Divider className="my-10 max-w-xs mx-auto" variant="diamond" />

          {/* ETA pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream/60 px-4 py-2 text-sm text-ink/70 backdrop-blur">
              <Clock className="h-4 w-4 text-gold-deep" />
              {locale === "hi"
                ? "आगमन का अनुमानित समय: 24 घंटे के भीतर"
                : "Estimated arrival: within 24 hours"}
            </div>
          </motion.div>

          {/* Back home */}
          <div className="mt-12 text-center">
            <LinkButton href="/" variant="ghost" size="md">
              <Home className="h-4 w-4" />
              {tr(t.confirm.backHome, locale)}
            </LinkButton>
          </div>

          {/* Closing shloka */}
          <ShlokaCard
            sanskrit="सर्वे भवन्तु सुखिनः"
            meaningEn="May all beings be happy. Your reading is a step toward understanding, not a destination."
            meaningHi="सभी सुखी हों। आपकी रिपोर्ट समझने की दिशा में एक कदम है, मंजिल नहीं।"
            locale={locale}
            attribution="Brihadaranyaka Upanishad"
            variant="inline"
            className="mt-16"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmContent />
    </Suspense>
  );
}

function TimelineItem({
  index,
  icon,
  text,
  locale,
}: {
  index: number;
  icon: React.ReactNode;
  text: string;
  locale: "en" | "hi" | "kn";
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="relative flex-shrink-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold-deep ring-1 ring-gold/30">
          {icon}
        </div>
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-maroon text-[10px] font-medium text-cream">
          {index}
        </span>
      </div>
      <p
        className={`pt-2 text-sm leading-relaxed text-ink/85 ${
          locale === "hi" ? "font-devanagari" : ""
        }`}
      >
        {text}
      </p>
    </div>
  );
}
