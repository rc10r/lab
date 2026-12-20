"""Text helpers: the no-LLM fallback formatting, and word error rate."""

from __future__ import annotations

import re


def tidy(raw: str) -> str:
    """Make the model's ALL-CAPS, unpunctuated output presentable without an LLM."""
    words = raw.lower().split()
    if not words:
        return ""
    words = ["I" + w[1:] if re.fullmatch(r"i('(m|ll|ve|d))?", w) else w for w in words]
    text = " ".join(words)
    text = text[0].upper() + text[1:]
    return text if text[-1] in ".?!" else text + "."


def words(text: str) -> list[str]:
    return re.findall(r"[a-z0-9']+", text.lower())


def word_errors(reference: str, hypothesis: str) -> tuple[int, int]:
    """(edit distance in words, reference length)."""
    ref, hyp = words(reference), words(hypothesis)
    row = list(range(len(hyp) + 1))
    for i, r in enumerate(ref, 1):
        prev, row[0] = row[0], i
        for j, h in enumerate(hyp, 1):
            prev, row[j] = row[j], min(row[j] + 1, row[j - 1] + 1, prev + (r != h))
    return row[-1], len(ref)
