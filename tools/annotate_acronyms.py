#!/usr/bin/env python3
"""
annotate_acronyms.py — Adds inline expansions beside acronyms in data/*.html.

Reads data/acronyms.json (the single source of truth) and, for every domain
file, appends a small parenthetical beside the *first* use of each acronym
within each topic:

    ACL <span class="acro-exp">(Access Control List)</span>

Rules that keep the result readable and safe:
  * First occurrence per topic only — repeat uses stay clean.
  * Never inside <pre>, <code>, <kbd>, <script>, <style> or SVG, so command
    output and code samples are untouched.
  * Never inside badges, chips, chevrons or icons, where there is no room.
  * Skipped when the expansion already appears within ~250 characters, so
    tables that already spell the term out are not annotated twice.
  * Case-sensitive whole-token matching, with an optional plural "s".
  * Idempotent: existing .acro-exp spans are stripped before re-annotating, so
    the script can be re-run after every content change.

Usage:
    python3 tools/annotate_acronyms.py [--check] && python3 build.py

    --check  Report what would change and exit non-zero if anything would,
             without writing files.
"""

import bisect
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SRC = DATA / "acronyms.json"

# The dictionary domain is generated from the same JSON — annotating it would
# expand acronyms inside their own definitions.
EXCLUDE_FILES = {"acronym.html"}

# Elements whose text is literal (code, keystrokes, drawings) or has no room.
SKIP_TAGS = {
    "pre", "code", "kbd", "script", "style", "svg", "textarea", "title",
    "line", "circle", "text", "path", "rect", "option", "button",
}

# Elements whose class marks them as a chip, badge, icon or syntax token.
SKIP_CLASSES = {
    "topic-badge", "topic-chev", "topic-icon", "domain-icon", "domain-sub",
    "chevron", "ctag", "code-block", "code-label", "acro-exp",
    # A cross-reference quotes another card's title verbatim. Annotating inside
    # one rewrites the quoted title, so it stops matching the card it names and
    # the linter's xref check fails on markup that was correct when written.
    "xref",
    # syntax-highlighting tokens (normally inside <pre>, but not always)
    "kw", "str", "com", "fn", "var", "num", "tag", "type", "attr", "val",
    "prop", "sel", "oper",
}

EXP_SPAN_RE = re.compile(r'\s*<span class="acro-exp">\([^<]*?\)</span>')
TOKEN_RE = re.compile(r"<!--.*?-->|<[^>]+>", re.DOTALL)
TAG_RE = re.compile(r"</?\s*([a-zA-Z0-9]+)")
CLASS_RE = re.compile(r'class="([^"]*)"')
VOID_TAGS = {"br", "hr", "img", "input", "meta", "link", "source", "col", "path",
             "circle", "line", "rect", "use"}


def load_acronyms(domain):
    """Return {html-escaped acronym: expansion} for one domain file.

    An acronym with several meanings uses its `annotate` expansion; `byDomain`
    overrides that per file, and a null override drops the acronym from this
    domain entirely (used where a term is genuinely ambiguous in context).
    A `byDomain` entry wins over `noAnnotate`, so a term that is unsafe almost
    everywhere — POST, TIP — can still be expanded in the one domain that
    always means it literally.
    """
    entries = json.loads(SRC.read_text(encoding="utf-8"))["entries"]
    table = {}
    for e in entries:
        by_domain = e.get("byDomain") or {}
        if domain in by_domain:
            expansion = by_domain[domain]
            if not expansion:
                continue
        elif e.get("noAnnotate"):
            continue
        else:
            expansion = e.get("annotate") or e["m"][0]["e"]
        table[html.escape(e["a"], quote=False)] = html.escape(expansion, quote=False)
    return table


def load_alternates(domain):
    """{acronym: [the meanings this domain did *not* choose]}.

    An acronym with one meaning cannot be contradicted, so it is absent here.
    The annotator uses this to notice when the text has already disambiguated
    itself in favour of the other sense — see `annotate_text`.
    """
    entries = json.loads(SRC.read_text(encoding="utf-8"))["entries"]
    out = {}
    for e in entries:
        if len(e["m"]) < 2:
            continue
        by_domain = e.get("byDomain") or {}
        chosen = by_domain.get(domain) or e.get("annotate") or e["m"][0]["e"]
        others = [html.escape(m["e"], quote=False) for m in e["m"] if m["e"] != chosen]
        if others:
            out[html.escape(e["a"], quote=False)] = others
    return out


