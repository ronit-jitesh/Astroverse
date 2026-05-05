"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/astro/Header";
import { Footer } from "@/components/astro/Footer";
import { QuestionCard } from "@/components/journey/QuestionCard";
import { ProgressBar } from "@/components/journey/ProgressBar";
import { Mandala, StarField } from "@/components/astro/Mandala";
import { Button } from "@/components/astro/Button";
import { useJourneyStore } from "@/lib/store";
import { questions } from "@/lib/questions";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, Eye } from "lucide-react";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export default function QuestionsPage() {
  const locale = useJourneyStore((s) => s.locale);
  const selections = useJourneyStore((s) => s.selections);
  const router = useRouter();

  const [[currentIndex, direction], setPage] = useState([0, 0]);

  const currentQ = questions[currentIndex];
  const selected = selections[currentQ.id] ?? [];
  const isRequired = currentQ.id === "Q1" || currentQ.id === "Q2";
  const canProceed = !isRequired || selected.length > 0;
  const isLast = currentIndex === questions.length - 1;

  const goNext = useCallback(() => {
    if (isLast) {
      router.push("/journey/preview");
    } else {
      setPage([currentIndex + 1, 1]);
    }
  }, [currentIndex, isLast, router]);

  const goBack = useCallback(() => {
    if (currentIndex === 0) {
      router.push("/journey/birth");
    } else {
      setPage([currentIndex - 1, -1]);
    }
  }, [currentIndex, router]);

  return (
    <>
      <Header minimal />
      <main className="relative min-h-screen overflow-hidden">
        <StarField count={14} />

        {/* Decorative mandalas */}
        <div className="pointer-events-none absolute -right-40 top-1/4 hidden lg:block">
          <Mandala size={400} variant="lotus" rotate opacity={0.18} />
        </div>
        <div className="pointer-events-none absolute -left-40 bottom-1/4 hidden lg:block">
          <Mandala size={360} variant="navagraha" rotate={false} opacity={0.16} />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 py-12 md:py-20">
          {/* Progress */}
          <ProgressBar current={currentIndex} total={questions.length} className="mb-12" />

          {/* Question (animated slide) */}
          <div className="relative min-h-[500px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentQ.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.25 },
                }}
              >
                <QuestionCard
                  question={currentQ}
                  index={currentIndex}
                  total={questions.length}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-12 flex items-center justify-between gap-4"
          >
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={goBack}
            >
              <ArrowLeft className="h-4 w-4" />
              {locale === "hi" ? "पिछला" : "Back"}
            </Button>

            <div className="flex items-center gap-3">
              {/* Skip (only for non-required questions) */}
              {!isRequired && selected.length === 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={goNext}
                >
                  {locale === "hi" ? "छोड़ें" : "Skip"}
                </Button>
              )}

              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={goNext}
                disabled={!canProceed}
              >
                {isLast ? (
                  <>
                    <Eye className="h-4 w-4" />
                    {locale === "hi" ? "मेरी रिपोर्ट देखें" : "See My Reading"}
                  </>
                ) : (
                  <>
                    {locale === "hi" ? "अगला" : "Next"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Validation hint for required questions */}
          {isRequired && selected.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-center text-sm text-maroon/70"
            >
              {locale === "hi"
                ? "जारी रखने के लिए कम से कम एक चुनें"
                : "Choose at least one to continue"}
            </motion.p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
