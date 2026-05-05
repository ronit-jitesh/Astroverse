/**
 * Prompt Builder — BACKEND module
 *
 * Takes a user's question selections and produces the PATH_ANALYSIS_BLOCK
 * that gets appended to AGENT_4_BASE_SYSTEM in the Python pipeline.
 *
 * IMPORTANT: prompt_addition strings are NEVER displayed in the UI.
 * They exist only inside the question bank JSON and only flow to the AI.
 */

import { questionBank, type Question, type QuestionOption } from "./questions";

export interface BirthDetailsPayload {
  fullName: string;
  gender: "male" | "female" | "other" | "";
  dob: string;
  tob: string;
  tobIsApproximate: boolean;
  city: string;
  country: string;
  maritalStatus: string;
}

export interface AssembledPrompt {
  /** The complete PATH_ANALYSIS_BLOCK, ready to append to AGENT_4_BASE_SYSTEM */
  pathAnalysisBlock: string;
  /** Pretty preamble with birth details — used inside the same block */
  birthPreamble: string;
  /** Selected (questionId, optionId) tuples for storage / debugging */
  selectedOptions: Array<{ questionId: string; optionId: string; theme: string }>;
}

/**
 * Build the complete PATH_ANALYSIS_BLOCK string from user selections.
 *
 * @param selections  Map of question_id -> array of selected option_ids
 * @param birth       The user's birth details
 */
export function buildPathAnalysisBlock(
  selections: Record<string, string[]>,
  birth: BirthDetailsPayload,
): AssembledPrompt {
  const selectedOptions: Array<{ questionId: string; optionId: string; theme: string }> = [];
  const optionBlocks: string[] = [];

  for (const question of questionBank.questions) {
    const selectedIds = selections[question.id] ?? [];
    if (selectedIds.length === 0) continue;

    for (const optionId of selectedIds) {
      const option = question.options.find((o: QuestionOption) => o.id === optionId);
      if (!option) continue;
      selectedOptions.push({
        questionId: question.id,
        optionId: option.id,
        theme: question.theme,
      });
      optionBlocks.push(formatOptionBlock(question, option));
    }
  }

  const birthPreamble = formatBirthPreamble(birth);
  const concatenated = optionBlocks.join("\n\n");

  const pathAnalysisBlock = [
    "",
    "═══════════════════════════════════════",
    "PATH ANALYSIS BLOCK — PERSONALIZED FOCUS",
    "═══════════════════════════════════════",
    birthPreamble,
    "",
    "The following are the specific life paths this person has indicated they are navigating. For each block below, go DEEPER than the standard section. These areas must receive expanded, specific, personal analysis. Do not just address them in passing — give each block at least a full subsection.",
    "",
    concatenated,
    "",
    "═══════════════════════════════════════",
    "CLOSING SYNTHESIS — REQUIRED",
    "═══════════════════════════════════════",
    questionBank.prompt_assembly_logic.closing_instruction,
    "",
  ].join("\n");

  return { pathAnalysisBlock, birthPreamble, selectedOptions };
}

function formatOptionBlock(q: Question, option: QuestionOption): string {
  return [
    `── [${q.id}] ${q.theme} ──────────────────────────────`,
    option.prompt_addition,
  ].join("\n");
}

function formatBirthPreamble(birth: BirthDetailsPayload): string {
  const genderText =
    birth.gender === "male"
      ? "Male"
      : birth.gender === "female"
        ? "Female"
        : birth.gender === "other"
          ? "Non-binary / Prefer not to say"
          : "Unspecified";

  const tobNote = birth.tobIsApproximate
    ? `${birth.tob} (APPROXIMATE — birth time was rounded to nearest period; treat dasha sub-periods with appropriate caution)`
    : birth.tob;

  return [
    `Native: ${birth.fullName}`,
    `Gender: ${genderText} (use appropriate pronouns and culturally-aware framing)`,
    `Born: ${birth.dob} at ${tobNote}`,
    `Place: ${birth.city}, ${birth.country}`,
    `Marital Status: ${birth.maritalStatus || "Not specified"}`,
  ].join("\n");
}

/**
 * Validates a complete journey before sending to the report pipeline.
 * Returns an array of human-readable issues. Empty array = ready to send.
 */
export function validateJourney(
  selections: Record<string, string[]>,
  birth: BirthDetailsPayload,
): string[] {
  const issues: string[] = [];
  if (!birth.fullName.trim()) issues.push("Full name is required");
  if (!birth.gender) issues.push("Gender is required");
  if (!birth.dob) issues.push("Date of birth is required");
  if (!birth.tob) issues.push("Time of birth is required");
  if (!birth.city.trim()) issues.push("City of birth is required");
  if (!birth.maritalStatus) issues.push("Marital status is required");
  // Q1 (life stage) and Q2 (priority) are required minimums
  if (!selections.Q1 || selections.Q1.length === 0) issues.push("Life stage (Q1) is required");
  if (!selections.Q2 || selections.Q2.length === 0) issues.push("Primary focus (Q2) is required");
  return issues;
}

/**
 * Returns the full payload sent to the FastAPI backend that wraps astro_ai_en.py.
 */
export function buildBackendPayload(
  selections: Record<string, string[]>,
  birth: BirthDetailsPayload,
) {
  const assembled = buildPathAnalysisBlock(selections, birth);
  return {
    birth_details: {
      full_name: birth.fullName,
      gender: birth.gender,
      dob: birth.dob,
      tob: birth.tob,
      tob_is_approximate: birth.tobIsApproximate,
      city: birth.city,
      country: birth.country,
      marital_status: birth.maritalStatus,
    },
    selections,
    selected_options_meta: assembled.selectedOptions,
    path_analysis_block: assembled.pathAnalysisBlock,
  };
}
