"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Locale } from "./i18n";

export type Gender = "male" | "female" | "other";
export type MaritalStatus = "single" | "in_relationship" | "married" | "divorced" | "widowed";

export interface BirthDetails {
  fullName: string;
  email: string; // required for v1 (no auth, this is how we identify submitters)
  gender: Gender | "";
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM (24h)
  tobIsApproximate: boolean;
  city: string;
  country: string;
  maritalStatus: MaritalStatus | "";
  phone: string; // optional
}

export interface JourneyState {
  locale: Locale;
  birth: BirthDetails;
  /** Map of question_id -> array of selected option_ids */
  selections: Record<string, string[]>;
  setLocale: (locale: Locale) => void;
  setBirth: (patch: Partial<BirthDetails>) => void;
  resetBirth: () => void;
  toggleSelection: (questionId: string, optionId: string, max?: number) => void;
  setSelection: (questionId: string, optionIds: string[]) => void;
  resetJourney: () => void;
}

const emptyBirth: BirthDetails = {
  fullName: "",
  email: "",
  gender: "",
  dob: "",
  tob: "",
  tobIsApproximate: false,
  city: "",
  country: "India",
  maritalStatus: "",
  phone: "",
};

export const useJourneyStore = create<JourneyState>()(
  persist(
    (set) => ({
      locale: "en",
      birth: emptyBirth,
      selections: {},

      setLocale: (locale) => set({ locale }),

      setBirth: (patch) => set((state) => ({ birth: { ...state.birth, ...patch } })),

      resetBirth: () => set({ birth: emptyBirth }),

      toggleSelection: (questionId, optionId, max) =>
        set((state) => {
          const current = state.selections[questionId] ?? [];
          let next: string[];
          if (current.includes(optionId)) {
            next = current.filter((id) => id !== optionId);
          } else if (max && max === 1) {
            next = [optionId];
          } else if (max && current.length >= max) {
            return state; // hit cap
          } else {
            next = [...current, optionId];
          }
          return { selections: { ...state.selections, [questionId]: next } };
        }),

      setSelection: (questionId, optionIds) =>
        set((state) => ({
          selections: { ...state.selections, [questionId]: optionIds },
        })),

      resetJourney: () => set({ birth: emptyBirth, selections: {} }),
    }),
    {
      name: "astroverse-journey",
      storage: createJSONStorage(() => (typeof window !== "undefined" ? localStorage : (undefined as unknown as Storage))),
      partialize: (state) => ({
        locale: state.locale,
        birth: state.birth,
        selections: state.selections,
      }),
    },
  ),
);