def build_pattern(terms):
    """Longest-first alternation so ATT&CK wins over AT, IPsec over IP, etc."""
    ordered = sorted(terms, key=len, reverse=True)
    alt = "|".join(re.escape(t) for t in ordered)
    # The trailing lookahead also rejects hyphen/slash compounds — SHA-256,
    # OS-native, DNS/NTP — where a bracket in the middle would read badly. Those
    # occurrences are simply passed over; a later plain mention still gets one.
    #
    # A dot inside a name is the same case, and for a long time it was not
    # treated as one. Three expansions sat in front of a dot: `NTDS.dit` and
    # `initrd.img`, file names a reader copies, and DAX's `VAR.S`, where the
    # bracket said *Value-Added Reseller* in the middle of a variance function.
    # A dot followed by a letter or digit is part of the name; a full stop ends a
    # sentence and is followed by a space or by nothing, so it still takes one.
    return re.compile(
        r"(?<![A-Za-z0-9_&/-])(" + alt + r")s?(?![A-Za-z0-9_])(?![-/.][A-Za-z0-9])"
    )


def strip_tags(fragment):
    return html.unescape(TOKEN_RE.sub(" ", fragment))


# How much text counts as "right next to", each side of the match. Measured in
# *stripped text*, deliberately: the question is what a reader can see from
# here, and counting raw HTML answers a different one. It used to slice
# source[start-250:end+250] and strip afterwards, so the window shrank wherever
# markup was dense and grew wherever it was sparse. Removing
# `style="color: var(--purple)"` from three neighbouring cells was enough to pull
# "Ticket Granting Service" into range of a `TGT` and delete its expansion — a
# styling commit silently changing what the page explains.
#
# **180, because that is what the old rule was really doing.** Measured over
# 9,328 matches, the raw 250-character slice stripped to a median of 182 text
# characters — p10 126, p90 225 — so the reach was right and only the *unit* was
# wrong. Picking 250 text characters instead would have widened it by 39% and
# skipped 333 expansions, which is a different decision wearing this one's
# clothes. At 180 the reach is held and 194 decisions change: the ones where
# markup density, not distance, had been deciding.
WINDOW = 180
# Enough raw HTML to be sure of finding WINDOW characters of text inside it,
# even where markup is at its densest. Slicing generously and trimming after is
# cheaper than walking the document, and cannot under-read.
RAW_WINDOW = 4000

# The window also stops at the edges of the topic the acronym sits in. A reader
# opens one topic at a time, so text in the topic above is text they have not
# seen. Without the edge, a card about race conditions ending "...one request
# never races itself" supplied the word "request", the next topic's own title
# supplied "Server-Side", and SSRF lost its expansion in the title of the topic
# about SSRF: two of three words from the title, the third from a neighbor.
TOPIC_START_RE = re.compile(r'<div class="topic"[\s>]')


def topic_starts(source):
    """Offsets where each topic opens, for clipping a window to its own topic."""
    return [m.start() for m in TOPIC_START_RE.finditer(source)]


def topic_edges(starts, index):
    """(floor, ceiling) of the topic containing `index`; text outside it is unseen."""
    k = bisect.bisect_right(starts, index)
    return (starts[k - 1] if k else 0), (starts[k] if k < len(starts) else None)


def already_expanded(source, start, end, expansion, floor=0, ceiling=None):
    """True when the expansion is already spelled out right next to the match,
    inside the same topic: `floor` and `ceiling` are its edges."""
    hi = end + RAW_WINDOW if ceiling is None else min(ceiling, end + RAW_WINDOW)
    before = strip_tags(source[max(floor, start - RAW_WINDOW):start])[-WINDOW:]
    after = strip_tags(source[end:hi])[:WINDOW]
    window = (before + strip_tags(source[start:end]) + after).lower()
    words = [w for w in re.findall(r"[a-z0-9]+", expansion.lower()) if len(w) > 3]
    if not words:
        words = re.findall(r"[a-z0-9]+", expansion.lower())
    return bool(words) and all(w in window for w in words[:3])


def inside_parentheses(text, index):
    """True when this position sits inside an unclosed '(' in the same run.

    Annotating there would nest brackets — "RADIUS (UDP (User Datagram
    Protocol) 1812)" — so those occurrences are left for the next mention.
    """
    depth = 0
    for ch in text[:index]:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth = max(0, depth - 1)
    return depth > 0


