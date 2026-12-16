#!/usr/bin/env python3
"""
check_renames.py — old vendor names still being used as though current.

Vendors rename things constantly, and a reference site is where those names go
to rot. "Azure AD" is not wrong in the way a broken link is wrong — it is worse,
because it reads as current and quietly dates the whole card. Nobody notices,
because the person writing knows what it means.

The registry is data/renames.json. Each entry pairs an old name with its current
one, the month the rename happened, and an `allow` list of phrases where the old
string is still literally correct: a product whose own name never changed
("Azure AD Connect" outlived "Azure AD"), a label in a console, a protocol
identifier ("twitter:card" is the meta tag's actual name).

Two mentions are always fine and are not reported:

  * an explicitly historical one — "formerly Azure AD", "renamed from SCCM",
    "used to be called". A card explaining a rename has to say the old name.
  * one that sits within a short distance of the new name, which is the same
    thing written less formally: "Entra ID (Azure AD)".

Everything else is a use of the old name as though it were the current one.

An entry can also carry `closed`, the month its product shut down. Workplace
from Meta closed in May 2026, so it has no current name at all: both names are
then old, and only a historical mention of either one passes. A retirement is
history too, so "retired", "closed", "shut down" and "end of support" excuse a
mention the way "formerly" does.

Scope is deliberately narrow. It reads prose only — no code blocks, no
attributes, no generated acronym domain — because a name inside a command or a
URL is usually still correct and always noisy. The expansion `make acronyms`
writes after an acronym's first use in a topic is prose, though, because it is
what the reader sees there: `read` takes a name from inside one as well as from
the text around it.

Exit status is 1 on any unexplained use, so CI can gate on it.

Usage:
  python3 tools/check_renames.py
  python3 tools/check_renames.py --domain endpoint
  python3 tools/check_renames.py --self-test   # the matching rules, on fixtures
  python3 tools/check_renames.py --list        # the registry, least recently checked first
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
DATA = ROOT / "data"
sys.path.insert(0, str(ROOT / "tools"))
from lint_content import TAG_RE  # noqa: E402

PRE_RE = re.compile(r"<(pre|code)\b.*?</\1>", re.S | re.I)
ACRO_EXP_RE = re.compile(r'<span class="acro-exp">\(([^<]*?)\)</span\s*>')
# Where an expansion starts and ends in `prose(..., expansions=True)`. Neither is
# a word character or whitespace, so the lookarounds and `flatten` pass them by.
OPEN, CLOSE = "\x02", "\x03"
EXPANSION_RE = re.compile(OPEN + "[^" + CLOSE + "]*" + CLOSE)

# Words that mark a mention as deliberately historical.
HISTORICAL = re.compile(
    r"formerly|renamed|used to be|previously|was called|once called|"
    r"old name|until \d{4}|before the rename|historic|"
    r"retired|retirement|retires|retiring|closed|shut down|shuts down|discontinued|end of support|"
    r"support ended",
    re.I)

# How far either side of the old name to look for the new one, or for a word
# marking the mention as historical. Wide enough for a parenthetical, narrow
# enough that an unrelated sentence does not excuse it.
WINDOW = 90


# Tags that end a run of text: a table cell, a row, a paragraph, a line break.
BLOCK_TAG_RE = re.compile(
    r"</?(?:td|th|tr|thead|tbody|table|li|ul|ol|p|div|br|h[1-6]|dt|dd|pre|blockquote)\b", re.I)


def keep_lines(m):
    """What a removed tag leaves: its line breaks, or one space.

    A fact anchor is a comment over two or three lines, and replaced by one
    space it took its lines with it, so every finding below one reported a line
    too early. The two-hundred-and-fifty-eighth wave counted 75 of the site's
    87 mentions of registered names reported on a line that did not hold them.

    A tag that ends a run of text leaves a bar as well, because a name does not
    run on from one table cell into the next: with only whitespace between
    them, a row ending in CCNA and the next row's Security read as CCNA
    Security, a certification Cisco retired, in a table that never named it.
    """
    breaks = "\n" * m.group(0).count("\n")
    if BLOCK_TAG_RE.match(m.group(0)):
        return " | " + breaks
    return breaks or " "


def prose(text, expansions=False):
    """The text a reader sees, with its lines where the source has them.

    Two readings, because the expansion `make acronyms` writes is two things.
    Without `expansions` it is removed, and the words either side of it close
    up: the annotator puts it straight after the acronym, which can be the
    middle of a name, so "RDP Shortpath" arrives as RDP, the expansion, then
    Shortpath, and only with the expansion gone is it the name. With
    `expansions` it stays where it stands, between OPEN and CLOSE, so a name
    written inside one can be found and the sentence around it still explains
    it or not. A code block is removed first either way, expansion and all.

    Only the first reading existed until the two-hundred-and-sixtieth wave, and
    so the check never saw a name the dictionary wrote. The
    two-hundred-and-fifty-ninth wave found the Information Systems Audit and
    Control Association in an expansion, a name ISACA no longer uses, and the
    census could not count it. The next wave read the expansions and found
    Microsoft Endpoint Configuration Manager, a name the registry has held since
    it was made, written out nineteen times beside MECM with every gate green.
    Its first version kept the expansion in the one reading, and lost four
    mentions of RDP Shortpath, RDP properties and OWASP ZAP that an expansion
    split, which is why there are two.
    """
    text = PRE_RE.sub(keep_lines, text)
    if expansions:
        text = ACRO_EXP_RE.sub(lambda m: OPEN + "(" + m.group(1) + ")" + CLOSE, text)
    else:
        text = ACRO_EXP_RE.sub(keep_lines, text)
    return TAG_RE.sub(keep_lines, text)


def read(source, registry, domain="-", flags=re.I):
    """Every unexplained use in one file's markup: the text around the
    expansions, then the expansions. Neither reading sees the other's names,
    because the second keeps only a match that lies inside an expansion."""
    return (findings_in(prose(source), registry, domain, flags)
            + findings_in(prose(source, expansions=True), registry, domain, flags, inside=True))


def in_expansions(spans, start, end):
    return any(a <= start and end <= b for a, b in spans)


def flatten(text):
    """Each run of whitespace as one space, or as the line breaks it held.

    The source wraps a sentence wherever its line ends, so a name of two words
    arrives as "Deployment" at the end of one line and "Manager" twenty spaces
    into the next as often as it arrives with a space. A pattern with a space in
    it never saw those. The two-hundred-and-fifty-seventh wave counted 79
    mentions of old names the check could see and 88 once lines were joined,
    and 3 of the 9 it had missed were unexplained. A run keeps its line breaks,
    so the line a finding reports does not move, and `squash` reads a window as
    one line.
    """
    return re.sub(r" *\n *", "\n", re.sub(r"[^\S\n]+", " ", text))


def squash(text):
    return re.sub(r"\s+", " ", text)


# Endings a renamed *word* takes. Only words opt in, via `"inflect": true` in
# the registry — a product name does not pluralise into a different product, and
# `(?:s|d|ed|ing)?` hung on "Azure AD" would be noise looking for somewhere to
# happen.
INFLECTIONS = r"(?:s|d|ed|ing)?"


def pattern_for(entry):
    """The regex for one registry entry.

    Matched case-insensitively, always. The first version was not, and it is the
    reason this function exists: the registry has said "whitelist -> allowlist"
    since 2020, `make check` was green the whole time, and the site contained
    **Whitelist who can SSH in**, **Whitelist which executables are allowed to
    run** and **Whitelists exactly where scripts may load from**. A rename is a
    rename whatever the capitalisation, and a sentence-initial capital is the
    single likeliest place for one to hide, because that is where prose puts the
    word it is about.

    The trailing `\b` did the rest of the hiding: `\bwhitelist\b` does not match
    *whitelisting*, and the word most often appears as a gerund. Five of the six
    misses were one or the other; four of them were both.

    Words are joined by any run of whitespace, not by the space the registry
    writes, because a line break can sit between them: see `flatten`.

    The ends are guarded by lookarounds that refuse a word character either
    side, not by word boundaries, which ask for a word character on one side.
    For every name in the registry the two agree, because each begins and ends
    with a letter or a digit. They part at a name that begins or ends with
    punctuation, which the next names to be registered do: a boundary after
    "CASP+" needs a word character after the plus sign and never sees the exam
    in "the CASP+ exam", and one before ".NET Core" needs a word character
    before the dot, so it sees "ASP.NET Core", the current name, and nothing
    else. The two-hundred-and-fifty-eighth wave found this writing a census of
    old names, whose list has several.
    """
    words = r"\s+".join(re.escape(w) for w in entry["old"].split())
    return r"(?<!\w)" + words + (INFLECTIONS if entry.get("inflect") else "") + r"(?!\w)"


def explained(text, start, end, new):
    """Historical, or beside the current name. `new` is None for a product
    that has closed, which has no current name to sit beside.

    The current name counts only where it reaches outside the old one,
    because a current name can be part of an old one: .NET Core became .NET
    and PowerShell Core became PowerShell, and a window that held the match
    found the new name in every mention of the old one, which was then excused
    by itself. An old name can also begin its current one, as Amazon SageMaker
    begins Amazon SageMaker AI, and there the match is the current name. No
    entry in the registry had either shape when the two-hundred-and-fifty-eighth
    wave found them, and the census of names the registry does not hold has
    both.
    """
    lo = max(0, start - WINDOW)
    window = text[lo: end + WINDOW]
    if HISTORICAL.search(squash(window)):
        return True
    if new is None:
        return False
    current = re.compile(r"\s+".join(re.escape(w) for w in new.split()), re.I)
    return any(not (start <= lo + m.start() and lo + m.end() <= end)
               for m in current.finditer(window))


def names_to_check(entry):
    """(name, current name, advice) for each name an entry makes old.

    A rename makes one name old. A closure makes both old, and the advice says
    so: nothing is current, so the fix is to write the mention as history.
    """
    if entry.get("closed"):
        advice = f"names a product that closed in {entry['closed']}; write it as history"
        return [(entry["old"], None, advice), (entry["new"], None, advice)]
    return [(entry["old"], entry["new"], f"should be '{entry['new']}'")]


def findings_in(text, registry, domain="-", flags=re.I, inside=False):
    """Every unexplained use of a renamed name in one already-prose string.

    Split out of scan() so the self-test can hand it text instead of a file. The
    logic below is the whole check; scan() is the file walk around it.
    `flags` is for tools/rename_census.py, which reads a product name in its
    own case, so that "Bard" the product is not "bard" the poet. The check
    itself never passes it: see `pattern_for`. `inside` keeps only the matches
    that lie inside an expansion, for the second reading in `read`.
    """
    text = flatten(text)
    spans = [m.span() for m in EXPANSION_RE.finditer(text)] if inside else []
    findings = []
    for entry in registry:
        for old, new, advice in names_to_check(entry):
            for m in re.finditer(pattern_for({**entry, "old": old}), text, flags):
                s, e = m.start(), m.end()
                if inside and not in_expansions(spans, s, e):
                    continue
                # An allowed phrase means the old string is part of a name that
                # is still correct — check the text actually there, not the
                # registry's idea of it.
                longest = max((len(a) for a in entry["allow"]), default=0)
                context = squash(text[s: s + longest + 4]) if entry["allow"] else ""
                lowered = context.lower()
                # Wide enough for an allowed phrase that *ends* in the old string:
                # "Defender for Office 365" is the product's current name, and a
                # fixed 12 characters stopped one short of its first letter.
                near = squash(text[max(0, s - longest): e + longest]).lower()
                if any(lowered.startswith(a.lower()) or a.lower() in near
                       for a in entry["allow"]):
                    continue
                if explained(text, s, e, new):
                    continue
                line = text[: s].count("\n") + 1
                snippet = re.sub(r"\s+", " ", text[max(0, s - 40): e + 40])
                snippet = snippet.replace(OPEN, "").replace(CLOSE, "").strip()
                findings.append((domain, line, old, advice, snippet))
    return findings


def scan(only_domain=None):
    registry = json.loads((DATA / "renames.json").read_text(encoding="utf-8"))["renames"]
    findings = []
    for path in sorted(DATA.glob("*.html")):
        domain = path.stem
        # The acronym domain is generated from the dictionary, and the dictionary
        # legitimately records old expansions.
        if domain == "acronym" or (only_domain and domain != only_domain):
            continue
        findings += read(path.read_text(encoding="utf-8"), registry, domain)
    return findings


def self_test():
    """The matching rules, on text with a known answer.

    Written after the check was found to have been quietly half-working for as
    long as it had existed: case-sensitive, and with a trailing word boundary
    that a gerund cannot satisfy. Six real uses were sitting in the content with
    the build green, and the registry had listed the rename since 2020.
    """
    reg = [
        {"old": "whitelist", "new": "allowlist", "since": "2020-06", "allow": [], "inflect": True},
        {"old": "Azure AD", "new": "Entra ID", "since": "2023-07", "allow": ["Azure AD Connect"]},
        {"old": "Office 365", "new": "Microsoft 365", "since": "2020-04",
         "allow": ["Defender for Office 365"]},
        {"old": "Facebook Workplace", "new": "Workplace from Meta", "since": "2021-10",
         "allow": [], "closed": "2026-05"},
        {"old": "Deployment Manager", "new": "Infrastructure Manager", "since": "2026-03", "allow": []},
        {"old": "CASP+", "new": "SecurityX", "since": "2024-12", "allow": []},
        {"old": ".NET Core", "new": ".NET", "since": "2020-11", "allow": []},
        {"old": "Amazon SageMaker", "new": "Amazon SageMaker AI", "since": "2024-12", "allow": []},
        {"old": "CCNA Security", "new": "CCNA", "since": "2020-02", "allow": []},
        {"old": "Microsoft Endpoint Configuration Manager", "new": "Microsoft Configuration Manager",
         "since": "2022-10", "allow": []},
        {"old": "RDP Shortpath", "new": "DS Shortpath", "since": "2026-11", "allow": []},
    ]
    cases = [
        ("lowercase, as the registry writes it", "use a whitelist for this", 1),
        ("sentence-initial capital — the miss that started this", "Whitelist who can SSH in", 1),
        ("a gerund, which the trailing \\b used to refuse", "Application whitelisting, EDR", 1),
        ("a plural", "Whitelists exactly where scripts load from", 1),
        ("a past participle", "a whitelisted domain added to fix one", 1),
        ("explicitly historical", "allowlists, formerly whitelists", 0),
        ("the new name sitting beside it", "an allowlist (previously a whitelist)", 0),
        ("an allowed phrase keeps its old string", "Azure AD Connect syncs the directory", 0),
        ("the same product without the allowed suffix", "sign in with Azure AD", 1),
        ("a product name in the wrong case is still that product", "sign in with azure ad", 1),
        ("a non-inflecting entry does not inflect", "two Azure ADs walk into a bar", 0),
        ("substring of a longer word is not a match", "the whitelistings", 0),
        ("an allowed phrase can end in the old string",
         "Defender for Office 365 Plan 2 runs the simulations", 0),
        ("the old name on its own is still caught", "licensed for Office 365 only", 1),
        ("a closed product's last name is old too", "post the notice on Workplace from Meta", 1),
        ("a closed product's names do not excuse each other",
         "Facebook Workplace, now Workplace from Meta", 2),
        ("a closed product written as history", "Workplace from Meta, which closed in May 2026", 0),
        ("a retirement is history", "the retired Azure AD Graph API", 0),
        ("a retirement announced is said, not hidden",
         "the outline for an exam retiring on 30 November 2026, still naming Azure AD", 0),
        ("a name the source wraps across two lines",
         "GCP's equivalents are Deployment\n                    Manager and Config Controller", 1),
        ("an allowed phrase the source wraps", "Azure AD\n      Connect syncs the directory", 0),
        ("the new name beside it, wrapped",
         "Infrastructure\n   Manager, which replaced Deployment Manager", 0),
        ("a history word wrapped", "the Deployment Manager that Google\n        shut down", 0),
        ("a wrapped name reports the line it starts on",
         "one\n\ntwo\nthree Deployment\n    Manager", 1, 4),
        ("a line an anchor spans is still a line",
         "<!-- fact: one\n two | checked: 2026-12 -->\n<p>sign in\n with Azure AD</p>", 1, 4),
        ("a name does not run from one table cell into the next",
         "<tr><td>Network+, CCNA</td></tr>\n<tr><td>Security</td></tr>", 0),
        ("a name inside a cell is still a name", "<td>sign in with Azure\n AD</td>", 1),
        ("a name the markup styles is still a name", "sign in with <strong>Azure AD</strong>", 1),
        ("a name that ends in punctuation", "passed the CASP+ exam in May", 1),
        ("a name that starts with punctuation, and holds its current name",
         "ported to .NET Core 3.1", 1),
        ("its current name beside it, apart from the match",
         "on .NET 8, the successor to .NET Core", 0),
        ("the same letters inside a current name", "ASP.NET Core serves the API", 0),
        ("an old name that begins its current one is the current one",
         "Amazon SageMaker AI trains the model", 0),
        ("and on its own it is still the old one", "trained in Amazon SageMaker", 1),
        ("the dictionary's expansion is read where it stands",
         'pushed with MECM <span class="acro-exp">(Microsoft Endpoint Configuration Manager)</span> overnight', 1),
        ("and an expansion naming the current product passes",
         'pushed with MECM <span class="acro-exp">(Microsoft Configuration Manager)</span> overnight', 0),
        ("an expansion inside a code block goes with the block",
         '<code>MECM <span class="acro-exp">(Microsoft Endpoint Configuration Manager)</span></code>', 0),
        ("a name an expansion splits is still the name",
         'set RDP <span class="acro-exp">(Remote Desktop Protocol)</span> Shortpath to on', 1),
        ("and an allowed phrase an expansion splits is still allowed",
         'Azure AD <span class="acro-exp">(Active Directory)</span> Connect syncs the directory', 0),
        ("an expansion is read once, not once in each reading",
         'MECM <span class="acro-exp">(Microsoft Endpoint Configuration Manager)</span> and sign in with Azure AD', 2),
        ("a history word outside the expansion explains it",
         'formerly MECM <span class="acro-exp">(Microsoft Endpoint Configuration Manager)</span>', 0),
        ("an expansion reports the line it is on",
         'one\ntwo\nMECM <span class="acro-exp">(Microsoft Endpoint Configuration Manager)</span>', 1, 3),
    ]
    bad = 0
    for name, text, expect, *line in cases:
        found = read(text, reg)
        got = len(found)
        if got != expect or (line and found and found[0][1] != line[0]):
            bad += 1
            where = f", on line {found[0][1]}" if line and found else ""
            print(f"FAIL : {name} — expected {expect}, got {got}{where}")
    print(f"check_renames self-test: {len(cases)} fixtures, {bad} failure(s).")
    return bad


def main():
    args = sys.argv[1:]
    if "--self-test" in args:
        return 1 if self_test() else 0
    if "--list" in args:
        registry = json.loads((DATA / "renames.json").read_text(encoding="utf-8"))["renames"]
        # Oldest check first: each `new` is a claim about the present, and this
        # is the order to re-read them in. An entry nobody has checked sorts first.
        for e in sorted(registry, key=lambda x: (x.get("checked", ""), x["since"])):
            closed = f"  (closed {e['closed']})" if e.get("closed") else ""
            print(f"checked {e.get('checked', 'never'):<7}  {e['since']}  {e['old']:<40} -> {e['new']}{closed}")
        print(f"\n{len(registry)} renames on record.")
        return 0

    only = args[args.index("--domain") + 1] if "--domain" in args else None
    findings = scan(only)
    for domain, line, old, advice, snippet in findings:
        print(f"{domain}.html:~{line}: '{old}' {advice}")
        print(f"    …{snippet}…")
    print(f"\n{len(findings)} unexplained use(s) of a renamed product.")
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
