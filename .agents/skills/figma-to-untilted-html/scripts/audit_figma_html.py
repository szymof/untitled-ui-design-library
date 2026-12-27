#!/usr/bin/env python3
"""Audit a Figma-to-Code HTML file for HTML semantics, a11y, and Tailwind v4 issues."""

import sys
import re
from html.parser import HTMLParser
from collections import Counter, defaultdict

VOID_ELEMENTS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr"
}


class FigmaAuditParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.errors = []
        self.tag_counts = Counter()
        self.ids = Counter()
        self.imgs_without_alt = 0
        self.svgs_without_aria = 0
        self.issues = defaultdict(list)

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        self.tag_counts[tag] += 1
        d = dict(attrs)
        line, _ = self.getpos()

        if "id" in d:
            self.ids[d["id"]] += 1
        if tag == "img" and "alt" not in d:
            self.imgs_without_alt += 1
        if tag == "svg" and not any(k in d for k in ("aria-label", "aria-hidden", "role")):
            self.svgs_without_aria += 1

        if tag in ("button", "a") and tag in self.stack:
            self.errors.append(f"L{line}: Nested <{tag}>")
        if tag == "div" and "p" in self.stack:
            self.errors.append(f"L{line}: <div> inside <p>")

        cls_list = d.get("class", "").split()
        if cls_list:
            shadows = [c for c in cls_list if c == "shadow" or c.startswith("shadow-")]
            if len(shadows) > 1:
                self.issues["multiple_shadows_conflict"].append((line, " ".join(shadows)))

            for c in cls_list:
                if c.endswith("-") and not c.endswith("--"):
                    self.issues["incomplete_class"].append((line, c))
                elif re.match(r"^(w|h|min-w|max-w)-\[\d+(\.\d+)?px\]$", c):
                    self.issues["hardcoded_px_size"].append((line, c))
                elif re.match(r"^(left|top|right|bottom)-\[-?\d+(\.\d+)?px\]$", c):
                    self.issues["hardcoded_px_pos"].append((line, c))
                elif re.match(r"^rounded(-\w+)?-\[\d+(\.\d+)?px\]$", c):
                    self.issues["hardcoded_px_radius"].append((line, c))
                elif c.startswith("font-['"):
                    self.issues["hardcoded_font_family"].append((line, c))

            if "absolute" in cls_list:
                self.issues["absolute_positioning"].append((line, "absolute"))
            if "justify-start" in cls_list and not any(
                x in cls_list for x in ("flex", "inline-flex", "grid", "inline-grid")
            ):
                self.issues["justify_without_flex_grid"].append((line, "justify-start"))

        if tag not in VOID_ELEMENTS:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in VOID_ELEMENTS or not self.stack:
            return
        line, _ = self.getpos()
        if self.stack[-1] == tag:
            self.stack.pop()
        elif tag in self.stack:
            while self.stack and self.stack[-1] != tag:
                self.errors.append(f"L{line}: Unclosed <{self.stack.pop()}>")
            if self.stack:
                self.stack.pop()
        else:
            self.errors.append(f"L{line}: Mismatched </{tag}>")


def main():
    if len(sys.argv) < 2:
        print("Usage: audit_figma_html.py <file.html>", file=sys.stderr)
        sys.exit(1)

    path = sys.argv[1]
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    p = FigmaAuditParser()
    p.feed(content)
    p.close()

    dup_ids = {k: v for k, v in p.ids.items() if v > 1}
    print(f"File: {path} ({len(content)} bytes, {content.count(chr(10)) + 1} lines)")
    print(f"Tags: {dict(p.tag_counts)}")
    print(f"HTML errors: {len(p.errors)} {p.errors[:5]}")
    print(f"Duplicate IDs: {len(dup_ids)}, Imgs without alt: {p.imgs_without_alt}, SVGs without aria: {p.svgs_without_aria}")
    print("Tailwind issues:")
    for k, v in sorted(p.issues.items()):
        print(f"  - {k}: {len(v)} (e.g. {v[:3]})")


if __name__ == "__main__":
    main()
