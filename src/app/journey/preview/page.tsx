"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/astro/Header";
import { Footer } from "@/components/astro/Footer";
import { Button, LinkButton } from "@/components/astro/Button";
import { Mandala, StarField } from "@/components/astro/Mandala";
import { Divider } from "@/components/astro/Divider";
import { ShlokaCard } from "@/components/astro/ShlokaCard";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import { questions, getLabel, getQuestionText } from "@/lib/questions";
import { buildBackendPayload } from "@/lib/prompt-builder";
import { insertSubmission } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ShieldCheck,
  ArrowLeft,
  CreditCard,
  ScrollText,
  Gift,
  Check,
  Send,
  Sparkles,
  Loader2,
  AlertTriangle,
} from "lucide-react";

export default function PreviewPage() {
  const locale = useJourneyStore((s) => s.locale);
  const birth = useJourneyStore((s) => s.birth);
  const selections = useJourneyStore((s) => s.selections);
  const resetJourney = useJourneyStore((s) => s.resetJourney);
  const router = useRouter();

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function onPay() {
    // v1 stub, Razorpay integration next pass
    router.push("/journey/confirm");
  }

  async function onSubmitDetails() {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);

    const payload = buildBackendPayload(selections, {
      fullName: birth.fullName,
      gender: birth.gender || "",
      dob: birth.dob,
      tob: birth.tob,
      tobIsApproximate: birth.tobIsApproximate,
      city: birth.city,
      country: birth.country || "India",
      maritalStatus: birth.maritalStatus || "",
    });

    const { id, error } = await insertSubmission({
      full_name: birth.fullName,
      email: birth.email,
      phone: birth.phone || null,
      gender: (birth.gender || "other") as "male" | "female" | "other",
      dob: birth.dob,
      tob: birth.tob,
      tob_is_approximate: birth.tobIsApproximate,
      city: birth.city,
      country: birth.country || "India",
      marital_status:
        (birth.maritalStatus || "single") as
          | "single"
          | "in_relationship"
          | "married"
          | "divorced"
          | "widowed",
      locale: locale === "hi" ? "hi" : "en",
      selections: payload.selections,
      selected_options_meta: payload.selected_options_meta,
      path_analysis_block: payload.path_analysis_block,
      user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
      referrer: typeof document !== "undefined" ? document.referrer || null : null,
    });

    if (error || !id) {
      setSubmitError(error || "Unknown error");
      setSubmitting(false);
      return;
    }

    // Persist the new ID for the confirm page
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem("astroverse:lastSubmissionId", id);
    }
    // Clear stored journey data so the next visitor starts with a blank form
    resetJourney();
    router.push(`/journey/confirm?id=${encodeURIComponent(id)}`);
  }

  // Build a summary of what they chose
  const selectedPaths = questions
    .map((q) => {
      const ids = selections[q.id] ?? [];
      if (ids.length === 0) return null;
      const labels = ids.map((id) => {
        const opt = q.options.find((o) => o.id === id);
        return opt ? getLabel(opt, locale) : id;
      });
      return { question: getQuestionText(q, locale), theme: q.theme, labels };
    })
    .filter(Boolean);

  return (
    <>
      <Header minimal />
      <main className="relative min-h-screen overflow-hidden">
        <StarField count={12} />
        <div className="absolute -right-40 -top-40 hidden lg:block">
          <Mandala size={440} variant="lotus" rotate opacity={0.18} />
        </div>

        <div className="relative mx-auto max-w-2xl px-6 py-16 md:py-24">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl font-light text-charcoal md:text-5xl">
              {tr(t.preview.title, locale)}
            </h1>
            <p
              className={`mt-4 text-base text-ink/70 ${
                locale === "hi" ? "font-devanagari" : ""
              }`}
            >
              {tr(t.preview.sub, locale)}
            </p>
          </motion.div>

          <Divider className="my-10 max-w-xs mx-auto" variant="diamond" />

          {/* Birth Details Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="border-gold-leaf rounded-card bg-cream/60 p-6 backdrop-blur-sm"
          >
            <h3 className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-maroon-deep">
              <ScrollText className="h-4 w-4 text-gold-deep" />
              {tr(t.preview.summary.birthDetails, locale)}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <Detail label={locale === "hi" ? "नाम" : "Name"} value={birth.fullName} />
              <Detail label={locale === "hi" ? "ईमेल" : "Email"} value={birth.email} />
              <Detail
                label={locale === "hi" ? "लिंग" : "Gender"}
                value={
                  birth.gender === "male"
                    ? locale === "hi"
                      ? "पुरुष"
                      : "Male"
                    : birth.gender === "female"
                      ? locale === "hi"
                        ? "स्त्री"
                        : "Female"
                      : locale === "hi"
                        ? "अन्य"
                        : "Other"
                }
              />
              <Detail
                label={locale === "hi" ? "जन्म तिथि" : "Date of Birth"}
                value={birth.dob}
              />
              <Detail
                label={locale === "hi" ? "जन्म समय" : "Time of Birth"}
                value={`${birth.tob}${birth.tobIsApproximate ? " (≈)" : ""}`}
              />
              <Detail label={locale === "hi" ? "शहर" : "City"} value={birth.city} />
              <Detail label={locale === "hi" ? "देश" : "Country"} value={birth.country} />
            </div>
          </motion.div>

          {/* Selected Paths */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 border-gold-leaf rounded-card bg-cream/60 p-6 backdrop-blur-sm"
          >
            <h3 className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-maroon-deep">
              <Gift className="h-4 w-4 text-gold-deep" />
              {tr(t.preview.yourPaths, locale)}
            </h3>
            <div className="mt-4 space-y-4">
              {selectedPaths.map((path, i) =>
                path ? (
                  <div key={i}>
                    <p className="text-xs uppercase tracking-wider text-gold-deep">
                      {path.theme}
                    </p>
                    <div className="mt-1.5 space-y-1">
                      {path.labels.map((label, j) => (
                        <div key={j} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-gold" />
                          <span
                            className={`text-sm text-ink/80 ${
                              locale === "hi" ? "font-devanagari" : ""
                            }`}
                          >
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          </motion.div>

          <Divider className="my-10 max-w-xs mx-auto" variant="om" />

          {/* BETA: Submit Details (no payment) — primary CTA during beta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="border-gold-leaf-strong rounded-card bg-gradient-to-br from-gold/10 to-cream-deep/40 p-8"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold-deep">
              <Sparkles className="h-3.5 w-3.5" />
              {tr(t.preview.submitTitle, locale)}
            </div>
            <p
              className={`mt-3 text-sm leading-relaxed text-ink/80 ${
                locale === "hi" ? "font-devanagari" : ""
              }`}
            >
              {tr(t.preview.submitSub, locale)}
            </p>

            <Button
              type="button"
              variant="primary"
              size="lg"
              className="mt-6 w-full"
              onClick={onSubmitDetails}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {tr(t.preview.submitting, locale)}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {tr(t.preview.submitBtn, locale)}
                </>
              )}
            </Button>

            {submitError && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-maroon/30 bg-maroon/5 p-3 text-sm text-maroon-deep">
                <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <div>
                  <p>{tr(t.preview.submitError, locale)}</p>
                  <p className="mt-1 text-xs opacity-70">{submitError}</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Pricing card with original Pay button (kept for visual completeness; will become primary after Razorpay is wired) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-6 rounded-card border border-gold/25 bg-cream/40 p-8 text-center backdrop-blur-sm"
          >
            <h3 className="font-display text-xl font-light text-maroon-deep/80">
              {tr(t.preview.pricing.title, locale)}
            </h3>

            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/70">
                  {tr(t.preview.pricing.reportLine, locale)}
                </span>
                <span className="font-medium text-charcoal/80">₹500</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/70">
                  {tr(t.preview.pricing.consultLine, locale)}
                </span>
                <span className="font-medium text-green-700">
                  {tr(t.preview.pricing.free, locale)}
                </span>
              </div>
              <div className="h-px bg-gold/20" />
              <div className="flex items-center justify-between text-sm font-medium">
                <span className="text-charcoal/80">
                  {tr(t.preview.pricing.total, locale)}
                </span>
                <span className="font-display text-lg text-maroon-deep/80">₹500</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              className="mt-6 w-full opacity-70"
              onClick={onPay}
              disabled
              title="Coming soon"
            >
              <CreditCard className="h-4 w-4" />
              {tr(t.preview.pay, locale)}
            </Button>

            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-deep/60" />
              {tr(t.preview.secure, locale)}
            </div>
          </motion.div>

          {/* Edit answers link */}
          <div className="mt-8 text-center">
            <LinkButton href="/journey/questions" variant="ghost" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              {tr(t.preview.edit, locale)}
            </LinkButton>
          </div>

          {/* Shloka */}
          <ShlokaCard
            sanskrit="श्रद्धावान्लभते ज्ञानम्"
            meaningEn="The one who has faith obtains knowledge. Your reading awaits."
            meaningHi="श्रद्धावान ज्ञान प्राप्त करता है। आपकी रिपोर्ट तैयार है।"
            locale={locale}
            attribution="Bhagavad Gītā 4.39"
            variant="inline"
            className="mt-12"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="font-medium text-charcoal break-words">{value || "·"}</p>
    </div>
  );
}
