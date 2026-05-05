"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useJourneyStore } from "@/lib/store";
import type { Question } from "@/lib/questions";
import { getLabel, getQuestionText, getQuote } from "@/lib/questions";
import { Divider } from "@/components/astro/Divider";
import { Check } from "lucide-react";

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
}

export function QuestionCard({ question, index }: QuestionCardProps) {
  const locale = useJourneyStore((s) => s.locale);
  const selections = useJourneyStore((s) => s.selections);
  const toggleSelection = useJourneyStore((s) => s.toggleSelection);
  const selected = selections[question.id] ?? [];

  const isSingle = question.type === "single_select";
  const maxSelect = isSingle ? 1 : 3;

  const quote = getQuote(question, locale);
  const questionText = getQuestionText(question, locale);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Quote */}
      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <blockquote
          className={cn(
            "mx-auto max-w-xl text-base italic leading-relaxed text-ink/70 md:text-lg",
            locale === "hi" ? "font-devanagari" : "font-display"
          )}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>
      </motion.figure>

      <Divider className="my-8 max-w-xs mx-auto" variant="diamond" />

      {/* Question text */}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className={cn(
          "text-center font-display text-3xl font-light text-charcoal md:text-4xl",
          locale === "hi" && "font-devanagari"
        )}
      >
        {questionText}
      </motion.h2>

      {/* Multi-select hint */}
      {!isSingle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-center text-sm text-muted"
        >
          {locale === "hi"
            ? `अधिकतम 3 चुनें · ${selected.length} चुने गए`
            : `Choose up to 3 · ${selected.length} selected`}
        </motion.p>
      )}

      {/* Options */}
      <div className="mt-10 space-y-3">
        {question.options.map((option, i) => {
          const isSelected = selected.includes(option.id);
          const isAtMax = !isSingle && selected.length >= maxSelect && !isSelected;
          const label = getLabel(option, locale);

          return (
            <motion.button
              key={option.id}
              type="button"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.06, duration: 0.4, ease: "easeOut" }}
              onClick={() => toggleSelection(question.id, option.id, maxSelect)}
              disabled={isAtMax}
              className={cn(
                "group relative flex w-full items-start gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300",
                isSelected
                  ? "border-gold bg-gradient-to-r from-gold/12 to-gold/6 shadow-md shadow-gold/10"
                  : isAtMax
                    ? "cursor-not-allowed border-gold/10 bg-cream-deep/20 opacity-50"
                    : "border-gold/25 bg-cream/60 hover:border-gold/50 hover:bg-cream hover:shadow-sm"
              )}
            >
              {/* Selection indicator */}
              <div
                className={cn(
                  "mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300",
                  isSelected
                    ? "border-gold bg-gold text-cream"
                    : "border-gold/30 bg-cream group-hover:border-gold/60"
                )}
              >
                {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-base leading-relaxed transition-colors",
                  isSelected ? "text-maroon-deep font-medium" : "text-ink/80",
                  locale === "hi" && "font-devanagari"
                )}
              >
                {label}
              </span>

              {/* Glow effect */}
              {isSelected && (
                <motion.div
                  layoutId={`glow-${question.id}`}
                  className="absolute inset-0 rounded-2xl ring-2 ring-gold/30"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
