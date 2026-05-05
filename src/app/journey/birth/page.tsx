"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/astro/Header";
import { Footer } from "@/components/astro/Footer";
import { Field, Input, Select } from "@/components/astro/Field";
import { Button } from "@/components/astro/Button";
import { Mandala, StarField } from "@/components/astro/Mandala";
import { Divider } from "@/components/astro/Divider";
import { ShlokaCard } from "@/components/astro/ShlokaCard";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowRight, Info } from "lucide-react";

export default function BirthPage() {
  const locale = useJourneyStore((s) => s.locale);
  const birth = useJourneyStore((s) => s.birth);
  const setBirth = useJourneyStore((s) => s.setBirth);
  const resetJourney = useJourneyStore((s) => s.resetJourney);
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Clear any previously stored journey data so every visitor starts fresh
  useEffect(() => {
    resetJourney();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!birth.fullName.trim()) e.fullName = tr(t.common.required, locale);
    if (!birth.email.trim()) e.email = tr(t.common.required, locale);
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(birth.email))
      e.email = locale === "hi" ? "मान्य ईमेल दर्ज करें" : "Enter a valid email";
    if (!birth.gender) e.gender = tr(t.common.required, locale);
    if (!birth.dob) e.dob = tr(t.common.required, locale);
    if (!birth.tob) e.tob = tr(t.common.required, locale);
    if (!birth.city.trim()) e.city = tr(t.common.required, locale);
    if (!birth.maritalStatus) e.maritalStatus = tr(t.common.required, locale);
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) router.push("/journey/questions");
  }

  return (
    <>
      <Header minimal />
      <main className="relative min-h-screen overflow-hidden">
        <StarField count={16} />
        <div className="absolute -right-40 -top-40 hidden lg:block">
          <Mandala size={480} variant="lotus" rotate opacity={0.20} />
        </div>
        <div className="absolute -bottom-40 -left-40 hidden lg:block">
          <Mandala size={380} variant="nakshatra" opacity={0.16} />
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
              {tr(t.birth.title, locale)}
            </h1>
            <p
              className={`mt-4 text-base text-ink/70 ${
                locale === "hi" ? "font-devanagari" : ""
              }`}
            >
              {tr(t.birth.sub, locale)}
            </p>
          </motion.div>

          <Divider className="my-10 max-w-xs mx-auto" variant="diamond" />

          {/* Opening shloka */}
          <ShlokaCard
            sanskrit="विद्या ददाति विनयं"
            meaningEn="Knowledge gives humility. The more precisely you share, the deeper the stars can speak."
            meaningHi="विद्या विनम्रता देती है। जितना सटीक आप साझा करेंगे, उतना गहरा तारे बोलेंगे।"
            locale={locale}
            variant="card"
            className="mb-12"
          />

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="space-y-6"
          >
            {/* Name */}
            <Field label={tr(t.birth.fullName, locale)} required error={errors.fullName}>
              <Input
                id="birth-name"
                type="text"
                value={birth.fullName}
                onChange={(e) => setBirth({ fullName: e.target.value })}
                placeholder="Ramesh Kumar"
                required
              />
            </Field>

            {/* Email */}
            <Field label={tr(t.birth.email, locale)} required error={errors.email}>
              <Input
                id="birth-email"
                type="email"
                value={birth.email}
                onChange={(e) => setBirth({ email: e.target.value })}
                placeholder="you@gmail.com"
                required
                autoComplete="email"
              />
            </Field>

            {/* Gender */}
            <Field label={tr(t.birth.gender, locale)} required error={errors.gender}>
              <div className="flex gap-3">
                {(
                  [
                    { value: "male", label: t.birth.male },
                    { value: "female", label: t.birth.female },
                    { value: "other", label: t.birth.other },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBirth({ gender: opt.value })}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                      birth.gender === opt.value
                        ? "border-gold bg-gold/15 text-maroon-deep shadow-sm"
                        : "border-gold/25 bg-cream text-ink/70 hover:border-gold/50"
                    }`}
                  >
                    {tr(opt.label, locale)}
                  </button>
                ))}
              </div>
            </Field>

            {/* DOB */}
            <Field label={tr(t.birth.dob, locale)} required error={errors.dob}>
              <Input
                id="birth-dob"
                type="date"
                value={birth.dob}
                onChange={(e) => setBirth({ dob: e.target.value })}
                required
                max={new Date().toISOString().split("T")[0]}
              />
            </Field>

            {/* Time of Birth */}
            <Field label={tr(t.birth.tob, locale)} required error={errors.tob}>
              <AnimatePresence mode="wait">
                {!birth.tobIsApproximate ? (
                  <motion.div
                    key="exact"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <Input
                      id="birth-tob"
                      type="time"
                      value={birth.tob}
                      onChange={(e) => setBirth({ tob: e.target.value })}
                      required
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="approx"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-3 gap-2"
                  >
                    {t.birth.tobOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setBirth({ tob: opt.value })}
                        className={`rounded-xl border px-3 py-3 text-xs font-medium transition-all ${
                          birth.tob === opt.value
                            ? "border-gold bg-gold/15 text-maroon-deep shadow-sm"
                            : "border-gold/25 bg-cream text-ink/70 hover:border-gold/50"
                        }`}
                      >
                        {locale === "hi" ? opt.labelHi : opt.labelEn}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <label className="mt-3 flex items-center gap-2 text-sm text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={birth.tobIsApproximate}
                  onChange={(e) => {
                    setBirth({ tobIsApproximate: e.target.checked, tob: "" });
                  }}
                  className="h-4 w-4 rounded border-gold/40 accent-maroon"
                />
                <Info className="h-3.5 w-3.5 text-gold-deep" />
                {tr(t.birth.tobApprox, locale)}
              </label>
              {birth.tobIsApproximate && (
                <p className="mt-1 text-xs text-muted">
                  {tr(t.birth.tobHelp, locale)}
                </p>
              )}
            </Field>

            {/* City */}
            <Field label={tr(t.birth.city, locale)} required error={errors.city}>
              <Input
                id="birth-city"
                type="text"
                value={birth.city}
                onChange={(e) => setBirth({ city: e.target.value })}
                placeholder={tr(t.birth.cityPlaceholder, locale)}
                required
              />
            </Field>

            {/* Country */}
            <Field label={tr(t.birth.country, locale)}>
              <Input
                id="birth-country"
                type="text"
                value={birth.country}
                onChange={(e) => setBirth({ country: e.target.value })}
                placeholder="India"
              />
            </Field>

            {/* Marital Status */}
            <Field label={tr(t.birth.maritalStatus, locale)} required error={errors.maritalStatus}>
              <Select
                id="birth-marital"
                value={birth.maritalStatus}
                onChange={(e) =>
                  setBirth({
                    maritalStatus: e.target.value as typeof birth.maritalStatus,
                  })
                }
                required
              >
                <option value="">·</option>
                <option value="single">{tr(t.birth.single, locale)}</option>
                <option value="in_relationship">
                  {tr(t.birth.inRelationship, locale)}
                </option>
                <option value="married">{tr(t.birth.married, locale)}</option>
                <option value="divorced">
                  {tr(t.birth.divorced, locale)}
                </option>
                <option value="widowed">{tr(t.birth.widowed, locale)}</option>
              </Select>
            </Field>

            {/* Phone (optional) */}
            <Field label={tr(t.birth.phoneOptional, locale)}>
              <Input
                id="birth-phone"
                type="tel"
                value={birth.phone}
                onChange={(e) => setBirth({ phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
            </Field>

            <Divider className="!my-8" variant="diamond" />

            {/* Submit */}
            <Button type="submit" size="lg" className="w-full">
              {tr(t.birth.continue, locale)}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.form>
        </div>
      </main>
      <Footer />
    </>
  );
}
