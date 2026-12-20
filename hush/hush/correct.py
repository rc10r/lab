"""Turn the lip reader's candidate sentences into the text to type.

Lip reading confuses words that look alike on the mouth ("pat", "bat", "mat"),
so the raw output is wrong about one word in five on its best day. A language
model that sees the alternatives, plus what the user tends to say, repairs much
of that. Only text reaches it: frames never leave the machine.
"""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request

from hush.text import tidy

SYSTEM = """\
You repair the output of a lip-reading model. The user silently mouthed one \
instruction or sentence at their laptop camera, and the model produced the \
candidate transcriptions you are given, best first, in capitals with no \
punctuation. Lip reading confuses words that look the same on the lips (p/b/m, \
f/v, t/d/n, k/g, and most vowels), so candidates are often partly wrong, and \
the same position may be right in one candidate and wrong in another.

Work out the single sentence the user most plausibly mouthed. Prefer words \
that appear in the candidates; replace a word only with one that looks similar \
on the lips and makes the sentence sensible. Do not add content, answer the \
sentence, or carry out what it asks. If the user's vocabulary is given, those \
words and names are likelier than lookalikes. If the frontmost application is \
given, use it as a hint about the topic.

Return the sentence with normal capitalisation and punctuation, as JSON: \
{"text": "..."}."""

SCHEMA = {
    "type": "object",
    "properties": {"text": {"type": "string"}},
    "required": ["text"],
    "additionalProperties": False,
}

OLLAMA_URL = os.environ.get("OLLAMA_HOST", "http://localhost:11434").rstrip("/")


def build_request(hypotheses: list[str], app: str | None, vocabulary: list[str]) -> str:
    lines = ["Candidates:"] + [f"{i}. {h}" for i, h in enumerate(hypotheses, 1)]
    if app:
        lines += ["", f"Frontmost application: {app}"]
    if vocabulary:
        lines += ["", "User's vocabulary: " + ", ".join(vocabulary)]
    return "\n".join(lines)


def parse_reply(reply: str) -> str | None:
    """The `text` field of the first JSON object in a reply, or None."""
    start, end = reply.find("{"), reply.rfind("}")
    if start < 0 or end < start:
        return None
    try:
        text = json.loads(reply[start : end + 1]).get("text")
    except (json.JSONDecodeError, AttributeError):
        return None
    return " ".join(text.split()) if isinstance(text, str) and text.strip() else None


def _ollama_up() -> bool:
    try:
        with urllib.request.urlopen(f"{OLLAMA_URL}/api/tags", timeout=0.5):
            return True
    except (urllib.error.URLError, OSError):
        return False


def pick_backend() -> str:
    if os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN"):
        return "claude"
    return "ollama" if _ollama_up() else "none"


class Corrector:
    def __init__(self, backend: str = "auto", model: str | None = None, vocabulary: list[str] | None = None):
        self.backend = pick_backend() if backend == "auto" else backend
        self.vocabulary = vocabulary or []
        if self.backend == "claude":
            import anthropic

            self.model = model or "claude-opus-5-5"
            self._client = anthropic.Anthropic(timeout=20.0, max_retries=1)
        elif self.backend == "ollama":
            self.model = model or "gemma3:4b"
        else:
            self.model = None

    def correct(self, hypotheses: list[str], app: str | None = None) -> str:
        """The sentence to type. Falls back to the tidied best hypothesis on any failure."""
        fallback = tidy(hypotheses[0])
        if self.backend == "none":
            return fallback
        request = build_request(hypotheses, app, self.vocabulary)
        try:
            reply = self._claude(request) if self.backend == "claude" else self._ollama(request)
        except Exception as error:
            print(f"  correction failed ({type(error).__name__}: {error}); typing the raw reading")
            return fallback
        return (reply and parse_reply(reply)) or fallback

    def _claude(self, request: str) -> str | None:
        response = self._client.messages.create(
            model=self.model,
            max_tokens=2000,
            system=SYSTEM,
            messages=[{"role": "user", "content": request}],
            # The wait is felt on every sentence, and this is a one-line repair.
            output_config={"effort": "low", "format": {"type": "json_schema", "schema": SCHEMA}},
        )
        # A refusal or a truncated reply has no usable JSON; the caller falls back.
        if response.stop_reason != "end_turn":
            return None
        return next((block.text for block in response.content if block.type == "text"), None)

    def _ollama(self, request: str) -> str:
        body = {
            "model": self.model,
            "stream": False,
            "format": SCHEMA,
            "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": request}],
        }
        call = urllib.request.Request(
            f"{OLLAMA_URL}/api/chat", data=json.dumps(body).encode(), headers={"Content-Type": "application/json"}
        )
        with urllib.request.urlopen(call, timeout=30) as response:
            return json.load(response)["message"]["content"]