def annotate(source, terms, pattern, alternates=None):
    """Walk the file, annotating the first use of each acronym in each topic."""
    out = []
    pos = 0
    # Stack of open elements: (tag, classes, is_topic). `seen` is saved and
    # restored around each .topic so counting restarts per topic.
    stack = []
    skip_depth = 0
    seen = set()
    seen_stack = []
    added = 0
    starts = topic_starts(source)

    for tag_match in TOKEN_RE.finditer(source):
        text = source[pos:tag_match.start()]
        if text:
            if skip_depth == 0:
                new_text, n = annotate_text(text, terms, pattern, seen, source, pos, alternates, starts)
                out.append(new_text)
                added += n
            else:
                out.append(text)
        out.append(tag_match.group(0))
        pos = tag_match.end()

        token = tag_match.group(0)
        if token.startswith("<!--"):
            continue
        name_match = TAG_RE.match(token)
        if not name_match:
            continue
        name = name_match.group(1).lower()
        closing = token.startswith("</")
        self_closing = token.rstrip().endswith("/>") or name in VOID_TAGS

        if closing:
            for i in range(len(stack) - 1, -1, -1):
                if stack[i][0] == name:
                    for tag, skipped, is_topic in stack[i:][::-1]:
                        if skipped:
                            skip_depth -= 1
                        if is_topic and seen_stack:
                            seen = seen_stack.pop()
                    del stack[i:]
                    break
        elif not self_closing:
            classes = set()
            class_match = CLASS_RE.search(token)
            if class_match:
                classes = set(class_match.group(1).split())
            skipped = name in SKIP_TAGS or bool(classes & SKIP_CLASSES)
            is_topic = "topic" in classes
            if skipped:
                skip_depth += 1
            if is_topic:
                seen_stack.append(seen)
                seen = set()
            stack.append((name, skipped, is_topic))

    tail = source[pos:]
    if tail:
        if skip_depth == 0:
            new_text, n = annotate_text(tail, terms, pattern, seen, source, pos, alternates, starts)
            out.append(new_text)
            added += n
        else:
            out.append(tail)

    return "".join(out), added


def annotate_text(text, terms, pattern, seen, source, offset, alternates=None, starts=()):
    """Annotate one run of plain text (already known to be outside any tag)."""
    added = 0
    pieces = []
    last = 0
    for m in pattern.finditer(text):
        term = m.group(1)
        if term in seen:
            continue
        expansion = terms[term]
        abs_start = offset + m.start()
        abs_end = offset + m.end()
        floor, ceiling = topic_edges(starts, abs_start)
        if already_expanded(source, abs_start, abs_end, expansion, floor, ceiling):
            seen.add(term)
            continue
        # The text has already disambiguated itself, the other way. When a
        # *different* listed meaning of the same acronym is spelled out beside
        # the match and this domain's choice is not, inserting this domain's
        # choice can only produce a contradiction on one line — the shape that
        # put "ANN (Approximate Nearest Neighbour)" in a glossary row whose next
        # cell reads "Artificial Neural Network". Not added to `seen`: a later
        # use in the same topic may well be this domain's sense.
        if alternates and any(
            already_expanded(source, abs_start, abs_end, other, floor, ceiling)
            for other in alternates.get(term, ())
        ):
            continue
        if inside_parentheses(text, m.start()):
            continue
        pieces.append(text[last:m.end()])
        pieces.append(f' <span class="acro-exp">({expansion})</span>')
        last = m.end()
        seen.add(term)
        added += 1
    pieces.append(text[last:])
    return "".join(pieces), added


# The property the WINDOW comment above is really asserting: the decision must
# depend on the text a reader sees, not on how much markup happens to surround
# it. Each fixture is the same prose twice — once plain, once with the sort of
# attributes a styling pass adds and removes — and the two must agree.
_WORDS = "and the service that hands it out is documented just below in the table"
_CELLS = " ".join(f'<td style="color: var(--cyan)" class="c-cyan">{w}</td>'
                  for w in _WORDS.split())

DENSITY_FIXTURES = [
    # 71 characters of text, wrapped in 110 bytes of markup and then in 895 —
    # the density of a real reference table. The raw-byte window answers True
    # and False to the identical prose; this is the bug, reduced.
    ("the same prose reads the same through dense markup",
     f"<p>The TGT {_WORDS} Ticket Granting Ticket.</p>",
     f'<p><span class="c-amber">The</span> TGT <table class="ref-table"><tr>{_CELLS}'
     f"</tr></table> Ticket Granting Ticket.</p>"),
    ("expansion far away is not seen, however sparse the markup",
     "<p>The TGT is here.</p><p>" + ("filler words to push it away. " * 12)
     + "Ticket Granting Ticket.</p>",
     '<p style="color: var(--cyan)">The TGT is here.</p><p class="x">'
     + ("filler words to push it away. " * 12) + "Ticket Granting Ticket.</p>"),
]


