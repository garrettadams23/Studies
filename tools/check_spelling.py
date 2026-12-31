#!/usr/bin/env python3
"""
check_spelling.py — the site says it is written in American English. Is it?

`CONTRIBUTING.md` states the convention without qualification: *"The site is
written in **American English**."* It names `data/renames.json` as the mechanism
and `check_renames.py` as the gate, and that pairing is where the claim quietly
stopped being true. The registry is a list of **vendor renames** — an old name,
a new name, and the month the vendor changed it — and a spelling is none of
those things. The `centre` row carries `"since": "2026-09"`, which is the month
somebody decided, not a month anything was renamed.

So the convention was enforced for the two words that prompted it and for no
others. Measured across the site's prose the day this file was written:

    behaviour  246      organise  252      licence  115      programme  138
    colour      65      optimise   73      defence   62      artefact    88
    favour      33      authorise  78      judgement 58      catalogue   54

**Roughly two thousand occurrences**, in a site whose own acronym dictionary is
unanimously American — and the sharpest evidence is inside a single entry of it.
`CAL` expands to **Client Access License** and the note one line below reads
*"Per-user or per-device **licence** to connect to a Windows Server"*. The same
object, two fields apart, spells the same word both ways. That is the `centre`
finding again — *the prose had been disagreeing with the reference it ships* —
except this time both halves are in the same file.

## Rules, and one dictionary that says it is one

The distinction is the whole design, and it is the one `script.js` already makes
about plurals: *a real stemmer needs a tokenised index, and the irregulars are a
dictionary, not a rule.*

  * **`-ise` → `-ize`**, with `-isation`, `-ised`, `-ising`, `-iser`, and the
    adjectives `-isational` and `-isable`, which the rule missed until the
    seventy-third wave found *organisational* in twenty-eight places. A rule. It
    over-matches the words where `ise` is not a suffix — *compromise*,
    *enterprise*, *otherwise* — so those are excluded by name in `ISE_KEEP`,
    which is a closed list of about thirty words that English is not going to
    extend.
  * **`-yse` → `-yze`**. The same rule, one vowel over, and `analyses` is
    excluded because it is *also* the plural of **analysis**, identical in both
    dialects, and nothing in the string says which one it is. Excluding it is a
    miss; converting it would be a wrong guess, and this file takes the miss for
    the same reason `plurals()` does.
  * **`-our` → `-or`**. A rule with a three-character stem floor, which is what
    keeps `four`, `hour`, `tour`, `pour`, `sour`, `your`, `our` and `flour` out
    without naming any of them. `detour` and `glamour` are named, the first
    because it is not a dialect pair and the second because American English
    keeps it.
  * **The irregulars** — `licence`, `defence`, `programme`, `judgement`,
    `artefact`, `catalogue`, `grey`, `practise`, the doubled-`l` inflections and
    the rest. **A dictionary, and it says so.** There is a rule underneath the
    doubled `l` (it turns on which syllable is stressed) and this file is not
    going to implement stress: `cancelled` is two `l`s and `installed` is two
    `l`s and no regex separates them.

## Word choices, found and never fixed

A spelling has one American form, so a rule can rewrite it. A word choice has
none, which is why the two-hundred-and-sixty-eighth wave rewrote its 92 by hand.
*Maths* was *math* almost every time, but *a fortnight* was *two weeks* in one
sentence and *every two weeks* in the next, and a *postcode* was a *ZIP code*
where the research being described measured ZIP codes and a *postal code* in an
address form that takes every country's. So `VOCABULARY` lists the words and
what American English says instead, the report names each one and fails like a
spelling, and `--fix` leaves every one of them alone for a person to rewrite. It
is the bargain the contrast rule below already makes: a wrong automatic edit
that passes every gate afterwards is worse than a finding a person has to read.

## What it reads

Prose only, the same definition `check_renames.py` uses — no `<pre>`, no
`<code>`, no tag interiors, no generated `.acro-exp` spans — plus the string
fields of the data files that render as prose. It deliberately does **not** read
`related.json`, or `paths.json`'s `steps`: those are slugs derived from titles,
and a slug changes when its title does, through `fix_topic_names.py
--aliases-only`, never by find-and-replace.

Exit status is 1 on any finding, so CI can gate on it.

Usage:
  python3 tools/check_spelling.py              # every finding, by file
  python3 tools/check_spelling.py --census     # by word, commonest first
  python3 tools/check_spelling.py --fix        # apply, prose only
  python3 tools/check_spelling.py --self-test  # the rules, on fixtures
  python3 tools/check_spelling.py --list       # the rules and their exceptions
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
sys.path.insert(0, str(ROOT / "tools"))
from lint_content import TAG_RE  # noqa: E402

PRE_RE = re.compile(r"<(pre|code)\b.*?</\1>", re.S | re.I)
ACRO_EXP_RE = re.compile(r'<span class="acro-exp">\([^<]*?\)</span\s*>')

# ── the rules ───────────────────────────────────────────────────────────────
# A three-character stem floor on each, which is load-bearing rather than
# cautious: it is what excludes `our`, `four`, `hour`, `tour`, `pour`, `sour`,
# `your`, `flour`, `raise`, `noise` and `wise` without naming one of them.
ISE_RE = re.compile(r"(?<![A-Za-z])([A-Za-z]{3,}?)is(e|es|ed|ing|er|ers|ation|ations|ational|ationally"
                    r"|able|ably|ability|abilities)(?![A-Za-z])", re.I)
YSE_RE = re.compile(r"(?<![A-Za-z])([A-Za-z]{3,}?)ys(e|ed|ing|er|ers)(?![A-Za-z])", re.I)
OUR_RE = re.compile(r"(?<![A-Za-z])([A-Za-z]{3,}?)our"
                    r"(s|ed|ing|al|ally|ite|ites|able|ably|less|ful|fully|ist|ists|hood|hoods)?"
                    r"(?![A-Za-z])", re.I)

# Words where `ise` is not the suffix: one word, not one word spelled twice.
# Closed, and English is not going to extend it. `malvertise` is a coinage from
# *advertising* and is spelled that way in both dialects; `denoise` is *de* +
# *noise*; `mauvaise` is French and appears in `philosophy`.
ISE_KEEP = {
    "advertise", "advise", "appraise", "braise", "chaise", "clockwise", "compromise",
    "comprise", "concise", "cruise", "denoise", "disguise", "enterprise", "excise",
    "exercise", "expertise", "franchise", "imprecise", "improvise", "likewise",
    "malvertise", "mauvaise", "merchandise", "otherwise", "pairwise", "paradise",
    "praise", "precise", "premise", "promise", "raise", "reprise", "revise",
    "stepwise", "supervise", "surprise", "televise", "treatise", "unexercise",
    "unwise", "unsupervise",
}
# `analyses` is the plural of *analysis* as often as it is a verb, and the two
# are identical in both dialects. A miss, taken on purpose.
YSE_KEEP = {"analyses"}
# `detour` is not a dialect pair. American English keeps `glamour`.
OUR_KEEP = {"detour", "devour", "contour", "velour", "glamour", "troubadour"}

# ── the dictionary that says it is one ──────────────────────────────────────
# Each entry is British -> American. Inflections are written out rather than
# derived, because the doubled `l` is a stress rule and `cancelled` sits beside
# `installed` with nothing in the string to tell them apart.
IRREGULAR = {
    "licence": "license", "licences": "licenses", "licenced": "licensed",
    "defence": "defense", "defences": "defenses",
    "offence": "offense", "offences": "offenses",
    "pretence": "pretense",
    "practise": "practice", "practises": "practices", "practised": "practiced",
    "practising": "practicing", "practisable": "practicable",
    "judgement": "judgment", "judgements": "judgments",
    "artefact": "artifact", "artefacts": "artifacts",
    "catalogue": "catalog", "catalogues": "catalogs", "catalogued": "cataloged",
    "cataloguing": "cataloging",
    "programme": "program", "programmes": "programs",
    "grey": "gray", "greys": "grays", "greyed": "grayed", "greying": "graying",
    "ageing": "aging",
    "metre": "meter", "metres": "meters",
    "litre": "liter", "litres": "liters",
    "fibre": "fiber", "fibres": "fibers",
    "centre": "center", "centres": "centers", "centred": "centered",
    "centring": "centering", "datacentre": "datacenter", "datacentres": "datacenters",
    "theatre": "theater", "theatres": "theaters",
    "sceptic": "skeptic", "sceptics": "skeptics", "sceptical": "skeptical",
    "manoeuvre": "maneuver", "manoeuvres": "maneuvers",
    "mould": "mold", "moulds": "molds",
    "storey": "story", "storeys": "stories",
    "tyre": "tire", "tyres": "tires",
    "enquiry": "inquiry", "enquiries": "inquiries",
    "cancelled": "canceled", "cancelling": "canceling",
    "labelled": "labeled", "labelling": "labeling",
    "modelled": "modeled", "modelling": "modeling",
    "travelled": "traveled", "travelling": "traveling",
    "levelled": "leveled", "levelling": "leveling",
    "signalled": "signaled", "signalling": "signaling",
    "totalled": "totaled", "totalling": "totaling",
    "fuelled": "fueled", "fuelling": "fueling",
    "tunnelled": "tunneled", "tunnelling": "tunneling",
    "funnelled": "funneled", "funnelling": "funneling",
    "channelled": "channeled", "channelling": "channeling",
    "counselled": "counseled", "counselling": "counseling",
    "equalled": "equaled", "equalling": "equaling",
    "dialled": "dialed", "dialling": "dialing",
    "marshalled": "marshaled", "marshalling": "marshaling",
    "labeller": "labeler", "labellers": "labelers",
    "modeller": "modeler", "modellers": "modelers", "modellable": "modelable",
    "traveller": "traveler", "travellers": "travelers",
    "counsellor": "counselor", "counsellors": "counselors",
    "defenceless": "defenseless", "jewellery": "jewelry",
    "marvellous": "marvelous", "skilful": "skillful", "skilfully": "skillfully",
    "wilful": "willful", "wilfully": "willfully",
    "enrol": "enroll", "enrols": "enrolls",
    "aluminium": "aluminum",
    "fulfil": "fulfill", "fulfils": "fulfills",
    "fulfilment": "fulfillment", "fulfilments": "fulfillments",
    "enrolment": "enrollment", "enrolments": "enrollments",
    "instalment": "installment", "instalments": "installments",
    "distil": "distill", "instil": "instill", "appal": "appall",
}
# A prefix is part of the word it is on. The boundary below used to reject any
# letter before the dictionary word, so `labelled` was caught and `unlabelled`,
# which the site had fifteen times, never was: the list was checked only where
# its words stood alone. Four prefixes make the same word, and none of them
# turns an American form into a British one.
IRREGULAR_PREFIXES = ("un", "re", "mis", "pre")
IRREGULAR_RE = re.compile(r"(?<![A-Za-z])(" + "|".join(IRREGULAR_PREFIXES) + r")?("
                          + "|".join(sorted(IRREGULAR, key=len, reverse=True))
                          + r")(?![A-Za-z])", re.I)

# JSON files whose string values render as prose, and the keys to read in each.
# `related.json` and `paths.json`'s `steps` are slugs, not prose: a slug moves
# when its title does, through fix_topic_names.py, never by replacement.
JSON_PROSE = {
    "acronyms.json": None,               # every string but the keys
    "domain-intros.json": None,
    "paths.json": {"name", "blurb", "for"},
}


def match_case(src, dst):
    """`Behaviour` -> `Behavior`, `BEHAVIOUR` -> `BEHAVIOR`, `behaviour` -> `behavior`."""
    if src.isupper() and len(src) > 1:
        return dst.upper()
    if src[:1].isupper():
        return dst[:1].upper() + dst[1:]
    return dst


# `-wise` is a suffix of its own, "in the manner of", and English makes new ones
# freely: *bitwise*, *piecewise*, *elementwise*. None of them is an `-ise` word,
# so no American spelling replaces it. The list above named five of them one at
# a time; the sixth, *bitwise*, failed the build on a card about bitwise
# operations, and the rule is what the list was approximating.
def _ise(m):
    word = m.group(0)
    if word.lower() in ISE_KEEP or (m.group(1) + "ise").lower() in ISE_KEEP:
        return None
    if (m.group(1) + "ise").lower().endswith("wise"):
        return None
    return match_case(word, m.group(1).lower() + "iz" + m.group(2).lower())


def _yse(m):
    word = m.group(0)
    if word.lower() in YSE_KEEP:
        return None
    return match_case(word, m.group(1).lower() + "yz" + m.group(2).lower())


def _our(m):
    word = m.group(0)
    if (m.group(1) + "our").lower() in OUR_KEEP:
        return None
    return match_case(word, m.group(1).lower() + "or" + (m.group(2) or "").lower())


def _irregular(m):
    return match_case(m.group(0), (m.group(1) or "").lower() + IRREGULAR[m.group(2).lower()])


# The dictionary runs **first**, because it is the exception to the rules and
# not a fourth one beside them. `practise` belongs to both: the `-ise` rule sees
# `pract` + `is` + `e` and offers **practize**, and with the dictionary second
# it never gets the chance to say `practice`. It shipped that way until the
# census printed both rows for the same word, one above the other.
#
# The self-test did not catch it because it tested each mechanism on its own
# words. There is one derived fixture now instead of a hand-picked list: every
# entry of the dictionary, through the whole pipeline. That is the only shape
# of fixture that could have failed here, because the defect was in the
# ordering rather than in either half.
RULES = [("irregular", IRREGULAR_RE, _irregular),
         ("-ise", ISE_RE, _ise), ("-yse", YSE_RE, _yse), ("-our", OUR_RE, _our)]


# Phrases where the British string is literally correct, in the same spirit as
# `renames.json`'s `allow`. **Fibre Channel** is a standard's name — ANSI T11
# spells it that way and so does every American vendor selling it — and unlike
# `ThinkCentre` the word boundary does not save it, because there is a space
# where ThinkCentre has nothing. It was the one phrase on the whole site that
# needed this, which is worth knowing: the other 2,200 hits were prose.
#
# The second is ASCII's control code 5, ENQ, whose name in ANSI X3.4, RFC 20 and
# Unicode is *Enquiry*. Allowing the bare word would let every prose `enquiry`
# through, so the allowed phrase is the whole cell that names it, which also
# tells the reader why an American site spells it that way.
ALLOW = ["Fibre Channel", "Enquiry, as the standard spells it"]
ALLOW_RE = re.compile("|".join(re.escape(a) for a in ALLOW), re.I)
HOLD_RE = re.compile(r"\x00(\d+)\x00")

# Word choices: reported, never rewritten (see the docstring). The value is what
# the report suggests, and a suggestion is all it is; the sentence decides.
VOCABULARY = {
    "maths": "math",
    "fortnight": "two weeks",
    "fortnights": "two weeks",
    "fortnightly": "every two weeks",
    "postcode": "ZIP code, or postal code outside the US",
    "postcodes": "ZIP codes, or postal codes outside the US",
}
# Findings the fix reports and leaves in place, so its count of replacements skips them.
LEFT_ALONE = ("contrast", "word choice")
VOCAB_RE = re.compile(r"(?<![A-Za-z])(" + "|".join(sorted(VOCABULARY, key=len, reverse=True))
                      + r")(?![A-Za-z])", re.I)

# A British spelling with its own American form a few words away is not a
# spelling mistake. It is a sentence *about* the two spellings, and rewriting it
# turns a contrast into a tautology. The sweep did exactly that to two regex
# cards: `colou?r → "color" or "colour"` became `→ "color" or "color"`, an
# example of the optional quantifier that no longer shows what `?` is for. It
# passed every gate afterwards, because the result was perfectly American.
#
# So such a pair is reported and never rewritten. There is no safe automatic
# edit: the fix is to put the pair in `<code>`, which this file does not read,
# and only a person can tell a contrast from a sentence that is merely
# inconsistent. The window is one short clause wide, enough for `X or Y` and
# `X, Y` without reaching into the next sentence.
CONTRAST_WINDOW = 40


def contrasts(text, m, new):
    """True when `new`, the American form, sits within a clause of the match."""
    lo, hi = max(0, m.start() - CONTRAST_WINDOW), m.end() + CONTRAST_WINDOW
    near = text[lo:m.start()] + " " + text[m.end():hi]
    return re.search(rf"\b{re.escape(new)}\b", near, re.I) is not None


def apply_rules(text):
    """(rewritten, [(rule, found, replacement, offset)]).

    One code path, deliberately: the report and the fix were two functions and
    they disagreed on the first thing anybody asked them — a word split across
    a tag. A census that describes a different edit from the one the `--fix`
    makes is worse than either bug alone, because it is the half a person reads
    and believes.
    """
    held = []

    def hold(m):
        held.append(m.group(0))
        return f"\x00{len(held) - 1}\x00"

    text = ALLOW_RE.sub(hold, text)
    found = [("word choice", m.group(0), VOCABULARY[m.group(0).lower()], m.start())
             for m in VOCAB_RE.finditer(text)]
    for name, rx, fn in RULES:
        def swap(m, name=name, fn=fn, text=text):
            new = fn(m)
            if not new or new == m.group(0):
                return m.group(0)
            if contrasts(text, m, new):
                found.append(("contrast", m.group(0), new, m.start()))
                return m.group(0)
            found.append((name, m.group(0), new, m.start()))
            return new
        text = rx.sub(swap, text)
    text = HOLD_RE.sub(lambda m: held[int(m.group(1))], text)
    return text, sorted(found, key=lambda f: f[3])


def findings(text):
    return apply_rules(text)[1]


def rewrite(text):
    return apply_rules(text)[0]


# ── reading prose out of an HTML file, and writing it back ──────────────────
# `check_renames.py` masks non-prose by substituting spaces, which is right for
# a report and useless for a fix: the offsets it yields do not map back. This
# splits instead, so the untouchable spans survive byte for byte and only the
# text between them is rewritten.
SPLIT_RE = re.compile(r"(<(?:pre|code)\b.*?</(?:pre|code)>"
                      r"|<span class=\"acro-exp\">\([^<]*?\)</span\s*>"
                      r"|<[^>]*>)", re.S | re.I)


def html_parts(text):
    """[(is_prose, chunk)] — concatenating the chunks returns the input."""
    return [(i % 2 == 0, part) for i, part in enumerate(SPLIT_RE.split(text))]


def prose_of(text):
    """The prose chunks, newline-joined — never concatenated.

    Concatenating them was the first version and it invented words: `<b>machine
    </b>otherwise` read as **machineotherwise**, which is not in `ISE_KEEP`, so
    the rule offered *machineotherwize*. Thirty-odd findings were that shape,
    including `corefour` and `linkyour` — the two `-our` words the stem floor is
    specifically there to keep out.

    **An element boundary is a word boundary**, which this repository already
    knows: `script.js` indexed `…modal editingvim starts…` for the same reason
    and could not find the topic named Vim. It arrives here as a different
    symptom of the same missing separator.

    It mattered only to the report — `fix()` always rewrote each chunk on its
    own — and a report that disagrees with the fix beside it is the worse of the
    two bugs, because it is the one a person reads."""
    return "\n".join(c for keep, c in html_parts(text) if keep)


def walk_json(node, keys, path=()):
    """Yield (path, string) for every prose string in a parsed JSON document."""
    if isinstance(node, dict):
        for k, v in node.items():
            if isinstance(v, str):
                if keys is None or k in keys:
                    yield path + (k,), v
            else:
                yield from walk_json(v, keys, path + (k,))
    elif isinstance(node, list):
        for i, v in enumerate(node):
            if isinstance(v, str):
                if keys is None:
                    yield path + (i,), v
            else:
                yield from walk_json(v, keys, path + (i,))


def json_indent(text, default=2):
    """The file's own indent, so a one-word fix is a one-line diff.

    Hardcoding 2 reformatted `domain-intros.json` — **604 changed lines for ten
    replacements** — which is not a cosmetic problem: a diff nobody can read is
    a diff nobody reviews, and this tool's whole claim is that its 2,192 edits
    were looked at.
    """
    for line in text.split("\n")[1:]:
        if line.strip():
            return len(line) - len(line.lstrip(" ")) or default
    return default


def set_json(node, path, value):
    for step in path[:-1]:
        node = node[step]
    node[path[-1]] = value


def sources():
    """[(label, kind, path)] — every file the convention covers."""
    out = [(p.name, "html", p) for p in sorted(DATA.glob("*.html"))]
    out += [(name, "json", DATA / name) for name in sorted(JSON_PROSE)]
    return out


def scan():
    """[(label, found, replacement, rule, context)] across every source."""
    hits = []
    for label, kind, path in sources():
        text = path.read_text(encoding="utf-8")
        if kind == "html":
            blobs = [c for keep, c in html_parts(text) if keep]
        else:
            blobs = [s for _, s in walk_json(json.loads(text), JSON_PROSE[label])]
        for blob in blobs:
            for rule, found, new, at in findings(blob):
                hits.append((label, found, new, rule, blob[max(0, at - 38):at + 38]))
    return hits


def fix():
    """Apply, prose only. -> [(label, replacements)]"""
    changed = []
    for label, kind, path in sources():
        text = path.read_text(encoding="utf-8")
        if kind == "html":
            parts = html_parts(text)
            out = "".join(rewrite(c) if keep else c for keep, c in parts)
        else:
            doc = json.loads(text)
            for jpath, s in list(walk_json(doc, JSON_PROSE[label])):
                new = rewrite(s)
                if new != s:
                    set_json(doc, jpath, new)
            out = json.dumps(doc, indent=json_indent(text), ensure_ascii=False) + "\n"
            if json.loads(out) == json.loads(text):
                out = text
        if out != text:
            n = sum(1 for f in findings(prose_of(text) if kind == "html"
                                        else "\n".join(s for _, s in walk_json(
                                            json.loads(text), JSON_PROSE[label])))
                    if f[0] not in LEFT_ALONE)
            path.write_text(out, encoding="utf-8")
            changed.append((label, n))
    return changed


def self_test():
    """The decisions, on fixtures. The exclusions are the half worth testing."""
    F = [
        # the -ise rule, and the words it must not touch
        ("organisation", "organization"), ("prioritise", "prioritize"),
        ("Authorised", "Authorized"), ("SANITISE", "SANITIZE"),
        ("memoisation", "memoization"), ("categorised", "categorized"),
        ("compromise", None), ("enterprise", None), ("otherwise", None),
        ("surprised", None), ("exercises", None), ("advertising", None),
        ("malvertising", None), ("denoise", None), ("expertise", None),
        ("unsupervised", None), ("wise", None), ("raise", None), ("noise", None),
        ("bitwise", None), ("Piecewise", None), ("elementwise", None),
        # the adjectives the suffix list once stopped short of
        ("organisational", "organizational"), ("Organisationally", "Organizationally"),
        ("recognisable", "recognizable"), ("generalisable", "generalizable"),
        ("advisable", None), ("improvisational", None), ("revisable", None), ("disable", None),
        # -yse, and the plural that is not a verb
        ("analyse", "analyze"), ("analyser", "analyzer"), ("analyses", None),
        ("analysis", None), ("analyst", None),
        # -our, and the short words the stem floor keeps out without naming them
        ("behaviour", "behavior"), ("Behavioural", "Behavioral"),
        ("colourful", "colorful"), ("favourite", "favorite"),
        ("neighbouring", "neighboring"), ("rigour", "rigor"),
        # -hood, which the suffix list stopped short of until the 267th wave found
        # neighbourhood in three cards' prose
        ("neighbourhood", "neighborhood"), ("Neighbourhoods", "Neighborhoods"),
        ("four", None), ("hour", None), ("tour", None), ("pour", None),
        ("your", None), ("flour", None), ("our", None), ("sour", None),
        ("detour", None), ("glamour", None),
        # the dictionary, and the American forms that must survive a second pass
        ("Defence", "Defense"), ("Practising", "Practicing"),
        ("enrol", "enroll"), ("Enrols", "Enrolls"), ("Tunnelling", "Tunneling"), ("wilful", "willful"),
        ("tunnel", None), ("enroll", None), ("tunneling", None), ("willful", None),
        ("licensed", None), ("license", None), ("program", None), ("practice", None),
        ("installed", None), ("controlled", None), ("enrolled", None),
        ("greyhound", None), ("ThinkCentre", None), ("center", None), ("analyze", None),
        # a prefix is part of the word, and the American prefixed forms survive
        ("unlabelled", "unlabeled"), ("Relabelled", "Relabeled"), ("mislabelled", "mislabeled"),
        ("misjudgement", "misjudgment"), ("UNLABELLED", "UNLABELED"),
        ("unmodellable", "unmodelable"),
        ("unlabeled", None), ("relabeled", None), ("prefix", None), ("reinstall", None),
        # the allow phrase, and the same word without it
        ("Fibre Channel", None), ("fibre channel zoning", None),
        ("fibre", "fiber"), ("Wi-Fi and Fibre Are", "Wi-Fi and Fiber Are"),
    ]
    # Every dictionary entry through the whole pipeline, derived rather than
    # picked. The hand-picked version had eleven of the sixty and none of the
    # one that overlapped a rule.
    F += list(IRREGULAR.items())
    bad = 0
    for src, want in F:
        got = rewrite(src)
        expect = want if want is not None else src
        if got != expect:
            bad += 1
            print(f"FAIL : {src!r} -> {got!r}, expected {expect!r}")

    # A fix must never disturb a tag, a code block or a generated expansion.
    SAMPLE = ('<div class="topic" data-x="behaviour">behaviour '
              '<code>--colour behaviour</code> '
              '<span class="acro-exp">(Behaviour Analytics)</span> colour</div>')
    out = rewrite_html(SAMPLE)
    for must in ('data-x="behaviour"', "<code>--colour behaviour</code>",
                 '<span class="acro-exp">(Behaviour Analytics)</span>'):
        if must not in out:
            bad += 1
            print(f"FAIL : the fix disturbed {must!r}")
    if ">behavior " not in out or " color<" not in out:
        bad += 1
        print(f"FAIL : the fix missed the prose in {out!r}")

    # An element boundary is a word boundary, and the report has to agree with
    # the fix about that or it reports words neither file contains.
    SPLIT = "<b>machine</b>otherwise <i>core</i>four <a>link</a>your"
    if findings(prose_of(SPLIT)) or rewrite_html(SPLIT) != SPLIT:
        bad += 1
        print(f"FAIL : a word split by a tag was read as one word — {rewrite_html(SPLIT)!r}")

    # A sentence about the two spellings is reported and never rewritten. The
    # first two are the regex cards the sweep broke, as they read before it.
    CONTRAST = ['<td>colou?r → "color" or "colour"</td>',
                '<td><code>colou?r</code> → "color", "colour"</td>',
                "gray or grey", "organize (organise in British English)"]
    for src in CONTRAST:
        hit = [f for f in findings(prose_of(src)) if f[0] == "contrast"]
        if rewrite_html(src) != src or not hit:
            bad += 1
            print(f"FAIL : a contrast between spellings was rewritten or missed — "
                  f"{src!r} -> {rewrite_html(src)!r}")
    # …and a window, not a paragraph: the same word a sentence away is prose.
    FAR = "The colour is set here. " + "Nothing about spelling. " * 3 + "Pick a color."
    if "colour" in rewrite_html(FAR):
        bad += 1
        print(f"FAIL : the contrast window reached into another sentence — {FAR!r}")

    # A word choice is found like a spelling and never rewritten, and a longer
    # word that merely ends in one is not it: `aftermaths` holds `maths`.
    WORDS = [("maths", True), ("Applied Maths", True), ("a fortnight", True),
             ("FORTNIGHTLY", True), ("Postcodes", True), ("aftermath", False),
             ("aftermaths", False), ("math", False), ("two weeks", False),
             ("postal code", False), ("ZIP code", False)]
    for src, want in WORDS:
        hit = [f for f in findings(src) if f[0] == "word choice"]
        if rewrite(src) != src or bool(hit) != want:
            bad += 1
            print(f"FAIL : the word choice in {src!r} was rewritten, missed or invented")

    print(f"check_spelling self-test: {len(F) + len(CONTRAST) + len(WORDS) + 6} fixtures, "
          f"{bad} failure(s).")
    return 1 if bad else 0


def rewrite_html(text):
    return "".join(rewrite(c) if keep else c for keep, c in html_parts(text))


def main():
    args = sys.argv[1:]
    if "--self-test" in args:
        return self_test()
    if "--list" in args:
        print(f"-ise      rule, {len(ISE_KEEP)} exception(s): {', '.join(sorted(ISE_KEEP))}")
        print(f"-yse      rule, {len(YSE_KEEP)} exception(s): {', '.join(sorted(YSE_KEEP))}")
        print(f"-our      rule, {len(OUR_KEEP)} exception(s): {', '.join(sorted(OUR_KEEP))}")
        print(f"irregular dictionary, {len(IRREGULAR)} entr(ies)")
        print(f"vocabulary, {len(VOCABULARY)} word choice(s), reported and never rewritten: "
              f"{', '.join(VOCABULARY)}")
        return 0
    if "--fix" in args:
        changed = fix()
        for label, n in changed:
            print(f"  {label:<26} {n:>5} replacement(s)")
        print(f"\n{sum(n for _, n in changed):,} replacement(s) across {len(changed)} file(s).")
        return 0

    hits = scan()
    if "--census" in args:
        import collections
        by_word = collections.Counter((f.lower(), n.lower(), r) for _, f, n, r, _ in hits)
        for (found, new, rule), n in by_word.most_common():
            print(f"  {n:>5}  {found:<18} -> {new:<18} {rule}")
        print(f"\n{len(by_word)} distinct word(s), {len(hits):,} occurrence(s).")
        return 1 if hits else 0

    for label, found, new, rule, ctx in hits[:400]:
        if rule == "contrast":
            print(f"{label}: {found} sits beside {new} — a sentence about the two spellings. "
                  f"--fix leaves it alone; put the pair in <code>\n"
                  f"    …{' '.join(ctx.split())}…")
            continue
        if rule == "word choice":
            print(f"{label}: {found} is a word choice, not a spelling; American English says "
                  f"{new}. --fix leaves it for a person to rewrite the sentence\n"
                  f"    …{' '.join(ctx.split())}…")
            continue
        print(f"{label}: {found} -> {new}  [{rule}]\n    …{' '.join(ctx.split())}…")
    if len(hits) > 400:
        print(f"\n… and {len(hits) - 400:,} more. Run --census for the distinct words.")
    if hits:
        print(f"\n::error::{len(hits):,} British spelling(s). "
              f"CONTRIBUTING.md: the site is written in American English.")
        return 1
    print(f"0 British spelling(s) across {len(sources())} file(s) — "
          f"3 rules, {len(IRREGULAR)} dictionary entries and {len(VOCABULARY)} word choices.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
