#!/usr/bin/env python3
"""
rename_census.py — old names the registry does not hold, counted on the site.

check_renames.py guards the names in data/renames.json and no others, so a name
nobody registered can go stale with every gate green. This is the other half of
plan.md §6's V6: a list of candidate old names, tools/rename_candidates.json,
each with the name that replaced it or null for a product that retired, matched
with the guard's own rule. It reads prose only, skips the same allowed phrases,
and excuses a mention that is historical or beside its current name, so a
mention it reports is one the guard would report if the name were registered.
Prose includes the expansion the dictionary writes after an acronym, as the
guard reads it: the two-hundred-and-sixtieth wave found 44 mentions there that
this census had never counted, 33 of them Google Cloud Platform beside GCP, and
19 of a name the guard holds.

The list is a census input, not a registry. It was written from memory, and its
current names are guesses until each is read at its owner's page. A hit is a
lead to read; a name moves into the registry, with its `checked` month, in the
commit of the card that records it. The fiftieth wave ran a census like this
over 330 names and never kept the list. This one keeps it, so the next pass can
run it again and read only what moved.

It differs from the guard in one way, for noise: a candidate is matched in its
own case unless it carries `"anycase": true`, so that Bard the product is read
and a bard is not. A candidate whose old name holds a registered one is
refused, because the guard already reads it.

Most mentions it reports are true sentences: Windows 7 in a sentence about
Windows 7, a retired product named as retired a paragraph away from the word.
A candidate whose mentions were read and found right carries `read`, the month
and the number of unexplained mentions there were then. While that number holds
the candidate is not listed again, and the summary counts it apart; when it
moves, the candidate is listed with both numbers, because something was added
or removed since, and only the difference needs reading.

It never fails: a census reports.

Usage:
  python3 tools/rename_census.py              # unexplained mentions not yet read, by group
  python3 tools/rename_census.py --all        # with the candidates read and unchanged
  python3 tools/rename_census.py --counts     # every candidate the site names
  python3 tools/rename_census.py --summary    # one line
  python3 tools/rename_census.py --group AWS
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
CANDIDATES = ROOT / "tools" / "rename_candidates.json"
sys.path.insert(0, str(ROOT / "tools"))
from check_renames import EXPANSION_RE, findings_in, flatten, in_expansions, pattern_for, prose  # noqa: E402
from lint_content import topic_blocks, topic_label  # noqa: E402


def load():
    """(candidate, guard entry) pairs, and the old names refused."""
    candidates = json.loads(CANDIDATES.read_text(encoding="utf-8"))["candidates"]
    registry = json.loads((DATA / "renames.json").read_text(encoding="utf-8"))["renames"]
    kept, refused = [], []
    for c in candidates:
        if any(re.search(pattern_for(r), c["old"], re.I) for r in registry):
            refused.append(c["old"])
            continue
        entry = {"old": c["old"], "new": c.get("new"), "allow": c.get("allow", []),
                 "inflect": c.get("inflect", False)}
        kept.append((c, entry))
    return kept, refused


def pages():
    """(domain, source, prose, prose with its expansions) for each data file the
    guard reads, the two readings `check_renames.read` takes."""
    for path in sorted(DATA.glob("*.html")):
        if path.stem == "acronym":
            continue
        source = path.read_text(encoding="utf-8")
        yield path.stem, source, prose(source), prose(source, expansions=True)


def topic_at(blocks, line):
    """The name of the topic a source line sits in."""
    name = "(before the first topic)"
    for start, label in blocks:
        if start > line:
            break
        name = label
    return name


def census(only_group=None):
    kept, refused = load()
    rows = []  # (candidate, mentions, [(domain, line, topic, snippet)])
    texts = []
    for d, s, p, k in pages():
        flat_k = flatten(k)
        texts.append((d, s, p, flatten(p), k, flat_k,
                      [m.span() for m in EXPANSION_RE.finditer(flat_k)]))
    blocks = {d: [(n, topic_label(b)[0]) for n, b in topic_blocks(s)] for d, s, *_ in texts}
    for c, entry in kept:
        if only_group and c["group"] != only_group:
            continue
        flags = re.I if c.get("anycase") else 0
        pattern = re.compile(pattern_for(entry), flags)
        # A pattern that opens with a lookbehind cannot search for its first
        # letters and tries every position instead, so 557 of them took a
        # minute. The bare words find every place it could match, and most
        # files have none.
        loose = re.compile(r"\s+".join(re.escape(w) for w in c["old"].split()), flags)
        mentions, found = 0, []
        for domain, source, text, flat, kept, flat_k, spans in texts:
            if not (loose.search(flat) or loose.search(flat_k)):
                continue
            # The text around the expansions, then the expansions themselves.
            hits = len(pattern.findall(flat)) + sum(
                1 for m in pattern.finditer(flat_k) if in_expansions(spans, *m.span()))
            if not hits:
                continue
            mentions += hits
            for _, line, _, _, snippet in (findings_in(text, [entry], domain, flags)
                                           + findings_in(kept, [entry], domain, flags, inside=True)):
                found.append((domain, line, topic_at(blocks[domain], line), snippet))
        rows.append((c, mentions, found))
    return rows, kept, refused


def main():
    args = sys.argv[1:]
    group = args[args.index("--group") + 1] if "--group" in args else None
    rows, kept, refused = census(group)
    named = [r for r in rows if r[1]]
    unexplained = [f for r in rows for f in r[2]]
    topics = {(f[0], f[2]) for f in unexplained}
    settled = [r for r in rows if r[2] and unchanged(r[0], r[2])]
    to_read = [r for r in rows if r[2] and not unchanged(r[0], r[2])]
    summary = (f"rename census: {len(rows)} candidates, {len(named)} named on the site in "
               f"{sum(r[1] for r in rows):,} mentions; {len(unexplained)} unexplained in "
               f"{len(topics)} topics: {sum(len(r[2]) for r in settled)} in {len(settled)} "
               f"candidates read and unchanged, {sum(len(r[2]) for r in to_read)} in "
               f"{len(to_read)} to read")
    if refused:
        summary += f" ({len(refused)} refused, already guarded: {', '.join(refused)})"
    if "--summary" in args:
        print(summary)
        return 0
    current = None
    for c, mentions, found in rows:
        if not mentions or (not found and "--counts" not in args):
            continue
        if found and unchanged(c, found) and not ({"--all", "--counts"} & set(args)):
            continue
        if c["group"] != current:
            current = c["group"]
            print(f"── {current} ──")
        new = c["new"] if c["new"] is not None else "(retired)"
        note = f"  [{c['note']}]" if c.get("note") else ""
        read = c.get("read")
        if read:
            note += f"  [read {read['month']} at {read['unexplained']} unexplained]"
        print(f"{c['old']} -> {new}: {mentions} mention(s), {len(found)} unexplained{note}")
        for domain, line, topic, snippet in found:
            print(f"    {domain}:{line} · {topic} · {snippet}")
    print(summary)
    return 0


def unchanged(candidate, found):
    """True when a candidate's mentions were read and their number has held."""
    read = candidate.get("read")
    return bool(read) and read["unexplained"] == len(found)


if __name__ == "__main__":
    sys.exit(main())
