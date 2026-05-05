import questionsData from "@/data/questions.json";

export type Locale = "en" | "hi" | "kn";

export type QuestionType = "single_select" | "multi_select_max3";

export interface QuestionOption {
  id: string;
  label_en: string;
  label_hi: string;
  label_kn: string;
  /** This is the prompt addition that goes to backend ONLY. Never displayed in UI. */
  prompt_addition: string;
}

export interface Question {
  id: string;
  theme: string;
  quote_en: string;
  quote_hi: string;
  quote_kn: string;
  question_en: string;
  question_hi: string;
  question_kn: string;
  type: QuestionType;
  options: QuestionOption[];
}

export interface QuestionBank {
  metadata: {
    version: string;
    product: string;
    purpose: string;
  };
  opening_screen: {
    shloka_en: string;
    shloka_hi: string;
    shloka_kn: string;
  };
  questions: Question[];
  prompt_assembly_logic: {
    description: string;
    format: string;
    closing_instruction: string;
  };
}

export const questionBank = questionsData as unknown as QuestionBank;

export const questions = questionBank.questions;

export function getLabel(option: QuestionOption, locale: Locale): string {
  return option[`label_${locale}` as const] ?? option.label_en;
}

export function getQuestionText(q: Question, locale: Locale): string {
  return q[`question_${locale}` as const] ?? q.question_en;
}

export function getQuote(q: Question, locale: Locale): string {
  return q[`quote_${locale}` as const] ?? q.quote_en;
}

export function getOpeningShloka(locale: Locale): string {
  return (
    questionBank.opening_screen[`shloka_${locale}` as const] ??
    questionBank.opening_screen.shloka_en
  );
}
