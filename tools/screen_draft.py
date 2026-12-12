#!/usr/bin/env python3
"""
screen_draft.py — the census queries a draft topic could move, read before the splice.

A new topic changes every search whose words it holds. Most of those changes are
the point. The ones worth catching before the splice are the queries already at
the edge: a query near the 60-card line that the topic would push over it, a
query recorded as wide whose note states a count the topic would make stale, and
a query recorded as a deliberate zero that a topic holding all its words would
answer by chance.

The census after the build finds all of them, and it stays the test. But it runs
on a page already built with the topic spliced in, and what it finds then is
fixed by editing a spliced topic and building again. Three waves did this screen
by eye before the splice, reading the draft for the words of every such query.
The hundred-and-seventy-eighth skipped it and nothing noticed, because a step done
by eye leaves no trace when it is not done. The hundred-and-seventy-ninth wrote
the reading down as a script, and writing this version found the first one's rule
looser than the search's: it matched any word of four letters inside a longer
one, where the search matches a four-letter word whole and only its plural inside
another. *Port* is not in *report*; *ports* is in *reports*. So this file takes
the search's rules from `script.js` rather than restating them from memory.

## What it reads as the search reads

* The draft's visible text: comments, acronym expansions and tags removed, case
  and diacritics folded, and a separator between two letters or digits dropped,
  so `Date/Time` is *datetime* and `VAR.S` is *vars* — `foldCase` and
  `foldSeparators`.
* A query's content words: two characters or more, less the page's own stop
  list, `WIDE_STOP`.
* Each word with the alternates of the all-your-words stage, where the queries at
  the edge are answered: the crude singular or plural `plurals()` offers, and the
  word joined to the word before it and to the word after, so *date time* finds
  *Date/Time*. A form longer than `SHORT_TERM` letters is matched inside another
  word, a shorter one only whole.

## What it is not

The search. It does not run the stages, the relaxation or the ceilings; it does
not read the acronym, number or dialect forms the search also accepts; and it
asks only whether every word is somewhere in the draft. So it can miss, and it
over-flags far more often than it misses, which is the direction a screen should
be wrong in: on the hundred-and-seventy-eighth wave's topic the first version
flagged seven queries, four of which that topic had grown and three it had not.
The census after the build is still the test.

## What it cannot see, and the screen that can

A query that moves without its words in the draft. The hundred-and-eightieth
wave's draft held neither *blast radius incident graph* nor *azure firewall
premium idps*, and the first build moved them from 11 cards to 56 and from 1 to
10: the relaxation drops a query's commonest word by how many topics hold it,
and the draft was one more topic holding *graph* and *premium*. This file asks
whether the draft holds a query; that is a question of counts.

`query_probe.mjs --draft DOMAIN draft.html` answers it without restating a rule:
it runs the page's own search on every census query, puts the draft into the
built page as the build would, runs every query again, and lists every query
that moved, card by card. Run this file first, because it is fast and names the
word; run that one second, because it is the search.

Usage:
    node tools/query_probe.mjs > census-before.txt      # before the splice
    python3 tools/screen_draft.py census-before.txt draft.html
    node tools/query_probe.mjs --draft cloud draft.html  # every query, on the page
    python3 tools/screen_draft.py --self-test
"""

import html
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / "script.js"

# The queries a topic could move for the worse, by the census's own marks: `ok`
# and `MISS` near the line; `wide` and `WIDE` whatever their count, because the
# count is what a note states; `kept` at zero, a recorded zero.
NEAR_LINE = 50
CENSUS_LINE_RE = re.compile(
    r'^\s+(ok|MISS|ZERO|wide|WIDE|kept)\s+("(?:[^"\\]|\\.)*")\s+(\d+)\b')

RE_INTRAWORD = re.compile(r"(?<=[a-z0-9])[-.'’&/](?=[a-z0-9])")
RE_SIBILANT = re.compile(r"(?:x|z|ch|sh)$")
RE_Y_PLURAL = re.compile(r"[^aeiou]ies$")
RE_Y_SINGULAR = re.compile(r"[^aeiou]y$")