# The other-meaning guard, reduced to the row that produced it. Each case is
# (name, html, expected annotations) with ANN chosen as the vector-search sense.
ALTERNATE_FIXTURES = [
    ("a row that spells out the other meaning is left alone",
     "<p><td>ANN</td><td>Artificial Neural Network</td></p>", 0),
    ("the domain's own sense is still annotated",
     "<p>ANN indexes trade exactness for speed.</p>", 1),
    ("its own expansion nearby still suppresses it, as before",
     "<p>ANN — Approximate Nearest Neighbour search.</p>", 0),
    ("an acronym with one meaning is unaffected by the guard",
     "<p><td>TGT</td><td>Something Else Entirely</td></p>", 1),
]


# The topic edge, reduced. The expansion's words sit at the end of the topic
# above; the acronym opens the next. Each case is (name, html, expected).
EDGE_FIXTURES = [
    ("the topic above cannot suppress an expansion in this one",
     '<div class="topic"><p>A Ticket Granting Ticket is issued.</p></div>'
     '<div class="topic"><p>The TGT lives ten hours.</p></div>', 1),
    ("inside one topic, the spelled-out expansion still suppresses it",
     '<div class="topic"><p>A Ticket Granting Ticket is issued.</p>'
     '<p>The TGT lives ten hours.</p></div>', 0),
    ("nor can the topic below",
     '<div class="topic"><p>The TGT lives ten hours.</p></div>'
     '<div class="topic"><p>A Ticket Granting Ticket is issued.</p></div>', 1),
]

# A dotted name is one name. Each case is (name, html, expected annotations).
DOTTED_FIXTURES = [
    ("a dot inside a name is passed over, as a hyphen is",
     '<div class="topic"><p>Copy the TGT.dat file.</p></div>', 0),
    ("a full stop still takes the expansion",
     '<div class="topic"><p>The service issues a TGT. It lives ten hours.</p></div>', 1),
    ("and so does the end of the text",
     '<div class="topic"><p>The service issues a TGT.</p></div>', 1),
    ("the dotted name is passed over, and a later plain mention gets it",
     '<div class="topic"><p>Copy TGT.dat, which holds a TGT.</p></div>', 1),
]


def self_test():
    """The window must not move when only the markup around it does."""
    failures = 0
    terms = {"ANN": "Approximate Nearest Neighbour", "TGT": "Ticket Granting Ticket"}
    alternates = {"ANN": ["Artificial Neural Network"]}
    pattern = build_pattern(terms)
    for name, html_in, want in ALTERNATE_FIXTURES:
        _, got = annotate(html_in, terms, pattern, alternates)
        ok = got == want
        failures += not ok
        print(f"  {'ok  ' if ok else 'FAIL'} {name}  (added={got}, expected={want})")
    for name, html_in, want in EDGE_FIXTURES + DOTTED_FIXTURES:
        _, got = annotate(html_in, terms, pattern, alternates)
        ok = got == want
        failures += not ok
        print(f"  {'ok  ' if ok else 'FAIL'} {name}  (added={got}, expected={want})")
    for name, plain, dense in DENSITY_FIXTURES:
        got = []
        for src in (plain, dense):
            i = src.index("TGT")
            got.append(already_expanded(src, i, i + 3, "Ticket Granting Ticket"))
        ok = got[0] == got[1]
        failures += not ok
        print(f"  {'ok  ' if ok else 'FAIL'} {name}  (plain={got[0]}, dense={got[1]})")
    total = (len(DENSITY_FIXTURES) + len(ALTERNATE_FIXTURES) + len(EDGE_FIXTURES)
             + len(DOTTED_FIXTURES))
    print(f"\nself-test: {total} fixtures, {failures} failure(s).")
    return 1 if failures else 0


def main():
    if "--self-test" in sys.argv:
        return self_test()
    check_only = "--check" in sys.argv

    total = 0
    changed = []
    for path in sorted(DATA.glob("*.html")):
        if path.name in EXCLUDE_FILES:
            continue
        # `script.03-python.html` is still the `script` domain, so a byDomain
        # override has to resolve from the filename prefix, not the stem.
        domain_key = path.name.split(".", 1)[0]
        terms = load_acronyms(domain_key)
        alternates = load_alternates(domain_key)
        pattern = build_pattern(terms)
        original = path.read_text(encoding="utf-8")
        cleaned = EXP_SPAN_RE.sub("", original)
        result, added = annotate(cleaned, terms, pattern, alternates)
        total += added
        print(f"  {path.name:<16} {added:>5} expansions added")
        if result != original:
            changed.append(path.name)
            if not check_only:
                path.write_text(result, encoding="utf-8")

    print(f"\n{total} inline expansions across {len(changed)} file(s).")
    if check_only and changed:
        print("Out of date: " + ", ".join(changed), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
