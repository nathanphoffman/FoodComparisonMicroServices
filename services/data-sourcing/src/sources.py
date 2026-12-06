"""
sources.py — reads the citation list from sources.json and works out where each
source's downloaded text is saved. No network access happens here.
"""

import json
import re
from dataclasses import dataclass, field
from pathlib import Path

from .paths import OUTPUT_DIR, SOURCES_JSON, TEXT_ENCODING

# Matches any character that isn't allowed in a filename on Windows or macOS/Linux:
# / \ : * ? " < > |. They are stripped from titles before using them as filenames.
FORBIDDEN_CHARS = r'[/\\:*?"<>|]'


@dataclass
class Source:
    id: int
    url: str
    title: str
    notes: list[str] = field(default_factory=list)
    _status: str | None = None


def load_sources() -> list[Source]:
    """Reads every source listed in sources.json."""
    raw: list[dict] = json.loads(SOURCES_JSON.read_text(encoding=TEXT_ENCODING))

    return [
        Source(
            id=entry["id"],
            url=entry["url"],
            title=entry["title"],
            notes=entry.get("notes") or [],
            _status=entry.get("_status"),
        )
        for entry in raw
    ]


def sanitize_title(title: str) -> str:
    # Drop characters that are not allowed in file names, then squeeze runs of whitespace into one space.
    cleaned = re.sub(FORBIDDEN_CHARS, "", title)

    # \s+ matches any run of spaces, tabs or newlines; each run becomes a single space.
    return re.sub(r"\s+", " ", cleaned).strip()


def output_path(source: Source) -> Path:
    return OUTPUT_DIR / f"{source.id} - {sanitize_title(source.title)}.txt"