def page_rules(js):
    """SHORT_TERM and WIDE_STOP, read out of script.js.

    Comments inside the stop list are dropped before its strings are read: they
    quote words — *"Permission Denied" as Root* — that are not on the list.
    """
    short = re.search(r"const SHORT_TERM = (\d+);", js)
    block = re.search(r"const WIDE_STOP = new Set\(\((.*?)\)\.split\(\" \"\)\);", js, re.S)
    if not short or not block:
        raise SystemExit("screen_draft: SHORT_TERM or WIDE_STOP not found in script.js")
    code = re.sub(r"//[^\n]*", "", block.group(1))
    stop = set()
    for part in re.findall(r'"([^"]*)"', code):
        stop.update(w for w in part.split(" ") if w)
    return int(short.group(1)), stop


def fold_case(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.lower())
                   if not unicodedata.combining(c))


def fold_separators(s):
    return RE_INTRAWORD.sub("", s)


def plurals(term):
    """script.js's plurals(), line for line."""
    if RE_Y_PLURAL.search(term):
        return [term, term[:-3] + "y"]
    if term.endswith("es") and len(term) > 4:
        return [term, term[:-1], term[:-2]]
    if term.endswith("ss"):
        return [term, term + "es"]
    if term.endswith("s"):
        return [term] if len(term) <= 3 else [term, term[:-1]]
    if RE_Y_SINGULAR.search(term):
        return [term, term[:-1] + "ies"]
    return [term, term + "es" if RE_SIBILANT.search(term) else term + "s"]


