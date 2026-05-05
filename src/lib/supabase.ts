"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  // Don't throw at import — let the page render. Submission will fail visibly.
  // eslint-disable-next-line no-console
  console.warn("[supabase] missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
}

let _client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (_client) return _client;
  if (!url || !key) {
    throw new Error(
      "Supabase env vars missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }
  _client = createClient(url, key, {
    auth: { persistSession: false }, // we don't use Supabase auth in v1
  });
  return _client;
}

/* ---- Submissions API ---- */

export interface SubmissionInsert {
  full_name: string;
  email: string;
  phone: string | null;
  gender: "male" | "female" | "other";
  dob: string;
  tob: string;
  tob_is_approximate: boolean;
  city: string;
  country: string;
  marital_status: "single" | "in_relationship" | "married" | "divorced" | "widowed";
  locale: "en" | "hi";
  selections: Record<string, string[]>;
  selected_options_meta: Array<{ questionId: string; optionId: string; theme: string }>;
  path_analysis_block: string;
  user_agent?: string | null;
  referrer?: string | null;
}

/**
 * Generate a v4 UUID client-side. We use this because the anon role has
 * INSERT-only privileges (no SELECT) — so PostgREST can't return the
 * generated row. We provide our own ID and use it as the confirm reference.
 */
function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // Fallback for very old browsers
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export async function insertSubmission(
  payload: SubmissionInsert,
): Promise<{ id: string | null; error: string | null }> {
  try {
    const id = generateId();
    const supabase = getSupabase();
    // No .select() — anon role has INSERT-only grant in v1.
    const { error } = await supabase.from("submissions").insert({ id, ...payload });
    if (error) return { id: null, error: error.message };
    return { id, error: null };
  } catch (e) {
    return { id: null, error: e instanceof Error ? e.message : String(e) };
  }
}
