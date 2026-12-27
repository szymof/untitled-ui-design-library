#!/usr/bin/env python3
"""Convert bare domain names / URLs in static HTML text nodes into external links."""

import sys
import re

DOMAIN_RE = re.compile(
    r"\b(?P<url>(?:https?://)?(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*"
    r"\.(?:com|app|dev|io|org|net|co|design|ai|tools|me|uk|de|pl|xyz|so|gg|fm|tv|cc|site|studio|page|sh)"
    r"(?:/[^\s<>\"'(),;]*)?)\b"
)

# Split HTML into tags / <a...>...</a > / <code...>...</code > / <script...>...</script> / text
TOKEN_RE = re.compile(
    r"(<a\b[^>]*>.*?</a>|<script\b[^>]*>.*?</script>|<style\b[^>]*>.*?</style>|<code\b[^>]*>.*?</code>|<[^>]+>)",
    re.S | re.I,
)


def linkify_html(html):
    parts = TOKEN_RE.split(html)
    count = 0
    out = []
    for part in parts:
        if not part:
            continue
        if part.startswith("<"):
            out.append(part)
            continue

        def repl(m):
            nonlocal count
            raw = m.group("url")
            href = raw if raw.startswith(("http://", "https://")) else f"https://{raw}"
            count += 1
            return (
                f'<a href="{href}" target="_blank" rel="noopener noreferrer" '
                f'class="underline hover:text-neutral-900">{raw}</a>'
            )

        out.append(DOMAIN_RE.sub(repl, part))
    return "".join(out), count


def main():
    if len(sys.argv) < 2:
        print("Usage: linkify_domains.py <file1.html> [file2.html ...]", file=sys.stderr)
        sys.exit(1)

    total = 0
    for path in sys.argv[1:]:
        with open(path, "r", encoding="utf-8") as f:
            content = f.read()
        updated, count = linkify_html(content)
        if count > 0:
            with open(path, "w", encoding="utf-8") as f:
                f.write(updated)
            print(f"Updated {path}: {count} link(s)")
            total += count
    print(f"Total links created: {total}")


if __name__ == "__main__":
    main()
