#!/usr/bin/env python3
"""
Clean questions.json:
  1. Strip leading emoji from option labels (label_en/hi/kn)
  2. Replace em dashes with commas in user-facing strings only
     (shloka_*, quote_*, question_*, label_*, purpose)
  3. NEVER touch prompt_addition strings — those go to the AI backend.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
QUESTIONS = ROOT / "src" / "data" / "questions.json"

USER_FACING_KEYS = {
    "shloka_en", "shloka_hi", "shloka_kn",
    "quote_en", "quote_hi", "quote_kn",
    "question_en", "question_hi", "question_kn",
    "label_en", "label_hi", "label_kn",
    "purpose",
}

# Match a leading emoji or symbol followed by space.
# Covers: pictographs (🌱), variation selectors (⚖️), zwj sequences (👨‍👩‍👧),
# regional indicators (🇮🇳), enclosed alphanumerics (1️⃣), misc symbols (☮)
EMOJI_PREFIX = re.compile(
    r"^[\s]*"
    r"(?:"
    # Standard emoji ranges (pictographs, dingbats, transport, etc.)
    r"[\U0001F300-\U0001F9FF\U0001FA00-\U0001FAFF\U00002600-\U000027BF\U00002B00-\U00002BFF]"
    # Variation selectors and ZWJ that may follow
    r"(?:[\U0000FE00-\U0000FE0F\U0000200D])*"
    # Trailing combining emoji parts
    r"(?:[\U0001F300-\U0001F9FF\U0001FA00-\U0001FAFF\U00002600-\U000027BF])*"
    r")+"
    r"\s+"
)


def strip_emoji_prefix(s: str) -> str:
    return EMOJI_PREFIX.sub("", s).lstrip()


def replace_em_dashes(s: str) -> str:
    """Replace em dashes with commas (most natural human substitute).
    En dashes used for ranges (e.g. '25–35') stay untouched."""
    # ' — ' → ', '
    s = re.sub(r"\s*—\s*", ", ", s)
    # collapse any double spaces / double commas that may result
    s = re.sub(r"\s{2,}", " ", s)
    s = re.sub(r",\s*,", ",", s)
    return s.strip()


def clean_string(s: str) -> str:
    return replace_em_dashes(strip_emoji_prefix(s))


def walk(obj, parent_key=""):
    if isinstance(obj, dict):
        return {k: walk(v, k) for k, v in obj.items()}
    if isinstance(obj, list):
        return [walk(v, parent_key) for v in obj]
    if isinstance(obj, str) and parent_key in USER_FACING_KEYS:
        return clean_string(obj)
    return obj


def main():
    data = json.loads(QUESTIONS.read_text())
    cleaned = walk(data)
    QUESTIONS.write_text(json.dumps(cleaned, ensure_ascii=False, indent=2) + "\n")
    print(f"✓ Cleaned {QUESTIONS}")


if __name__ == "__main__":
    main()