def visible_text(draft):
    t = re.sub(r"<!--.*?-->", " ", draft, flags=re.S)
    t = re.sub(r'<span class="acro-exp">.*?</span>', " ", t, flags=re.S)
    t = re.sub(r'<span class="topic-read"[^>]*>.*?</span>', " ", t, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", t)
    return fold_separators(fold_case(html.unescape(t)))


def content_words(query, stop):
    out = []
    for w in query.split():
        folded = fold_separators(fold_case(w))
        if len(w) >= 2 and folded not in stop:
            out.append(folded)
    return out


def alternates(words, i, stop):
    """The forms word i may take, as allMatchers builds them in script.js."""
    alts = [a for j, a in enumerate(plurals(words[i])) if j == 0 or a not in stop]
    if i + 1 < len(words):
        alts.append(words[i] + words[i + 1])
    if i > 0:
        alts.append(words[i - 1] + words[i])
    return alts


def matches(form, text, short_term):
    if len(form) > short_term:
        return form in text
    return re.search(r"(?<![a-z0-9])" + re.escape(form) + r"(?![a-z0-9])", text) is not None


def holds(words, text, short_term, stop):
    """Every word of the query, in one of its forms, somewhere in the text."""
    return bool(words) and all(
        any(matches(a, text, short_term) for a in alternates(words, i, stop))
        for i in range(len(words)))


def candidates(census_lines):
    """(mark, count, query) for every census row a topic could move for the worse."""
    for line in census_lines:
        m = CENSUS_LINE_RE.match(line)
        if not m:
            continue
        mark, query, count = m.group(1), json.loads(m.group(2)), int(m.group(3))
        if (mark in ("ok", "MISS") and count >= NEAR_LINE) or mark in ("wide", "WIDE") \
                or (mark == "kept" and count == 0):
            yield mark, count, query


def screen(census_lines, draft, js):
    short_term, stop = page_rules(js)
    text = visible_text(draft)
    flagged = []
    for mark, count, query in candidates(census_lines):
        words = content_words(query, stop)
        if holds(words, text, short_term, stop):
            flagged.append((mark, count, query, words))
    return flagged


# ── self-test ────────────────────────────────────────────────────────────────
# Each rule the docstring claims, on a draft small enough to read, against the
# real script.js, so that a change to the page's rules is a change here too.
CENSUS = [
    '  ok    "copy activity vs dataflow"               10  cloud/a',
    '  ok    "job runs failed"                         50  cloud/b',
    '  wide  "date time group"                         62  wide by two, and inherent',
    '  kept  "terraform state locked"                   0  kind 3',
    '  kept  "printer offline"                          3  kind 2',
    '  MISS  "week to date"                            77  wanted cloud/c',
    '  ZERO  "calendarauto"                             0  nothing — investigate',
    '  WIDE  "how does dns work"                       84  a tenth of the site — investigate',
    '  ok    "port already in use"                     60  sec/d',
]

# (name, draft, query words, expected)
FIXTURES = [
    ("a word of four letters is matched whole: port is not in report",
     "<p>A report.</p>", ["port"], False),
    ("…but its plural, five letters, is matched inside another: ports is in reports",
     "<p>Two reports.</p>", ["port"], True),
    ("a word of five letters or more is matched inside another",
     "<p>Calculation Groups</p>", ["group"], True),
    ("a plural finds its singular",
     "<p>its own table</p>", ["owns"], True),
    ("a separator inside a word is folded, so date alone is not in Date/Time",
     "<p>a Date/Time column</p>", ["date"], False),
    ("…but date time, joined as the search joins it, is",
     "<p>a Date/Time column</p>", ["date", "time"], True),
    ("a dotted name matches its folded self",
     "<p>STDEV.S divides by n</p>", ["stdevs"], True),
    ("an acronym expansion is not read",
     '<p>VAR <span class="acro-exp">(Value-Added Reseller)</span></p>', ["reseller"], False),
    ("a comment is not read",
     "<p>text</p><!-- fact: a group of tables -->", ["group"], False),
    ("an entity is read as its character",
     "<p>Sales &amp; Returns</p>", ["returns"], True),
]


def self_test():
    js = SCRIPT.read_text(encoding="utf-8")
    short_term, stop = page_rules(js)
    failures = 0
    count = 0

    def check(name, ok):
        nonlocal failures, count
        count += 1
        failures += not ok
        print(f"  {'ok  ' if ok else 'FAIL'} {name}")

    check(f"SHORT_TERM is read from script.js ({short_term})", short_term >= 3)
    check("the stop list is read, and the words its comments quote are not",
          {"the", "how", "does", "vs"} <= stop
          and not {"permission", "Permission", "denied"} & stop)
    for name, draft, words, want in FIXTURES:
        check(name, holds(words, visible_text(draft), short_term, stop) is want)
    check("a query's content words are folded and lose the page's stop words",
          content_words("how does STDEV.S work", stop) == ["stdevs", "work"])
    picked = [q for _, _, q in candidates(CENSUS)]
    check("the edge is picked: near the line, wide, a recorded zero, a miss near the line",
          picked == ["job runs failed", "date time group", "terraform state locked",
                     "week to date", "how does dns work", "port already in use"])
    draft = "<p>Reports in use: the Date/Time column and Calculation Groups, already.</p>"
    got = [q for _, _, q, _ in screen(CENSUS, draft, js)]
    check("a draft holding every word of a query flags it, and only those",
          got == ["date time group", "port already in use"])
    print(f"\nscreen_draft self-test: {count} checks, {failures} failure(s).")
    return 1 if failures else 0


def main(argv):
    if "--self-test" in argv:
        return self_test()
    if len(argv) != 3:
        print("usage: screen_draft.py CENSUS_OUTPUT DRAFT_HTML | --self-test")
        return 2
    census = Path(argv[1]).read_text(encoding="utf-8").splitlines()
    draft = Path(argv[2]).read_text(encoding="utf-8")
    flagged = screen(census, draft, SCRIPT.read_text(encoding="utf-8"))
    for mark, count, query, words in flagged:
        print(f"  {mark:4}  {count:4}  {json.dumps(query)}  — {', '.join(words)}")
    print(f"\n{len(flagged)} quer(ies) with every word in the draft. Read each against the "
          f"draft before the splice; the census after the build is still the test.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
