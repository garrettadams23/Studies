#!/usr/bin/env python3
"""
check_error_codes.py — every error code a page names, the lookup answers.

The header's error-code lookup (script.js, stOpenErrorCodes) answers from
data/error-codes.json. The topics name codes too, and the two lists were kept
apart: the owner typed 0x80070001, which Intune shows for a Win32 app whose
installer returned 1, and the lookup had nothing. When that row went in, the
site's own pages turned out to name fourteen more codes the lookup could not
answer. Reading Microsoft's page for each one showed four of the site's own
claims wrong: 0x87D00269 is a management point that cannot be found, not
content missing from every distribution point; 0x801C03EA is TPM attestation,
and the device cap belongs to 0x80180013; 80070774 is a domain controller that
cannot be found, not name resolution; and a ccmsetup card listed 1603 and
0x87D00227 as exit codes, where Microsoft's table has six and neither of them.
No Microsoft reference gives 0x80220014 or 0x87D00267 a meaning, so the rows
that gave them one went. A code on a page with no row is a claim nobody has
checked against Microsoft yet, and this fails until somebody has.

What counts as named:

  * `0x` and eight hex digits anywhere in a page's visible text, when the
    value is a failure: 0x80000000 and above, which takes in HRESULT failures
    (0x8...) and NTSTATUS errors (0xC...). Lower values are not error codes
    on this site: 0x47455420 is "GET " in ASCII and 0x499602D2 is 1234567890.
  * eight hex digits with no prefix, starting with 8 or C, inside a <code>
    element, the way Windows prints some codes (80070774). Outside <code> a
    bare eight-digit number is too often a number, so write a code in prose
    with its 0x.

HTML comments are not visible text, so a fact anchor's codes do not count.
Decimal codes (1603, 3010) are not scanned: in prose they cannot be told from
other numbers.

Answered means what the lookup itself does: a row with that value, or, for
0x8007xxxx, a row for the Windows error xxxx it wraps.

Usage:
    python3 tools/check_error_codes.py
    python3 tools/check_error_codes.py --self-test
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

COMMENT_RE = re.compile(r"<!--.*?-->", re.S)
CODE_EL_RE = re.compile(r"<code\b[^>]*>(.*?)</code>", re.S | re.I)
TAG_RE = re.compile(r"<[^>]+>")
PREFIXED_RE = re.compile(r"\b0x([0-9A-Fa-f]{8})\b")
BARE_RE = re.compile(r"(?<![0-9A-Za-z])([8Cc][0-9A-Fa-f]{7})(?![0-9A-Za-z])")
FAILURE = 0x80000000


def row_values(doc):
    """The integer value of every row's code, as the lookup reads it."""
    values = set()
    for row in doc.get("codes", []):
        code = row["code"]
        values.add(int(code, 16) if code.lower().startswith("0x") else int(code))
    return values


def answered(value, values):
    """True if the lookup finds a row: the value itself, or the Windows error
    a 0x8007xxxx wraps."""
    if value in values:
        return True
    return value >> 16 == 0x8007 and (value & 0xFFFF) in values


def named_codes(html):
    """(value, line, as written) for each code the visible text names."""
    # Blank comments out character for character, so line numbers still hold.
    visible = COMMENT_RE.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), html)
    found = []
    line_at = lambda pos: visible.count("\n", 0, pos) + 1
    for m in PREFIXED_RE.finditer(visible):
        value = int(m.group(1), 16)
        if value >= FAILURE:
            found.append((value, line_at(m.start()), m.group(0)))
    for el in CODE_EL_RE.finditer(visible):
        inner = TAG_RE.sub(lambda t: " " * len(t.group(0)), el.group(1))
        for m in BARE_RE.finditer(inner):
            if not re.search(r"\d", m.group(1)):
                continue
            value = int(m.group(1), 16)
            found.append((value, line_at(el.start(1) + m.start()), m.group(1)))
    return found


def unanswered(pages, values):
    """[(file, line, as written)] for the named codes the lookup cannot answer."""
    out = []
    for name, html in pages:
        for value, line, text in named_codes(html):
            if not answered(value, values) and (name, line, text) not in out:
                out.append((name, line, text))
    return out


def self_test():
    """The fixtures are the decisions that make a finding or hide one: a row,
    a 0x8007 wrapper of a decimal row, a comment, a low value, a bare code in
    and out of <code>, and letter case."""
    doc = {"codes": [{"code": "1603"}, {"code": "0x87D00269"}, {"code": "0x80004005"}]}
    values = row_values(doc)
    cases = [
        ("a code with a row", "<td>0x80004005</td>", []),
        ("lowercase finds its row", "<td>0x87d00269</td>", []),
        ("0x8007 wraps a decimal row", "<code>0x80070643</code>", []),
        ("a code with no row", "<td>0x80220014</td>", [("t", 1, "0x80220014")]),
        ("a wrapper with no row inside", "x\n0x80070002 y", [("t", 2, "0x80070002")]),
        ("a fact anchor does not count", "<!-- fact: 0x80220014 | source: x -->", []),
        ("a low value is not a code", "<code>0x47455420</code>", []),
        ("bare inside code", "<code>80070774</code>", [("t", 1, "80070774")]),
        ("bare outside code is a number", "<td>80070774</td>", []),
        ("bare with a row's wrapper", "<code>80070643</code>", []),
        ("bare all letters is not a code", "<code>CAFEBABE</code>", []),
        ("a span inside code", '<code><span class="k">C0000142</span></code>',
         [("t", 1, "C0000142")]),
        ("line numbers survive a comment",
         "<!-- one\ntwo -->\n<td>0x80220014</td>", [("t", 3, "0x80220014")]),
    ]
    bad = 0
    for name, html, expect in cases:
        got = unanswered([("t", html)], values)
        if got != expect:
            bad += 1
            print(f"FAIL : {name} — expected {expect}, got {got}")
    print(f"check_error_codes self-test: {len(cases)} fixtures, {bad} failure(s).")
    return 1 if bad else 0


def main():
    if "--self-test" in sys.argv:
        return self_test()
    doc = json.loads((DATA / "error-codes.json").read_text(encoding="utf-8"))
    values = row_values(doc)
    pages = [(p.name, p.read_text(encoding="utf-8")) for p in sorted(DATA.glob("*.html"))]
    named = {v for _, html in pages for v, _, _ in named_codes(html)}
    missing = unanswered(pages, values)
    if missing:
        for name, line, text in missing:
            print(f"data/{name}:{line}: {text} is named on the page and the lookup has no row for it")
        print(f"\n{len(missing)} named code(s) the error-code lookup cannot answer. Read Microsoft's "
              "page for each, check the page's claim against it, and add the row to "
              "data/error-codes.json with its source; if no Microsoft page has the code, the "
              "page should not state what it means.")
        return 1
    print(f"Error codes agree — the lookup answers all {len(named)} codes the pages name.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
