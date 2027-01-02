#!/usr/bin/env node
/**
 * query_probe.mjs — what does a reader get when they type what they would type?
 *
 * `search_test.mjs` is the gate: fixtures that must keep working, ceilings that
 * must not be breached. This is the census beside it. It asks a different and
 * softer question — **if a real person came to this site with a real question,
 * would they find the card that answers it?** — over a standing list of queries
 * grouped by who is asking.
 *
 * It exits 0 whatever it finds. A zero here is a finding, not a failure.
 *
 * ## Why this is worth a file
 *
 * Two batches of these queries, run by hand, found five things nothing else on
 * the site could have found: two content gaps that became cards, four places
 * where the site names something one way and readers name it the other, and two
 * structural limits in the matcher. None of them are visible to the depth
 * report, the orphan report, the duplicate census or the linter, because all of
 * those look at what is *there*. This looks at what a reader asked for.
 *
 * Run by hand it also evaporated: the queries lived in a scratch file. Checked
 * in, the zero count is a tracked number like the thin count and the orphan
 * count, and the next session starts from what this one learned.
 *
 * ## The three kinds of zero, and only one is a missing card
 *
 * This is the discipline, and it matters more than the list:
 *
 *   1. **The site says it in the other word.** `impostor syndrome` found
 *      nothing while two cards covered it, because the site spells it
 *      *imposter*. `log4j`, `writing a cv` and `non technical manager` were the
 *      same shape. **Fix in prose** — name both words. It is better writing
 *      anyway, and cheaper than any matcher.
 *   2. **The question is real and the card was not there.** `phishing email
 *      reported` returned nothing against eleven phishing topics, none of which
 *      was "somebody just told me, what now". **Write the card** — but verify
 *      with `near_duplicates.py --title` first.
 *   3. **The question is real and the answer is a phrase, not a card.**
 *      `laptop won't turn on`, `git detached head`, `terraform state locked`.
 *      The site has the technology card for each and phrases none of them as a
 *      symptom. **Leave these alone.** Seeding symptom phrases into cards is
 *      keyword stuffing with a rationalisation attached; a symptom index is a
 *      different product from a reference, and this is a reference.
 *
 * Kind three is the majority and it is the one that tempts. If a pass over this
 * report produces edits to more than two or three cards, it has stopped being
 * an audit.
 *
 * ## The one kind-1 zero whose kind-1 remedy is wrong
 *
 * Kind 1's example is a spelling — the site writes *imposter*, the reader types
 * *impostor* — and its remedy is to name both words in the card. That works
 * because it is **one word**, chosen once, in one place.
 *
 * `should i specialise or generalise` looks identical and is not. The site is
 * written in American English by convention (`CONTRIBUTING.md`, enforced through
 * `data/renames.json`), so the disagreement is not a word the writer picked; it
 * is an orthographic rule applied to every word of its shape. Naming both
 * spellings in the card closes exactly this query and no other, and doing it
 * everywhere is the keyword stuffing kind 3 forbids, dressed as an accommodation
 * to readers.
 *
 * So the test that separates them: **could the writer have chosen the reader's
 * word without changing anything else?** If yes it is kind 1 and belongs in the
 * prose. If the reader's word is the site's own word under a spelling rule, the
 * card is not the place — the matcher is, and `script.js` carries the
 * `-ise`/`-ize` equivalence for the same reason it carries `3-way`/`three-way`:
 * the site and the reader disagree and neither of them is wrong.
 *
 * ## Telling kind 2 from kind 3, because the first version of this got one wrong
 *
 * `wifi keeps dropping` was listed above as kind 3 — *the site has the
 * technology card*. It had five wireless topics, so that was true at the level
 * it was checked. It was false one level down: the troubleshooting card covered
 * roaming and "it's slow", and its table's one drop row is *drops during a call
 * while walking*. A client that drops while **stationary** is a different fault,
 * and grepping the domain for its causes returned **zero** for radar events,
 * Protected Management Frames, RADIUS `Session-Timeout` and rekeying.
 *
 * So the test is not *does a card on this technology exist*. It is:
 *
 *     name the specific fault the question implies, then grep the domain for
 *     its causes. Kind 3 is when they are there and only the reader's word is
 *     missing. Kind 2 is when the count comes back zero.
 *
 * Every remaining zero has now been through it, and the results split three ways:
 *
 *   * **kind 3, confirmed** — `docker image too big` (multi-stage builds,
 *     `.dockerignore`, layer caching and image size are all in `devops`). The
 *     answer is written out; only the phrasing is absent.
 *   * **kind 3, and wrong.** `laptop won't turn on` and `outlook won't connect`
 *     were recorded here as kind 3 and were nothing of the kind. Their zeros
 *     were the *matcher*: `won't` is not the string `will`, so it survived into
 *     the all-your-words conjunction as a hard requirement almost no card can
 *     satisfy. `laptop will not turn on` returned twenty-five cards the whole
 *     time. Both answer now, and neither needed a word of prose changed — see
 *     the contraction note on `WIDE_STOP` in `script.js`.
 *
 *     The lesson is a rule, and it belongs beside the three kinds above:
 *     **a kind-3 call is a decision not to write something, and it is only sound
 *     once the matcher has been ruled out.** Retype the query with its
 *     contractions expanded, and with its rarest word alone, before concluding
 *     the corpus is at fault.
 *   * **kind 2** — `wifi keeps dropping` and `vpn keeps disconnecting`, above.
 *   * **kind 1** — `git detached head` and `terraform state locked`. The site
 *     *described* both states and named neither: the reflog card tells you to
 *     run `git checkout HEAD@{1}` without saying it detaches HEAD, and then goes
 *     looking for the "dangling" commits that causes. Fixed in prose, which the
 *     rules above call the right answer for kind 1 and better writing anyway.
 *
 * `git detached head` now answers. `terraform state locked` still does not: the
 * matcher wants its three words near each other, and the prose says "a lock held
 * by nothing" and `force-unlock`. **It is left that way on purpose.** The edit
 * was worth making because a lock outliving a killed run was missing from the
 * corpus — `force-unlock` appeared zero times in it — and rewording a sentence
 * to sit better with this matcher is the keyword stuffing the rules above
 * forbid. A zero that stays zero after a justified fix is a better record than a
 * sentence bent to close it.
 *
 * The correction matters more than the two cards did. A kind-3 call is a
 * decision not to write something, and it was being made from a topic list.
 *
 * ## What the count was worth before every query carried a `want`
 *
 * The third field below existed for a year and was filled in for **one** of the
 * seven reader groups. The other 66 queries were scored by result count alone —
 * the middle row of the three-shapes table this project wrote down a session
 * earlier and then did not apply here:
 *
 *   | Asserts                     | Passes when                 |
 *   | it did not throw            | the feature is broken       |
 *   | it returned something       | the something is wrong      |
 *   | it returned the right thing | —                           |
 *
 * Filling `want` in for all of them moved the headline from **72 of 78
 * answered** to **57**, and the fifteen it exposed are the whole value of the
 * exercise. `printer offline` returned exactly one card — *Bettercap — The MITM
 * Framework* — and had been scored as answered since the file was written. `how
 * do adults learn` missed a topic **titled** *How Adults Actually Learn*.
 *
 * A `want` is only written where one card is the defensible answer. Six queries
 * have none — `user forgot password`, `account keeps locking out`, `log4j`,
 * `what is a symlink`, `memory leak in production`, `leaving a job well`,
 * `evidence for an audit` — and those stay scored by count, because inventing a
 * target to make the number move would be the measurement lying in the other
 * direction. Two of them are content gaps worth a card and are named in
 * plan.md rather than guessed at here.
 *
 * ## The fifteen split three ways, and only one way was the corpus
 *
 * Read one at a time against the wanted card's own text:
 *
 *   1. **One word too many** (9). The subject word is in the card and a filler
 *      word beside it is not. `do we need iso 27001` missed a card titled ISO
 *      27001 over *need*; `check disk space` missed *"The Disk Is Full"* over
 *      *check*. Fixed in the matcher — see the relaxation stage in `script.js`,
 *      which closed three of the nine and left the rest to prose because the
 *      word it would have had to drop was the reader's subject.
 *   2. **The strict stage stopped on a worse card** (2). `kill a process` and
 *      `writing a detection` are in one card each as a literal phrase, so the
 *      search never widens to the card actually about them. That is the
 *      documented "stopped at the first stage that finds anything", meeting a
 *      case where the first stage is right about the words and wrong about the
 *      subject. Recorded, not fixed: preferring a later stage needs ranking,
 *      and this matcher is a filter.
 *   3. **The card does not use the reader's word** (4, and rising as the
 *      matcher takes work off the pile). The Git advanced-workflows card never
 *      says *merge conflict*; the adult-learning card says *spacing* and never
 *      *spaced repetition*; the JML card says *joiner* and never *new starter*.
 *      This is kind 1 above, and the rule for it has not changed: **fix in
 *      prose, because it is better writing anyway.**
 *
 * The split is the finding. Before `want` was filled in, all fifteen looked
 * like the same thing — and twelve of them looked like nothing at all.
 *
 * Usage:
 *   node tools/query_probe.mjs              # every query, grouped by reader
 *   node tools/query_probe.mjs --zero       # only the ones that found nothing
 *   node tools/query_probe.mjs --reader "service desk"
 *   node tools/query_probe.mjs --self-test   # the staleness check, on fixtures
 *   node tools/query_probe.mjs --draft cloud draft.html   # what a topic not yet
 *                                                         # spliced would move
 */

import { existsSync, readFileSync } from "fs";
import { resolve } from "path";

/**
 * The browser, resolved at the moment one is needed rather than at import.
 *
 * It used to be a top-level `await` beside the imports, and that is a real
 * failure rather than a style point: `--self-test` needs no browser and no
 * built page — it runs `staleReason` and the plan-row reader over fixtures —
 * but the resolution ran first and `process.exit(2)` before the flag was ever
 * read. `make check` is deliberately browser-free, so the workflow job that
 * runs it installs no Node toolchain, and the step went red on every push:
 *
 *     Run node tools/query_probe.mjs --self-test
 *     error: playwright not found. Run: npm install playwright
 *     Process completed with exit code 2.
 *
 * **A self-test that cannot run without the dependency it is there to avoid
 * is not a self-test**, and this one had been failing on `main` for four runs
 * while `make all` was green on every machine that had Playwright — which is
 * the same green-locally-red-on-the-server split `check_gates.py` was written
 * for, arriving through a different door: the two lists agreed, and one entry
 * on them needed something one job did not have.
 */
async function browserFor(what) {
  try {
    return (await import("playwright")).chromium;
  } catch {
    for (const base of ["/opt/node22/lib/node_modules", "/usr/lib/node_modules",
                        "/usr/local/lib/node_modules"]) {
      try {
        return (await import(`${base}/playwright/index.mjs`)).chromium;
      } catch { /* try the next one */ }
    }
    console.error(`error: playwright not found, and ${what} needs a browser. `
                  + `Run: npm install playwright`);
    process.exit(2);
  }
}

const ROOT = resolve(new URL("..", import.meta.url).pathname);
const PAGE = `file://${ROOT}/index.html`;

// Deferred for the same reason, and it is the same bug one line down: a
// fixture run does not read the built page, so requiring one turns a fresh
// clone into an exit 2 before the first fixture.
function requireBuiltPage() {
  if (!existsSync(`${ROOT}/index.html`)) {
    console.error("error: index.html does not exist — run 'python build.py' first.");
    process.exit(2);
  }
}

const args = process.argv.slice(2);
const ONLY_ZERO = args.includes("--zero");
// Checking the plan row against a filtered run would compare the whole row to
// part of a census, and pass or fail for the wrong reason.
const CHECK_PLAN = args.includes("--check-plan");
const READER_ARG = args.includes("--reader");
const READER = args.includes("--reader") ? args[args.indexOf("--reader") + 1] : "";
// The draft screen at the end of this file, in place of the census.
const DRAFT_AT = args.indexOf("--draft");
const DRAFT = DRAFT_AT >= 0 ? args.slice(DRAFT_AT + 1, DRAFT_AT + 3) : null;

// Grouped by who is asking, because that is how the gaps cluster. A query that
// has been investigated and left alone deliberately carries `keep`, naming which
// kind of zero it is — otherwise every future session re-derives it.
//
// A third field, `want`, names the topic the query should reach. It is optional
// and filled in as queries are revisited, but where it is present it changes the
// verdict: a query that comes back with cards, none of them the one it was
// asking for, is a miss wearing a result count. `standups` returned one card
// about remote work and was scored as answered for as long as counting was the
// only test — the same failure `search_test.mjs` fixed in its known-miss list,
// arriving here later for the same reason.
const READERS = [
  ["a service desk engineer", [
    ["my computer is slow", "", "ops/why-is-my-laptop-slow-the-commonest-ticket-worked-properly"],
    ["why is my laptop slow", "", "ops/why-is-my-laptop-slow-the-commonest-ticket-worked-properly"],
    ["printer offline", "", "hw/printers-mfps-technologies-drivers-print-servers-secure-rele"],
    ["user forgot password"],
    ["shared drive not mapping", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    ["account keeps locking out"],
    ["group policy not applying", "", "infra/processing-order-precedence-lsdou-enforcement-loopback"],
    ["mailbox full", "", "m365/retention-litigation-hold-archiving-legals-requirements-in-m"],
    ["onboarding a new starter", "", "m365/joiner-mover-leaver-in-m365-terms-the-process-that-prevents-"],
    ["leaver checklist", "", "m365/joiner-mover-leaver-in-m365-terms-the-process-that-prevents-"],
    ["asset tagging", "", "infra/labeling-asset-tagging-the-boring-discipline-that-pays-out-a"],
    ["writing a ticket", "", "ops/writing-a-ticket-someone-else-can-solve"],
    ["angry user on the phone", "", "ops/difficult-conversations-angry-users-vip-pressure-saying-no"],
    ["explaining to a non technical manager", "",
     "ops/explaining-technical-things-to-non-technical-people-a-repeat"],
    ["wifi keeps dropping", "", "net/wireless-troubleshooting-roaming-sticky-clients-its-slow"],
    ["vpn keeps disconnecting", "", "net/vpns-tunneling-secure-connections-over-untrusted-networks"],
    ["laptop won't turn on", "", "hw/post-beep-codes-diagnostic-leds-reading-a-machine-that-will-"],
    ["outlook won't connect", "", "m365/the-m365-troubleshooting-playbook-tenant-identity-license-po"],
    // ── batch two ──
    ["bitlocker recovery key", "", "endpoint/bitlocker-at-scale-silent-enablement-key-escrow-recovery"],
    ["reset a user's mfa"],
    ["user left who gets their files", "", "m365/joiner-mover-leaver-in-m365-terms-the-process-that-prevents-"],
    ["why is the wifi slow in one room", "", "net/wireless-troubleshooting-roaming-sticky-clients-its-slow"],
    ["screen sharing with a user", "", "ops/remote-support-skills-screen-shares-phone-only-diagnosis-gui"],
    // ── batch nine ──
    ["teams meeting audio not working", "",
     "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    // ── batch eleven ──
    ["my email went to spam", "", "threat/email-authentication-spf-dkim-dmarc"],
    ["is this email a scam", "",
     "sec/phishing-beyond-email-smishing-vishing-and-qr-code-scams"],
    // ── batch twelve ──
    ["shared mailbox or distribution list", "",
     "m365/microsoft-365-groups-the-object-underneath-teams-sharepoint-"],
    ["the meeting invite is an hour out", "",
     "m365/calendar-time-zones-why-the-invite-lands-an-hour-out"],
    ["setting up a new laptop", "",
     "endpoint/windows-autopilot-zero-touch-provisioning"],
    // ── batch thirteen ──
    ["onedrive is not syncing"],
    ["teams keeps signing me out"],
    ["the user says the file is gone",
     "kind 3 — the recovery ladder is real and spread across three m365 cards (site recycle bin, retention, backup); no single card is the defensible want. Since the third wave it scores answered, by coincidence: the Windows built-in tools topic holds all four words, `user` only inside the expansion of UDP, and relaxation widens that one match to 31 cards. One is the retention card; the rest are not about a lost file. In the eighth wave search stopped matching inside acronym expansions, and this query went back to zero, which is what a reader gets. Its four words are common enough that a new topic can hold all of them by chance: the seventeenth wave's threat intelligence topic and the eighteenth's Microsoft 365 Apps topic each did, in unrelated sentences, and each time relaxation widened that one topic to 33 cards. Both times the topic's phrase was reworded and this note kept, because 33 wrong cards serve the reader worse than none"],
    // ── batch fourteen ──
    ["the printer is printing garbage", "",
     "hw/printers-mfps-technologies-drivers-print-servers-secure-rele"],
    ["i cannot install software",
     "wide and inherent — `install` and `software` are ordinary words here, and since the twentieth wave 61 topics hold both, one over the line; the 61st was the Ingress topic, on software that will never be patched again. No single card answers a request this vague: it is a permissions, a policy or a broken-installer ticket, and the reader's next sentence decides which"],
    ["my password expired and i cannot change it"],
    // ── batch sixteen ──
    ["the user cannot sign in on their phone"],
    ["the meeting room screen is blank", "",
     "hw/conference-room-technology-the-av-stack-and-why-it-always-br"],
    // ── batch seventeen ──
    ["how do i prove it is not the network",
     "wide and inherent, and the widest noun this site has: `network` is the only word left after the stop list drops `how do i prove it is not the`, and it is in a fifth of the corpus. The answer is inside the set — `ops` *Troubleshooting Like a Pro* and `net`'s own troubleshooting cards are all among its matches. Ranking would pick between them; this matcher is a filter"],
    ["the user has two accounts", "",
     "infra/one-user-two-accounts-how-sync-matches-people-and-fixing-the"],
    ["the software installed but does not appear", "",
     "endpoint/app-deployment-error-codes-intune-and-mecm-side-by-side-by-w"],
    // ── batch eighteen ──
    ["the user changed their name"],
    ["everyone in one office cannot print"],
    ["the new starter is missing from teams",
     "kind 3 — `starter` at 12 is the binding word and it is the reader's noun for a joiner. `m365` covers the fault as a mechanism: group-based licensing, license assignment, and the joiner half of joiner-mover-leaver. The lag between an account existing and Teams showing it is licensing, and the card says so in the site's words"],
    // ── twelfth wave: the owner's packaging and error-code items, added before their topics ──
    // Opened at 0 of 8: one zero, `0x87d1041c`, and seven that found other cards. Two of those,
    // `error 1603` and `exit code 3010`, reach cards that name the code in a list of weekly ones.
    ["msi vs exe", "", "endpoint/msi-exe-intunewin-what-each-package-is-and-how-it-installs"],
    ["what is an intunewin file", "", "endpoint/msi-exe-intunewin-what-each-package-is-and-how-it-installs"],
    ["silent install switches", "", "endpoint/msi-exe-intunewin-what-each-package-is-and-how-it-installs"],
    ["msiexec silent install", "", "endpoint/msi-exe-intunewin-what-each-package-is-and-how-it-installs"],
    ["0x87d1041c", "", "endpoint/app-deployment-error-codes-intune-and-mecm-side-by-side-by-w"],
    ["intune vs mecm error codes", "", "endpoint/app-deployment-error-codes-intune-and-mecm-side-by-side-by-w"],
    ["error 1603", "", "endpoint/app-deployment-error-codes-intune-and-mecm-side-by-side-by-w"],
    ["exit code 3010", "", "endpoint/app-deployment-error-codes-intune-and-mecm-side-by-side-by-w"],
    // ── two-hundred-and-fifty-fifth wave: the owner's architecture and supersedence items, added before their topics ──
    // Opened at 0 of 12: two zeros, `syswow64` a word the site had never written and `x86 vs x64` with both
    // words on the site but in no card together, and ten that found other cards. `wow6432node` reached one,
    // the MSI topic's trap row, which names the key and not why it exists.
    ["32 bit vs 64 bit", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["x86 vs x64", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["what does x86 mean", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["program files x86", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["syswow64 vs system32", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["wow6432node", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["is my windows 32 or 64 bit", "", "endpoint/32-bit-vs-64-bit-windows-x86-x64-arm64-what-wow64-redirects"],
    ["dependencies vs supersedence", "", "endpoint/dependencies-vs-supersedence-what-installs-first-and-what-ge"],
    ["intune app supersedence", "", "endpoint/dependencies-vs-supersedence-what-installs-first-and-what-ge"],
    ["win32 app dependencies", "", "endpoint/dependencies-vs-supersedence-what-installs-first-and-what-ge"],
    ["uninstall previous version", "", "endpoint/dependencies-vs-supersedence-what-installs-first-and-what-ge"],
    ["supersede an application", "", "endpoint/dependencies-vs-supersedence-what-installs-first-and-what-ge"],
    // ── sixteenth wave: MS-102's identity and Purview objectives, added before their topics ──
    // Opened at 0 of 13: nine zeros, `idfix` and `password writeback` among them, and four that
    // found other cards. `endpoint dlp` reached ten, none of them about Purview's endpoint agent.
    ["self service password reset", "", "m365/self-service-password-reset-password-protection-who-can-rese"],
    ["password writeback", "", "m365/self-service-password-reset-password-protection-who-can-rese"],
    ["banned password list", "", "m365/self-service-password-reset-password-protection-who-can-rese"],
    ["password does not meet the complexity requirements", "", "m365/self-service-password-reset-password-protection-who-can-rese"],
    ["administrative units", "", "m365/administrative-units-delegating-part-of-the-tenant-and-fenci"],
    ["restricted management administrative unit", "", "m365/administrative-units-delegating-part-of-the-tenant-and-fenci"],
    ["helpdesk admin for one office only", "", "m365/administrative-units-delegating-part-of-the-tenant-and-fenci"],
    ["idfix", "", "infra/preparing-active-directory-for-sync-duplicate-addresses-bad-"],
    ["upn suffix is local", "", "infra/preparing-active-directory-for-sync-duplicate-addresses-bad-"],
    ["duplicate proxyaddresses", "", "infra/preparing-active-directory-for-sync-duplicate-addresses-bad-"],
    ["sensitive information type regex", "", "m365/sensitive-information-types-endpoint-dlp-the-pattern-that-fi"],
    ["endpoint dlp", "", "m365/sensitive-information-types-endpoint-dlp-the-pattern-that-fi"],
    ["copy sensitive files to usb", "", "m365/sensitive-information-types-endpoint-dlp-the-pattern-that-fi"],
    // ── eighteenth wave: four of MD-102's seven gaps, added before their topics ──
    // Opened at 0 of 13: four zeros, `semi-annual` and `click-to-run` among them words the site had
    // never written, and nine that found other cards. `app control for business` reached 34, none about it.
    ["office deployment tool", "", "endpoint/microsoft-365-apps-deployment-the-office-deployment-tool-int"],
    ["setup.exe /configure", "", "endpoint/microsoft-365-apps-deployment-the-office-deployment-tool-int"],
    ["semi-annual enterprise channel", "", "endpoint/microsoft-365-apps-deployment-the-office-deployment-tool-int"],
    ["office click-to-run", "", "endpoint/microsoft-365-apps-deployment-the-office-deployment-tool-int"],
    ["delivery optimization", "", "endpoint/delivery-optimization-download-modes-peer-groups-where-windo"],
    ["port 7680", "", "endpoint/delivery-optimization-download-modes-peer-groups-where-windo"],
    ["peer to peer windows updates", "", "endpoint/delivery-optimization-download-modes-peer-groups-where-windo"],
    ["app control for business", "", "endpoint/app-control-for-business-managed-installers-audit-mode-the-a"],
    ["managed installer", "", "endpoint/app-control-for-business-managed-installers-audit-mode-the-a"],
    ["wdac audit mode", "", "endpoint/app-control-for-business-managed-installers-audit-mode-the-a"],
    ["windows backup for organizations", "", "endpoint/windows-backup-for-organizations-settings-restore-on-a-new-p"],
    ["restore settings on a new pc", "", "endpoint/windows-backup-for-organizations-settings-restore-on-a-new-p"],
    ["restore settings during autopilot", "", "endpoint/windows-backup-for-organizations-settings-restore-on-a-new-p"],
    // ── nineteenth wave: MD-102's last three gaps, added before their topics ──
    // Opened at 0 of 13: seven zeros, `hotpatch` and `copilot in intune` among them words the site had
    // never written, and six that found other cards. `policy configuration agent` reached 21, none about Intune.
    ["hotpatch", "", "endpoint/hotpatch-security-updates-without-a-restart-and-the-quarterl"],
    ["windows updates without restart", "", "endpoint/hotpatch-security-updates-without-a-restart-and-the-quarterl"],
    ["hotpatch baseline month", "", "endpoint/hotpatch-security-updates-without-a-restart-and-the-quarterl"],
    ["vbs not running", "", "endpoint/hotpatch-security-updates-without-a-restart-and-the-quarterl"],
    ["multi admin approval", "", "endpoint/multi-admin-approval-a-second-administrator-before-a-wipe-a-"],
    ["second admin must approve device wipe", "", "endpoint/multi-admin-approval-a-second-administrator-before-a-wipe-a-"],
    ["approver group", "", "endpoint/multi-admin-approval-a-second-administrator-before-a-wipe-a-"],
    ["approval request expired", "", "endpoint/multi-admin-approval-a-second-administrator-before-a-wipe-a-"],
    ["security copilot agents in intune", "", "endpoint/security-copilot-in-intune-copilot-the-agents-and-the-three-"],
    ["vulnerability remediation agent", "", "endpoint/security-copilot-in-intune-copilot-the-agents-and-the-three-"],
    ["policy configuration agent", "", "endpoint/security-copilot-in-intune-copilot-the-agents-and-the-three-"],
    ["copilot in intune", "", "endpoint/security-copilot-in-intune-copilot-the-agents-and-the-three-"],
    ["security compute units", "", "endpoint/security-copilot-in-intune-copilot-the-agents-and-the-three-"],
    // ── forty-fourth wave: the oldest dated claims, re-checked against Microsoft's current pages ──
    ["shared mailbox size limit", "", "m365/mailbox-types-delegation-user-shared-room-equipment"],
    ["message trace 90 days", "", "m365/message-trace-header-analysis-proving-where-a-message-died"],
    ["litigation hold business premium", "", "m365/retention-litigation-hold-archiving-legals-requirements-in-m"],
    ["gmsa password length", "", "infra/service-accounts-gmsa-and-retiring-the-shared-password"],
    // ── forty-fifth wave: the m365 claims from September, re-checked against Microsoft's pages ──
    ["quarantine retention period", "", "m365/eop-defender-for-office-anti-spam-anti-phish-safe-links-quar"],
    ["group expiration auto renew", "", "m365/teams-governance-sprawl-naming-expiry-the-guest-question"],
    ["admin.cloud.microsoft", "", "m365/m365-tenant-anatomy-the-tenant-its-domains-the-admin-centers"],
    // ── forty-sixth wave: the endpoint and infra claims from September, re-checked ──
    ["tombstone lifetime 60 days", "", "infra/ad-replication-how-changes-travel-and-triage-when-they-stop"],
    ["intune suite included in e3", "", "endpoint/the-intune-suite-what-it-adds-and-what-changed-in-2026"],
    // ── forty-ninth wave: Phase 11's tier-gating pass, redone against Microsoft's pages ──
    ["what does business premium include", "", "m365/licensing-without-tears-e3-e5-business-group-based-assignmen"],
    ["remediations license requirement", "", "endpoint/endpoint-analytics-proactive-remediations-measuring-and-self"],
    // ── fifty-sixth wave: AB-650's Copilot settings, read on Microsoft's pages, added before the topic ──
    ["turn off web search in copilot", "", "m365/microsoft-copilot-settings-where-each-control-lives-web-sear"],
    ["copilot ai providers subprocessor", "", "m365/microsoft-copilot-settings-where-each-control-lives-web-sear"],
    ["block copilot self-service purchase", "", "m365/microsoft-copilot-settings-where-each-control-lives-web-sear"],
    ["who can use copilot cowork", "", "m365/microsoft-copilot-settings-where-each-control-lives-web-sear"],
    ["copilot connectors synced vs federated", "", "m365/microsoft-copilot-settings-where-each-control-lives-web-sear"],
    // ── fifty-seventh wave: AB-650's agents, read on Microsoft's pages, added before the topic ──
    ["agent registry", "", "m365/agents-in-microsoft-365-the-agent-registry-entra-agent-id-wh"],
    ["ownerless agents", "", "m365/agents-in-microsoft-365-the-agent-registry-entra-agent-id-wh"],
    ["entra agent id sponsor", "", "m365/agents-in-microsoft-365-the-agent-registry-entra-agent-id-wh"],
    ["conditional access for agents", "", "m365/agents-in-microsoft-365-the-agent-registry-entra-agent-id-wh"],
    ["agent 365 license", "", "m365/agents-in-microsoft-365-the-agent-registry-entra-agent-id-wh"],
    // ── fifty-eighth wave: AB-650's monitoring of AI services, read on Microsoft's pages, added before the topic ──
    ["copilot credits spending policy", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    ["copilot usage report active users", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    ["copilot ai disclaimer", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    ["deferred release", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    ["targeted release retired", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    ["what is in microsoft 365 e7", "", "m365/licensing-without-tears-e3-e5-business-group-based-assignmen"],
    // ── fifty-ninth wave: AB-650's data readiness and Purview for AI, as cards, added before them ──
    ["restricted content discovery", "", "ai/data-governance-for-ai-oversharing-at-the-speed-of-search"],
    ["restricted sharepoint search retired", "", "ai/data-governance-for-ai-oversharing-at-the-speed-of-search"],
    ["sharepoint advanced management", "", "ai/data-governance-for-ai-oversharing-at-the-speed-of-search"],
    ["dlp for copilot prompts", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    ["dspm for ai", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    // ── sixtieth wave: AB-650's last gaps, as cards, added before them ──
    ["microsoft 365 backup restore points", "", "m365/backup-for-m365-why-native-retention-is-not-a-backup"],
    ["copilot only during the meeting", "", "m365/teams-policies-meeting-messaging-app-the-assignment-preceden"],
    ["network connectivity insights", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    // ── sixty-second wave: AZ-802's read-only and Azure domain controllers, added before the topic ──
    ["rodc password replication policy", "", "infra/read-only-domain-controllers-domain-controllers-in-azure-the"],
    ["denied rodc password replication group", "", "infra/read-only-domain-controllers-domain-controllers-in-azure-the"],
    ["domain controller in azure", "", "infra/read-only-domain-controllers-domain-controllers-in-azure-the"],
    ["rodc administrator role separation", "", "infra/read-only-domain-controllers-domain-controllers-in-azure-the"],
    // ── sixty-third wave: AZ-802's Azure Files and Azure File Sync, as a card, added before it ──
    ["azure file sync cloud tiering", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    ["sync group cloud endpoint server endpoint", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    ["replace a file server with azure files", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    // ── sixty-fourth wave: AZ-802's Hyper-V features, as a card, added before it ──
    ["powershell direct", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["hyper-v replica vs failover cluster", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["production checkpoint vs standard checkpoint", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["nested virtualization hyper-v", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    // ── sixty-fifth wave: AZ-802's Windows Server storage, as cards, added before them ──
    ["smb over quic", "", "infra/smb-nfs-at-scale-protocol-behavior-versions-why-file-workloa"],
    ["storage spaces direct", "", "infra/san-fabric-luns-zoning-multipathing-iscsi-vs-fibre-channel"],
    ["storage replica synchronous", "", "infra/san-fabric-luns-zoning-multipathing-iscsi-vs-fibre-channel"],
    // ── sixty-sixth wave: AZ-802's server security, added before the topic ──
    ["protected users group", "", "infra/hardening-windows-server-credential-guard-protected-users-th"],
    ["osconfig security baseline", "", "infra/hardening-windows-server-credential-guard-protected-users-th"],
    ["defender for servers plan 2", "", "infra/hardening-windows-server-credential-guard-protected-users-th"],
    ["credential guard lsa isolation", "", "infra/hardening-windows-server-credential-guard-protected-users-th"],
    // ── sixty-seventh wave: AZ-802's monitoring tools and SmartScreen, added before the topic and the card ──
    ["data collector set", "", "infra/monitoring-windows-server-performance-monitor-data-collector"],
    ["logman create counter", "", "infra/monitoring-windows-server-performance-monitor-data-collector"],
    ["system insights forecasting", "", "infra/monitoring-windows-server-performance-monitor-data-collector"],
    ["data collection rule association", "", "infra/monitoring-windows-server-performance-monitor-data-collector"],
    ["vm insights", "", "infra/monitoring-windows-server-performance-monitor-data-collector"],
    ["smartscreen warn and prevent bypass", "", "infra/hardening-windows-server-credential-guard-protected-users-th"],
    // ── sixty-eighth wave: AZ-802's access to Azure VMs, as a card, added before it ──
    ["jit vm access", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["azure bastion sku", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["azurebastionsubnet", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    // ── sixty-ninth wave: the Hyper-V items the sixty-fourth left, as a card, added before it ──
    ["enhanced session mode", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["discrete device assignment", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["gpu partitioning hyper-v", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["switch embedded teaming", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    // ── seventieth wave: AZ-802's SMB Direct, Storage QoS and connection security rules, as cards, added before them ──
    ["smb direct rdma", "", "infra/smb-nfs-at-scale-protocol-behavior-versions-why-file-workloa"],
    ["storage qos normalized iops", "", "infra/storage-performance-iops-throughput-latency-which-one-is-you"],
    ["connection security rule", "", "endpoint/firewall-removable-media-policy-the-two-controls-auditors-as"],
    ["ipsec domain isolation", "", "endpoint/firewall-removable-media-policy-the-two-controls-auditors-as"],
    // ── seventy-first wave: PowerShell remoting's second hop, as a card in the JEA topic, added before it ──
    ["powershell double hop", "", "script/jea-just-enough-administration-constrained-remoting"],
    ["credssp second hop", "", "script/jea-just-enough-administration-constrained-remoting"],
    ["resource-based constrained delegation", "", "script/jea-just-enough-administration-constrained-remoting"],
    // ── seventy-second wave: the Hyper-V VM's own configuration, as a card, added before it ──
    ["hyper-v private virtual switch", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["differencing disk vhdx", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["integration services guest service interface", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    ["dynamic memory buffer", "", "infra/hyper-v-vsphere-the-open-source-stack-the-vocabulary-that-tr"],
    // ── seventy-third wave: AD delegation and DNS policies, as cards, added before them ──
    ["delegate control ou password reset", "", "infra/ad-ds-boundaries-when-to-add-an-ou-a-domain-or-a-forest"],
    ["ad delegation service administrators", "", "infra/ad-ds-boundaries-when-to-add-an-ou-a-domain-or-a-forest"],
    ["dns policy split-brain", "", "infra/windows-dns-administration-zones-scavenging-forwarders"],
    ["dns zone scope client subnet", "", "infra/windows-dns-administration-zones-scavenging-forwarders"],
    // ── seventy-fifth wave: MD-102's second reading, device operations, as cards, added before them ──
    ["custom compliance discovery script", "", "endpoint/compliance-policies-deep-settings-grace-periods-what-non-com"],
    ["bitlocker key rotation intune", "", "endpoint/bitlocker-at-scale-silent-enablement-key-escrow-recovery"],
    ["intune troubleshooting pane help desk", "", "endpoint/microsoft-intune-cloud-mdm-mam"],
    // ── seventy-sixth wave: MD-102's enrollment gaps, as cards, added before them ──
    ["enrollment time grouping", "", "endpoint/microsoft-intune-cloud-mdm-mam"],
    ["intune provisioning client group owner", "", "endpoint/microsoft-intune-cloud-mdm-mam"],
    ["samsung knox mobile enrollment", "", "endpoint/ios-android-enterprise-supervision-work-profiles-mam"],
    // ── seventy-seventh wave: MD-102's specialty devices, as a card, added before it ──
    ["teams rooms conditional access", "", "endpoint/shared-kiosk-frontline-devices"],
    ["hololens 2 intune", "", "endpoint/shared-kiosk-frontline-devices"],
    ["zebra lifeguard ota firmware", "", "endpoint/shared-kiosk-frontline-devices"],
    // ── eightieth wave: SC-500's Defender for Cloud plans, added before the topic ──
    ["foundational cspm vs defender cspm", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["attack path analysis defender", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["defender for storage malware scanning", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["defender for ai services", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["regulatory compliance dashboard", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    // ── eighty-first wave: SC-500's Microsoft Sentinel items, added before the topic ──
    ["sentinel content hub solutions", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["sentinel data lake tier retention", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["sentinel automation rules", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["cef via ama log forwarder", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["sentinel responder role", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    // ── eighty-second wave: SC-500's AI workloads in Azure, added before the topic ──
    ["ai gateway api management", "", "cloud/securing-ai-workloads-in-azure-the-ai-gateway-foundry-guardr"],
    ["foundry guardrails intervention points", "", "cloud/securing-ai-workloads-in-azure-the-ai-gateway-foundry-guardr"],
    ["copilot studio real-time protection", "", "cloud/securing-ai-workloads-in-azure-the-ai-gateway-foundry-guardr"],
    ["llm token limit policy", "", "cloud/securing-ai-workloads-in-azure-the-ai-gateway-foundry-guardr"],
    ["data and ai security dashboard", "", "cloud/securing-ai-workloads-in-azure-the-ai-gateway-foundry-guardr"],
    // ── eighty-third wave: SC-500's network services, as cards, added before them ──
    ["security admin configuration", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["always allow security admin rule", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["virtual wan routing intent", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["secured virtual hub firewall manager", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["entra private access quick access", "", "sec/ztna-replacing-the-vpn-and-what-breaks-when-you-do"],
    // ── eighty-fourth wave: SC-500's VM security, as cards, added before them ──
    ["trusted launch vtpm", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["boot integrity monitoring", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["guest attestation extension", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["guest configuration", "", "cloud/azure-arc-governing-what-isnt-in-azure-from-inside-azure"],
    ["apply and autocorrect", "", "cloud/azure-arc-governing-what-isnt-in-azure-from-inside-azure"],
    // ── eighty-fifth wave: SC-500's data controls, as cards, added before them ──
    ["azure sql auditing", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["server level vs database level auditing", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["create server audit to url", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["stored access policy", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["revoke a sas token", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    // ── eighty-sixth wave: MD-102's device query, as a card, added before it ──
    ["intune device query", "", "endpoint/microsoft-intune-cloud-mdm-mam"],
    ["kql query on one device", "", "endpoint/microsoft-intune-cloud-mdm-mam"],
    ["check a registry value without remote control", "", "endpoint/microsoft-intune-cloud-mdm-mam"],
    // ── eighty-eighth wave: AZ-104's backup and recovery, added before the topic ──
    ["recovery services vault", "", "cloud/azure-backup-site-recovery-two-vaults-deletion-that-waits-an"],
    ["cross region restore", "", "cloud/azure-backup-site-recovery-two-vaults-deletion-that-waits-an"],
    ["azure site recovery failover", "", "cloud/azure-backup-site-recovery-two-vaults-deletion-that-waits-an"],
    ["multi-user authorization resource guard", "", "cloud/azure-backup-site-recovery-two-vaults-deletion-that-waits-an"],
    ["backup operator role", "", "cloud/azure-backup-site-recovery-two-vaults-deletion-that-waits-an"],
    // ── eighty-ninth wave: AZ-104's blob and file data protection, as cards, added before them ──
    ["blob soft delete", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["blob versioning", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["object replication", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["azure files previous version of a file", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    ["restore a deleted file share", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    // ── ninetieth wave: AZ-104's storage access and tools, as cards, added before them ──
    ["storage account firewall", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["trusted service exception", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["azcopy", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["storage explorer", "", "cloud/azure-compute-storage-picking-the-right-sku"],
    ["azure files entra kerberos", "", "infra/file-services-share-vs-ntfs-permissions-dfs-quotas"],
    // ── ninety-first wave: AZ-104's Azure Monitor alerting, as a card, added before it ──
    ["action group", "", "cloud/azure-monitor-log-analytics-kql"],
    ["alert processing rule", "", "cloud/azure-monitor-log-analytics-kql"],
    ["suppress alerts during maintenance", "", "cloud/azure-monitor-log-analytics-kql"],
    ["connection monitor network watcher", "", "cloud/azure-monitor-log-analytics-kql"],
    ["log search alert", "", "cloud/azure-monitor-log-analytics-kql"],
    // ── ninety-second wave: AZ-104's Azure DNS and Advisor, as cards, added before them ──
    ["dns private resolver", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["dns autoregistration", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["split-horizon dns azure", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["azure advisor", "", "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    ["azure budget alert", "", "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    // ── ninety-fourth wave: SC-300's role and tenant gaps, as cards, added before them ──
    ["just-in-time group membership", "", "m365/admin-roles-least-privilege-the-roles-worth-knowing-and-pim-"],
    ["pim for groups", "", "m365/admin-roles-least-privilege-the-roles-worth-knowing-and-pim-"],
    ["protected actions conditional access", "", "m365/admin-roles-least-privilege-the-roles-worth-knowing-and-pim-"],
    ["cross-tenant synchronization", "", "m365/external-collaboration-guests-b2b-the-lifecycle-nobody-owns"],
    ["sync users between tenants", "", "m365/external-collaboration-guests-b2b-the-lifecycle-nobody-owns"],
    // ── ninety-fifth wave: SC-300's authentication gaps and Application Proxy, as cards, added before them ──
    ["certificate-based authentication", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["registration campaign", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["nudge users to set up authenticator", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["application proxy", "", "sec/ztna-replacing-the-vpn-and-what-breaks-when-you-do"],
    ["publish on-premises web app", "", "sec/ztna-replacing-the-vpn-and-what-breaks-when-you-do"],
    // ── ninety-sixth wave: SC-300's attribute and governance gaps, as cards, added before them ──
    ["custom security attributes", "", "cloud/azure-hierarchy-rbac-scopes-policy"],
    ["attribute assignment administrator", "", "cloud/azure-hierarchy-rbac-scopes-policy"],
    ["terms of use conditional access", "", "m365/entra-id-governance-entitlement-management-access-reviews"],
    ["connected organization", "", "m365/entra-id-governance-entitlement-management-access-reviews"],
    ["access package sponsor", "", "m365/entra-id-governance-entitlement-management-access-reviews"],
    // ── ninety-seventh wave: SC-300's last gap, the identity score and the provisioning logs, as cards, added before them ──
    ["identity secure score", "", "m365/secure-score-the-tenant-baseline-which-recommendations-are-w"],
    ["risk accepted improvement action", "", "m365/secure-score-the-tenant-baseline-which-recommendations-are-w"],
    ["provisioning logs", "", "cloud/entra-id-sign-in-conditional-access-troubleshooting"],
    ["user was not provisioned", "", "cloud/entra-id-sign-in-conditional-access-troubleshooting"],
    ["workday to active directory", "", "cloud/entra-id-sign-in-conditional-access-troubleshooting"],
    // ── ninety-ninth wave: SC-200's Defender XDR gaps, as cards, added before them ──
    ["automatic attack disruption", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["defender contained a device", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["case management", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["incident sla", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["security copilot incident summary", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["natural language to kql", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    // ── hundredth wave: SC-200's Defender for Endpoint gaps, as cards, added before them ──
    ["live response session", "", "endpoint/defender-for-endpoint-intune-onboarding-asr-rules-tamper-pro"],
    ["collect investigation package", "", "endpoint/defender-for-endpoint-intune-onboarding-asr-rules-tamper-pro"],
    ["restrict app execution", "", "endpoint/defender-for-endpoint-intune-onboarding-asr-rules-tamper-pro"],
    ["remediation level", "", "endpoint/defender-for-endpoint-intune-onboarding-asr-rules-tamper-pro"],
    ["isolated device cannot reconnect", "", "endpoint/defender-for-endpoint-intune-onboarding-asr-rules-tamper-pro"],
    // ── hundred-and-first wave: SC-200's Windows Event Forwarding gap, as a card, added before it ──
    ["wef subscription", "", "blueteam/windows-event-logs-the-ids-that-matter"],
    ["read existing events", "", "blueteam/windows-event-logs-the-ids-that-matter"],
    ["source initiated subscription", "", "blueteam/windows-event-logs-the-ids-that-matter"],
    ["forwarded events sentinel", "", "blueteam/windows-event-logs-the-ids-that-matter"],
    // ── hundred-and-second wave: SC-200's Sentinel gaps, as cards, added before them ──
    ["near real time rule", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["sentinel anomalies table", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["fusion multistage attack", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["taxii feed", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["custom log table", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    ["soc optimization", "", "cloud/microsoft-sentinel-roles-the-content-hub-connectors-automati"],
    // ── hundred-and-third wave: SC-200's last gaps, as cards, added before them ──
    ["hunting graph", "", "blueteam/threat-hunting-assume-breach-go-looking"],
    ["blast radius incident graph", "", "blueteam/threat-hunting-assume-breach-go-looking"],
    ["jupyter notebook hunting", "", "blueteam/threat-hunting-assume-breach-go-looking"],
    ["sentinel mcp server", "", "blueteam/threat-hunting-assume-breach-go-looking"],
    ["graph activity logs", "", "m365/ediscovery-content-search-the-audit-log-answering-legal-with"],
    ["which app called the graph api", "", "m365/ediscovery-content-search-the-audit-log-answering-legal-with"],
    // ── hundred-and-fifth wave: SC-401's classification and labeling gaps, as cards, added before them ──
    ["trainable classifier", "", "m365/sensitive-information-types-endpoint-dlp-the-pattern-that-fi"],
    ["data explorer content viewer", "", "m365/sensitive-information-types-endpoint-dlp-the-pattern-that-fi"],
    ["unified labeling client", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    ["information protection scanner", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    ["scanner discovery mode", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    // ── hundred-and-sixth wave: SC-401's encryption and DLP gaps, as cards, added before them ──
    ["encrypt email to external recipients", "", "m365/mail-flow-connectors-transport-rules-the-path-a-message-take"],
    ["revoke encrypted email", "", "m365/mail-flow-connectors-transport-rules-the-path-a-message-take"],
    ["dlp rule priority most restrictive", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    ["adaptive protection insider risk level", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    ["just-in-time protection endpoint dlp", "", "m365/sensitivity-labels-dlp-classification-that-survives-contact-"],
    // ── hundred-and-seventh wave: SC-401's last gaps, as cards, added before them ──
    ["adaptive scope", "", "m365/retention-policies-vs-retention-labels-the-distinction-that-"],
    ["retention policy by department", "", "m365/retention-policies-vs-retention-labels-the-distinction-that-"],
    ["insider risk management policy template", "", "sec/the-insider-threat-program-malicious-negligent-compromised"],
    ["hr connector resignation date", "", "sec/the-insider-threat-program-malicious-negligent-compromised"],
    ["audit standard 180 days", "", "m365/ediscovery-content-search-the-audit-log-answering-legal-with"],
    ["keep audit logs for ten years", "", "m365/ediscovery-content-search-the-audit-log-answering-legal-with"],
    // ── hundred-and-ninth wave: AZ-700's addressing and routing gaps, as cards, added before them ──
    ["public ip prefix", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["bring your own ip to azure", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["subnet delegation", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["forced tunneling", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["nva bgp peering", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    ["user defined route vs bgp route", "", "cloud/azure-networking-vnet-nsg-the-load-balancer-family"],
    // ── hundred-and-tenth wave: AZ-700's network monitoring gaps, as cards, added before them ──
    ["ip flow verify", "", "cloud/azure-troubleshooting-playbook"],
    ["vpn gateway troubleshoot", "", "cloud/azure-troubleshooting-playbook"],
    ["nsg flow logs retirement", "", "cloud/azure-monitor-log-analytics-kql"],
    ["traffic analytics", "", "cloud/azure-monitor-log-analytics-kql"],
    ["ddos network protection vs ip protection", "", "cloud/azure-security-defender-key-vault-sentinel"],
    ["ddos rapid response", "", "cloud/azure-security-defender-key-vault-sentinel"],
    ["cloud security explorer", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["attack path choke point", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    // ── hundred-and-eleventh wave: AZ-700's VPN gateway gaps, as a new topic, added before it ──
    ["policy based vs route based vpn", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["local network gateway", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["custom ipsec ike policy", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["active-active vpn gateway", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["point to site vpn entra id", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["always on vpn device tunnel", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["azure network adapter", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["gatewaysubnet size", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    ["azure extended network", "", "cloud/azure-vpn-gateway-site-to-site-point-to-site-the-settings-bo"],
    // ── hundred-and-twelfth wave: AZ-700's ExpressRoute gaps, as a new topic, added before it ──
    ["expressroute private peering vs microsoft peering", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["expressroute route filter", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["expressroute local premium standard", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["expressroute fastpath", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["expressroute global reach", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["expressroute direct macsec", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["expressroute gateway sku", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["bfd expressroute failover", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    ["prefer one expressroute circuit", "", "cloud/azure-expressroute-a-private-circuit-two-peerings-the-option"],
    // ── hundred-and-thirteenth wave: AZ-700's Virtual WAN gaps, as a new topic, added before it ──
    ["virtual wan basic vs standard", "", "cloud/azure-virtual-wan-hubs-scale-units-route-tables-what-basic-l"],
    ["routing infrastructure units", "", "cloud/azure-virtual-wan-hubs-scale-units-route-tables-what-basic-l"],
    ["virtual hub route table propagation", "", "cloud/azure-virtual-wan-hubs-scale-units-route-tables-what-basic-l"],
    ["nva in virtual wan hub", "", "cloud/azure-virtual-wan-hubs-scale-units-route-tables-what-basic-l"],
    ["virtual wan scale unit", "", "cloud/azure-virtual-wan-hubs-scale-units-route-tables-what-basic-l"],
    ["isolate vnets in virtual wan", "", "cloud/azure-virtual-wan-hubs-scale-units-route-tables-what-basic-l"],
    // ── hundred-and-fourteenth wave: AZ-700's Load Balancer gaps, as a new topic, added before it ──
    ["basic load balancer retirement", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    ["inbound nat rule", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    ["snat port exhaustion", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    ["load balancer outbound rules", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    ["ha ports", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    ["global load balancer azure", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    ["gateway load balancer nva chaining", "", "cloud/azure-load-balancer-standard-only-nat-rules-outbound-snat-th"],
    // ── hundred-and-fifteenth wave: AZ-700's Application Gateway and Front Door gaps, as a new topic, added before it ──
    ["application gateway listener", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["multi-site listener", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["application gateway v1 retirement", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["application gateway autoscale minimum instances", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["rewrite http headers application gateway", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["front door standard vs premium", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["front door classic retirement", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["front door private link origin", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["front door caching query string", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    // ── hundred-and-sixteenth wave: AZ-700's private access gaps, as a new topic, added before it ──
    ["private link service alias", "", "cloud/azure-private-link-service-endpoints-private-endpoints-dns-y"],
    ["private endpoint dns zone", "", "cloud/azure-private-link-service-endpoints-private-endpoints-dns-y"],
    ["resolve private endpoint from on premises", "", "cloud/azure-private-link-service-endpoints-private-endpoints-dns-y"],
    ["service endpoint policy", "", "cloud/azure-private-link-service-endpoints-private-endpoints-dns-y"],
    ["nsg on private endpoint", "", "cloud/azure-private-link-service-endpoints-private-endpoints-dns-y"],
    ["service endpoint from on premises", "", "cloud/azure-private-link-service-endpoints-private-endpoints-dns-y"],
    // ── hundred-and-seventeenth wave: AZ-700's last gaps, Azure Firewall and WAF, as two new topics, added before them ──
    ["azure firewall premium idps", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["azure firewall rule processing order", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["azure firewall dnat rule", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["azure firewall forced tunneling", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["azure firewall dns proxy", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["firewall policy inheritance parent policy", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["azure firewall snat private ip ranges", "", "cloud/azure-firewall-skus-rule-processing-firewall-policy-forced-t"],
    ["waf detection or prevention mode", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    ["waf policy per site", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    ["waf exclusion list", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    ["waf default rule set", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    ["waf anomaly score", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    ["front door standard waf managed rules", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    ["waf rate limit rule", "", "cloud/azure-web-application-firewall-policies-detection-prevention"],
    // ── hundred-and-nineteenth wave: AZ-305's framework gaps, Azure's Well-Architected Framework and landing zones, added before the cards ──
    ["azure well-architected framework pillars", "", "cloud/well-architected-the-architecture-framework"],
    ["azure well-architected review", "", "cloud/well-architected-the-architecture-framework"],
    ["advisor score by pillar", "", "cloud/well-architected-the-architecture-framework"],
    ["cloud adoption framework phases", "", "cloud/landing-zones-multi-account-structure"],
    ["azure landing zone accelerator", "", "cloud/landing-zones-multi-account-structure"],
    ["platform landing zone", "", "cloud/landing-zones-multi-account-structure"],
    ["management group hierarchy depth", "", "cloud/landing-zones-multi-account-structure"],
    ["how many subscriptions in azure", "", "cloud/landing-zones-multi-account-structure"],
    ["azure tag values case sensitive", "", "cloud/landing-zones-multi-account-structure"],
    // ── hundred-and-twentieth wave: AZ-305's data, key and compute gaps, added before the cards ──
    ["azure sql hyperscale", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["business critical vs general purpose", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["sql serverless auto pause", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["azure sql failover group", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["active geo-replication", "", "cloud/azure-databases-sql-database-managed-instance-cosmos-db"],
    ["managed hsm vs key vault", "", "cloud/azure-security-defender-key-vault-sentinel"],
    ["key sovereignty azure", "", "cloud/azure-security-defender-key-vault-sentinel"],
    ["azure container instances", "", "cloud/azure-paas-compute-app-service-functions-container-apps"],
    ["azure batch hpc jobs", "", "cloud/azure-paas-compute-app-service-functions-container-apps"],
    // ── hundred-and-twenty-first wave: AZ-305's application architecture gaps, as a new topic, added before it ──
    ["event grid vs event hubs vs service bus", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["service bus duplicate detection", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["event hubs kafka", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["storage queue vs service bus queue", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["service bus sessions fifo", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["api management tiers", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["api management self-hosted gateway", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["azure cache for redis retirement", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["azure managed redis", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    ["app configuration feature flags", "", "cloud/azure-application-architecture-messaging-events-api-manageme"],
    // ── hundred-and-twenty-second wave: AZ-305's data integration gaps, as a new topic, added before it ──
    ["azure data factory pipeline", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["integration runtime", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["fabric data factory vs azure data factory", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["microsoft fabric onelake", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["onelake shortcuts", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["hierarchical namespace data lake", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["azure databricks unity catalog", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["synapse dedicated sql pool", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["stream analytics query", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    // ── hundred-and-twenty-third wave: AZ-305's migration gap, as a new topic, added before it ──
    ["azure migrate", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["azure catalyst", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["rehost vs replatform", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["azure migrate appliance", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["azure migrate dependency analysis", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["azure database migration service", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["managed instance link", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["log replay service", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["azure data box", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["data box heavy", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    // ── hundred-and-twenty-fifth wave: AZ-140's FSLogix gap, as a new topic, added before it ──
    ["fslogix", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix profile container", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["odfc container", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix cloud cache", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["ccdlocations", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix application masking", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix antivirus exclusions", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix azure files", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix kerberos", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    ["fslogix roaming profiles", "", "endpoint/fslogix-profile-containers-odfc-cloud-cache-application-mask"],
    // ── hundred-and-twenty-sixth wave: AZ-140's host pool gap, as a new topic, added before it ──
    ["host pool", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["pooled vs personal host pool", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["breadth first load balancing", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["depth first load balancing", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["drain mode", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["start vm on connect", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["scaling plan", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["session host", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["per-user access pricing", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    ["avd licensing windows server", "", "endpoint/azure-virtual-desktop-host-pools-pooled-vs-personal-load-bal"],
    // ── hundred-and-twenty-seventh wave: AZ-140's network gap, as a new topic, added before it ──
    ["rdp shortpath", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["ds shortpath", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["direct stream", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["rdp multipath", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["ds multipath", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["shortpath stun turn", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["qos dscp shortpath", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["reverse connect transport", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["private link azure virtual desktop", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    ["private endpoint feed workspace", "", "endpoint/azure-virtual-desktop-networking-ds-shortpath-ds-multipath-q"],
    // ── hundred-and-twenty-eighth wave: AZ-140's apps gap, as a new topic, added before it ──
    ["application group", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["desktop application group", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["remoteapp", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["preferred application group type", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["workspace application group", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["publish remoteapp", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["app attach", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["msix app attach", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["cimfs", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    ["app attach app-v", "", "endpoint/azure-virtual-desktop-apps-application-groups-workspaces-rem"],
    // ── hundred-and-twenty-ninth wave: AZ-140's client gap, as a new topic, added before it ──
    ["windows app client", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["windows app personal microsoft account", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["clipboard redirection", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["rdp properties host pool", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["ds properties", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["multimedia redirection", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["teams on azure virtual desktop", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["webrtc redirector service", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["slimcore", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    ["classic teams vdi end of support", "", "endpoint/azure-virtual-desktop-clients-windows-app-redirection-multim"],
    // ── hundred-and-thirtieth wave: AZ-140's image gap, as a new topic, added before it ──
    ["azure vm image builder", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["image builder packer", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["custom image template", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["azure compute gallery", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["shared image gallery", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["image version replication", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["golden image session host", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["sysprep image builder", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["vm applications gallery", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    ["image builder managed identity", "", "endpoint/azure-virtual-desktop-images-vm-image-builder-custom-image-t"],
    // ── hundred-and-thirty-second wave: SC-100's frameworks gap, as a new topic, added before it ──
    ["mcra", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["microsoft cybersecurity reference architectures", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["microsoft cloud security benchmark", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["mcsb v2", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["security adoption framework", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["zero trust adoption framework", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["zero trust business scenarios", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["ciso workshop", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["benchmark security domains", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["rapid modernization plan", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    // ── hundred-and-thirty-third wave: SC-100's privileged access gap, as a new topic, added before it ──
    ["enterprise access model", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["privileged access workstation", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["ad tier model", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["tier 0 control plane", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["management plane data plane", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["specialized security level", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["clean source principle", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["paw web browsing", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["jump server attack surface", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    ["human operated ransomware privileged access", "", "sec/privileged-access-strategy-the-enterprise-access-model-secur"],
    // ── hundred-and-thirty-fourth wave: SC-100's exposure gap, as a new topic, added before it ──
    ["security exposure management", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["choke point exposure management", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["critical assets crown jewels", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["enterprise exposure graph", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["defender easm", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["external attack surface management", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["discovery seeds", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["security initiatives target score", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["continuous threat exposure management", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    ["blast radius attack path", "", "sec/microsoft-security-exposure-management-attack-paths-choke-po"],
    // ── hundred-and-thirty-fifth wave: SC-100's OT gap, as a new topic and a card, added before them ──
    ["defender for iot", "", "sec/microsoft-defender-for-iot-agentless-ot-monitoring-network-s"],
    ["ot network sensor", "", "sec/microsoft-defender-for-iot-agentless-ot-monitoring-network-s"],
    ["agentless ot monitoring", "", "sec/microsoft-defender-for-iot-agentless-ot-monitoring-network-s"],
    ["modbus protocol violation", "", "sec/microsoft-defender-for-iot-agentless-ot-monitoring-network-s"],
    ["industrial malware triton", "", "sec/microsoft-defender-for-iot-agentless-ot-monitoring-network-s"],
    ["locally managed sensor", "", "sec/microsoft-defender-for-iot-agentless-ot-monitoring-network-s"],
    ["ics matrix", "", "threat/mitre-attck-framework"],
    ["inhibit response function", "", "threat/mitre-attck-framework"],
    ["impair process control", "", "threat/mitre-attck-framework"],
    ["mobile matrix", "", "threat/mitre-attck-framework"],
    // ── hundred-and-thirty-sixth wave: SC-100's Security Service Edge gap, as a new topic, added before it ──
    ["entra internet access", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["global secure access", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["traffic forwarding profile", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["web content filtering entra", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["security profile priority", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["universal tenant restrictions", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["tenant restrictions v2", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["microsoft traffic profile", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["compliant network check", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    ["source ip restoration", "", "sec/microsoft-entra-internet-access-the-identity-aware-web-gatew"],
    // ── hundred-and-thirty-seventh wave: SC-100's last three gaps, as cards, added before them ──
    ["entra verified id", "", "m365/external-collaboration-guests-b2b-the-lifecycle-nobody-owns"],
    ["decentralized identifiers", "", "m365/external-collaboration-guests-b2b-the-lifecycle-nobody-owns"],
    ["verifiable credentials", "", "m365/external-collaboration-guests-b2b-the-lifecycle-nobody-owns"],
    ["did web trust system", "", "m365/external-collaboration-guests-b2b-the-lifecycle-nobody-owns"],
    ["cloud infrastructure entitlement management", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["ciem defender for cloud", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["entra permissions management", "", "cloud/microsoft-defender-for-cloud-foundational-vs-defender-cspm-t"],
    ["infrastructure encryption", "", "cloud/azure-security-defender-key-vault-sentinel"],
    ["double encryption", "", "cloud/azure-security-defender-key-vault-sentinel"],
    ["macsec azure", "", "cloud/azure-security-defender-key-vault-sentinel"],
    // ── hundred-and-thirty-ninth wave: DP-300's security gap, as a new topic, added before it ──
    ["transparent data encryption", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["tde protector", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["always encrypted", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["secure enclaves sql", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["dynamic data masking", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["sql ledger tamper", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["entra only authentication sql", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["contained database user", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["column encryption key", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    ["database encryption key", "", "cloud/securing-azure-sql-entra-authentication-tde-always-encrypted"],
    // ── hundred-and-fortieth wave: DP-300's query performance gap, as a new topic, added before it ──
    ["query store sql server", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["plan forcing", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["dynamic management views", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["head blocker", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["sql server blocking", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["automatic plan correction", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["intelligent query processing", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["compatibility level", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["parameter sniffing", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    ["plan regression", "", "data/sql-server-query-performance-query-store-dmvs-execution-plan"],
    // ── hundred-and-forty-first wave: DP-300's monitoring and maintenance gap, as two new topics, added before them ──
    ["extended events", "", "data/sql-server-monitoring-extended-events-intelligent-insights-t"],
    ["xevent profiler", "", "data/sql-server-monitoring-extended-events-intelligent-insights-t"],
    ["intelligent insights", "", "data/sql-server-monitoring-extended-events-intelligent-insights-t"],
    ["sqlinsights", "", "data/sql-server-monitoring-extended-events-intelligent-insights-t"],
    ["database watcher", "", "data/sql-server-monitoring-extended-events-intelligent-insights-t"],
    ["database hub fabric", "", "data/sql-server-monitoring-extended-events-intelligent-insights-t"],
    ["index fragmentation", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["page density", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["reorganize index", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["auto update statistics", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["statistics histogram", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["dbcc checkdb", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["repair allow data loss", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["resource governor", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["classifier function", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["page compression", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["partition switching", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    ["fill factor", "", "data/sql-server-maintenance-indexes-statistics-dbcc-checkdb-resou"],
    // ── hundred-and-forty-second wave: DP-300's automation gap, as a new topic, added before it ──
    ["sql server agent", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["sql agent job", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["elastic jobs", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["elastic job agent", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["database mail", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["fail safe operator", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["msdb", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["agent subsystem", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["idempotent script", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    ["multiserver administration", "", "data/sql-server-agent-elastic-jobs-jobs-schedules-alerts-operator"],
    // ── hundred-and-forty-third wave: DP-300's HA/DR gap, as a new topic, added before it ──
    ["always on availability group", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["availability group listener", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["synchronous commit", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["forced failover", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["failover cluster instance", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["log shipping", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["managed instance link failback", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["distributed availability group", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["backup to url", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["cloud witness", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["basic availability group", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    ["ltr backup", "", "cloud/sql-server-hadr-on-azure-always-on-availability-groups-failo"],
    // ── hundred-and-forty-fourth wave: DP-300's platform edges, as cards in three topics, added before them ──
    ["sql server enabled by azure arc", "", "cloud/azure-arc-governing-what-isnt-in-azure-from-inside-azure"],
    ["extended security updates sql", "", "cloud/azure-arc-governing-what-isnt-in-azure-from-inside-azure"],
    ["sql best practices assessment", "", "cloud/azure-arc-governing-what-isnt-in-azure-from-inside-azure"],
    ["sql database in fabric", "", "cloud/azure-data-integration-analytics-data-factory-fabric-databri"],
    ["bacpac", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["dacpac", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["sqlpackage", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    ["export bacpac", "", "cloud/azure-migration-cloud-adoption-framework-strategies-azure-ca"],
    // ── hundred-and-forty-sixth wave: MS-721's meetings and events gap, as a new topic, added before it ──
    ["teams webinar", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["teams town hall", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["ecdn", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["optimize for large audience", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["teams premium", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["meeting template", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["audio conferencing", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["dial in conferencing", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["conferencing bridge", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["attendee capacity pack", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    ["watermark meeting", "", "m365/teams-meetings-events-webinars-town-halls-ecdn-teams-premium"],
    // ── hundred-and-forty-seventh wave: MS-721's voice applications gap, as a new topic, added before it ──
    ["auto attendant", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["call queue", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["teams phone agent", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["queues app", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["longest idle", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["presence based routing", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["conference mode", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["call queue callback", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["dial by name", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["teams phone resource account license", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["nested auto attendant", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    // ── hundred-and-forty-eighth wave: MS-721's dynamic emergency calling gap, as a new topic, added before it ──
    ["dynamic emergency calling", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["emergency call routing policy", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["emergency calling policy", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["psap", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["e911", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["ray baum", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["emergency dial mask", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["pidf lo", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["external location lookup", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["security desk notification", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["933 test call", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    ["location information service", "", "m365/teams-emergency-calling-emergency-addresses-dynamic-location"],
    // ── hundred-and-forty-ninth wave: MS-721's Direct Routing gap, as a new topic, added before it ──
    ["pstnhub", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["sbc fqdn", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["sip options", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["pstn usage order", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["online voice routing policy", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["number translation rule", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["toll bypass", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["location based routing", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["media bypass", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["ice lite", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["local media optimization", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["survivable branch appliance", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["failover response codes", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    // ── hundred-and-fiftieth wave: MS-721's calling features gap, as a new topic, added before it ──
    ["effective dial plan", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["tenant dial plan", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["call park policy", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["caller id policy", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["spam likely", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["cloud voicemail", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["voicemail transcription", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["group call pickup", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["shared line appearance", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["simultaneous ring", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["unassigned number", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["shared calling", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    ["emergency callback number", "", "m365/teams-phone-calling-features-dial-plans-call-park-caller-id-"],
    // ── hundred-and-fifty-first wave: MS-721's Teams Rooms and devices gap, as a new topic, added before it ──
    ["teams rooms pro", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["teams rooms basic", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["teams rooms license", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["pro management portal", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["room resource account", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["shared meeting device", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["teams panel", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["surface hub", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["teams rooms on android", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["hide from gal", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["direct guest join", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["cross platform sip join", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    ["sip gateway", "", "m365/teams-rooms-devices-rooms-basic-and-pro-room-resource-accoun"],
    // ── hundred-and-fifty-second wave: MS-721's last gap, the network readiness tools, as a card, added before it ──
    ["network planner", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    ["advisor for teams", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    ["best practice configurations dashboard", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    ["nat pool size", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    ["teams media udp 3478", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    ["session persistence udp", "", "m365/teams-call-quality-cqd-the-network-requirements-the-real-cul"],
    // ── hundred-and-fifty-fourth wave: AI-103's first gap, Microsoft Foundry itself, as a new topic, added before it ──
    ["microsoft foundry", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["foundry project", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["foundry resource", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["foundry classic", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["foundry tools", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["global standard deployment", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["data zone standard", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["global batch", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["provisioned throughput unit", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["ptu", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["tokens per minute quota", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["foundry user role", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    ["cognitive services openai user", "", "cloud/microsoft-foundry-the-foundry-resource-and-projects-model-de"],
    // ── hundred-and-fifty-fifth wave: AI-103's second gap, the Foundry Agent Service, as a new topic, added before it ──
    ["foundry agent service", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["prompt agent", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["hosted agent", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["voice based prompt agent", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["agent version", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["ephemeral agent", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["copilot harness", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["toolbox mcp endpoint", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["require approval mcp", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["agent memory store", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["foundry workflows retiring", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["microsoft agent framework", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    ["agent identity blueprint", "", "cloud/foundry-agent-service-prompt-voice-and-hosted-agents-convers"],
    // ── hundred-and-fifty-sixth wave: AI-103's third gap, Foundry IQ (Azure AI Search), as a new topic, added before it ──
    ["foundry iq", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["azure ai search", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["agentic retrieval", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["remote knowledge source", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["search indexer schedule", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["ai enrichment skillset", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["integrated vectorization", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["vectorizer", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["semantic ranker", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["reciprocal rank fusion", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["push or pull indexing", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["text split skill", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["serverless pricing model search", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    ["search units replicas partitions", "", "cloud/foundry-iq-azure-ai-search-classic-search-and-agentic-retrie"],
    // ── hundred-and-fifty-seventh wave: AI-103's fourth gap, Content Understanding and Document Intelligence, as a new topic, added before it ──
    ["content understanding", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["document intelligence", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["prebuilt invoice model", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["custom neural model", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["custom classifier documents", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["analyzer field schema", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["confidence scores grounding", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["prebuilt layout", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["document intelligence container", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["call transcription diarization", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["video scene segmentation", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["composed model", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["zero shot extraction", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    ["intelligent document processing", "", "cloud/content-understanding-document-intelligence-analyzers-fields"],
    // ── hundred-and-fifty-eighth wave: AI-103's fifth gap, Foundry's evaluations, tracing and red teaming, as a new topic, added before it ──
    ["foundry evaluation", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["groundedness evaluator", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["tool call accuracy", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["intent resolution", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["ai red teaming agent", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["attack success rate", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["pyrit", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["agent tracing opentelemetry", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["continuous evaluation", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["prompt shields", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["agent monitoring dashboard", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["custom evaluator", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["bleu rouge", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    ["evaluate rag responses", "", "cloud/foundry-evaluations-tracing-red-teaming-evaluators-continuou"],
    // ── hundred-and-fifty-ninth wave: AI-103's sixth gap, Azure Speech and Translator, as a new topic, added before it ──
    ["batch transcription", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["fast transcription", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["custom speech model", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["neural voice", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["ssml", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["custom voice consent", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["speech translation", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["live interpreter", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["voice live api", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["document translation", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["custom translator", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["azure speech", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["multichannel transcription", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    ["llm speech", "", "cloud/azure-speech-translator-real-time-fast-and-batch-transcripti"],
    // ── hundred-and-sixtieth wave: AI-103's last gap, image and video generation, as a new topic, added before it ──
    ["dall-e 3 retired", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["gpt image", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["image generation api", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["inpainting mask", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["sora 2", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["video generation", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["c2pa", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["content credentials", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["image to video", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["remix video", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["partial images", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    ["generated image filtered", "", "cloud/image-video-generation-in-foundry-gpt-image-models-editing-a"],
    // ── hundred-and-sixty-second wave: DP-700's first gap, Fabric workspaces and capacities, as a new topic, added before it ──
    ["fabric capacity units", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["f64 free license", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["fabric throttling", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["bursting and smoothing", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["interactive rejection", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["fabric workspace roles", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["readall permission", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["item permissions", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["onelake security", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["fabric domains", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["master data endorsement", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["starter pool", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["spark session timeout", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    ["shortcut caching", "", "cloud/fabric-workspaces-capacities-capacity-units-throttling-works"],
    // ── hundred-and-sixty-third wave: DP-700's second gap, Fabric lifecycle management, as a new topic, added before it ──
    ["fabric git integration", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["connect workspace to git", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["update from git", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["branch out to another workspace", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["git integration conflict", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["deployment pipeline stages", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["deployment rules", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["item pairing", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["default lakehouse rule", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["fabric-cicd", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["variable library", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["sql database projects", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["dacfx", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    ["commit size limit", "", "cloud/fabric-lifecycle-management-git-integration-deployment-pipel"],
    // ── hundred-and-sixty-fourth wave: DP-700's third gap, Data Factory in Fabric, as a new topic, added before it ──
    ["copy job", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["dataflow gen2", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["pipeline parameters", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["foreach activity", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["storage event trigger", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["schedule a pipeline", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["interval based schedule", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["watermark incremental copy", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["copy job cdc", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["fabric mirroring", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["open mirroring", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["metadata mirroring", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["copy activity vs dataflow", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    ["pipeline failure notification", "", "cloud/data-factory-in-fabric-pipelines-activities-parameters-trigg"],
    // ── hundred-and-sixty-fifth wave: DP-700's fourth gap, lakehouses with Spark, as a new topic, added before it ──
    ["lakehouse tables and files", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["sql analytics endpoint read only", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["default lakehouse notebook", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["high concurrency mode", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["v-order", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["optimize and vacuum", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["small files compaction", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["deletion vectors", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["structured streaming checkpoint", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["stream into lakehouse", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["trigger interval streaming", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["native execution engine", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["spark autotune", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    ["broadcast join threshold", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    // ── hundred-and-sixty-sixth wave: DP-700's fifth gap, the Fabric Data Warehouse, as a new topic, added before it ──
    ["copy into warehouse", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["workspace identity credential", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["openrowset", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["cross database query fabric", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["warehouse or lakehouse", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["security policy predicate", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["column level security grant", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["unmask permission", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["direct lake fallback", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["automatic statistics", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["query insights", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["queryinsights views", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["time travel query", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    ["zero copy clone", "", "cloud/fabric-data-warehouse-loading-object-column-and-row-level-se"],
    // ── hundred-and-sixty-seventh wave: DP-700's sixth gap, Real-Time Intelligence, as a new topic, added before it ──
    ["eventstream sources", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["eventstream group by", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["kafka endpoint eventstream", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["eventhouse", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["kql database retention policy", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["caching policy hot cache", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["update policy kql", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["materialized view kql", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["tumbling window", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["hopping window", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["bin function kql", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["activator rule", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["real-time hub", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["onelake availability eventhouse", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    // ── hundred-and-sixty-eighth wave: DP-700's last gap, monitoring Fabric, as a new topic, added before it ──
    ["monitor hub fabric", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["job runs failed", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["workspace monitoring eventhouse", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["itemjobeventlogs", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["capacity metrics app", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["timepoint page", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["semantic model refresh failed", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["scheduled refresh disabled", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["schedule failure email", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["job event alert", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["dataflow refresh history", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["spark driver logs", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["eventstream deserialization errors", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["ingestion results logs", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["update conflict 24556", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    ["rerun from failed activity", "", "cloud/monitoring-fabric-the-monitor-hub-workspace-monitoring-capac"],
    // ── hundred-and-sixty-ninth wave: DP-700's streaming-engine choice, as a card in Real-Time Intelligence, added before it ──
    ["choose a streaming engine", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["eventstream vs spark structured streaming", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["kql vs spark streaming", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["available now trigger", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["real-time mode spark", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["micro-batch vs real-time mode", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["medallion architecture", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["bronze silver gold eventhouse", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["read eventstream from notebook", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["kafka-compatible endpoint", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["exactly-once delta sink", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    ["replay raw events", "", "cloud/real-time-intelligence-eventstreams-eventhouses-retention-an"],
    // ── hundred-and-seventy-first wave: DP-600's storage modes, as a topic after Monitoring Fabric, added before it ──
    ["import vs directquery", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["power bi storage mode", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["direct lake vs import", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["direct lake on onelake vs direct lake on sql", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["direct lake fallback to directquery", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["dual storage mode", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["composite model", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["limited relationship", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["large semantic model storage format", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["semantic model size limit", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["hybrid table", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["direct lake framing", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["vertipaq compression", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["directquery million row limit", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    ["make changes to this model", "", "cloud/semantic-model-storage-modes-import-directquery-dual-direct-"],
    // ── hundred-and-seventy-second wave: DP-600's DAX, as a topic after Semantic Model Storage Modes, added before it ──
    ["dax filter context", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["row context vs filter context", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["context transition", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["calculate function dax", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["keepfilters", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["removefilters percent of total", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["dax variables", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["sumx vs sum", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["rankx", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["offset index window dax", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["running total dax", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["isinscope", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["selectedvalue", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["measure vs calculated column", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["visual calculations", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    ["dax user-defined functions", "", "cloud/dax-row-and-filter-context-calculate-variables-iterators-win"],
    // ── hundred-and-seventy-third wave: DP-600's model structures, as a topic after the DAX one, added before it ──
    ["bidirectional relationship power bi", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["cross filter direction", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["inactive relationship", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["userelationship", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["role playing dimension power bi", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["many to many relationship power bi", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["bridge table", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["blank row in slicer", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["ambiguous relationship path", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["crossfilter", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["treatas", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["calculation groups", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["selectedmeasure", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["dynamic format strings", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["field parameters", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    ["discourage implicit measures", "", "cloud/semantic-model-relationships-cardinality-cross-filter-direct"],
    // ── hundred-and-seventy-fourth wave: DP-600's third gap, optimizing a semantic model, added before the topic ──
    ["performance analyzer power bi", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["why is my power bi report slow", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["dax query view", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["dax studio server timings", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["formula engine vs storage engine", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["best practice analyzer power bi", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["incremental refresh power bi", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["rangestart rangeend", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["incremental refresh detect data changes", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["only refresh complete days", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["direct lake slow first query", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["incremental framing", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["keep your direct lake data up to date", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["directlakebehavior", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["query reduction settings", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    ["how many visuals per page", "", "cloud/optimizing-a-semantic-model-performance-analyzer-dax-query-v"],
    // ── hundred-and-seventy-fifth wave: DP-600's fourth gap, the Power BI development lifecycle, added before the topic ──
    ["pbip", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["power bi desktop project", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["pbir", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["tmdl", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["xmla endpoint", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["enable xmla read write", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["ssms connect to power bi workspace", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["power bi template", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["pbit vs pbix", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["pbids", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["build permission", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["shared semantic model", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["lineage view", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["impact analysis power bi", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["tabular editor deploy", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    ["cannot download pbix", "", "cloud/power-bi-development-lifecycle-desktop-projects-tmdl-pbir-th"],
    // ── hundred-and-seventy-sixth wave: DP-600's fifth and last gap, warehouse views, functions, procedures, the query editors and OneLake integration, added before the topic ──
    ["fabric warehouse stored procedure", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["create view in fabric warehouse", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["parameterized view", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["inline table valued function", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["scalar udf inlining", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["scalar udf execution is currently unavailable in this context", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["visual query editor", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["visual query builder", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["save as view", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["sp_refreshview", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["with schemabinding", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["onelake integration for semantic models", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["eventhouse onelake availability", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["view vs function vs stored procedure", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["begin tran in the fabric query editor", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    ["stored procedure output parameter", "", "cloud/views-stored-procedures-functions-in-a-fabric-warehouse-the-"],
    // ── hundred-and-seventy-eighth wave: PL-300's first gap, Power Query in Power BI Desktop, added before the topic ──
    ["power query privacy levels", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["formula.firewall rebuild this data combination", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["fast combine", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["data source settings edit permissions", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["manage parameters power query", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["convert to parameter", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["column quality column distribution", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["column profiling based on entire data set", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["remove errors power query", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["datasource.notfound", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["change type using locale", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["unpivot other columns", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["parse json column", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["reference vs duplicate query", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["left anti join merge", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    ["disable load staging query", "", "cloud/power-query-in-power-bi-desktop-privacy-levels-credentials-p"],
    // ── hundred-and-seventy-ninth wave: PL-300's second gap, date tables, time intelligence, semi-additive and quick measures, statistics and column properties, added before the draft ──
    ["mark as date table", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["calendarauto", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["turn off auto date time", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["sameperiodlastyear", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["totalytd fiscal year end", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["calendar based time intelligence", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["week to date", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["semi-additive measure", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["closingbalancemonth", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["data category state or country", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["quick measures", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["median dax", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["stdev.s vs stdev.p", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["sort month name by month number", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["display folder", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    ["default summarization", "", "cloud/date-tables-time-intelligence-in-power-bi-mark-as-date-table"],
    // ── hundred-and-eightieth wave: PL-300's third gap, building a report — visuals, the Format pane, themes, conditional formatting, slicers and filters, the page, paginated reports and Copilot, added before the draft ──
    ["report theme json", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["conditional formatting rules percent", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["data bars conditional formatting", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["dynamic title dax", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["slicer select all", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["relative time slicer", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["lock filter power bi", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["filter pane apply button", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["paginated report vs power bi report", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["report builder rdl", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["copilot narrative visual", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["copilot create report page", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["which power bi visual to use", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["certified custom visual", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["canvas size power bi report", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    ["q&a visual deprecated", "", "cloud/building-a-power-bi-report-choosing-a-visual-the-format-pane"],
    // ── hundred-and-eighty-first wave: PL-300's fourth gap, part one — bookmarks, buttons and navigators, drillthrough, tooltips, interactions between visuals, the Selection pane, sorting and sync slicers, added before the draft ──
    ["bookmark resets filters", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["bookmark navigator", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["report page tooltip", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["tooltip sentence template", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["edit interactions power bi", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["drilling filters other visuals", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["page navigator", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["conditional page navigation button", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["sort table by multiple columns", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["sort axis power bi", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["sync slicers across pages", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["apply all slicers button", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["selection pane hide visual", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["group visuals power bi", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["drillthrough back button", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["cross-report drillthrough", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["drillthrough vs drill down", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["lasso select data points", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    // ── hundred-and-eighty-second wave: PL-300's fourth gap, part two — mobile layouts, accessible design, export data and its settings, personalized visuals and automatic page refresh, added before the draft ──
    ["power bi mobile layout", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["auto create mobile layout", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["phone portrait report view", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["mobile layout visual sizes", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["export underlying data", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["export summarized data", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["export data with current layout", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["csv export row limit", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["excel export live connection", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["disable export data", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["personalize visuals", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["perspective for report readers", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["alt text power bi visual", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["dynamic alt text measure", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["tab order keyboard navigation report", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["high contrast power bi", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["line chart markers accessibility", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["automatic page refresh", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["change detection measure", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    ["page refresh minimum interval", "", "cloud/power-bi-reports-for-every-reader-mobile-layout-accessibilit"],
    // ── hundred-and-eighty-third wave: PL-300's fifth gap, patterns and trends — the Analyze feature, groups, bins and clusters, AI visuals, the Analytics pane's reference lines, error bars and forecast, outliers and anomalies, and Copilot's summary of the model, added before the draft ──
    ["explain the increase power bi", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["find where this distribution is different", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["grouping and binning power bi", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["power bi bin size", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["automatically find clusters", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["number of clusters scatter chart", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["key influencers visual", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["key influencers top segments", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["decomposition tree ai split", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["lock decomposition tree levels", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["analytics pane reference line", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["percentile line power bi", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["error bars power bi", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["forecast confidence interval power bi", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["anomaly detection power bi line chart", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["anomaly explanations explain by", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["identify outliers power bi", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["copilot summarize the model", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["find insights anomalies trends", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    ["symmetry shading scatter chart", "", "cloud/patterns-trends-in-power-bi-the-analyze-feature-groups-bins-"],
    // ── hundred-and-eighty-fourth wave: PL-300's sixth gap, distribution — workspace apps and their audiences, org apps, dashboards and their tiles, email subscriptions, data alerts and Activator alerts, and the choice between them, added before the draft ──
    ["publish a workspace app", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["power bi app audiences", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["org app vs workspace app", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["push apps to end users", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["update a published app", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["pin a visual to a dashboard", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["pin live report page", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["power bi dashboard vs report", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["dashboard tile refresh", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["dashboard theme json", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["power bi email subscription", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["subscription attach full report pdf", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["dynamic per recipient subscription", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["subscribe external users power bi", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["data alerts power bi", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["set alert button activator", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["choose a distribution method", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["publish to web public report", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["embed report in sharepoint online", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    ["include my changes subscription", "", "cloud/distributing-power-bi-content-workspace-apps-org-apps-dashbo"],
    // ── hundred-and-eighty-fifth wave: PL-300's seventh gap, securing the semantic model — its four permissions, row-level security roles, static and dynamic rules, role membership and testing, object-level security, and sensitivity labels on Power BI items, added before the draft ──
    ["configure access to semantic models", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["semantic model build permission", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["read build reshare write permissions", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["manage permissions semantic model", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["implement row-level security roles", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["rls dax filter expression", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["dynamic rls userprincipalname", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["username vs userprincipalname", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["configure row-level security group membership", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["rls microsoft 365 group not supported", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["test as role power bi", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["view as roles desktop", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["rls not applied to contributors", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["user sees no data rls", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["rls roles are additive", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["object-level security tmdl view", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["hide a column from some users power bi", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["apply sensitivity labels power bi", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["sensitivity label downstream inheritance", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    ["mandatory label policy power bi", "", "cloud/securing-a-power-bi-semantic-model-model-permissions-row-lev"],
    // ── hundred-and-eighty-seventh wave: AZ-120's first gap, planning SAP on Azure — sizing in SAPS, the SAP Notes that gate support, the scenarios Azure supports, vCPU quotas, licensing and support, and the migration options, added before the draft ──
    ["size sap workloads for azure", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["saps sizing", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap note 1928533", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap note 2015553", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap support prerequisites azure", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap hana certified iaas platforms", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap supported scenarios on azure", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap two tier vs three tier", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap quicksizer", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap product availability matrix", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["lift and shift sap to azure", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["lift shift migrate to hana", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap database migration option", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["dmo with system move", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["downtime optimized dmo", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["homogeneous system copy", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["heterogeneous system copy", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["software provisioning manager", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["azure vcpu quota", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["total regional vcpus", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["quota vs capacity azure", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap licensing on azure", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap support contract microsoft", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap cloud appliance library", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["horizontal vs vertical migration strategy", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    ["sap on azure vmware solution", "", "cloud/sap-on-azure-planning-saps-sizing-the-sap-notes-that-gate-su"],
    // ── hundred-and-eighty-eighth wave: AZ-120's second gap, the Azure environment around SAP and RISE with SAP — SSO for SAP and its SaaS applications, RBAC, Azure Policy and landing zones, and the networking, data, identity and security that connect a RISE landscape, added before the draft ──
    ["sap single sign-on", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap netweaver saml", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap cloud identity services", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["corporate identity provider ias", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["btp role collections", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["mfa for sap gui", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap gui snc kerberos", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["spnego sap", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap identity management retirement", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["successfactors provisioning entra", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["provision users into sap ecc", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["rise with sap", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap rise vnet peering", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["rise firewall as a service", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["rise dns zone transfer", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["rise remote gateway transit", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap btp private link", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap self-hosted integration runtime", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["on-premises data gateway sap", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["microsoft sentinel for sap rise", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap logserv", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["azure monitor for sap solutions rise", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["landing zone for sap", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["azure policy for sap", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["azure center for sap solutions roles", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["sap ilm azure blob", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["identity federation sap cloud identity services", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    ["saml certificate rollover", "", "cloud/sap-on-azure-identity-rise-entra-sso-for-sap-and-its-saas-ap"],
    // ── hundred-and-eighty-ninth wave: AZ-120's third gap, SAP compute — choosing an SAP-certified VM, the Azure VM extension for SAP, images, and deploying with the SAP Deployment Automation Framework or Azure Workload Center for SAP, added before the draft ──
    ["azure vm extension for sap", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["azure enhanced monitoring extension", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["set-azvmaemextension", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["az vm aem set", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap host agent restart", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["azure4sap metrics", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["new version of the vm extension for sap", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap certified virtual machine", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["m-series sap hana", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["msv3 medium memory", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["hyperthreading saps", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["constrained vcpu", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["vm network bandwidth egress", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["hana scale-out standby node", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap custom image sysprep", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["waagent deprovision", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["non-generalized vhd sap", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap netweaver quickstart templates", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap deployment automation framework", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sdaf control plane", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap workload zone", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap library terraform state", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["deployer vm ansible", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["azure workload center for sap", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["virtual instance for sap solutions", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["workload virtual instance", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sapbits container", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    ["sap bill of materials", "", "cloud/sap-on-azure-compute-choosing-a-certified-vm-the-vm-extensio"],
    // ── hundred-and-ninetieth wave: AZ-120's fourth gap, SAP networking and storage — the direct path between the tiers, Accelerated Networking, proximity placement groups, the storage types for SAP, caching and Write Accelerator, striping, and volumes on Azure NetApp Files and Azure Files, added before the draft ──
    ["network virtual appliance sap database", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["firewall between sap and database", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["sap application layer dbms layer peered", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["accelerated networking sap", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["accelerated networking stopped and deallocated", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["abapmeter", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["sap note 1100926", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["proximity placement group sap", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["proximity placement group intent", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["network spine", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["anchor vm ascs proximity placement group", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["flexible scale set fault domain sap", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["write accelerator", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["write accelerator m-series log", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["hana log disk caching", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["read write caching database disks", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["premium ssd v2 hana", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["ultra disk hana log", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["stripe size hana data", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["lvm stripe hana", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["hana data volume partitioning", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["azure netapp files hana", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["application volume group sap hana", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["manual qos capacity pool", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["nconnect mount option", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["azure files sapmnt", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["sap transport directory azure files", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    ["sidadm uid gid netapp", "", "cloud/sap-on-azure-networking-storage-no-appliance-between-the-tie"],
    // ── hundred-and-ninety-first wave: AZ-120's fifth gap, SAP high availability — composite SLAs and zones, Pacemaker and STONITH with SBD or the Azure fence agent, clustered ASCS and ERS and HANA System Replication, the load balancer in front, storage-level replication and restarting instances, added before the draft ──
    ["azure fence agent", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["fence agent managed identity", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["linux fence agent role", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["sbd azure shared disk", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["sbd iscsi target", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["stonith sap azure", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["pacemaker delayed start timer", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["totem token 30000", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["priority fencing delay", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["ascs ers cluster", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["enqueue replication ensa2", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["ensa1 lock lost", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["simple mount sap", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["ascs health probe port", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["floating ip ascs", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["probethreshold", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["tcp timestamps health probe", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["keepalivetime ascs", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["sios datakeeper", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["hana system replication pacemaker", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["saphanasr-angi", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["automated_register", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["suschksrv", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["composite sla sap", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["active passive zones sap", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["autostart sap instance", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["sap systemd startup framework", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["fence_kdump", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["fence agent outbound connectivity", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    ["zrs shared disk ascs", "", "cloud/sap-on-azure-high-availability-composite-slas-zones-pacemake"],
    // ── hundred-and-ninety-second wave: AZ-120's sixth gap, SAP disaster recovery — Site Recovery for the VMs and the recovery plan, the database's own replication to the second region, the cluster rebuilt on the other side, Backint and snapshot backups of HANA, restores and the test failover, added before the draft ──
    ["site recovery sap netweaver", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["asr-sql-failoverag", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["replication group port 20004", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["app-consistent snapshot frequency", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["write accelerator site recovery", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["multi-tier system replication", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["multi-target system replication", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["delta_datashipping", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["logreplay preload", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["fast-start failover observer", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["expressroute circuit dr region", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["empty backend pool failover", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["test failover isolated network", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["cloud witness dr region", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["fence agent dr region", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["robocopy sapmnt", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["cross-zone replication netapp", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["azurewlbackuphanauser", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["hana preregistration script", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["hdbuserstore hsr", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["hana log backup 15 minutes", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["backint multistreaming", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["hana instance snapshot", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["backup data close snapshot", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["azacsnap", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["hdbbackupdiag", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["cross region restore hana", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["sap license key restore", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["latest processed recovery point", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    ["table consistency check", "", "cloud/sap-on-azure-disaster-recovery-backup-site-recovery-replicat"],
    // ── hundred-and-ninety-third wave: AZ-120's seventh gap, operating SAP on Azure — Azure Monitor for SAP solutions and its providers, starting, stopping and managing a Virtual Instance for SAP solutions, the LaMa connector, data tiering and the cost levers, added before the draft ──
    ["azure monitor for sap solutions", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["netweaver provider", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["protectedwebmethods", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["sapcontrol restartservice", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["ha_cluster_exporter", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["node exporter 9100", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["pcp-pmda-hacluster", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["hana provider systemdb", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["pacemaker cluster provider", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["serverfarms subnet delegation", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["suppress sap alerts during maintenance", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["enable sap insights", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["start and stop sap systems", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["soft stop sap", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["deallocatevm", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["sap_vendor_cluster_connector", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["sap system health degraded", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["quality insights workbook", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["sap quality checks", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["costanalysis-parent", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["sap system cost analysis", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["lama connector", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["sap landscape management", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["cloud_netconfig_manage", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["bc-vcm-lvm-hyperv", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["native storage extension", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["hana data tiering", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["hana extension node", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["near-line storage", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["netapp volume change pool", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["premium ssd performance tier", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["reserved instances sap", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["savings plan sap", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["resize sap vm", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["iops consumed percentage", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    ["hana on-demand backup", "", "cloud/sap-on-azure-operations-azure-monitor-for-sap-solutions-star"],
    // ── hundred-and-ninety-fifth wave: AB-900's first gap, the Microsoft 365 admin center's org settings — its Services, Security & privacy and Organization profile tabs, Baseline security mode and Customer Lockbox — and Entra's Enterprise applications as the list of a tenant's service principals, added before the draft ──
    ["org settings", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["security and privacy tab", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["organization profile tab", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["password expiration policy", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["set passwords to never expire", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["days before passwords expire", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["idle session timeout", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["stay signed in idle timeout", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["customer lockbox", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["customer lockbox access approver", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["baseline security mode", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["baseline security mode impact report", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["block microsoft publisher", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["groups guest access org settings", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["external calendar sharing", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["anonymous calendar sharing", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["cloud pc default account type", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["custom themes",
     "wide and inherent — the exact phrase is in one card, the Org Settings topic this query wants, and a lone phrase hit escalates unless the card's slug names the query, so the all-words stage answers with every card holding `custom` and `themes`. The wanted card is in the set. A second card saying custom themes would stop the escalation, and writing one for that reason is the keyword stuffing kind 3 forbids",
     "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["group themes", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["copilot chat branded footer", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["custom tiles for apps", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["release preferences", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["change organization name",
     "wide and inherent — the same lone-phrase escalation as `custom themes`: the row naming this task is the only exact match, and `change`, `organization` and `name` are words most cards use, so the all-words stage reaches past 60. The wanted card is in the set",
     "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["change country region", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["sold-to address", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["enterprise applications", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["enterprise applications vs app registrations", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["assignment required", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["visible to users", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["enabled for users to sign in", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["activation status deactivated", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["disabledbymicrosoftstatus", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["agent id filter", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["legacy service principal", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["object id vs application id", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    ["passwords never expire by default", "", "m365/org-settings-enterprise-applications-tenant-wide-switches-in"],
    // ── hundred-and-ninety-sixth wave: AB-900's second gap, how Copilot reaches data — grounding through Microsoft Graph and the semantic index, the license that decides whether it grounds at all, and the controls in Microsoft 365, Purview and Defender that narrow what it can read and record what it did, added before the draft ──
    ["semantic index", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot semantic index", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot grounding", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["how copilot accesses data", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot microsoft graph", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["tenant level index", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["user level index", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["exclude site from semantic index", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["allow this site to appear in search results", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot chat organizational data", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["work iq", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot respects permissions", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["extract usage right", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot encrypted files", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["s/mime email copilot", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["password protected document copilot", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["byok copilot", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot sensitivity label inheritance", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["highest priority sensitivity label copilot", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilotinteraction", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot audit log", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["where are copilot prompts stored", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["delete copilot activity history", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot retention policy", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["jailbreak detected", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["xpia", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["cross-prompt injection", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot jailbreak classifier", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot training on prompts", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["abuse monitoring opted out", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["protected material detection", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["risky ai usage policy", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["guests copilot license", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["copilot zero trust", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["defender ai agent protection", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["eu data boundary copilot", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    // ── hundred-and-ninety-seventh wave: AB-900's third gap, Purview's risk tools — Compliance Manager's score and improvement actions, the alerts DLP raises and where they now land, Communication Compliance's policy violations, and what activity explorer reports, added before the draft ──
    ["compliance manager", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["compliance score", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["how is compliance score calculated", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["improvement actions", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["data protection baseline", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["compliance manager roles", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["eu ai act template", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["improvement action evidence", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["compliance manager automatic testing", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["dlp alerts", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["dlp alerts dashboard", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["respond to dlp alerts", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["dlp alert aggregation", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["dlp alerts not showing in defender", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["dlp alert tuning", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["how long are dlp alerts kept", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["dlp false positive", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["behaviorinfo", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["communication compliance", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["communication compliance templates", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["communication compliance policy violations", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["global admin cannot see communication compliance", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["remove message in teams", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["escalate for investigation", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["report inappropriate content teams", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["policy match preservation", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["finra rule 3110", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["conflict of interest policy", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["communication compliance storage limit", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["pseudonymized usernames", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["activity explorer", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["activity explorer delay", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["sensitivity label downgraded", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["who removed the sensitivity label", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["activity explorer filter sets", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    ["label activity report", "", "m365/purview-risk-tools-compliance-manager-dlp-alerts-communicati"],
    // ── hundred-and-ninety-eighth wave: AB-900's fourth gap, oversharing in SharePoint — the tools that find it, the data access governance reports and the site access reviews that hand them to owners, SharePoint Advanced Management and restricted access control, added before the draft ──
    ["oversharing in sharepoint", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["find overshared sharepoint sites", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["tools to troubleshoot oversharing", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["copilot surfacing overshared files", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["shared with everyone except external users", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["eeeu report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sharepoint admin agent", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["content management assessment", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["data access governance report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["run a data access governance report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["dag reports sharepoint", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["site permissions across your organization", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["oversharing baseline report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sharing links activity report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["snapshot report vs activity report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["site permissions for users or groups", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["data access governance reports without sharepoint advanced management", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["site access review", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sensitivity labels applied to files report", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["change history report sharepoint", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sharepoint advanced management features", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sharepoint advanced management licensing", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sam included with copilot license", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["sharepoint advanced management administrator role", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["inactive site policy", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["site ownership policy", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["site attestation policy", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["restricted access control", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["restrict site access to a security group", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["restricted site access policy", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["restricted access control powershell", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["restricted access control vs restricted content discovery", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["site access restriction", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["restrict onedrive access to a security group", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["data risk assessment", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    ["dspm oversharing assessment", "", "m365/oversharing-in-sharepoint-data-access-governance-reports-sit"],
    // ── hundred-and-ninety-ninth wave: AB-900's fifth gap, Copilot beside its agents — the built-in capabilities compared, the use cases for Researcher, Analyst and custom agents, and the prompts people save, share, schedule and delete, added before the draft ──
    ["researcher agent", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["analyst agent", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["researcher vs analyst", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["copilot vs agents", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["compare copilot and agents", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["built-in capabilities of copilot and agents", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["when to use researcher", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["use cases for researcher", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["use cases for analyst", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["use cases for custom agents", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["researcher queries per month", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["how long does researcher take", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["block researcher agent", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["analyst agent python", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["analyst agent multiple files", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["agent builder", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["agent builder vs copilot studio", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["declarative agent", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["custom engine agent", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["prebuilt agents writing coach", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["save a copilot prompt", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["share a prompt with a team", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["copilot prompt gallery", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["export saved prompts", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["organizational prompts", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["organizational prompts limit", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["pin prompts for users", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["import prompts csv", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["schedule a copilot prompt", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["scheduled prompts", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["scheduled tasks copilot", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["task hub", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["scheduled prompts retirement", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["delete a scheduled prompt", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["inventory of scheduled prompts", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["microsoft 365 environment for scheduled prompts", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    ["delete a prompt", "", "m365/copilot-or-an-agent-researcher-analyst-custom-agents-the-pro"],
    // ── two-hundredth wave: AB-900's sixth gap, administering agents — user access and sharing, creating one, the approval requests, monitoring in both admin centers, and blocking, deleting or reassigning, added before the draft ──
    ["configure user access to agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent user access setting", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["no users can access agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["allow agents built by external publishers", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["who can share agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["org-wide sharing for agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["share agent with a group", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["can edit vs can chat", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["share copilot studio agent with everyone", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["environment maker role copilot studio", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["create a sharepoint agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent builder knowledge limits", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["uploaded files in an agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent approval process", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["approve an agent request", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["publish agent to the agent store", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["reject agent submission", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent pending update", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["submit agent to org catalog", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["install an agent for all users", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["installed for vs available to", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["block an agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["unblock an agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["restore a deleted agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["permanently delete an agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["assign a new owner to an agent", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["reassign ownerless agents to manager", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent management rules", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent activity tab", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agents usage report", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["monitor copilot studio agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent session success rate", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["power platform inventory agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent counts differ between admin centers", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["ai administrator role for agents", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["agent lifecycle", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["monitor agent usage", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    ["pin an agent for users", "", "m365/administering-agents-user-access-sharing-approval-requests-a"],
    // ── two-hundred-and-second wave: AB-730's first gap, Copilot's chats and what it remembers — response modes and model choice, memory and custom instructions, temporary chat, finding, renaming, deleting and filtering chats, and Notebooks, now Workspaces, added before the draft ──
    ["copilot memory", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["what does copilot remember about me", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["delete a copilot memory", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["delete all memories copilot", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot memory updated", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["turn off copilot memory", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot custom instructions", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["custom instructions in copilot chat", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot chat history setting", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["stop copilot using my chat history", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot work insights", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["temporary chat copilot", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot memory not available", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["enhanced personalization copilot", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["where is copilot memory stored", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot memory ediscovery", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot memory audit log", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot remembered something wrong", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot response modes", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["think deeper copilot", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["quick response or think deeper", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot auto mode", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["choose a model in copilot chat", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["researcher model council", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["find a previous copilot chat", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["search copilot chat history", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["rename a copilot chat", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["delete a copilot chat", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["filter chats by agent", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot conversation history", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["clear copilot history in word and excel", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot notebooks", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["share a copilot notebook", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot notebook references", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot notebook instructions", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot workspaces", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot notebooks renamed workspaces", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["move chat to notebook", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["copilot projects vs workspaces", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    ["delete a copilot notebook", "", "m365/copilot-memory-chat-history-response-modes-custom-instructio"],
    // ── two-hundred-and-third wave: AB-730's second gap, drafting and analyzing business content — Work IQ and the / references, federated connectors and their approvals, Copilot in Word, Excel, PowerPoint and Outlook and how much each may change, images, charts, and checking the output, added before the draft ──
    ["work iq button", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["what is work iq", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["turn off work iq", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot chat without work iq", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["reference a file in copilot chat", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["reference an email in copilot", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot reference a sharepoint site", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["attach a folder to copilot", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["upload a file to copilot chat", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot supported file types", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["connect a federated connector", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot settings sources", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["allow once or always allow", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot connector asks for approval", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["office in copilot", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["word excel and powerpoint agents", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["what copilot license do i have", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["m365 copilot basic label", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot in word chat only", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot in word allow editing", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot in excel plan mode", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot excel edit mode", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot excel change data sources", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot in powerpoint create a presentation", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["create an image in powerpoint with copilot", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot generated images", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["dall-e 3", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot brand kit", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot create infographic", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["can i use copilot stock images", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot excel create a chart", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot excel pivottable", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot excel sentiment", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["draft with copilot outlook", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["draft with copilot plain text", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["coaching by copilot", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["idea coach", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot sources button", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["check copilot citations", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["validate ai generated content", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot draft sensitivity label", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    ["copilot visualize this slide", "", "m365/drafting-analyzing-business-content-with-copilot-work-iq-con"],
    // ── two-hundred-and-fourth wave: AB-730's third gap, Copilot in meetings — preparing in Outlook, the Facilitator agent, catching up during and between meetings, Intelligent recap with and without a transcript, and sharing the result in Copilot Pages, added before the draft ──
    ["prepare for this meeting", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot meeting prep", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot draft a meeting agenda", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot schedule a meeting in outlook", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["meeting insights setting", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator agent", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["what is facilitator in teams", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["turn on facilitator", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator agenda timer", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator not showing agenda", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator notes", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator tasks planner", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator create a word document", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator vs copilot in teams", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["take notes with facilitator", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["facilitator channel meeting", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["what did i miss copilot", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot catch up joined late", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["is copilot in a teams meeting private", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot teams open in word", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot in meeting chat before the meeting", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["catch up on a teams chat with copilot", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["summarize a file shared in teams", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot external meeting", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["intelligent recap", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["teams recap ai summary", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["share recap to email", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["name mention markers", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["timeline markers teams", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["speakers view recap", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["video recap", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["audio recap", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["recap without transcription", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["meeting ai toggle", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["delete meeting recap", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["meeting memory teams", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["intelligent recap license", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot pages", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["edit in pages", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["share a copilot page", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copy component copilot page", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["where are copilot pages saved", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot pages without a copilot license", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot page vs loop page", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    ["copilot page or workspace", "", "m365/copilot-in-meetings-preparing-the-facilitator-agent-catching"],
    // ── two-hundred-and-fifth wave: AB-730's fourth and last gap, Copilot Cowork as its user sees it — choosing it over Chat or an agent, how a task runs, skills built in and custom, writing the request, approvals, reviewing results, scheduled and event-driven tasks, credits and models, and its known limitations, added before the draft ──
    ["what is copilot cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork vs copilot chat", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["copilot chat or agent or cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["when to use cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork multi-step task", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["open cowork in copilot", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork personal account", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork skills", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork built-in skills", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["create a custom skill in cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["skill.md file", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["prebuilt or custom skill", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork skill report score", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["share a cowork skill", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["upload a skill file", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork plugins", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["admin deployed plugin cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["write a cowork request", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["delegate a task to cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["reference a previous chat in cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork custom instructions", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork approve action", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork always allow", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["approve all cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["revoke cowork permissions", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork edit an existing word file", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork show parameters", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork side panel", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork output folder", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["where does cowork save files", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["pause cowork", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork needs your input", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["review cowork results", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork scheduled prompt", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork daily briefing", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork event-driven task", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork automations", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork limitations", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["can cowork delete files", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork local files", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork browser task edge", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork captcha", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["does cowork train on my data", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork credits used", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork model auto", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    ["cowork reasoning effort", "", "m365/copilot-cowork-delegating-multi-step-work-skills-approvals-r"],
    // ── two-hundred-and-tenth wave: Entra's retirement of Microsoft-provided SMS and voice, read from Learn's article and FAQ, added before the fixes ──
    ["sms and voice retired", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["telephony provider security store", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["passkeys by default", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["sspr text message retirement", "", "m365/self-service-password-reset-password-protection-who-can-rese"],
    // ── two-hundred-and-twelfth wave: Microsoft 365 Copilot renamed Microsoft Copilot, the license keeping the old name, read on Learn, added before the edit ──
    ["microsoft 365 copilot renamed", "", "m365/copilot-grounding-microsoft-graph-the-semantic-index-purview"],
    ["microsoft copilot settings", "", "m365/microsoft-copilot-settings-where-each-control-lives-web-sear"],
    // ── two-hundred-and-thirteenth wave: Power BI Q&A going away in February 2027 and Targeted release's retirement, read on Learn, added before the edit ──
    ["q&a explorer going away", "", "cloud/power-bi-report-interactivity-bookmarks-buttons-drillthrough"],
    ["targeted release retirement", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    ["targeted release for selected users", "", "m365/running-copilot-copilot-credits-spending-policies-the-usage-"],
    // ── two-hundred-and-fourteenth wave: Application Gateway v1's decommissioning, read on Learn's FAQ, added before the edit ──
    ["application gateway v1 decommissioning", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["is application gateway v1 still supported", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    ["application gateway v1 traffic disruption", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    // ── two-hundred-and-fifteenth wave: Learn pages updated in December 2026 after the November checks, read again, added before the edits ──
    ["mcra latest version december", "", "sec/microsofts-security-frameworks-mcra-the-cloud-security-bench"],
    ["does a hosted agent use its model's guardrail", "", "cloud/securing-ai-workloads-in-azure-the-ai-gateway-foundry-guardr"],
    ["british columbia permanent daylight saving time", "", "m365/teams-voice-applications-auto-attendants-call-queues-resourc"],
    ["when does the native execution engine help most", "", "cloud/fabric-lakehouses-spark-tables-and-files-notebooks-delta-mai"],
    // ── two-hundred-and-sixteenth wave: Learn pages updated in November 2026 after the dates their anchors cite, read again, added before the edits ──
    ["direct routing ipv6", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["teams sbc ipv6 range", "", "m365/teams-direct-routing-pairing-the-sbc-voice-routes-translatio"],
    ["front door classic new profiles", "", "cloud/azure-application-gateway-front-door-listeners-routing-rules"],
    // ── fiftieth wave: the product-names class, each name read on its owner's page, added before any edit ──
    ["microsoft configuration manager", "", "endpoint/microsoft-configuration-manager-mecm"],
    ["wdac", "", "endpoint/app-control-for-business-managed-installers-audit-mode-the-a"],
    ["msonline retired", "", "script/microsoft-graph-from-powershell-the-modern-admin-api"],
    // ── two-hundred-and-fifty-eighth wave: the old-name census, each name read on its owner's page, added before any edit ──
    ["powershell core", "", "shortcut/powershell-windows-and-cross-platform-scripting"],
    ["psedition core desktop", "", "shortcut/powershell-windows-and-cross-platform-scripting"],
    // ── two-hundred-and-sixtieth wave: the expansions the guard could not read, and Apple's renames, each read on its owner's page, added before any edit ──
    ["apple business automated device enrollment", "", "endpoint/apple-fleet-management-apple-business-ade-jamf-vs-intune-fil"],
    ["apple business manager", "", "endpoint/apple-fleet-management-apple-business-ade-jamf-vs-intune-fil"],
    ["managed apple accounts", "", "endpoint/apple-fleet-management-apple-business-ade-jamf-vs-intune-fil"],
    ["microsoft endpoint configuration manager", "", "endpoint/microsoft-configuration-manager-mecm"],
  ]],
  ["a SOC analyst or defender", [
    ["phishing email reported", "", "blueteam/a-user-reported-a-phishing-email-the-first-ten-minutes"],
    ["ransomware first hour", "",
     "threat/ransomware-how-it-spreads-and-why-backups-arent-the-whole-st"],
    ["someone clicked the link", "",
     "blueteam/a-user-reported-a-phishing-email-the-first-ten-minutes"],
    ["password sprayed", "", "blueteam/identity-threat-detection-response-itdr"],
    ["usb found in car park", "", "sec/the-hardware-attack-surface-what-physical-access-to-a-device"],
    ["log4j"],
    ["what does this alert mean", "", "blueteam/alert-triage-working-the-queue-from-alert-to-verdict"],
    ["writing a detection", "",
     "blueteam/what-detection-engineering-is-and-why-it-split-off-from-soc-"],
    ["chain of custody", "", "blueteam/chain-of-custody-evidence-handling"],
    // ── batch five ──
    ["nmap shows filtered", "", "net/nmap-scan-types-reference"],
    // ── batch seven ──
    ["we failed a phishing test", "",
     "grc/security-awareness-turning-people-into-a-defense-layer"],
    ["an employee is leaving and we think they took data", "",
     "sec/offboarding-as-a-security-control-the-checklist-and-its-fail"],
    ["we have no idea what is on our network"],
    ["how do i escalate privileges on linux", "",
     "pentest/privilege-escalation-from-foothold-to-full-control"],
    ["my payload keeps getting caught"],
    // ── batch six ──
    ["too many false positives", "",
     "blueteam/writing-a-good-rule-specificity-false-positive-analysis-the-"],
    // Recorded as an unsolvable kind 3 for eight batches, with the diagnosis
    // exactly right: "'got' is a verb no reference card has reason to contain,
    // and a zero cannot be relaxed". The conclusion it drew — leave it — was
    // the wrong one: the verb never being in a card is the argument for
    // stopping it, not for accepting the zero. WIDE_STOP learned `got`, and
    // this reaches its card. The staleness check is what said so.
    ["we got a vulnerability report from a stranger", "",
     "pentest/responsible-disclosure-bug-bounties-reporting-a-flaw-without"],
    // ── batch two ──
    ["is this domain malicious"],
    ["mfa prompt i did not request", "",
     "threat/mfa-bypass-in-practice-adversary-in-the-middle-push-fatigue-"],
    ["how long to keep logs", "", "blueteam/log-retention-as-a-design-decision"],
    // ── batch twelve ──
    ["is the attacker still in",
     "wide by one, and inherent — only `attacker` and `still` survive the stop list, and `still` is an ordinary adverb, so the set is every card that names an attacker and happens to say still. It crossed 60 when a T-SQL example in The Injection Family said an identifier `still cannot be bound`, which is the word doing its ordinary job. The answer is inside the set — threat hunting, and cloud incident response's contain step. Ranking would pick between them; this matcher is a filter"],
    ["a laptop is beaconing out",
     "kind 3 — 'beaconing' alone reaches 11 cards; 'laptop' and 'out' are the reader's words"],
    ["data is leaving over dns", "",
     "redteam/data-exfiltration-channels-dns-icmp-https"],
    // ── batch thirteen ──
    ["what is this powershell doing"],
    ["impossible travel alert"],
    ["a service account signed in from another country", "",
     "sec/non-human-identity-service-accounts-workloads-and-the-sprawl"],
    // ── batch fourteen ──
    ["the alert says it was blocked do i still care",
     "kind 2, written and still zero. The Alert Triage card had zero mentions of blocked/prevented/contained and now carries two concept cards on it; `blocked alert` and `prevented alert` each return exactly that card. The full sentence fails on `says` and `care`, which a card about prevention has no reason to contain, and the relaxation stage never runs on a zero",
     "blueteam/alert-triage-working-the-queue-from-alert-to-verdict"],
    ["we found crypto mining on a server", "",
     "threat/cryptojacking-mining-is-a-symptom-of-access-not-the-incident"],
    // ── batch sixteen ──
    ["someone is exfiltrating over https",
     "kind 3 — the per-word line names it: the card lacks `exfiltrating`, an inflection of its own title. Writing the participle in would be bending a sentence to the matcher, which the rules above forbid, and the stemmer that would fix it was built and reverted in `b90bd2b`",
     "redteam/data-exfiltration-channels-dns-icmp-https"],
    ["a user got a weird text message",
     "kind 3 — the card lacks only `weird`, which is the reader's **verdict on** the message rather than anything about it. A card describing a smishing attempt has no reason to call it weird, and the card already says `text messages`",
     "sec/phishing-beyond-email-smishing-vishing-and-qr-code-scams"],
    // ── batch seventeen ──
    ["the alert has no hostname"],
    ["which of these two alerts do i work first",
     "wide and inherent — `work` and `first` are function-shaped words this site uses constantly, and `alerts` alone reaches most of `blueteam`. The wanted card is in the set: `alert-triage-working-the-queue-from-alert-to-verdict`, which is about exactly this decision",
     "blueteam/alert-triage-working-the-queue-from-alert-to-verdict"],
    ["a domain admin logged in at 2am",
     "kind 3 — `2am` at 15 is the binding word and it is the reader's detail rather than the site's. The fault is covered as a mechanism: UEBA *baselines normal activity per user/host, then scores deviations*, and `off-hours` and `out of hours` appear ten times across `blueteam` and `threat`. Writing `2am` into a card would be the keyword stuffing kind 3 forbids"],
    // ── batch eighteen ──
    ["the same alert fires every night at the same time"],
    ["we have no logs from before last week"],
    ["the malware sample is password protected"],
    // ── fifteenth wave: MS-102's Defender XDR objectives, added before their topics ──
    // Opened at 0 of 13: five zeros and eight that found other cards. `exposure score` reached ten
    // and `defender vulnerability management` fifteen, none of them about Microsoft's product.
    ["advanced hunting kql", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["defender xdr incident", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["custom detection rule", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["automated investigation pending approval", "", "m365/defender-xdr-incidents-advanced-hunting-one-queue-for-mail-d"],
    ["attack simulation training", "", "m365/attack-simulation-training-phishing-simulations-training-cam"],
    ["phishing simulation false clicks", "", "m365/attack-simulation-training-phishing-simulations-training-cam"],
    ["third party phishing simulation", "", "m365/attack-simulation-training-phishing-simulations-training-cam"],
    ["defender for cloud apps", "", "m365/defender-for-cloud-apps-app-connectors-cloud-discovery-why-u"],
    ["unsanctioned app not blocked", "", "m365/defender-for-cloud-apps-app-connectors-cloud-discovery-why-u"],
    ["cloud discovery log collector", "", "m365/defender-for-cloud-apps-app-connectors-cloud-discovery-why-u"],
    ["defender vulnerability management", "", "endpoint/defender-vulnerability-management-exposure-score-recommendat"],
    ["exposure score", "", "endpoint/defender-vulnerability-management-exposure-score-recommendat"],
    ["remediation request intune", "", "endpoint/defender-vulnerability-management-exposure-score-recommendat"],
    // ── seventeenth wave: MS-102's last three Defender objectives, added before their topics ──
    // Opened at 0 of 13: eight zeros and five that found other cards. `alert policy email
    // notifications` and `threat analytics report` reached fourteen each, none about Microsoft's products.
    ["restricted entities", "", "m365/restricted-entities-outbound-spam-why-a-mailbox-stops-sendin"],
    ["user restricted from sending email", "", "m365/restricted-entities-outbound-spam-why-a-mailbox-stops-sendin"],
    ["550 5.1.8 bad outbound sender", "", "m365/restricted-entities-outbound-spam-why-a-mailbox-stops-sendin"],
    ["unblock a user blocked for outbound spam", "", "m365/restricted-entities-outbound-spam-why-a-mailbox-stops-sendin"],
    ["tenant external recipient rate limit", "", "m365/restricted-entities-outbound-spam-why-a-mailbox-stops-sendin"],
    ["alert policy email notifications", "", "m365/alert-policies-in-defender-for-office-365-the-default-alerts"],
    ["creation of forwarding redirect rule alert", "", "m365/alert-policies-in-defender-for-office-365-the-default-alerts"],
    ["email sending limit exceeded", "", "m365/alert-policies-in-defender-for-office-365-the-default-alerts"],
    ["suspicious connector activity", "", "m365/alert-policies-in-defender-for-office-365-the-default-alerts"],
    ["defender threat intelligence", "", "m365/defender-threat-intelligence-threat-analytics-intel-explorer"],
    ["threat analytics report", "", "m365/defender-threat-intelligence-threat-analytics-intel-explorer"],
    ["intel explorer", "", "m365/defender-threat-intelligence-threat-analytics-intel-explorer"],
    ["reputation score suspicious", "", "m365/defender-threat-intelligence-threat-analytics-intel-explorer"],
    // ── twenty-first wave: DAIR, which GCIH's outline names beside PICERL, added before its topic ──
    // Opened at 0 of 5: two zeros, `dair` a word the site had never written, and three that found other
    // cards. The fifth asks for NIST's 2025 revision, which no topic mentioned; DAIR's third card is about it.
    ["dair incident response", "", "ops/dair-sanss-dynamic-approach-to-incident-response-and-the-loo"],
    ["dynamic approach to incident response", "", "ops/dair-sanss-dynamic-approach-to-incident-response-and-the-loo"],
    ["response actions loop", "", "ops/dair-sanss-dynamic-approach-to-incident-response-and-the-loo"],
    ["verify and triage", "", "ops/dair-sanss-dynamic-approach-to-incident-response-and-the-loo"],
    ["nist 800-61 rev 3", "", "ops/dair-sanss-dynamic-approach-to-incident-response-and-the-loo"],
    // ── thirty-sixth wave: ATT&CK v19's fifteen tactics, read from attack.mitre.org, added before the cards ──
    ["defense impairment", "", "threat/mitre-attck-framework"],
    ["stealth tactic", "", "threat/mitre-attck-framework"],
    ["defense evasion", "", "threat/mitre-attck-framework"],
    // ── fortieth wave: Kerberos RC4 after CVE-2026-20833, read from Microsoft, added before the fix ──
    ["cve-2026-20833", "", "sec/active-directory-structure-objects-attacks"],
    ["defaultdomainsupportedenctypes", "", "sec/active-directory-structure-objects-attacks"],
    // ── two-hundred-and-fifty-eighth wave: the old-name census, each name read on its owner's page, added before any edit ──
    ["elastic security siem", "", "sec/siem-log-analysis-blue-team-fundamentals"],
    ["levelblue otx", "", "threat/threat-hunting-proactively-finding-what-slipped-through"],
    ["zap by checkmarx", "", "redteam/zap-by-checkmarx-the-open-source-web-scanner"],
    ["owasp zap", "", "redteam/zap-by-checkmarx-the-open-source-web-scanner"],
    ["netexec", "", "pentest/post-exploitation-privesc"],
    // ── two-hundred-and-fifty-ninth wave: §263's three leads, ISACA, Google's certificate and QRadar, each read on its owner's page, added before any edit ──
    ["ibm qradar siem", "", "sec/siem-log-analysis-blue-team-fundamentals"],
    ["siem elastic security sentinel", "", "ops/siem-log-analysis-finding-signals-in-the-noise"],
  ]],
  ["a learner meeting a subject", [
    ["what is a subnet mask", "", "net/ip-addresses-subnets-gently"],
    ["what is a default gateway", "", "net/ip-addresses-subnets-gently"],
    ["why do we need nat", "", "net/nat-port-forwarding-how-private-networks-reach-the-internet"],
    ["how does a vpn actually work", "",
     "net/vpns-tunneling-secure-connections-over-untrusted-networks"],
    ["difference between a hub and a switch", "kind 3 — both are covered; the comparison is not phrased"],
    ["what is idempotency", "",
     "script/scheduling-scripts-the-right-way-cron-timers-and-idempotency"],
    ["what is technical debt", "", "eng/technical-debt-recognize-pay-it-down"],
    ["why do we use containers",
     "wide and inherent — the wanted card is in the set, among 61. `use` and `containers` are ordinary words in every Kubernetes topic, and the twentieth wave's kubeadm and scheduling topics took the count from 59 over the line. A learner asking why gets the Docker card among the answers, with the Kubernetes topics that build on it",
     "linux/docker-containers-package-once-run-anywhere"],
    ["why does caching break things", "", "devops/caching-strategies-from-app-to-cdn"],
    ["what is an embedding", "", "ai/embeddings-rag-giving-ai-access-to-your-own-data"],
    // ── batch eight ──
    ["the trolley problem", "",
     "philosophy/ethics-the-three-families-and-using-them-on-a-real-decision"],
    ["what does opsec actually mean", "",
     "military/opsec-operational-security-in-cyber-real-life"],
    ["how do i use vim", "", "shortcut/vim"],
    // ── fifth wave: Content ideas §4 rows 31 and 35, added before their cards.
    // Two wants name topics that do not exist yet, by the slugs of their titles.
    ["epicureanism", "", "philosophy/epicureanism-pleasure-meant-the-absence-of-pain"],
    ["epicurus", "", "philosophy/epicureanism-pleasure-meant-the-absence-of-pain"],
    ["confucianism", "", "philosophy/confucianism-roles-ritual-and-the-exemplary-person-and-where"],
    ["taoism vs confucianism", "", "philosophy/confucianism-roles-ritual-and-the-exemplary-person-and-where"],
    ["9 line medevac", "", "military/military-communication-standards-clear-concise-correct"],
    ["date time group",
     "wide by two, and inherent — `date`, `time` and `group` are all ordinary words, and the set is every card that holds the three, in any order and any sense. It crossed 60 in the hundred-and-seventy-second wave, when the DAX topic joined it with a table named Date, a tie that raises an error at run time, and a table grouped by color, and the Power Query topic of the hundred-and-seventy-eighth added one more, with its Date/Time type and its Group by command: each word doing its ordinary job in a data tool. The answer is inside the set, the military communication card that spells out the format. Ranking would pick it; this matcher is a filter",
     "military/military-communication-standards-clear-concise-correct"],
    ["frago", "", "military/mdmp-the-opord-the-planning-cycle-and-the-five-paragraph-ord"],
    ["mett-tc", "", "military/mdmp-the-opord-the-planning-cycle-and-the-five-paragraph-ord"],
    ["ccir", "", "military/mdmp-the-opord-the-planning-cycle-and-the-five-paragraph-ord"],
    // ── forty-second wave: the two thin military lookup topics, deepened from
    // FM 6-0 (May 2022). Added before the cards, with the wants they should reach.
    ["coordinating staff", "", "military/staff-functions-19"],
    ["personal staff", "", "military/staff-functions-19"],
    ["staff judge advocate", "", "military/staff-functions-19"],
    ["running estimate", "", "military/staff-functions-19"],
    ["chief of staff", "", "military/common-codes-decoded"],
    ["what does the s-3 do", "", "military/common-codes-decoded"],
    // ── forty-seventh wave: the DSM's next edition, from the APA's January 2026 papers as NPR reported them ──
    ["dsm-6", "", "philosophy/psychology-mind-behavior-biases"],
    // ── sixth wave: Content ideas §4 rows 32 to 34, the quotes, before their topics.
    // Each want names a topic that does not exist yet. Left out: `conway's law`
    // and `goodhart's law` already reach the eng cards that use them, and `no
    // plan survives contact with the enemy` and `plans are worthless` reach
    // military and mind cards that quote them.
    ["premature optimization", "", "quotes/computing-quotes-the-lines-engineers-repeat-and-where-each-w"],
    ["billion dollar mistake", "", "quotes/computing-quotes-the-lines-engineers-repeat-and-where-each-w"],
    ["grace hopper", "", "quotes/computing-quotes-the-lines-engineers-repeat-and-where-each-w"],
    ["hyrum's law", "", "quotes/the-named-laws-conway-goodhart-hyrum-postel-brooks-hofstadte"],
    ["postel's law", "", "quotes/the-named-laws-conway-goodhart-hyrum-postel-brooks-hofstadte"],
    ["brooks's law", "", "quotes/the-named-laws-conway-goodhart-hyrum-postel-brooks-hofstadte"],
    ["hofstadter's law", "", "quotes/the-named-laws-conway-goodhart-hyrum-postel-brooks-hofstadte"],
    ["chesterton's fence", "", "quotes/the-named-laws-conway-goodhart-hyrum-postel-brooks-hofstadte"],
    ["sun tzu", "", "quotes/strategy-quotes-sun-tzu-clausewitz-moltke-and-eisenhower"],
    ["clausewitz", "", "quotes/strategy-quotes-sun-tzu-clausewitz-moltke-and-eisenhower"],
    ["what is big o for",
     "wide, and the one of the three with a cause rather than a corpus: `o` is one character, dropped as a free-floating requirement because a one-character word narrows nothing, so the query collapses to `big` — 114 cards. `big o` returns 10 and `big o notation` returns 2, because a short query is answered by the phrase stage and never reaches this one. The join-instead-of-drop fix was built and reverted: it broke `the 5 whys`, a gated fixture, and narrowing it to letters fails on `what is a c pointer`, which needs `pointer` and not `cpointer`. A corpus-aware version — join only where the joined form exists in the folded text — is decidable and not attempted, because it costs a sweep on every query",
     "cs/big-o-in-practice-what-the-notation-hides"],
    ["i cannot do integrals", "",
     "math/unit-3-integrals-series-area-techniques-differential-equatio"],
    ["should we fine tune or use rag", "",
     "ai/fine-tuning-vs-prompting-vs-rag-picking-the-right-tool"],
    // The first `want` written for this was wrong, and the correction is the
    // rule working: the card that *teaches* the technique — the forgetting
    // curve, the interval ladder, why the software exists — is in productivity.
    // The career card names Spacing in its title and covers it in one table row
    // about teaching other people, which is a different subject with the same
    // word in it.
    ["spaced repetition", "", "productivity/retrieval-practice-why-testing-yourself-beats-rereading"],
    ["how do adults learn", "", "career/how-adults-actually-learn-relevance-practice-feedback-spacin"],
    // ── batch two ──
    ["what is a hash",
     "wide and inherent — `hash` is in a ninth of the site and every use is correct. Eight genuinely relevant cards are in the set, including the wanted one. Only ranking would fix this, and this matcher is a filter by design",
     "sec/passwords-hashing-how-logins-are-stored-safely"],
    ["how does dns work",
     "wide and inherent, same shape as `what is a hash` — relaxes to `dns` + `work`, and DNS is load-bearing across the whole site. Four DNS cards are in the set",
     "net/dns-the-internets-phone-book"],
    ["what is a load balancer", "", "net/load-balancers-explained-spreading-the-work-around"],
    ["explain oauth", "", "sec/oauth-20-oidc-saml-federated-identity"],
    // ── batch ten ──
    ["ubermensch", "", "philosophy/philosophy-schools-of-thought"],
    // ── batch eleven ──
    ["i cannot remember any of this", "",
     "productivity/retrieval-practice-why-testing-yourself-beats-rereading"],
    // ── batch twelve ──
    ["authentication vs authorization"],
    ["what is a race condition"],
    ["what is an api gateway"],
    // ── batch thirteen ──
    ["what is a cve"],
    ["why is udp faster"],
    ["what does a 502 mean"],
    // ── batch fourteen ──
    ["what is a webhook"],
    ["why do certificates expire"],
    ["what is a reverse proxy"],
    // ── batch sixteen ──
    ["what does stateless mean"],
    ["what is a container registry"],
    // ── batch seventeen ──
    ["what is a semaphore"],
    ["what is a foreign key"],
    ["why do we need message queues"],
    ["what is a null pointer"],
    // ── batch eighteen ──
    ["why is base64 not encryption"],
    ["what is a service principal"],
    ["what is dns propagation"],
    ["what is a bloom filter"],
    // ── two-hundred-and-sixty-third wave: ARP, the first topic planned by subject and not by an
    // exam's outline, at the owner's direction of December 28, 2026. Added before the card, so
    // every want names a topic that does not exist yet, by the slug of its title ──
    ["what is arp", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["how does arp work", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["arp cache", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["gratuitous arp", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["arp spoofing", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["dynamic arp inspection", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["mac address for an ip", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["proxy arp", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["stale arp entry", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["neighbor discovery ipv6", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    ["arp probe", "", "net/arp-how-an-ip-address-finds-a-mac-address"],
    // ── two-hundred-and-sixty-fourth wave: what a hash function promises, the second topic planned
    // by subject. Added before the card, so the first group wants a topic that does not exist yet,
    // by the slug of its title; the last three want the passwords topic, whose card on the right
    // tools names no parameters yet ──
    ["preimage resistance", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["second preimage", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["collision resistance", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["is md5 broken", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["sha1 collision", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["length extension attack", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["hmac vs hash", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["verify a file hash", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["md5 vs sha256", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["sha-3 vs sha-2", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["get-filehash sha256", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["what does a hash function guarantee", "", "sec/hash-functions-what-a-digest-promises-and-what-breaks"],
    ["argon2id parameters", "", "sec/passwords-hashing-how-logins-are-stored-safely"],
    ["bcrypt 72 bytes", "", "sec/passwords-hashing-how-logins-are-stored-safely"],
    ["pbkdf2 iterations", "", "sec/passwords-hashing-how-logins-are-stored-safely"],
    // ── two-hundred-and-sixty-fifth wave: how an internet standard comes to exist, the third topic
    // planned by subject. Added before the card, so every query wants a topic that does not exist
    // yet, by the slug of its title ──
    ["what is an rfc", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["what is the ietf", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["rfc 2119", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["must vs should", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["internet draft", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["proposed standard vs internet standard", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["is every rfc a standard", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["rfc errata", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["obsoleted rfc", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["rough consensus", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["april fools rfc", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["418 teapot", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["robustness principle", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["who makes internet standards", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["ieee vs ietf", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    ["how to read an rfc", "", "net/internet-standards-who-writes-the-rfcs-and-what-must-means"],
    // ── two-hundred-and-sixty-sixth wave: low-code apps as a builder meets them, the fourth topic
    // planned by subject. Added before the card, so every query wants a topic that does not exist
    // yet, by the slug of its title ──
    ["what is dataverse", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["canvas app vs model driven app", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["model driven app", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["what is power fx", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["delegation warning", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["first 500 records", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["patch function", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["dataverse vs sharepoint list", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["lookup column", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["many to many relationship", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["cascade delete", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["option set", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["set vs updatecontext", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["global variable vs context variable", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["dataverse security roles", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    ["onselect", "", "m365/power-apps-dataverse-tables-canvas-vs-model-driven-apps-and-"],
    // ── two-hundred-and-seventieth wave: the Ethernet frame and the MAC address, the fifth topic
    // planned by subject and the first hole the knowledge map found. Added before the card, so
    // every query wants a topic that does not exist yet, by the slug of its title ──
    ["ethernet frame format", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["what is an ethertype", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["minimum ethernet frame size", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["maximum ethernet frame size", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["frame check sequence", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["ethernet header size", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["what is an oui", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["mac address vendor lookup", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["locally administered mac address", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["multicast mac address", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["802.1q tag format", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["how many vlans", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["mac address randomization", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["private wifi address", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["ethernet ii vs 802.3", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    ["qinq", "", "net/ethernet-frames-mac-addresses-reading-the-first-14-bytes"],
    // ── two-hundred-and-seventy-first wave: ICMP, the second hole the knowledge map found. Added
    // before the card, so every query wants a topic that does not exist yet, by the slug of its title ──
    ["what is icmp", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["how does traceroute work", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["tracert vs traceroute", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["request timed out", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["destination host unreachable", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["ttl expired in transit", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["what port does ping use", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["should i block icmp", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["asterisks in traceroute", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["icmp types and codes", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["echo request and echo reply", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["port unreachable", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["icmp rate limiting", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["communication administratively prohibited", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["source quench", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    ["icmpv6 firewall rules", "", "net/icmp-what-ping-and-traceroute-send-and-what-comes-back"],
    // ── two-hundred-and-seventy-second wave: User Account Control, the third hole the knowledge map found.
    // Added before the card, so every query wants a topic that does not exist yet, by the slug of its title ──
    ["what is uac", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["uac prompt", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["run as administrator", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["admin approval mode", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["consent prompt vs credential prompt", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["secure desktop", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["integrity levels", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["filtered token", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["administrator protection", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["requestedexecutionlevel", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["uac virtualization", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["is uac a security boundary", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["disable uac", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["uac shield icon", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["elevated command prompt", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    ["consentpromptbehavioradmin", "", "endpoint/user-account-control-why-an-administrator-runs-as-a-standard"],
    // ── two-hundred-and-seventy-third wave: finite state machines, the fourth hole the knowledge map found.
    // Added before the card, so every query wants a topic that does not exist yet, by the slug of its title ──
    ["what is a finite state machine", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["state machine vs flowchart", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["state transition table", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["dfa vs nfa", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["deterministic finite automaton", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["nfa to dfa conversion", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["mealy vs moore", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["accepting state", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["how does a regex engine work", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["tcp state diagram", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["too many close_wait connections", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["what is time_wait", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["state explosion", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["hierarchical state machine", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["boolean flags vs state machine", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    ["state machine in code", "", "cs/finite-state-machines-states-transitions-and-the-machines-in"],
    // ── two-hundred-and-seventy-fifth wave: unicast, broadcast, multicast and anycast, the first hole of the
    // knowledge map's second layer. Added before the card, so every query wants a topic that does not exist yet ──
    ["unicast vs multicast", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["broadcast vs multicast", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["what is anycast", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["anycast dns", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["does ipv6 have broadcast", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["directed broadcast", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["limited broadcast address", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["multicast address range", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["224.0.0.251", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["what is igmp", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["igmp snooping", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["join a multicast group", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["source specific multicast", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["pim sparse mode", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["rendezvous point", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    ["solicited node multicast address", "", "net/unicast-broadcast-multicast-anycast-who-receives-a-packet"],
    // ── two-hundred-and-seventy-sixth wave: digital signatures, the second hole of the knowledge map's second
    // layer. Added before the card, so every query wants a topic that does not exist yet ──
    ["what is a digital signature", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["how do digital signatures work", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["sign vs encrypt", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["digital signature vs hmac", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["rsa vs ecdsa", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["what is ed25519", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["eddsa vs ecdsa", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["rsa pss vs pkcs1 v1.5", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["ecdsa nonce reuse", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["deterministic ecdsa", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["non repudiation", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["verify a signature with openssl", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["hash then sign", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["rs256 vs hs256", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["signed git commits", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    ["ml-dsa signature size", "", "sec/digital-signatures-what-signing-and-verifying-prove"],
    // ── two-hundred-and-seventy-seventh wave: the Windows registry, the third hole of the knowledge map's
    // second layer. Added before the card, so every query wants a topic that does not exist yet ──
    ["what is the windows registry", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["registry hives", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["hklm vs hkcu", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["reg_sz vs reg_expand_sz", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["reg_dword vs reg_qword", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["where is the registry stored on disk", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["reg query command", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["set a registry value for every new user", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["powershell registry provider", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["what is hkey_classes_root", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["registry run keys", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["regback folder empty", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["registry key permissions", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["registry value name length limit", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["ntuser.dat", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    ["audit registry changes event 4657", "", "endpoint/the-windows-registry-hives-keys-values-who-reads-them"],
    // ── two-hundred-and-seventy-eighth wave: Windows services and Task Scheduler, the fourth and fifth holes
    // of the knowledge map's second layer, one topic. Added before the card, so every query wants a topic
    // that does not exist yet ──
    ["what is a windows service", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["services.msc", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["automatic delayed start", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["manual vs automatic startup type", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["localservice vs networkservice", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["why so many svchost processes", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["restart service automatically on failure", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["sc config start", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["sc qtriggerinfo", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["event 7045 new service installed", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["schtasks create", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["run task when user is not logged on", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["event 4698 scheduled task created", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["task stopped after 72 hours", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["register-scheduledtask", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    ["service password expired", "", "endpoint/windows-services-scheduled-tasks-who-starts-them-and-as-whom"],
    // ── two-hundred-and-seventy-ninth wave: kernel mode and user mode, with system calls, hardware interrupts
    // and direct memory access: the first layer's last two holes and one of the second's, one topic. Added
    // before the card, so every query wants a topic that does not exist yet ──
    ["what is kernel mode", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["kernel mode vs user mode", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["user space vs kernel space", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["what is a system call", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["syscall instruction", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["vdso", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["hardware interrupt", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["interrupt service routine", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["deferred procedure call", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["irql_not_less_or_equal", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["msi-x interrupts", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["/proc/interrupts", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["irq affinity", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["direct memory access", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["kernel dma protection", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["high privileged time", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    // ── two-hundred-and-eightieth wave: IOMMU gets an acronym entry, so the two topics that name the unit spell
    // it out. Both added before the entry; the first is the expansion as a reader types it, without its slash ──
    ["input output memory management unit", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    ["what is an iommu", "", "cs/kernel-mode-user-mode-system-calls-interrupts-dma"],
    // ── two-hundred-and-eighty-first wave: SSD internals, the map's hole for NAND flash, wear leveling and
    // TRIM, as one topic in hw. Added before the card, so every query wants a topic that does not exist yet ──
    ["how does an ssd work", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["what is nand flash", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["slc vs mlc vs tlc vs qlc", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["what is wear leveling", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["what does trim do", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["fsutil disabledeletenotify", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["fstrim", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["write amplification ssd", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["ssd garbage collection", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["flash translation layer", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["over provisioning ssd", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["what is tbw", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["drive writes per day", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["should i defrag my ssd", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["nvme percentage used", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    ["check ssd health", "", "hw/ssd-internals-nand-flash-wear-leveling-trim-endurance"],
    // ── two-hundred-and-eighty-second wave: profiling, the map's last topic-sized hole, as one topic in
    // script.03-python. Added before the card, so every query wants a topic that does not exist yet ──
    ["how to profile python code", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["cprofile", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["tottime vs cumtime", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["timeit", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["perf_counter vs process_time", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["wall clock vs cpu time", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["sampling profiler", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["deterministic vs statistical profiling", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["py-spy", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["profile a running python process", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["what is a flame graph", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["how to read a flame graph", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["tracemalloc", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["find a memory leak in python", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["why is my python script slow", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
    ["python perf profiler", "", "script/profiling-python-cprofile-sampling-profilers-flame-graphs-tr"],
  ]],
  // Added from a batch of study notes (plan.md, *Study notes, batch two*) before
  // any of them was fixed, so each fix can be seen to close its own query. The
  // notes were written against SQL Server and Java and the site against Postgres
  // and Python: the concepts were mostly here and the words mostly were not.
  ["a student on a SQL Server and Java course", [
    ["clustered index", "", "data/indexes-explained-b-tree-hash-covering"],
    ["datediff", "", "data/time-series-event-data"],
    ["sp_executesql", "", "sec/the-injection-family-one-bug-class-six-costumes"],
    ["pivot unpivot", "", "data/aggregation-group-by-having-rollup"],
    ["insert into select", "", "data/subqueries-exists-set-operations"],
    ["uml class diagram", "", "eng/uml-class-object-sequence-diagrams-and-the-diamond-everybody"],
    ["composition vs aggregation", "", "eng/uml-class-object-sequence-diagrams-and-the-diamond-everybody"],
    ["markov decision process", "", "ai/ml-foundations"],
    ["smote", "", "ai/ml-pipeline-from-raw-data-to-a-serving-model"],
    ["dropna", "", "script/data-analysis-with-pandas-spreadsheets-in-code"],
    ["do while loop", "", "script/control-flow-decisions-repetition"],
    ["schema theory", "", "productivity/learning-how-to-learn-build-the-skill-behind-all-skills"],
    ["widening conversion", "", "script/java-the-enterprise-workhorse"],
    ["sql like wildcard", "", "data/sql-dialects-the-differences-that-run-without-an-error"],
    ["case sensitive collation", "", "data/sql-dialects-the-differences-that-run-without-an-error"],
  ]],
  // The first batch of study notes (plan.md, *Knowledge integration*), added
  // before any of its items was written, for the reason the reader above was.
  // Where the answering card is still to be written, `want` names the topic it
  // is being written into. Without one, a query that finds the wrong sense of
  // its words scores as answered by count: `logic gates` reaches twelve cards
  // about pipeline gates, and `multi core processor` reaches the GDPR's data
  // processor before it reaches a CPU.
  ["a student on a software engineering course", [
    ["ai code generation"],
    ["ai accountability", "", "ai/ai-ethics-the-human-side-of-machine-intelligence"],
    ["human oversight of ai", "", "ai/ai-ethics-the-human-side-of-machine-intelligence"],
    ["spanning tree protocol", "", "net/spanning-tree-why-a-loop-is-catastrophic-and-what-stp-does-a"],
    ["network loop", "", "net/spanning-tree-why-a-loop-is-catastrophic-and-what-stp-does-a"],
    ["multi core processor", "", "cs/amdahls-law-why-more-cores-stop-helping"],
    ["parallel computing", "", "cs/amdahls-law-why-more-cores-stop-helping"],
    ["logic gates", "", "cs/boolean-algebra-truth-tables-de-morgan-firewall-logic"],
    ["nand gate", "", "cs/boolean-algebra-truth-tables-de-morgan-firewall-logic"],
    ["karnaugh map", "", "cs/boolean-algebra-truth-tables-de-morgan-firewall-logic"],
    ["uml sequence diagram", "", "eng/uml-class-object-sequence-diagrams-and-the-diamond-everybody"],
    ["data flow diagram", "", "career/diagrams-that-explain-the-small-number-of-shapes-worth-using"],
    ["component based software engineering", "",
     "eng/dependency-risk-transitive-depth-typosquatting-the-abandoned"],
    ["sdlc methodologies", "", "eng/sdlc-models-waterfall-v-model-spiral-iterative-and-what-each"],
    ["waterfall vs agile"],
    ["spiral model", "", "eng/sdlc-models-waterfall-v-model-spiral-iterative-and-what-each"],
    ["iterative development", "", "eng/sdlc-models-waterfall-v-model-spiral-iterative-and-what-each"],
    ["verification vs validation", "", "eng/sdlc-models-waterfall-v-model-spiral-iterative-and-what-each"],
    ["mtbf", "", "ops/bcp-dr-key-metrics-recovery-strategies"],
    ["safety critical systems", "", "ops/failure-modes-effects-analysis-for-systems-thinking-it-throu"],
    ["wcag", "", "web/web-accessibility-a11y-wcag-aria"],
    ["usability heuristics", "", "web/usability-affordances-heuristics-why-the-user-pushed-the-pul"],
    ["affordance", "", "web/usability-affordances-heuristics-why-the-user-pushed-the-pul"],
    ["cognitive load", "", "web/usability-affordances-heuristics-why-the-user-pushed-the-pul"],
    ["task analysis", "", "web/usability-affordances-heuristics-why-the-user-pushed-the-pul"],
  ]],
  // plan.md, *csvistool*: the zeros its §2 found, from a scratch copy of this
  // loop, put where they are tracked before any is fixed. `splay` is here as
  // `splay tree`, which is what a student types. On its own it no longer
  // returns nothing: five letters match as a substring, and it finds *display*
  // in 58 cards. The last four found cards in the wrong sense or the wrong
  // domain rather than nothing.
  ["a student with a data structures course", [
    ["hashmap", "", "cs/hash-tables-collisions-load-factor-the-dos-that-exploits-the"],
    ["treemap", "", "cs/trees-bst-balanced-heap-trie-and-what-each-is-actually-for"],
    ["quickselect", "", "cs/sorting-searching-why-your-language-picked-the-one-it-did"],
    ["radix sort", "", "cs/sorting-searching-why-your-language-picked-the-one-it-did"],
    ["kmp", "", "cs/string-algorithms-matching-edit-distance-where-regex-fits"],
    ["prim", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["kruskal", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["minimum spanning tree", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["disjoint set", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["longest common subsequence", "", "cs/string-algorithms-matching-edit-distance-where-regex-fits"],
    ["floyd-warshall", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["splay tree", "", "cs/trees-bst-balanced-heap-trie-and-what-each-is-actually-for"],
    ["depth first search", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["union find", "", "cs/graphs-representation-traversal-the-four-algorithms-worth-kn"],
    ["2-4 tree", "", "cs/trees-bst-balanced-heap-trie-and-what-each-is-actually-for"],
    ["skip list", "", "cs/trees-bst-balanced-heap-trie-and-what-each-is-actually-for"],
  ]],
  // A request to add the ASCII character set, with ASL added to it. Put here
  // before the card was written, as the three readers above were. It opened at
  // 0 of 12. The site said ASCII seventeen times in seven files and showed the
  // table in none, and had never written the words sign language. `asl` found
  // nothing while the corpus counted it fifteen times, every one inside another
  // word: asleep, ASLR, Maslow, SASL. `carriage return` and `extended ascii`
  // found cards, just not the chart. The ASL half then moved to its own topic in
  // productivity, with a picture of each handshape, and its five queries with it.
  // The second reader *Content ideas* §7.3 named, added with the first theory
  // card as it said: a reader whose queries nothing is about to answer records a
  // backlog, not a census. Fifteen queries for §4 rows 21 to 27, before their
  // cards. Left out on purpose, because each already reaches a defensible card:
  // `crc` the modular-arithmetic topic, `bit mask` the subnetting topics, `error
  // correcting code` the memory topic's ECC, `regex html` the regex topic, and
  // `producer consumer` the message-queue topics, which are the same pattern at
  // the scale of services.
  ["a student on a theory course", [
    ["halting problem", "", "cs/p-np-knowing-when-to-stop-looking-for-an-exact-answer"],
    ["turing machine", "", "cs/p-np-knowing-when-to-stop-looking-for-an-exact-answer"],
    ["undecidable", "", "cs/p-np-knowing-when-to-stop-looking-for-an-exact-answer"],
    ["context-free grammar", "", "cs/string-algorithms-matching-edit-distance-where-regex-fits"],
    ["pumping lemma", "", "cs/string-algorithms-matching-edit-distance-where-regex-fits"],
    ["hamming code", "", "cs/modular-arithmetic-the-clock-math-behind-hashing-checksums-c"],
    ["parity bit", "", "cs/modular-arithmetic-the-clock-math-behind-hashing-checksums-c"],
    ["bitwise and", "", "cs/boolean-algebra-truth-tables-de-morgan-firewall-logic"],
    ["priority inversion", "", "cs/deadlock-livelock-the-four-conditions-and-which-one-to-break"],
    ["dining philosophers", "", "cs/deadlock-livelock-the-four-conditions-and-which-one-to-break"],
    ["boundary value analysis", "", "script/testing-strategy-why-and-how-to-test"],
    ["equivalence partitioning", "", "script/testing-strategy-why-and-how-to-test"],
    ["mutation testing", "", "script/testing-strategy-why-and-how-to-test"],
    ["segmentation fault", "", "cs/memory-layout-cache-locality-why-arrays-beat-linked-lists"],
    ["stack vs heap", "", "cs/memory-layout-cache-locality-why-arrays-beat-linked-lists"],
  ]],
  ["somebody looking up a character code or a handshape", [
    ["ascii table", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["ascii code", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["control characters", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["carriage return", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["xon xoff", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["caret notation", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["extended ascii", "", "cs/ascii-character-set-all-128-codes-and-the-bits-behind-them"],
    ["sign language", "", "productivity/asl-fingerspelling-the-alphabet-numbers-how-to-learn-them"],
    ["asl", "", "productivity/asl-fingerspelling-the-alphabet-numbers-how-to-learn-them"],
    ["fingerspelling", "", "productivity/asl-fingerspelling-the-alphabet-numbers-how-to-learn-them"],
    ["asl numbers", "", "productivity/asl-fingerspelling-the-alphabet-numbers-how-to-learn-them"],
    ["manual alphabet", "", "productivity/asl-fingerspelling-the-alphabet-numbers-how-to-learn-them"],
  ]],
  // plan.md's *Content ideas* checked 398 exam phrases against the site and
  // found it a mention deep on most of them: every domain header carries a
  // certification tag, and no reader here was revising for one. Put here before
  // the first card of that queue, as the four readers above were, and scoped to
  // the five rows that wave writes rather than to all 398: a reader whose
  // queries nothing is about to answer records a backlog, not a census. Each
  // `want` names the topic being written into, including one that does not
  // exist yet, because §3 of that section found a quarter of the titles that
  // seemed to own a phrase owned it in another sense.
  ["somebody revising for a CompTIA exam", [
    ["ecb mode", "", "sec/cryptography-algorithm-reference"],
    ["block cipher modes", "", "sec/cryptography-algorithm-reference"],
    ["gcm nonce reuse", "", "sec/cryptography-algorithm-reference"],
    ["crc errors", "", "net/network-troubleshooting-a-systematic-approach"],
    ["runts and giants", "", "net/network-troubleshooting-a-systematic-approach"],
    ["late collisions", "", "net/network-troubleshooting-a-systematic-approach"],
    ["administrative distance", "", "net/routing-protocols-how-routers-find-the-best-path"],
    ["longest prefix match", "", "net/routing-protocols-how-routers-find-the-best-path"],
    ["floating static route", "", "net/routing-protocols-how-routers-find-the-best-path"],
    ["safe mode", "", "endpoint/windows-will-not-start-the-repair-ladder-safe-mode-to-reset"],
    ["sfc scannow", "", "endpoint/windows-will-not-start-the-repair-ladder-safe-mode-to-reset"],
    ["dism restorehealth", "", "endpoint/windows-will-not-start-the-repair-ladder-safe-mode-to-reset"],
    ["inaccessible boot device", "", "endpoint/windows-will-not-start-the-repair-ladder-safe-mode-to-reset"],
    ["windows won't boot", "", "endpoint/windows-will-not-start-the-repair-ladder-safe-mode-to-reset"],
    ["performance-based questions", "", "productivity/exam-technique-the-marks-you-lose-without-knowing-less"],
    ["pbq", "", "productivity/exam-technique-the-marks-you-lose-without-knowing-less"],
    // ── second wave: §4 rows 2–8 and 11–13, added before their cards ──
    // Left out on purpose: `separation of duties` already reaches the insider
    // topic, and `policy decision point` reaches zero trust at 59 results, one
    // short of wide, so neither measures anything this wave will change.
    ["bell-lapadula", "", "sec/access-control-models"],
    ["biba integrity model", "", "sec/access-control-models"],
    ["clark-wilson", "", "sec/access-control-models"],
    ["chinese wall", "", "sec/access-control-models"],
    ["policy enforcement point", "", "sec/zero-trust-never-trust-always-verify"],
    ["false acceptance rate", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["crossover error rate", "", "sec/multi-factor-authentication-layers-of-proof"],
    ["mandatory vacation", "", "sec/the-insider-threat-program-malicious-negligent-compromised"],
    ["job rotation", "", "sec/the-insider-threat-program-malicious-negligent-compromised"],
    ["dual control", "", "sec/the-insider-threat-program-malicious-negligent-compromised"],
    ["toctou", "", "sec/broken-access-control-idor-traversal-the-checks-nobody-ran"],
    ["maximum tolerable downtime", "", "ops/bcp-dr-key-metrics-recovery-strategies"],
    ["mtd vs rto", "", "ops/bcp-dr-key-metrics-recovery-strategies"],
    ["memorandum of understanding", "", "grc/third-party-risk-your-security-is-only-as-strong-as-your-ven"],
    ["mou vs moa", "", "grc/third-party-risk-your-security-is-only-as-strong-as-your-ven"],
    ["business partners agreement", "", "grc/third-party-risk-your-security-is-only-as-strong-as-your-ven"],
    ["t568a vs t568b", "", "net/structured-cabling-racks-fiber-in-practice"],
    ["attenuation", "", "net/structured-cabling-racks-fiber-in-practice"],
    ["demarcation point", "", "net/structured-cabling-racks-fiber-in-practice"],
    ["tone and probe", "", "net/the-field-toolkit-what-to-carry-and-the-test-each-tool-answe"],
    ["tdr", "", "net/the-field-toolkit-what-to-carry-and-the-test-each-tool-answe"],
    ["lldp", "", "net/network-documentation-that-stays-current"],
    ["syslog severity levels", "", "ops/structured-logging-log-pipelines"],
    // ── third wave: §4 rows 15–18 and 20, added before their cards ──
    // The first `want` names a topic that does not exist yet; it is the slug of
    // the title it will be written under. Left out on purpose: `msconfig` and
    // `sfc scannow` already reach the Windows repair ladder, which uses both;
    // `lc vs sc` and `st connector` already reach the cabling topic's table; and
    // `displayport vs hdmi` reaches the displays topic, which compares the two.
    ["chkdsk", "", "shortcut/windows-built-in-tools-the-run-box-names-and-the-commands-wo"],
    ["robocopy mir", "", "shortcut/windows-built-in-tools-the-run-box-names-and-the-commands-wo"],
    ["diskpart", "", "shortcut/windows-built-in-tools-the-run-box-names-and-the-commands-wo"],
    ["devmgmt.msc", "", "shortcut/windows-built-in-tools-the-run-box-names-and-the-commands-wo"],
    ["pathping", "", "shortcut/windows-built-in-tools-the-run-box-names-and-the-commands-wo"],
    ["vlookup", "", "shortcut/microsoft-office-excelword"],
    ["xlookup", "", "shortcut/microsoft-office-excelword"],
    ["pivot table", "", "shortcut/microsoft-office-excelword"],
    ["malware removal steps", "", "ops/incident-response-lifecycle-picerl"],
    ["disable system restore", "", "ops/incident-response-lifecycle-picerl"],
    ["rj11", "", "net/cabling-connectors-ethernet-standards"],
    ["f-type connector", "", "net/cabling-connectors-ethernet-standards"],
    ["lightning connector", "", "hw/docks-usb-c-thunderbolt-power-delivery-alt-modes-the-compati"],
    ["micro usb", "", "hw/docks-usb-c-thunderbolt-power-delivery-alt-modes-the-compati"],
    ["exercise before studying", "", "productivity/sleep-where-the-studying-actually-sticks"],
    ["does exercise help memory", "", "productivity/sleep-where-the-studying-actually-sticks"],
    // ── ninth wave: the five A+ objectives the exam paths skipped, added before their topics ──
    // Every want names a topic that does not exist yet, by the slug of the title it will be
    // written under. Opened at 0 of 16: ten zeros, and six that found the wrong card, among
    // them `mbr vs gpt` reaching only the Linux boot topic and the acronym pages.
    ["windows home vs pro", "", "endpoint/windows-editions-home-pro-enterprise-education-and-the-featu"],
    ["can windows home join a domain", "", "endpoint/windows-editions-home-pro-enterprise-education-and-the-featu"],
    ["windows enterprise vs pro", "", "endpoint/windows-editions-home-pro-enterprise-education-and-the-featu"],
    ["ntfs vs exfat", "", "hw/file-systems-ntfs-exfat-fat32-refs-apfs-ext4-and-what-each-c"],
    ["fat32 file size limit", "", "hw/file-systems-ntfs-exfat-fat32-refs-apfs-ext4-and-what-each-c"],
    ["what file system for a usb drive", "", "hw/file-systems-ntfs-exfat-fat32-refs-apfs-ext4-and-what-each-c"],
    ["mbr vs gpt", "", "endpoint/installing-windows-boot-media-gpt-vs-mbr-and-clean-install-v"],
    ["clean install vs upgrade", "", "endpoint/installing-windows-boot-media-gpt-vs-mbr-and-clean-install-v"],
    ["pxe boot", "", "endpoint/installing-windows-boot-media-gpt-vs-mbr-and-clean-install-v"],
    ["windows 11 tpm requirement", "", "endpoint/installing-windows-boot-media-gpt-vs-mbr-and-clean-install-v"],
    ["phone battery draining fast", "", "endpoint/troubleshooting-phones-tablets-apps-battery-connectivity-and"],
    ["app keeps crashing on phone", "", "endpoint/troubleshooting-phones-tablets-apps-battery-connectivity-and"],
    ["signs a phone is compromised", "", "endpoint/troubleshooting-phones-tablets-apps-battery-connectivity-and"],
    ["hard drive clicking", "", "hw/a-failing-drive-clicking-smart-warnings-missing-disks-and-wh"],
    ["smart drive failure", "", "hw/a-failing-drive-clicking-smart-warnings-missing-disks-and-wh"],
    ["drive not showing in bios", "", "hw/a-failing-drive-clicking-smart-warnings-missing-disks-and-wh"],
    // ── tenth wave: six objectives from four exam outlines with no topic, added before their topics ──
    // Linux+ 1.2 and 1.7, PenTest+ 4.4 and 5.4, CISSP 3.7, and CySA+ 3.3 with 4.2. Every want
    // names a topic that does not exist yet, by the slug of the title it will be written under.
    // Opened at 0 of 18: eleven zeros, and seven that found the wrong card, among them
    // `incident communication plan` reaching 23 topics and none of them a plan.
    ["modprobe", "", "linux/linux-device-management-kernel-modules-udev-the-hardware-the"],
    ["udev rule", "", "linux/linux-device-management-kernel-modules-udev-the-hardware-the"],
    ["load a kernel module", "", "linux/linux-device-management-kernel-modules-udev-the-hardware-the"],
    ["virsh", "", "linux/virtualization-on-linux-kvm-qemu-libvirt-virsh-and-what-each"],
    ["kvm vs qemu", "", "linux/virtualization-on-linux-kvm-qemu-libvirt-virsh-and-what-each"],
    ["libvirt", "", "linux/virtualization-on-linux-kvm-qemu-libvirt-virsh-and-what-each"],
    ["pentest cleanup", "", "pentest/cleanup-restoration-leaving-a-clients-network-as-you-found-i"],
    ["post-engagement cleanup", "", "pentest/cleanup-restoration-leaving-a-clients-network-as-you-found-i"],
    ["remove persistence after a test", "", "pentest/cleanup-restoration-leaving-a-clients-network-as-you-found-i"],
    ["process hollowing", "", "threat/process-injection-hollowing-dll-side-loading-hiding-inside-a"],
    ["process injection", "", "threat/process-injection-hollowing-dll-side-loading-hiding-inside-a"],
    ["dll sideloading", "", "threat/process-injection-hollowing-dll-side-loading-hiding-inside-a"],
    ["known plaintext attack", "", "sec/cryptanalytic-attacks-known-plaintext-side-channels-why-impl"],
    ["side-channel attack", "", "sec/cryptanalytic-attacks-known-plaintext-side-channels-why-impl"],
    ["frequency analysis", "", "sec/cryptanalytic-attacks-known-plaintext-side-channels-why-impl"],
    ["incident communication plan", "", "ops/incident-communications-who-hears-what-when-and-from-whom"],
    ["who to notify during an incident", "", "ops/incident-communications-who-hears-what-when-and-from-whom"],
    ["when to involve law enforcement", "", "ops/incident-communications-who-hears-what-when-and-from-whom"],
    // ── eleventh wave: CISSP 1.6 and 7.15, which the tenth wave's path skipped, added before their topics ──
    // SecurityX 1.1 names the same document hierarchy as CISSP 1.6. Opened at 0 of 8: four zeros,
    // and four that found the wrong card, `cobit` among them reaching only the acronym dictionary.
    ["policy vs standard vs procedure", "", "grc/policies-standards-procedures-guidelines-the-security-docume"],
    ["difference between a guideline and a standard", "", "grc/policies-standards-procedures-guidelines-the-security-docume"],
    ["raci matrix", "", "grc/policies-standards-procedures-guidelines-the-security-docume"],
    ["cobit", "", "grc/policies-standards-procedures-guidelines-the-security-docume"],
    ["duress code", "", "sec/personnel-safety-security-travel-duress-emergency-management"],
    ["business travel security", "", "sec/personnel-safety-security-travel-duress-emergency-management"],
    ["emergency evacuation plan", "", "sec/personnel-safety-security-travel-duress-emergency-management"],
    ["fail-safe vs fail-secure", "", "sec/personnel-safety-security-travel-duress-emergency-management"],
    // ── twentieth wave: RASP and IAST, which SecurityX names, added before their topic ──
    // Opened at 0 of 4, all zeros: the site had never written either term outside other words.
    ["iast", "", "sec/iast-rasp-testing-and-defending-an-application-from-inside-i"],
    ["rasp", "", "sec/iast-rasp-testing-and-defending-an-application-from-inside-i"],
    ["runtime application self-protection", "", "sec/iast-rasp-testing-and-defending-an-application-from-inside-i"],
    ["interactive application security testing", "", "sec/iast-rasp-testing-and-defending-an-application-from-inside-i"],
    // ── thirtieth wave: CompTIA SecAI+, read from CompTIA's exam page, added before its path ──
    // Opened at 5 of 7, the first batch written mostly to test coverage rather than to open gaps: the site had
    // the subjects already. The two misses were words: CompTIA's own domain name, `securing ai systems`, and
    // the field's standard term, `adversarial machine learning`, which the topics called by other names.
    ["securing ai systems", "", "ai/ai-security-attacking-and-defending-ai-systems"],
    ["nist ai rmf", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    ["owasp top 10 llm", "", "ai/ai-governance-frameworks"],
    ["eu ai act", "", "ai/ai-governance-frameworks"],
    ["adversarial machine learning", "", "ai/adversarial-ai-ai-threats-red-team"],
    ["data poisoning attack", "", "ai/adversarial-ai-ai-threats-red-team"],
    ["ai for threat detection", "", "ai/ai-for-defense-blue-team"],
    // ── thirty-first wave: OWASP's 2026 lists, read from OWASP's pages, added before the cards ──
    ["unbounded consumption", "", "ai/ai-security-attacking-and-defending-ai-systems"],
    ["improper output handling", "", "ai/ai-security-attacking-and-defending-ai-systems"],
    ["hidden context exposure", "", "ai/ai-security-attacking-and-defending-ai-systems"],
    ["denial of wallet", "", "ai/ai-security-attacking-and-defending-ai-systems"],
    ["vector and embedding weaknesses", "", "ai/ai-security-attacking-and-defending-ai-systems"],
    ["owasp top 10 for llm 2026", "", "ai/ai-governance-frameworks"],
    ["agent goal hijack", "", "ai/agent-safety-sandboxing-permissions-blast-radius-human-in-th"],
    ["owasp agentic top 10", "", "ai/agent-safety-sandboxing-permissions-blast-radius-human-in-th"],
    // ── thirty-second wave: NIST AI RMF 1.0 and its Generative AI Profile, read from NIST, added before the cards ──
    ["valid and reliable", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    ["trustworthiness characteristics", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    ["harmful bias managed", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    ["nist ai 600-1", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    ["generative ai profile", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    ["confabulation", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    // ── thirty-third wave: OWASP Top 10:2025, read from OWASP's pages, added before the cards ──
    ["owasp top 10 2025", "", "pentest/owasp-top-10-2025"],
    ["what changed in owasp top 10 2025", "", "pentest/owasp-top-10-2025"],
    ["software supply chain failures", "", "sec/owasp-top-10-the-most-critical-web-security-risks"],
    ["security logging and alerting failures", "", "sec/owasp-top-10-the-most-critical-web-security-risks"],
    ["mishandling of exceptional conditions", "", "sec/owasp-top-10-the-web-vulnerabilities-everyone-must-know"],
    // ── thirty-fifth wave: the rest of SecAI+'s summary terms, read from CompTIA's exam page ──
    ["alert correlation", "", "blueteam/correlation-sequencing-when-one-event-genuinely-is-not-enoug"],
    ["behavior analysis", "", "blueteam/user-entity-behavior-analytics-what-baselining-can-and-canno"],
    ["automated phishing", "", "ai/adversarial-ai-ai-threats-red-team"],
    ["response orchestration", "", "ops/soar-security-orchestration-automation-response"],
    ["polymorphic malware", "", "threat/malware-types-reference"],
    ["ai lifecycle", "", "ai/ai-ethics-responsible-ai-nist-ai-rmf"],
    // ── thirty-seventh wave: NIST IR 8547, final in October 2026, and HQC, read from NIST, added before the cards ──
    ["nist ir 8547", "", "sec/post-quantum-cryptography-harvest-now-decrypt-later"],
    ["post-quantum migration deadline", "", "sec/post-quantum-cryptography-harvest-now-decrypt-later"],
    ["hqc", "", "sec/post-quantum-cryptography-harvest-now-decrypt-later"],
    ["is aes-128 quantum safe", "", "sec/post-quantum-cryptography-harvest-now-decrypt-later"],
    // ── forty-third wave: what each certification costs to keep, read from each body's pages ──
    ["security+ renewal ceus", "", "eng/cert-roadmaps-choosing-a-path"],
    ["cissp cpe requirements", "", "eng/cert-roadmaps-choosing-a-path"],
    ["microsoft certification renewal", "", "eng/cert-roadmaps-choosing-a-path"],
  ]],
  ["a Linux or platform engineer", [
    ["permission denied", "", "linux/linux-file-permissions-model"],
    ["what is a symlink"],
    ["kill a process", "", "linux/process-management-finding-and-taming-runaway-processes"],
    ["cron not running", "", "linux/cron-jobs-scheduling-tasks-in-linux"],
    ["check disk space", "",
     "linux/the-disk-is-full-diagnosing-storage-problems-like-a-calm-pro"],
    ["why is my query slow", "", "data/reading-query-plans-explain-analyze"],
    ["memory leak in production"],
    ["flaky test", "", "devops/flaky-tests-a-reliability-problem-in-the-test-suite"],
    ["merge conflict", "", "script/git-advanced-workflows-beyond-add-commit-push"],
    ["certificate expired", "", "sec/tls-https-how-secure-connections-work"],
    ["kubernetes pod crashloop", "",
     "devops/pods-that-will-not-run-reading-the-status-before-the-logs"],
    ["s3 bucket public", "", "devops/object-storage-s3-the-cloud-storage-model"],
    ["git detached head", "", "script/git-advanced-workflows-beyond-add-commit-push"],
    ["terraform state locked", "kind 1, fixed in prose and still zero — the state card now covers a lock outliving a killed run and force-unlock. The matcher wants the three words adjacent; tuning prose to that is the keyword stuffing this file forbids"],
    ["docker image too big", "kind 3, checked at fault level — devops covers multi-stage builds, .dockerignore, layer caching and image size",
     "devops/docker-deep-multi-stage-builds-image-slimming"],
    // ── batch two ──
    ["ssh permission denied publickey", "", "linux/ssh-secure-remote-access-done-right"],
    // Second `want` this session that was wrong before it was measured: the
    // commands that answer "what is holding this port" live in the performance
    // debugging card's lsof/fuser section, not in process management.
    ["port already in use", "", "linux/performance-debugging-when-you-need-to-go-deeper"],
    ["container exits immediately", "",
     "devops/pods-that-will-not-run-reading-the-status-before-the-logs"],
    ["rotate a secret", "", "sec/secrets-management-stop-hardcoding-passwords"],
    ["out of disk inodes", "",
     "linux/the-disk-is-full-diagnosing-storage-problems-like-a-calm-pro"],
    // ── batch nine ──
    ["my ssh key stopped working", "", "linux/ssh-secure-remote-access-done-right"],
    // ── batch twelve ──
    ["disk is full but du shows nothing"],
    ["too many open files"],
    ["the clock on the server is wrong"],
    ["dns works on the host but not in the container"],
    // ── batch thirteen ──
    ["systemd service will not start"],
    ["the pod is pending"],
    ["why is my container using so much memory"],
    // ── batch fourteen ──
    ["how do i find what is using a port"],
    ["the log file is huge"],
    ["the service starts then dies"],
    // ── batch fifteen ──
    ["why is my table bloated", "",
     "data/locking-mvcc-concurrency-without-chaos"],
    ["autovacuum is running but bloat keeps growing", "",
     "data/locking-mvcc-concurrency-without-chaos"],
    // ── batch sixteen ──
    ["how do i see what changed on this server"],
    ["i cannot find the big files"],
    // ── batch seventeen ──
    ["the mount disappeared after reboot",
     "kind 3, checked at fault level rather than keyword level — `linux` covers the whole fault: *make it permanent, add to /etc/fstab*, UUIDs over `/dev/sdb1` because *device names can change between boots*, `mount -a` to test without rebooting, and `nofail` on non-essential mounts so a missing disk is not a boot failure. `disappeared` at 2 is the binding word and it is the reader's verb for a mount that was never persisted"],
    ["my container image is not updating"],
    ["which process is writing to the disk"],
    // ── batch eighteen ──
    ["sudo stopped working"],
    // kind 2, and written: `defunct` returned zero site-wide, and every one of
    // the nine `zombie` mentions was a cloud-cost zombie — an unattached disk,
    // not a process. The card is in `Processes & Signals`, where the signals
    // table already ends on "keep SIGKILL for the process that has already
    // ignored a polite request", which is the one case where it does nothing.
    ["the process is defunct", "",
     "linux/processes-signals-running-programs-in-linux"],
    ["too many redirects"],
    // ── twentieth wave: the CKA outline's gaps, added before their topics ──
    // Opened at 0 of 11: seven zeros, `kubeadm`, `tolerations` and `coredns` among words the site had
    // never written, and four that found other cards. `cpu limit throttling` reached nine.
    ["kubeadm upgrade", "", "devops/kubeadm-cluster-lifecycle-upgrading-one-minor-at-a-time-rene"],
    ["etcd snapshot restore", "", "devops/kubeadm-cluster-lifecycle-upgrading-one-minor-at-a-time-rene"],
    ["kubernetes certificates expired", "", "devops/kubeadm-cluster-lifecycle-upgrading-one-minor-at-a-time-rene"],
    ["version skew kubelet", "", "devops/kubeadm-cluster-lifecycle-upgrading-one-minor-at-a-time-rene"],
    ["taints and tolerations", "", "devops/scheduling-autoscaling-requests-and-limits-taints-toleration"],
    ["node affinity", "", "devops/scheduling-autoscaling-requests-and-limits-taints-toleration"],
    ["horizontal pod autoscaler", "", "devops/scheduling-autoscaling-requests-and-limits-taints-toleration"],
    ["cpu limit throttling", "", "devops/scheduling-autoscaling-requests-and-limits-taints-toleration"],
    ["gateway api httproute", "", "devops/ingress-gateway-api-coredns-getting-traffic-in-and-the-contr"],
    ["ingress nginx retired", "", "devops/ingress-gateway-api-coredns-getting-traffic-in-and-the-contr"],
    ["coredns not resolving", "", "devops/ingress-gateway-api-coredns-getting-traffic-in-and-the-contr"],
    // ── thirty-eighth wave: TLS certificate lifetimes and OCSP's end, read from the CA/B Forum and Let's Encrypt ──
    ["47 day certificates", "", "sec/pki-certificate-lifecycle"],
    ["certificate validity 200 days", "", "sec/pki-certificate-lifecycle"],
    ["maximum ssl certificate lifetime", "", "sec/pki-certificate-lifecycle"],
    ["ocsp turned off", "", "sec/pki-certificate-lifecycle"],
    // ── forty-first wave: how a package repository is trusted, read from Debian and DNF's manuals ──
    ["apt-key deprecated", "", "linux/package-management"],
    ["signed-by keyring", "", "linux/package-management"],
    ["gpgcheck", "", "linux/package-management"],
    // ── forty-second wave: the pipeline's own dependencies, read from GitHub's docs and NVD ──
    ["pin github actions to commit sha", "", "devops/software-supply-chain-security-sbom-slsa-sigstore"],
    ["tj-actions changed-files", "", "devops/software-supply-chain-security-sbom-slsa-sigstore"],
    ["github actions lockfile", "", "devops/software-supply-chain-security-sbom-slsa-sigstore"],
    ["cve-2025-30066", "", "devops/software-supply-chain-security-sbom-slsa-sigstore"],
    // ── fiftieth wave: the product-names class ──
    ["hcp terraform", "", "devops/terraform-infrastructure-as-code-in-practice"],
  ]],
  ["somebody handed a process nobody chose", [
    ["agile",              "", "eng/agile-the-four-trade-offs-and-what-gets-sold-as-agile"],
    ["scrum",              "", "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    ["kanban",             "", "eng/kanban-flow-why-limiting-work-in-progress-is-the-whole-idea"],
    ["sprint planning",    "", "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    ["daily standup",      "", "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    ["user stories",       "", "eng/user-stories-refinement-splitting-work-until-the-estimate-st"],
    ["splitting stories",  "", "eng/user-stories-refinement-splitting-work-until-the-estimate-st"],
    ["definition of done", "", "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    ["product backlog",    "", "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    ["agile isn't working", "", "eng/agile-the-four-trade-offs-and-what-gets-sold-as-agile"],
    // This row is why the third field exists, and it stayed a recorded miss for
    // several sessions: one incidental literal hit in an unrelated card blocked
    // the widening that would have folded the plural. The single-result
    // escalation in script.js closed it without a word of prose being bent,
    // which is what that note was holding out for.
    ["standups", "", "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    // ── batch six ──
    ["our estimates are always wrong", "",
     "eng/planning-without-theater-roadmaps-velocity-honest-estimates"],
    ["nobody reads the documentation", "",
     "career/documentation-types-docs-as-code-four-kinds-and-why-mixing-t"],
    ["too many alerts", "",
     "ops/alert-fatigue-as-a-reliability-problem-and-testing-runbooks-"],
    ["our standups are useless",
     "kind 3, same cause — 'standups' carries the query and misses for the reason above; 'our standup is useless' reaches the Daily Scrum row that answers it",
     "eng/scrum-three-accountabilities-five-events-three-artifacts"],
    // ── batch two ──
    ["estimating", "", "eng/planning-without-theater-roadmaps-velocity-honest-estimates"],
    ["incident postmortem", "", "ops/writing-a-postmortem-people-actually-learn-from"],
    ["on call", "", "ops/on-call-done-humanely"],
    // ── batch nine ──
    ["nobody writes documentation", "",
     "ops/knowledge-management-kcs-in-practice-and-keeping-articles-fr"],
    // ── batch ten ──
    ["my manager wants an estimate", "",
     "eng/planning-without-theater-roadmaps-velocity-honest-estimates"],
    // ── batch eleven ──
    ["somebody deleted the wrong thing", "",
     "ops/writing-a-postmortem-people-actually-learn-from"],
    // The same question with one extra word, kept as the counter-example.
    // `intern` is rare, so the relaxation stage keeps it and drops the rest —
    // correctly, by its own rule, and the answer is seven cards about nothing.
    // The site has no reason to name an intern, and writing one in to catch
    // the query is the keyword stuffing this file exists to refuse. Kind 3.
    ["the intern deleted the wrong thing",
     "kind 3 — the reader's incidental noun. The generic phrasing above reaches the card; this one asks the site to contain a word it has no reason to contain",
     "ops/writing-a-postmortem-people-actually-learn-from"],
    // ── batch twelve ──
    ["retrospectives are a waste of time", "",
     "career/facilitating-retrospectives-tabletops-neutrality-and-the-har"],
    ["we have too many meetings"],
    // ── batch thirteen ──
    ["we keep missing deadlines"],
    ["how do i say no to a stakeholder"],
    // ── batch fourteen ──
    ["the person who knew left"],
    ["how do i push back on a deadline"],
    // ── batch sixteen ──
    ["the handover was useless",
     "kind 3 — the card lacks only `useless`, the same editorial word that blocks `our standups are useless`. It cannot join WIDE_STOP: `The Risk Register in Practice — Wording, Ownership & Why Most Are Useless` is a topic title, so stopping it would cost that card its own name — the `get`/`gets` case, measured rather than assumed",
     "blueteam/shift-handover-in-a-soc"],
    ["nobody owns this service",
     "wide and inherent — `service` is in a fifth of the site and every use is correct. The subject is real and covered from three sides: `ops` asset and configuration management, `eng` on ownership, and `sec` non-human identity on the population nobody owns. Ranking would pick between them; this matcher is a filter"],
    // ── batch seventeen ──
    ["we have a process and nobody follows it"],
    ["everything is urgent who decides"],
    ["the change board blocks everything"],
    // ── batch eighteen ──
    ["the ticket bounces between teams"],
    ["nobody comes to the postmortem"],
    ["we approve everything because saying no is hard"],
  ]],
  // ── batch three ──────────────────────────────────────────────────────────
  // Aimed at the domains the first two batches barely touched — data, web, cs,
  // cloud — and phrased as the symptom a reader arrives with rather than the
  // subject a writer files it under. That phrasing is the point: five of these
  // reached a card that covered the mechanism thoroughly and never named the
  // sentence the reader would type.
  ["somebody debugging their own code", [
    ["my query returns duplicates", "", "data/sql-joins-every-type-and-the-null-traps"],
    ["deadlock in the database", "", "data/locking-mvcc-concurrency-without-chaos"],
    ["cors error", "", "web/fetch-rest-cors-in-practice"],
    ["my regex is too slow", "",
     "cs/catastrophic-backtracking-when-a-regular-expression-is-a-den"],
    ["my tests pass individually but fail together", "",
     "devops/test-data-the-constraint-that-shapes-every-environment"],
    ["the build works locally but not in ci"],
    // ── batch four ──
    ["my css is not applying", "",
     "web/the-cascade-specificity-why-the-rule-you-wrote-is-not-applyi"],
    ["the page is blank", "", "web/how-the-browser-renders-a-page"],
    ["encoding error reading a file", "",
     "script/working-with-files-reading-writing-and-paths"],
    ["the script hangs and never exits"],
    // ── batch five ──
    ["my program uses too much memory"],
    // ── batch six ──
    ["circular import", "", "script/modules-packages-pip-using-other-peoples-code"],
    ["list index out of range", "",
     "script/exception-handling-writing-code-that-doesnt-crash"],
    ["my function returns none"],
    // ── batch seven ──
    ["my terraform destroyed something", "",
     "devops/terraform-infrastructure-as-code-in-practice"],
    ["the pipeline is too slow", "",
     "devops/build-caches-incremental-builds-where-the-minutes-actually-g"],
    ["my code review comments are ignored", "", "eng/code-review-doing-it-well"],
    // ── batch nine ──
    ["my tests pass locally but fail in ci", "",
     "devops/flaky-tests-a-reliability-problem-in-the-test-suite"],
    // ── batch ten ──
    ["the database is slow",
     "wide by one, and inherent — only `database` and `slow` survive the stop list, and both are ordinary words in a troubleshooting site, so the set is every topic that names a database and happens to say slow somewhere. It crossed 60 in the eighty-second wave, when the AI workloads topic listed databases in its dashboard card and said a threat-detection endpoint that is `slow or down` in its Copilot Studio card, each word doing its ordinary job. The wanted topic is in the set. Ranking would pick between them; this matcher is a filter",
     "data/query-optimization-sargability-n1"],
    // ── batch twelve ──
    ["floating point rounding is wrong",
     "kind 3 — the card says 'it is not a bug in your code'; 'wrong' is the one word too many, and the relaxation stage deliberately never runs on a zero"],
    ["off by one"],
    ["the api returns 500 and nothing is logged"],
    // ── batch thirteen ──
    ["permission denied but i am root", "",
     "linux/permission-denied-as-root-the-layers-that-outrank-a-mode-bit"],
    ["it works in dev and breaks in prod"],
    // ── batch fourteen ──
    ["my change broke something unrelated"],
    ["the bug only happens in production"],
    // ── batch fifteen ──
    ["two transactions both checked and both committed", "",
     "data/acid-transactions-isolation-levels"],
    ["do i need serializable", "",
     "data/acid-transactions-isolation-levels"],
    ["the same query is fast sometimes and slow other times",
     "kind 3 — every word is in the corpus and no card carries them together, which is what the per-word line under a zero is for. `data` has a concept card titled *The Query That Was Fast and Went Slow: Stale Statistics and the Plan Flip*. The nearby gap is real and narrower: `parameter sniffing` and `cardinality estimat` each return zero site-wide, and they are the intermittent case rather than the one-way flip"],
    ["my sql is slow only for one customer"],
    // ── batch sixteen ──
    ["i cannot reproduce the bug"],
    ["the stack trace is useless",
     "kind 3, same binding word as the handover row — `useless` is the reader's verdict and cannot be stopped. The nearby subject is real and narrower: a trace that points only at framework or async frames"],
    // ── batch seventeen ──
    ["it works the first time and fails after that",
     "wide and inherent — every word is a function word or nearly one. **And the `want` is not decidable, which is the honest half:** the symptom spans `eng` *Idempotency & Exactly-Once*, configuration-management idempotence in `script`, and plain leftover state, and idempotency alone is in ten files. Naming one target to make the number move would be the measurement lying in the other direction"],
    ["the error points at the wrong line"],
    ["my unit test passes but the feature is broken"],
    // ── batch eighteen ──
    ["the test suite takes forty minutes"],
    ["i changed one line and fifty tests failed",
     "kind 3, and the thinnest of the five — `eng` has *Over-mocking* and *Test Doubles*, which is the cause, but the site names it from the writer's side (a test coupled to the implementation) and never from the reader's (fifty red tests after a one-line change). The nearby gap is narrower than a card: the symptom sentence is missing from a subject that is otherwise covered"],
    ["the log says success and the data is wrong"],
    // ── forty-third wave: which layer sent the error, read from RFC 9110 and RFC 6585 ──
    ["502 vs 504", "", "web/the-full-stack-picture-how-it-all-connects"],
    ["gateway timeout", "", "web/the-full-stack-picture-how-it-all-connects"],
    ["401 vs 403", "", "web/the-full-stack-picture-how-it-all-connects"],
  ]],
  ["somebody in front of the machine itself", [
    ["computer randomly restarts", "",
     "hw/intermittent-faults-heat-vibration-marginal-power-how-to-rep"],
    ["no display on the monitor", "",
     "hw/displays-panel-types-scaling-color-the-multi-monitor-pitfall"],
    ["raid array degraded", "",
     "infra/raid-erasure-coding-what-redundancy-buys-and-the-rebuild-win"],
    ["the server is out of memory", "",
     "linux/performance-debugging-when-you-need-to-go-deeper"],
    ["backup job failed"],
    ["blue screen"],
    // ── batch nine ──
    ["laptop battery drains fast", "",
     "hw/laptops-batteries-thermals-what-is-actually-replaceable"],
    ["the printer prints blank pages", "",
     "hw/printers-mfps-technologies-drivers-print-servers-secure-rele"],
    // ── batch twelve ──
    ["usb device not recognised"],
    ["the fans are always loud"],
    // ── batch thirteen ──
    ["the screen is flickering", "",
     "hw/displays-panel-types-scaling-color-the-multi-monitor-pitfall"],
    ["it will not boot from usb"],
    // ── batch fourteen ──
    ["the keyboard types the wrong characters"],
    ["slow since the update"],
    ["the laptop smells of burning", "",
     "hw/laptops-batteries-thermals-what-is-actually-replaceable"],
    // ── batch sixteen ──
    ["the wifi adapter disappeared",
     "kind 3 — `disappeared` at 2 is the binding word and it is the reader's narration. `wifi` reads 44 once folded, which the per-word line reported as 4 until it folded both sides the way the matcher does"],
    // ── batch seventeen ──
    ["one stick of ram or two"],
    ["the drive is clicking"],
    // ── batch eighteen ──
    ["it posts but windows will not start"],
    ["the usb ports on one side stopped working", "",
     "hw/motherboard-anatomy-chipsets-pcie-lanes-the-block-diagram"],
  ]],
  ["somebody with a cloud bill and a pager", [
    ["my lambda times out", "", "cloud/aws-serverless-containers-lambda-ecs-eks-fargate"],
    ["why is my cloud bill so high", "", "devops/finops-cloud-cost-management"],
    ["the load balancer says unhealthy", "",
     "net/load-balancers-explained-spreading-the-work-around"],
    ["iam permission denied", "", "cloud/aws-iam-deep-assumerole-sts-boundaries"],
    ["i deleted something in production"],
    // ── batch four ──
    ["the device shows non compliant", "",
     "endpoint/compliance-policies-deep-settings-grace-periods-what-non-com"],
    ["the model keeps making things up", "",
     "ai/hallucination-why-models-fabricate-and-what-actually-reduces"],
    ["rag returns irrelevant chunks", "",
     "ai/retrieval-augmented-generation-rag-explained-simply"],
    ["my prompt works sometimes", "", "ai/using-ai-well-prompting-responsibility"],
    // ── batch nine ──
    ["kubernetes pod crashloopbackoff", "",
     "devops/pods-that-will-not-run-reading-the-status-before-the-logs"],
    // ── batch ten ──
    ["i got paged at 3am again", "", "ops/on-call-done-humanely"],
    // ── batch twelve ──
    ["image pull backoff"],
    ["the certificate renewed and the site still says expired",
     "still zero after the card was fixed, and deliberately — the renewed-and-not-reloaded row went into the TLS card because its table was missing a failure and its verdict claimed the incomplete chain was the only one; 'site' and 'says' are the reader's filler, and the conjunction cannot drop them because the relaxation stage never runs on a zero",
     "sec/tls-https-how-secure-connections-work"],
    // Was kind 3, a recorded zero: `cloud` stated the NAT gateway's hourly and per-GB charges, and nothing
    // ranked it. Answered since the twenty-fifth wave, by the cost control topic, whose Compute Optimizer
    // card names NAT gateways among the resources it rightsizes and finds idle, beside the CUR card that finds
    // which resource and hour the line comes from. A fair first stop, not a coincidence of unrelated cards; the
    // per-GB reason the line is large is still in *Hybrid Connectivity*, which the query does not reach.
    ["nat gateway is the biggest line on the bill", "",
     "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    // ── batch thirteen ──
    ["s3 access denied"],
    ["the alert fired and nothing was wrong"],
    ["terraform plan shows changes i did not make"],
    // ── batch fourteen ──
    // Scored answered by count alone since it was added, and it reached five cards
    // none of which was about a deploy that did not deploy. It has a target now,
    // and the card that answers it was written the day this was noticed.
    ["the deploy succeeded but nothing changed", "",
     "devops/artifact-registry-management"],
    ["the autoscaler keeps flapping", "",
     "eng/autoscaling-in-practice-the-metric-the-lag-and-why-it-oscill"],
    // ── batch sixteen ──
    ["my costs doubled overnight",
     "kind 3 — `doubled` at 4 is the binding word. `devops` FinOps and `cloud` cover cost spikes; nothing has a reason to say a bill doubled"],
    // ── batch seventeen ──
    ["we are paying for something nobody uses"],
    ["the alert pages the wrong person"],
    ["staging costs as much as production"],
    // ── batch eighteen ──
    ["we cannot tell which team owns this spend"],
    ["the pager fires for things nobody fixes"],
    // kind 2, named in one wave and written in the next. `cloud`'s *Commitment
    // Discounts* was thorough on **buying** — a commitment is a bet on your own
    // forecast, commit the floor and never the ceiling — and had nothing on the
    // other end. Expiry is a diary problem rather than a forecast one, and it
    // is diagnosed as a technical incident for days because the usage graph is
    // flat across the step.
    ["our reserved instances expired", "",
     "cloud/commitment-discounts-reserved-savings-plans-the-forecast-the"],
    // ── twenty-second wave: the AWS SAA-C03 outline's gaps, added before their topics ──
    // Opened at 0 of 14: seven zeros, `eventbridge`, `kinesis` and `datasync` among words the site had
    // never written, and seven that found other cards. `step functions express` reached 26.
    ["sqs visibility timeout", "", "cloud/aws-application-integration-sqs-sns-eventbridge-step-functio"],
    ["dead letter queue", "", "cloud/aws-application-integration-sqs-sns-eventbridge-step-functio"],
    ["sqs fifo vs standard", "", "cloud/aws-application-integration-sqs-sns-eventbridge-step-functio"],
    ["sns fanout", "", "cloud/aws-application-integration-sqs-sns-eventbridge-step-functio"],
    ["eventbridge", "", "cloud/aws-application-integration-sqs-sns-eventbridge-step-functio"],
    ["step functions express", "", "cloud/aws-application-integration-sqs-sns-eventbridge-step-functio"],
    ["kinesis data streams", "", "cloud/aws-data-ingestion-analytics-kinesis-firehose-glue-athena-em"],
    ["amazon data firehose", "", "cloud/aws-data-ingestion-analytics-kinesis-firehose-glue-athena-em"],
    ["athena query s3", "", "cloud/aws-data-ingestion-analytics-kinesis-firehose-glue-athena-em"],
    ["aws glue crawler", "", "cloud/aws-data-ingestion-analytics-kinesis-firehose-glue-athena-em"],
    ["storage gateway", "", "cloud/aws-hybrid-storage-data-transfer-storage-gateway-datasync-tr"],
    ["datasync", "", "cloud/aws-hybrid-storage-data-transfer-storage-gateway-datasync-tr"],
    ["snowball", "", "cloud/aws-hybrid-storage-data-transfer-storage-gateway-datasync-tr"],
    ["sftp to s3", "", "cloud/aws-hybrid-storage-data-transfer-storage-gateway-datasync-tr"],
    // ── twenty-third wave: seven services SAA-C03 names as examples, added before their topics ──
    // Opened at 0 of 15: twelve zeros, `valkey` and `quicksight` among words the site had never written,
    // and three that found other cards. `aws backup vault lock` reached six, none of them about AWS Backup.
    ["cognito user pool vs identity pool", "", "cloud/amazon-cognito-user-pools-identity-pools-the-two-questions-t"],
    ["cognito guest access", "", "cloud/amazon-cognito-user-pools-identity-pools-the-two-questions-t"],
    ["cognito id token vs access token", "", "cloud/amazon-cognito-user-pools-identity-pools-the-two-questions-t"],
    ["aws shield advanced", "", "cloud/aws-shield-global-accelerator-ddos-protection-and-fixed-entr"],
    ["shield response team", "", "cloud/aws-shield-global-accelerator-ddos-protection-and-fixed-entr"],
    ["global accelerator vs cloudfront", "", "cloud/aws-shield-global-accelerator-ddos-protection-and-fixed-entr"],
    ["rds proxy", "", "cloud/rds-proxy-elasticache-what-sits-between-an-application-and-i"],
    ["lambda too many database connections", "", "cloud/rds-proxy-elasticache-what-sits-between-an-application-and-i"],
    ["elasticache valkey", "", "cloud/rds-proxy-elasticache-what-sits-between-an-application-and-i"],
    ["aws backup vault lock", "", "cloud/aws-backup-plans-vault-lock-the-air-gapped-copy-an-attacker-"],
    ["logically air-gapped vault", "", "cloud/aws-backup-plans-vault-lock-the-air-gapped-copy-an-attacker-"],
    ["aws backup cross-region copy", "", "cloud/aws-backup-plans-vault-lock-the-air-gapped-copy-an-attacker-"],
    ["lake formation permissions", "", "cloud/lake-formation-aws-quick-governing-the-data-lake-and-showing"],
    ["column level security data lake", "", "cloud/lake-formation-aws-quick-governing-the-data-lake-and-showing"],
    ["quicksight", "", "cloud/lake-formation-aws-quick-governing-the-data-lake-and-showing"],
    // ── twenty-fourth wave: the guide's remaining examples and in-scope gaps, added before their topics ──
    // Opened at 0 of 17: eleven zeros, `rekognition`, `sagemaker` and `appflow` among words the site had never
    // written, and six that found other cards. `aws config rules` reached 31, none of them about AWS Config.
    ["rekognition", "", "cloud/aws-ai-services-rekognition-textract-comprehend-polly-when-t"],
    ["amazon textract", "", "cloud/aws-ai-services-rekognition-textract-comprehend-polly-when-t"],
    ["polly text to speech", "", "cloud/aws-ai-services-rekognition-textract-comprehend-polly-when-t"],
    ["sagemaker", "", "cloud/aws-ai-services-rekognition-textract-comprehend-polly-when-t"],
    ["ai services opt out", "", "cloud/aws-ai-services-rekognition-textract-comprehend-polly-when-t"],
    ["gateway load balancer", "", "cloud/elastic-load-balancing-alb-nlb-gateway-load-balancer-and-the"],
    ["cross-zone load balancing", "", "cloud/elastic-load-balancing-alb-nlb-gateway-load-balancer-and-the"],
    ["classic load balancer migrate", "", "cloud/elastic-load-balancing-alb-nlb-gateway-load-balancer-and-the"],
    ["amazon mq", "", "cloud/amazon-mq-msk-appflow-when-the-protocol-or-the-partner-is-al"],
    ["managed kafka", "", "cloud/amazon-mq-msk-appflow-when-the-protocol-or-the-partner-is-al"],
    ["appflow", "", "cloud/amazon-mq-msk-appflow-when-the-protocol-or-the-partner-is-al"],
    ["application migration service", "", "cloud/aws-migration-aws-transform-mgn-dms-a-discovery-service-that"],
    ["aws dms", "", "cloud/aws-migration-aws-transform-mgn-dms-a-discovery-service-that"],
    ["schema conversion tool", "", "cloud/aws-migration-aws-transform-mgn-dms-a-discovery-service-that"],
    ["aws config rules", "", "cloud/aws-config-what-every-resource-looked-like-and-whether-it-wa"],
    ["conformance pack", "", "cloud/aws-config-what-every-resource-looked-like-and-whether-it-wa"],
    ["auto remediation noncompliant", "", "cloud/aws-config-what-every-resource-looked-like-and-whether-it-wa"],
    // ── twenty-fifth wave: the guide's last task-statement examples, as cards in existing topics, added before them ──
    // Opened at 3 of 15: nine zeros, `provisioned iops` and `requester pays bucket` among them, three that found
    // other cards, and three that already reached their topic on ordinary words without it naming the thing
    // asked for: `cost and usage report` found the cost topic among 24 cards, and it never named the report.
    ["provisioned iops", "", "cloud/aws-storage-s3-classes-ebs-efs"],
    ["gp3 vs io2", "", "cloud/aws-storage-s3-classes-ebs-efs"],
    ["st1 vs sc1", "", "cloud/aws-storage-s3-classes-ebs-efs"],
    ["requester pays bucket", "", "cloud/aws-storage-s3-classes-ebs-efs"],
    ["cost and usage report", "", "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    ["cur 2.0", "", "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    ["compute optimizer", "", "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    ["ec2 hibernation", "", "cloud/aws-compute-ec2-amis-auto-scaling"],
    ["aws batch", "", "cloud/aws-serverless-containers-lambda-ecs-eks-fargate"],
    ["aws client vpn", "", "cloud/hybrid-connectivity-vpn-interconnect-peering"],
    ["well-architected tool", "", "cloud/well-architected-the-architecture-framework"],
    ["documentdb mongodb", "", "cloud/purpose-built-databases-on-aws-documentdb-keyspaces-neptune-"],
    ["keyspaces cassandra", "", "cloud/purpose-built-databases-on-aws-documentdb-keyspaces-neptune-"],
    ["neptune graph database", "", "cloud/purpose-built-databases-on-aws-documentdb-keyspaces-neptune-"],
    ["aurora serverless", "", "cloud/purpose-built-databases-on-aws-documentdb-keyspaces-neptune-"],
    // ── twenty-sixth wave: task 4.4's NAT instance and per-zone gateways, a card in AWS VPC, added before it ──
    // Opened at 2 of 3: two reached the VPC topic on ordinary words, which priced NAT gateways and never named
    // the NAT instance, and `regional nat gateway` found one other card. AWS had added the regional kind since.
    ["nat instance vs nat gateway", "", "cloud/aws-vpc-subnets-security-groups-nacls"],
    ["regional nat gateway", "", "cloud/aws-vpc-subnets-security-groups-nacls"],
    ["nat gateway in each availability zone", "", "cloud/aws-vpc-subnets-security-groups-nacls"],
    // ── twenty-seventh wave: Google's ACE guide's gaps, added before their topics ──
    // Opened at 0 of 12: five zeros, `eventarc` and `workforce identity federation` among words the site had
    // never written, and seven that found other cards. `cloud run functions` reached 30, none about the product,
    // which the site still called by its name before August 2024, Cloud Functions.
    ["organization policy constraint", "", "cloud/google-cloud-organization-setup-organization-policies-cloud-"],
    ["workforce identity federation", "", "cloud/google-cloud-organization-setup-organization-policies-cloud-"],
    ["billing export to bigquery", "", "cloud/google-cloud-organization-setup-organization-policies-cloud-"],
    ["cloud asset inventory", "", "cloud/google-cloud-organization-setup-organization-policies-cloud-"],
    ["shared vpc host project", "", "cloud/google-cloud-network-design-shared-vpc-cloud-ngfw-policies-s"],
    ["cloud ngfw", "", "cloud/google-cloud-network-design-shared-vpc-cloud-ngfw-policies-s"],
    ["secure tags firewall", "", "cloud/google-cloud-network-design-shared-vpc-cloud-ngfw-policies-s"],
    ["premium tier vs standard tier", "", "cloud/google-cloud-network-design-shared-vpc-cloud-ngfw-policies-s"],
    ["cloud run traffic splitting", "", "cloud/cloud-run-in-operation-revisions-traffic-splitting-eventarc-"],
    ["eventarc", "", "cloud/cloud-run-in-operation-revisions-traffic-splitting-eventarc-"],
    ["cloud run functions", "", "cloud/cloud-run-in-operation-revisions-traffic-splitting-eventarc-"],
    ["rollback cloud run revision", "", "cloud/cloud-run-in-operation-revisions-traffic-splitting-eventarc-"],
    // ── twenty-eighth wave: Deployment Manager's retirement and two more ACE gaps, added before the topics ──
    // Opened at 0 of 12: five zeros, `hyperdisk`, `alloydb` and `memorystore valkey` among words the site had never
    // written, and seven that found other cards. The site's IaC topic called Deployment Manager "being retired";
    // Google's page says support ended on 31 March 2026.
    ["deployment manager end of support", "", "cloud/gcp-native-iac-infrastructure-manager-config-controller-depl"],
    ["infrastructure manager terraform", "", "cloud/gcp-native-iac-infrastructure-manager-config-controller-depl"],
    ["os login ssh keys", "", "cloud/compute-engine-in-operation-os-login-vm-manager-spot-vms-hyp"],
    ["vm manager patch", "", "cloud/compute-engine-in-operation-os-login-vm-manager-spot-vms-hyp"],
    ["spot vm preemption", "", "cloud/compute-engine-in-operation-os-login-vm-manager-spot-vms-hyp"],
    ["hyperdisk", "", "cloud/compute-engine-in-operation-os-login-vm-manager-spot-vms-hyp"],
    ["regional persistent disk", "", "cloud/compute-engine-in-operation-os-login-vm-manager-spot-vms-hyp"],
    ["alloydb", "", "cloud/google-cloud-data-products-alloydb-bigtable-memorystore-pubs"],
    ["bigtable", "", "cloud/google-cloud-data-products-alloydb-bigtable-memorystore-pubs"],
    ["memorystore valkey", "", "cloud/google-cloud-data-products-alloydb-bigtable-memorystore-pubs"],
    ["dataflow exactly once", "", "cloud/google-cloud-data-products-alloydb-bigtable-memorystore-pubs"],
    ["pub/sub topic", "", "cloud/google-cloud-data-products-alloydb-bigtable-memorystore-pubs"],
    // ── twenty-ninth wave: the ACE guide's operations and storage items, as cards in existing topics, added before them ──
    // Opened at 1 of 10: four zeros, `netapp volumes` and `personalized service health` among them, five that found
    // other cards, `storage transfer service` among 26, and one that reached its topic on ordinary words.
    ["log sink to bigquery", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["log bucket retention", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["ops agent", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["managed service for prometheus", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["personalized service health", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["active assist recommendations", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["storage transfer service", "", "cloud/gcp-storage-cloud-storage-persistent-disk-filestore"],
    ["netapp volumes", "", "cloud/gcp-storage-cloud-storage-persistent-disk-filestore"],
    ["managed lustre", "", "cloud/gcp-storage-cloud-storage-persistent-disk-filestore"],
    ["managed kafka google cloud", "", "cloud/google-cloud-data-products-alloydb-bigtable-memorystore-pubs"],
    // ── forty-seventh wave: September's last claims, re-checked ──
    ["how long do instance role credentials last", "", "redteam/cloud-credential-attacks-the-purple-team-bridge"],
    // ── fiftieth wave: the product-names class ──
    ["google secops", "", "cloud/gcp-security-cloud-audit-logs-security-command-center"],
    ["google cloud observability", "", "cloud/gcp-observability-cloud-monitoring-logging-trace"],
    ["security hub cspm", "", "cloud/aws-security-stack-cloudtrail-guardduty-security-hub"],
    // ── fifty-second wave: the comparison tables, their at-risk cells read on the owners' pages ──
    ["gcp cost anomaly detection", "", "cloud/cloud-cost-control-budgets-tags-rightsizing"],
    ["azure front door cdn", "", "cloud/cloud-rosetta-stone-aws-gcp-azure"],
  ]],
  ["somebody looking for a job", [
    ["writing a cv", "", "career/your-cv-the-six-second-scan-the-ats-and-what-actually-gets-r"],
    ["asking for a raise", "", "career/asking-for-a-raise-the-case-not-the-conversation"],
    ["impostor syndrome", "", "mind/imposter-syndrome-you-belong-here"],
    ["first week as a manager", "",
     "eng/the-first-90-days-leading-a-team-listen-map-stabilize-then-c"],
    // ── fifth wave: Content ideas §4 rows 28 to 30, added before their cards.
    // `low mood` is left out: it already reaches Getting Professional Help and
    // the CBT topic, both defensible. The low-mood want names a topic to come.
    ["skillbridge", "", "military/transitioning-out-the-timeline-and-what-to-start-when"],
    ["clep", "", "military/transitioning-out-the-timeline-and-what-to-start-when"],
    ["federal resume", "", "military/transitioning-out-the-timeline-and-what-to-start-when"],
    ["va home loan", "", "military/transitioning-out-the-timeline-and-what-to-start-when"],
    ["feeling low", "", "mind/low-mood-a-bad-patch-or-something-to-take-to-a-doctor"],
    ["depressed for weeks", "", "mind/low-mood-a-bad-patch-or-something-to-take-to-a-doctor"],
    ["active listening", "", "mind/communication-relationships"],
    ["how to be assertive", "", "mind/communication-relationships"],
    ["i keep procrastinating", "",
     "productivity/procrastination-what-it-actually-is-and-the-moves-that-work"],
    ["which cert should i do first", "",
     "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["how to study for an exam", "",
     "productivity/retrieval-practice-why-testing-yourself-beats-rereading"],
    ["leaving a job well"],
    ["my manager micromanages me", "",
     "mind/a-manager-you-cannot-fix-what-is-yours-to-change-and-what-is"],
    // ── batch two ──
    ["salary negotiation", "", "career/interview-preparation-getting-the-job"],
    ["technical interview", "", "career/interview-preparation-getting-the-job"],
    ["burnout", "", "mind/burnout-recognizing-it-before-it-breaks-you"],
    ["career change into it", "", "career/breaking-into-it-from-zero-to-hired"],
    // ── batch nine ──
    ["should i get a degree or certs", "", "career/breaking-into-it-from-zero-to-hired"],
    // ── batch ten ──
    ["what should i put on my resume", "",
     "career/your-cv-the-six-second-scan-the-ats-and-what-actually-gets-r"],
    // ── batch twelve ──
    ["tell me about yourself"],
    ["no experience but i want the job"],
    // ── batch thirteen ──
    ["how do i explain a gap in my cv"],
    ["i failed the interview"],
    // ── batch fourteen ──
    ["rejected with no feedback"],
    ["how long should i stay in a job"],
    // ── batch sixteen ──
    // Batch sixteen's one genuine content gap, and it took three fixes to
    // close rather than the one it looked like. The card was written; the
    // query stayed at zero because the card said `specialist` and
    // `specialization` and never the verb — ordinary kind 1, fixed in prose.
    // It stayed at zero in *this* spelling after that, which is the dialect
    // case the docstring sets out. Kept in the reader's spelling on purpose:
    // it is the half the site cannot fix in prose, so it is the half worth
    // watching.
    ["should i specialise or generalise", "",
     "career/specialist-or-generalist-the-choice-and-when-you-actually-ge"],
    // ── batch seventeen ──
    ["i have no portfolio"],
    ["should i take a pay cut to change field"],
    // ── batch eighteen ──
    // kind 1, fixed in prose: `mind` has a whole topic on it and said *goes
    // through this*, while `laid` returned zero site-wide. It now says what the
    // reader says, which is also the plainer sentence.
    ["i got laid off", "",
     "mind/layoffs-job-loss-the-first-week-and-the-ones-after"],
    ["the job ad wants ten years of a five year old tool",
     "kind 3 — every word is in the corpus, `job description` and `years of experience` both appear, and `career` covers reading an advert as a wish list rather than a specification. The query is a joke with a real question inside it, and the joke is what carries it: no card has a reason to contain `ten` and `five` about the same tool"],
    // ── forty-third wave: the puzzle The Data Interview names, run on PostgreSQL 16 ──
    ["second highest salary", "", "data/the-data-interview"],
    ["nth highest salary", "", "data/the-data-interview"],
    ["postgres nulls first", "", "data/the-data-interview"],
    // ── forty-fourth wave: a price the memory shortage moved, from Raspberry Pi's own posts ──
    ["raspberry pi cluster cost", "", "career/home-lab-practicing-it-skills-without-breaking-production"],
    // ── fifty-fourth wave: Microsoft's 2026 certification retirements, read on Microsoft's own pages ──
    ["az-500 retired", "", "eng/cert-roadmaps-choosing-a-path"],
    ["sc-500 certification", "", "eng/cert-roadmaps-choosing-a-path"],
    ["what replaces ms-102", "", "eng/cert-roadmaps-choosing-a-path"],
    // ── two-hundred-and-fifty-eighth wave: the old-name census, each name read on its owner's page, added before any edit ──
    ["dod 8140", "", "career/certifications-the-roadmap-and-how-to-actually-study"],
    ["dod 8570 security+", "", "career/certifications-the-roadmap-and-how-to-actually-study"],
    ["isc2 code of ethics", "", "career/professional-ethics-the-responsibility-that-comes-with-acces"],
    // ── two-hundred-and-fifty-ninth wave: §263's three leads, ISACA, Google's certificate and QRadar, each read on its owner's page, added before any edit ──
    ["isaca code of professional ethics", "", "career/professional-ethics-the-responsibility-that-comes-with-acces"],
    ["google it support certificate cost", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["google it support coursera free trial", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    // ── two-hundred-and-sixty-first wave: §265's two leads, AWS's retired Machine Learning Specialty and Google's closed TensorFlow exam, each read on its owner's page, added before any edit ──
    ["aws machine learning engineer associate", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["google professional machine learning engineer", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["tensorflow developer certificate", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["aws machine learning specialty retired", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    // ── two-hundred-and-sixty-second wave: the roadmap's other certifications, each read on its owner's page, added before any edit ──
    ["jncia junos", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["certified kubernetes administrator", "", "career/certification-roadmap-charting-a-path-through-the-alphabet-s"],
    ["does oscp expire", "", "pentest/getting-started-in-ethical-hacking-the-right-way"],
  ]],
  ["somebody answerable to an auditor", [
    ["do we need iso 27001", "", "grc/nist-csf-iso-27001-grc-frameworks-explained"],
    ["what is a dpia", "", "grc/privacy-law-gdpr-ccpa-for-it-professionals"],
    ["evidence for an audit"],
    ["third party risk", "",
     "grc/third-party-risk-your-security-is-only-as-strong-as-your-ven"],
    ["records retention schedule", "",
     "grc/data-governance-retention-ediscovery-owning-data-on-purpose"],
    // ── batch two ──
    ["gdpr data subject request", "",
     "grc/subject-access-requests-at-scale-building-a-process-that-doe"],
    ["business continuity plan", "",
     "grc/business-continuity-disaster-recovery-keeping-the-lights-on"],
    ["penetration test report", "",
     "pentest/pentest-reporting-the-skill-that-makes-or-breaks-your-career"],
    // ── batch ten ──
    ["our backups have never been tested", "",
     "ops/backup-disaster-recovery-surviving-the-worst-case"],
    // ── batch twelve ──
    ["how long do we keep backups"],
    ["what is soc 2", "",
     "grc/soc-2-trust-service-criteria-for-cloud-service-providers"],
    // ── batch thirteen ──
    ["what evidence proves mfa is on"],
    ["we outsourced it who is responsible"],
    // ── batch fourteen ──
    ["who approved this change"],
    ["we have no asset inventory"],
    // ── batch sixteen ──
    ["what is our data retention policy"],
    // ── batch seventeen ──
    ["the auditor wants a screenshot"],
    ["we cannot prove who had access last year"],
    ["the policy says one thing and we do another"],
    // ── batch eighteen ──
    ["who signed off on this exception"],
    ["the vendor will not fill in the questionnaire",
     "kind 3, checked at fault level — `grc` has the whole answer and files it under the phase where the leverage is created rather than the phase where it is missed: *bake security requirements into the contract — SLAs, breach notification, right to audit*. It also ranks the alternative evidence a refusing vendor can still be held to, with what each one is worth. `questionnaire` at 13 is the reader's word for the artefact; the site's word is the clause"],
    // ── thirty-first wave: the EU AI Act's dates after the AI Omnibus, read from the Commission's page ──
    ["eu ai act high risk deadline", "", "ai/ai-governance-frameworks"],
    ["ai omnibus", "", "ai/ai-governance-frameworks"],
    ["ai act prohibited practices", "", "ai/ai-governance-frameworks"],
    ["general purpose ai obligations", "", "ai/ai-governance-frameworks"],
    // ── thirty-fourth wave: NIST CSF 2.0, read from NIST's CSWP 29, added before the fixes ──
    ["what are the nist csf functions", "", "grc/frameworks-without-the-jargon"],
    ["csf 2.0 govern", "", "grc/nist-csf-the-common-language-of-cybersecurity"],
    ["technology infrastructure resilience", "", "grc/nist-cybersecurity-framework-20"],
    // ── thirty-ninth wave: the EU Cyber Resilience Act, read from the Commission's pages, added before the card ──
    ["cyber resilience act", "", "grc/the-regulatory-landscape-dora-nis2-cyber-disclosure-rules"],
    ["actively exploited vulnerability reporting", "", "grc/the-regulatory-landscape-dora-nis2-cyber-disclosure-rules"],
    ["eu single reporting platform", "", "grc/the-regulatory-landscape-dora-nis2-cyber-disclosure-rules"],
    // ── fortieth wave: the CIS Controls' version and parts, read from CIS, added before the fix ──
    ["cis controls v8.1", "", "blueteam/cis-benchmarks-cis-cat-hardening-baselines"],
    ["cis safeguards implementation groups", "", "blueteam/cis-benchmarks-cis-cat-hardening-baselines"],
    // ── two-hundred-and-fifty-ninth wave: §263's three leads, ISACA, Google's certificate and QRadar, each read on its owner's page, added before any edit ──
    ["cobit isaca", "", "grc/policies-standards-procedures-guidelines-the-security-docume"],
  ]],
];

/**
 * A recorded verdict is only valid while the thing it describes still holds.
 *
 * `someone clicked the link` carried the note *"kind 3 — the response card
 * exists and does not use these words"* long after it stopped being a zero. A
 * matcher change had moved it to four cards, none of them the one it wanted,
 * while a note in this file said it returned none. Nothing noticed, because
 * nothing checks a `keep` note the way `check_plan_numbers.py` checks a table
 * row — and a `keep` note is exactly a claim about a measured state, written in
 * prose, sitting next to the measurement.
 *
 * Only the sharp half of that is checkable, and it is the half that decays:
 *
 *   * A note that **says the query returns nothing** sits on a query that
 *     returns nothing, or it is false. "zero", "found nothing", "returns
 *     nothing", "no results" — the note either makes the claim or it does not,
 *     and the query either is a zero or it is not. No threshold and nothing for
 *     a reader to overrule, which is the shape `check_css_vars.py` argues for.
 *   * A note explaining why a query **misses its `want`** sits on a query that
 *     misses it. One that now reaches the wanted card has had its reason
 *     answered, and leaving the note there hides that the work is done.
 *
 * What it deliberately does not do is judge whether the prose is *right*. A
 * note reading "the comparison is not phrased" could be wrong about the corpus
 * and this cannot tell. It checks the one assertion a note makes that a machine
 * can evaluate and leaves the argument to a reader, which is the division the
 * rest of this file already draws.
 *
 * It reports rather than fails, because this file is a census and gating it
 * would make a content wave's findings break the build. A stale note is worse
 * than a finding, though, so it prints before them and again after.
 */
// `\bzeros?\b` matched **zero-touch**, in a note reading "the card is provisioning
// and zero-touch". A hyphen is a word boundary, so the word *zero* inside a
// hyphenated compound satisfied it and a correct note was reported stale — the
// same token-boundary-is-not-a-word-boundary failure `annotate_acronyms.py`
// records for `DP` inside `UDP`, arriving here in a different alphabet. The
// guard is the same shape: require that nothing hyphenates onto either side,
// because *zero-touch*, *zero-trust* and *zero-day* are all subjects this site
// writes about and none of them is a claim about a result count.
// A tenth of the site, near enough, and the number this file has always used.
// Named because it is now a scoring threshold rather than a display one.
const WIDE = 60;

const CLAIMS_ZERO = /(?<!-)\bzeros?\b(?!-)|found nothing|returns? nothing|no results|nothing back/i;

function staleReason(keep, hits, want) {
  if (!keep) return null;
  if (hits.length && CLAIMS_ZERO.test(keep))
    return `the note says this returns nothing; it returns ${hits.length}`;
  // Reaching the wanted card only retires a note when the query is otherwise
  // healthy. A **wide** query reaches its want and is still broken — that is
  // the whole definition of wide, the answer present inside a set nobody can
  // read — so its note is describing the live defect, not a solved one.
  //
  // Found by the rule firing on the three notes written the hour `wide` became
  // a scored outcome. The rule was correct for the case it was written for and
  // had no way to know a second case existed, which is this project's most
  // repeated shape and the reason the fixtures below now cover both.
  if (want && hits.includes(want) && hits.length <= WIDE)
    return "the note explains a miss that no longer misses — it reaches its topic";
  return null;
}

// The census's mark for one row: what the reader got, and whether a note says
// it was meant. One definition, because the draft screen compares two of them.
function markFor(hits, keep, want) {
  const missed = Boolean(want) && hits.length > 0 && !hits.includes(want);
  return !hits.length ? (keep ? "kept" : "ZERO")
       : missed ? (keep ? "kept" : "MISS")
       : hits.length > WIDE ? (keep ? "wide" : "WIDE") : "ok";
}

/**
 * How one query moved between two runs of the search, card by card.
 *
 * Compared as sets, because a count that holds can hide a card traded for
 * another. The first kind that applies names the move, and the order is the
 * point: a recorded verdict the move makes false, a wanted card lost and the
 * line crossed come before the answers a new topic is written to give, and the
 * draft found as one card more, which is most of what any topic does to the
 * census, comes last, to be counted rather than read.
 */
function moveOf(before, after, keep, want, draftId) {
  const was = new Set(before), now = new Set(after);
  const added = after.filter(h => !was.has(h));
  const removed = before.filter(h => !now.has(h));
  if (!added.length && !removed.length) return null;
  if (!staleReason(keep, before, want) && staleReason(keep, after, want)) return "stale";
  if (want && was.has(want) && !now.has(want)) return "lost";
  if (before.length <= WIDE && after.length > WIDE) return "crossed";
  const from = markFor(before, keep, want), to = markFor(after, keep, want);
  if ((from === "ZERO" || from === "MISS") && to === "ok") return "answered";
  if (to === "MISS" && from !== "MISS") return "misled";
  if (after.length < before.length) return "narrowed";
  if (!removed.length && added.length === 1 && added[0] === draftId) return "one more";
  return after.length > before.length ? "widened" : "traded";
}

/**
 * The plan row that quotes this census, checked against what it just counted.
 *
 * `check_plan_numbers.py` derives thirteen rows of plan.md's measured-state
 * table and names the four it cannot, *rather than letting them pass as
 * verified*. **Naming is not checking**, and this row proved it: its headline
 * was kept current at *254 of 273* while the three sub-counts in the same
 * sentence said **10 zeros, 1 wrong-card and 3 wide** against a tool printing
 * 18, 1 and 4. The last record to touch them incremented the zeros from 9 to
 * 10 on a run that reported 18.
 *
 * Nothing could see it because the row needs a browser, and `make check` has
 * none by design. But the browser is here, seventeen seconds after this file
 * starts, holding every one of those numbers at the moment it prints them — so
 * the check belongs beside the count, not in the tool that cannot take one.
 *
 * Containment, on digit boundaries, exactly as `present()` does it in the
 * sibling tool: the row is prose and the wording should stay free. That does
 * mean a number the cell mentions for another reason would satisfy it, which is
 * why the drift narrative for this row lives in its session record and the cell
 * carries only the current state. A measured-state row that quotes its own
 * history is a row that can be right about the past and wrong about now.
 */
const PLAN = `${ROOT}/plan.md`;
const PLAN_ROW = "Reader questions answered";

function planCell(text) {
  const header = "| Measure | Value | Tool |";
  const start = text.indexOf(header);
  if (start < 0) return null;
  for (const line of text.slice(start).split("\n").slice(2)) {
    if (!line.startsWith("|")) break;
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
    if (cells[0] === PLAN_ROW) return cells[1];
  }
  return null;
}

// 6 must not satisfy 60, and 17 must not satisfy 173.
function carries(cell, value) {
  const forms = [String(value), value.toLocaleString("en-US")];
  return forms.some(f => new RegExp(`(?<![\\d,])${f.replace(/,/g, ",")}(?![\\d,])`).test(cell));
}

// Containment is right for a row written as prose, and blind in one place: a
// headline whose own digit appears elsewhere in the cell. The row said
// **0 unexplained** for three waves while the live count was 1, because a 1 is
// always somewhere in a cell this long, and `carries` was satisfied by it. The
// headline is the sentence a reader trusts, so its two claims are read where
// they stand: the first bold *answered of queries*, and the first bold
// *N unexplained*. A row with neither has no headline to drift.
//
// The same blindness hid a second sentence. *Of the **22** zeros and **1**
// wrong-card* stayed 22 from the eighty-fifth wave to the hundred-and-sixteenth
// while the census counted 21, because an older batch's *reaching 21 cards*
// satisfied `carries`. That sentence is read where it stands too, when the
// caller passes the run's zeros and wrong-card counts.
function headlineDrift(cell, answered, total, unexplainedCount, zeros, wrong) {
  const out = [];
  const n = s => Number(s.replace(/,/g, ""));
  const pair = cell.match(/\*\*([\d,]+) of ([\d,]+)\*\*/);
  if (pair && (n(pair[1]) !== answered || n(pair[2]) !== total))
    out.push(`the headline says ${pair[1]} of ${pair[2]}; this run counts ${answered} of ${total}`);
  const unx = cell.match(/\*\*([\d,]+) unexplained\*\*/);
  if (unx && n(unx[1]) !== unexplainedCount)
    out.push(`the headline says ${unx[1]} unexplained; this run counts ${unexplainedCount}`);
  const zw = cell.match(/Of the \*\*([\d,]+)\*\* zeros and \*\*([\d,]+)\*\* wrong-card/);
  if (zw && zeros !== undefined && (n(zw[1]) !== zeros || n(zw[2]) !== wrong))
    out.push(`the row says ${zw[1]} zeros and ${zw[2]} wrong-card; this run counts ${zeros} and ${wrong}`);
  return out;
}

const stale = [];

// ── self-test ───────────────────────────────────────────────────────────────
// The staleness check exists because a note went false and nothing noticed. A
// check written for that reason had better be able to catch it, and the only
// way to know is to hand it one. No browser: these are the decision's inputs.
if (args.includes("--self-test")) {
  const F = [
    ["a note claiming a zero on a query that answers", "kind 3 — still zero", ["a/b"], "", true],
    ["…but not the word inside a hyphenated compound", "the card is provisioning and zero-touch", ["a/b"], "", false],
    ["…in either direction", "a zero-day is not a result count", ["a/b"], "", false],
    ["…even when the word is plural", "two zeros recorded here", ["a/b"], "", true],
    ["…and when it is spelled out", "it found nothing and was kept", ["a/b", "c/d"], "", true],
    ["a note claiming a zero on a query that is one", "kind 1, still zero", [], "", false],
    ["a note explaining a miss that still misses", "the comparison is not phrased", ["a/b"], "x/y", false],
    ["a note explaining a miss that now reaches", "matcher limit", ["x/y"], "x/y", true],
    ["…but not when the set is still too wide to read", "wide and inherent",
     [...Array(WIDE + 1).keys()].map(n => `d/t${n}`).concat("x/y"), "x/y", false],
    ["…and a wide note on a set that has since narrowed is stale", "wide and inherent",
     ["x/y", "d/t1"], "x/y", true],
    ["no note at all", "", ["a/b"], "x/y", false],
    ["a note with no claim this can check", "kind 3, checked at fault level", ["a/b"], "", false],
  ];
  let bad = 0;
  for (const [name, keep, hits, want, expect] of F) {
    const got = Boolean(staleReason(keep, hits, want));
    if (got !== expect) { bad++; console.log(`FAIL : ${name} — expected ${expect}, got ${got}`); }
  }

  // The row reader, on fixtures, for the same reason: `--check-plan` exists
  // because a number nothing derived drifted by eight, and a deriver nobody
  // has watched fail is a deriver nobody should trust. The digit-boundary
  // cases are the ones that would make it pass while the row was wrong.
  const TABLE = [
    "| Measure | Value | Tool |",
    "|---|---|---|",
    "| Topics | **1,557** across 30 domains | `depth_report.py` |",
    `| ${PLAN_ROW} | **255 of 273** — 17 zeros, 1 wrong-card, 4 wide | \`query_probe.mjs\` |`,
    "| Gates | **42** | `check_gates.py` |",
  ].join("\n");
  const G = [
    ["the row is found in the table", () => planCell(TABLE).startsWith("**255 of 273**")],
    ["a table without the row reads null", () => planCell(TABLE.replace(PLAN_ROW, "Something else")) === null],
    ["a file without the table reads null", () => planCell("nothing here") === null],
    ["the row stops at the table's end", () => planCell(TABLE + "\n\nprose\n| x | y | z |") !== null],
    ["a number the row carries", () => carries(planCell(TABLE), 17)],
    ["a number it does not", () => !carries(planCell(TABLE), 18)],
    ["a thousands-separated number", () => carries("**1,557** across 30", 1557)],
    ["4 must not be satisfied by 42", () => !carries("| **42** |", 4)],
    ["17 must not be satisfied by 173", () => !carries("173 things", 17)],
    ["nor by 2,173", () => !carries("2,173 things", 173)],
    ["0 is a value like any other", () => carries("**0 unexplained**", 0)],
    ["a headline that says 0 unexplained against a live 1 drifts, whatever else the cell holds",
     () => headlineDrift("**5 of 5**, **0 unexplained** — 1 wide", 5, 5, 1).length === 1],
    ["…and passes when it says what the run counts", () => headlineDrift("**5 of 5**, **1 unexplained**", 5, 5, 1).length === 0],
    ["the headline's pair is the first bold one, not a later batch's", () => headlineDrift("**5 of 6**, opened at **0 of 5**", 5, 6, 0).length === 0],
    ["a row without a headline has nothing to drift", () => headlineDrift("plain prose, 3 of 4", 9, 9, 0).length === 0],
    ["the zeros sentence is read where it stands, not found elsewhere", () => headlineDrift("**5 of 6**, reaching 21 cards. Of the **22** zeros and **1** wrong-card, all", 5, 6, 0, 21, 1).length === 1],
    ["…and passes when it says what the run counts", () => headlineDrift("**5 of 6**. Of the **21** zeros and **1** wrong-card, all", 5, 6, 0, 21, 1).length === 0],
  ];
  // The draft screen's two decisions, the mark it shares with the census and
  // the kind of move, whose order is what makes the list readable: each kind
  // that outranks another has a fixture where both apply.
  const cards = n => [...Array(n).keys()].map(i => `d/t${i}`);
  const H = [
    ["a zero is ZERO, and kept when a note says so",
     () => markFor([], "", "") === "ZERO" && markFor([], "kind 3", "") === "kept"],
    ["cards without the wanted one are a MISS", () => markFor(["a/b"], "", "x/y") === "MISS"],
    ["more than the line is WIDE, and wide when a note says so",
     () => markFor(cards(WIDE + 1), "", "") === "WIDE" && markFor(cards(WIDE + 1), "inherent", "") === "wide"],
    ["the wanted card inside the line is ok", () => markFor(["x/y", "a/b"], "", "x/y") === "ok"],
    ["the same cards in another order are no move",
     () => moveOf(["a/b", "c/d"], ["c/d", "a/b"], "", "", "z/new") === null],
    ["the draft as one card more is counted, not listed",
     () => moveOf(["a/b"], ["a/b", "z/new"], "", "", "z/new") === "one more"],
    ["a zero the draft answers is answered", () => moveOf([], ["z/new"], "", "z/new", "z/new") === "answered"],
    ["…and a miss it answers", () => moveOf(["a/b"], ["a/b", "z/new"], "", "z/new", "z/new") === "answered"],
    ["fewer cards is narrowed", () => moveOf(cards(10), cards(7), "", "", "z/new") === "narrowed"],
    ["more cards than the draft is widened", () => moveOf(cards(11), cards(56), "", "", "z/new") === "widened"],
    ["the same count with a card traded is traded", () => moveOf(["a/b"], ["c/d"], "", "", "z/new") === "traded"],
    ["over the line is crossed, before widened", () => moveOf(cards(60), cards(61), "", "", "z/new") === "crossed"],
    ["the wanted card gone is lost, before narrowed",
     () => moveOf(["x/y", "a/b"], ["a/b"], "", "x/y", "z/new") === "lost"],
    ["a recorded zero the draft answers makes its note stale, before answered",
     () => moveOf([], ["z/new"], "kind 3, still zero", "", "z/new") === "stale"],
    ["a zero answered with the wrong card is misled, before widened",
     () => moveOf([], ["z/new"], "", "x/y", "z/new") === "misled"],
  ];
  for (const [name, fn] of [...G, ...H]) {
    let got;
    try { got = fn(); } catch (e) { got = `threw ${e.message}`; }
    if (got !== true) { bad++; console.log(`FAIL : ${name} — got ${got}`); }
  }

  console.log(`query_probe self-test: ${F.length + G.length + H.length} fixtures, ${bad} failure(s).`);
  process.exit(bad ? 1 : 0);
}

if (DRAFT && (DRAFT.length < 2 || !existsSync(DRAFT[1]))) {
  console.error("usage: node tools/query_probe.mjs --draft DOMAIN DRAFT.html");
  process.exit(2);
}

requireBuiltPage();
const chromium = await browserFor("the census");
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(PAGE, { waitUntil: "load" });

const hitsFor = q => page.evaluate(query => {
  runSearch(query);
  const out = [];
  _searchHits.forEach((set, dom) => set.forEach(id => out.push(`${dom}/${id}`)));
  return { hits: out, note: document.getElementById("search-count")?.textContent || "" };
}, q);

/**
 * How many topics contain each word of a query, one word at a time.
 *
 * Built after the same diagnosis was reached **by hand five times in one run** —
 * `usb device not recognised`, `the screen is flickering`, `we outsourced it who
 * is responsible`, `why is my table bloated` and `data is leaving over dns` were
 * each a zero because one word of the query is not in the corpus while the
 * subject plainly is. Every one of them took the same three commands to find,
 * and the fifth was against a card written twenty minutes earlier.
 *
 * That is the point at which this file's own argument applies: **six of ten
 * failures were caught by a tool, and the ratio is the case for the tools.** A
 * diagnosis re-derived five times is a diagnosis that should be printed.
 *
 * It separates the two kinds of zero at a glance and needs no judgement to read:
 *
 *   * a word at **0** is the corpus missing the reader's word — kind 1, and the
 *     rule for it is *fix in prose, it is better writing anyway*
 *   * every word present, and still a zero, is the conjunction failing on words
 *     no single card carries together — a matcher limit, and the relaxation
 *     stage deliberately does not run on a zero
 *
 * Deliberately *not* a suggestion engine. It says which word is absent; whether
 * the card should use it is a judgement, and the difference between naming a
 * symptom the reader recognises and keyword stuffing is exactly that judgement.
 */
const wordsFor = (q, want) => page.evaluate(([query, wanted]) => {
  const stop = typeof WIDE_STOP !== "undefined" ? WIDE_STOP : new Set();
  const words = query.split(/\s+/).filter(w => w.length >= 2 && !stop.has(w.toLowerCase()));
  // Folded on both sides, because the matcher is. The first version compared
  // raw lowercase text and reported **`wifi 4`** against a corpus that writes
  // *Wi-Fi* — 40 times in `net` alone. A diagnostic that undercounts is worse
  // than no diagnostic, because it turns a matcher problem into a false "the
  // reader's word is missing" and sends the next session to write prose that
  // was already there.
  //
  // `foldSeparators` is the same function the search uses on both sides of its
  // own comparison, so this counts what the conjunction would have counted.
  const fold = s => foldSeparators(s.toLowerCase());
  const corpus = [];
  domainSections().forEach(section =>
    domainTopics(section.dataset.domain).forEach(t => corpus.push(fold(t.text))));
  // A word can be all over the site and absent from the one card that should
  // answer, which is the case the corpus count cannot see and the commonest
  // shape of a kind-1 miss. `the meeting room screen is blank` reported *every
  // word is here* — `screen` 116, `blank` 29 — while the conference-room card
  // said neither, describing the same fault as *wrong input selected* and
  // *check the display's input source*.
  //
  // Where a query carries a `want`, the useful question is not whether the site
  // has the word. It is whether **that card** does, and that is computable for
  // exactly the queries somebody has already decided the answer for.
  let inWant = null;
  if (wanted) {
    const [dom, id] = [wanted.slice(0, wanted.indexOf("/")), wanted.slice(wanted.indexOf("/") + 1)];
    const t = (domainTopics(dom) || []).find(x => x.id === id);
    if (t) inWant = words.map(w => [w, fold(t.text).includes(fold(w))]);
  }
  return {
    corpus: words.map(w => {
      const needle = fold(w);
      return [w, corpus.reduce((n, text) => n + (text.includes(needle) ? 1 : 0), 0)];
    }),
    inWant,
  };
}, [q, want || ""]);

// ── the draft screen ────────────────────────────────────────────────────────
/**
 * What a topic not yet spliced would move, measured by the search itself.
 *
 * `screen_draft.py` reads a draft for the words of the queries at the edge, by
 * the search's matching rules, and a query can move without being at the edge
 * or having its words in the draft. The hundred-and-eightieth wave showed how:
 * *blast radius incident graph* went from 11 cards to 56 and *azure firewall
 * premium idps* from 1 to 10, though neither was near the line, wide or a zero
 * and the draft held neither query. Both moved through the relaxation stage,
 * which drops a query's commonest word by how many topics hold it, and one more
 * topic holding *graph* or *premium* was enough. The census after the build
 * found them, on a page already built, and they were fixed in a spliced topic.
 *
 * Restating the relaxation in Python would repeat the mistake the screen's
 * first version made with the matching rules: a copy, looser than the page. So
 * this runs the page. It searches every census query on the page as built,
 * puts the draft into its domain's deferred block as the build would — with the
 * id `assign_topic_ids()` would stamp and one more topic in the count the
 * widening cap is a share of — and searches every query again. It prints the
 * difference card by card, with the line the page shows before and after,
 * which names the words the search kept.
 *
 * Not the build: the draft is read as written. The annotator's expansions
 * would not reach the index, which strips them, and a topic's related links and
 * path steps are not in the index at all. A screen, not the census.
 */
if (DRAFT) {
  const [domain, file] = DRAFT;
  const rows = READERS.flatMap(([reader, qs]) =>
    qs.map(([q, keep, want]) => ({ reader, q, keep, want })));
  for (const r of rows) r.before = await hitsFor(r.q);
  const put = await page.evaluate(([dom, html]) => {
    const src = domainSection(dom)?.querySelector("script.domain-src");
    if (!src) return { error: `the page has no domain called ${JSON.stringify(dom)}` };
    const at = html.indexOf(TOPIC_OPEN);
    if (at < 0) return { error: "the draft holds no topic" };
    if (html.indexOf(TOPIC_OPEN, at + TOPIC_OPEN.length) >= 0)
      return { error: "the draft holds more than one topic; screen one at a time" };
    const label = plainLabel(firstInner(html, RE_TOPIC_NAME));
    if (!label) return { error: "the draft's topic has no topic-name to take an id from" };
    const base = slugify(label);
    const taken = new Set(Object.values(topicIndex()).flat());
    let id = base;
    for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
    const cut = at + TOPIC_OPEN.length;
    src.textContent += "\n" + html.slice(0, cut) + ` id="${id}"` + html.slice(cut);
    topicIndex()[dom] = [...(topicIndex()[dom] || []), id];
    _domainTopics.delete(dom);
    return { id: `${dom}/${id}` };
  }, [domain, readFileSync(file, "utf-8")]);
  if (put.error) {
    console.error(`error: ${put.error}`);
    await browser.close();
    process.exit(2);
  }
  for (const r of rows) r.after = await hitsFor(r.q);
  await browser.close();

  const LISTED = ["stale", "lost", "crossed", "misled", "widened", "traded", "narrowed", "answered"];
  const kinds = new Map([...LISTED, "one more"].map(k => [k, []]));
  for (const r of rows) {
    const kind = moveOf(r.before.hits, r.after.hits, r.keep, r.want, put.id);
    if (kind) kinds.get(kind).push(r);
  }
  console.log(`The draft, read as ${put.id}, against the page as built:\n`);
  for (const kind of LISTED) {
    for (const r of kinds.get(kind)) {
      console.log(`  ${kind.padEnd(8)}  ${JSON.stringify(r.q).padEnd(40)} ` +
                  `${String(r.before.hits.length).padStart(3)} -> ${String(r.after.hits.length).padEnd(3)}` +
                  `  (${r.reader})`);
      if (kind === "stale") console.log(`            ${staleReason(r.keep, r.after.hits, r.want)}`);
      if (kind !== "answered") {
        console.log(`            before: ${r.before.note.slice(0, 100)}`);
        console.log(`            after:  ${r.after.note.slice(0, 100)}`);
      }
    }
  }
  const n = k => kinds.get(k).length;
  const moved = [...kinds.values()].reduce((sum, v) => sum + v.length, 0);
  console.log(`\n${rows.length} quer(ies) · ${moved} moved: ${n("answered")} answered · ` +
              `${n("one more")} found the draft as one card more · ${n("narrowed")} narrowed · ` +
              `${n("widened")} widened · ${n("traded")} traded a card · ${n("crossed")} crossed ${WIDE} · ` +
              `${n("lost")} lost their card · ${n("misled")} answered with the wrong card · ` +
              `${n("stale")} made a recorded verdict stale.`);
  console.log("\nA screen, not the census: the census after the build is still the test.");
  process.exit(0);
}

let total = 0, zeros = 0, explained = 0, wide = 0, wrong = 0;
const unexplained = [];

for (const [reader, queries] of READERS) {
  if (READER && !reader.toLowerCase().includes(READER.toLowerCase())) continue;
  const rows = [];
  for (const [q, keep, want] of queries) {
    const { hits } = await hitsFor(q);
    total++;
    // A query that comes back with cards, none of them the one it was asking
    // for, is a miss wearing a result count. Only a query carrying `want` can
    // be judged that way; the rest are reported by count alone, as before.
    const missed = Boolean(want) && hits.length > 0 && !hits.includes(want);
    if (!hits.length) {
      zeros++;
      if (keep) explained++; else unexplained.push([reader, q, ""]);
    } else if (missed) {
      wrong++;
      if (!keep) unexplained.push([reader, q, want]);
      else explained++;
    } else if (hits.length > WIDE) {
      // Wide is not wrong — the widened stage is labelled where it runs — but a
      // query returning a tenth of the site is a query nobody can use, and for
      // thirteen batches this was the one outcome here with **no verdict
      // trail**. Zeros carry a `keep` and are counted explained or not; so do
      // wrong-cards. Wide was incremented into a headline number and forgotten,
      // so three queries sat in it for a year with nothing recorded about
      // whether that was acceptable or nobody had looked.
      //
      // It is now scored like the other two. The difference stays real — a wide
      // result contains the answer and a zero does not — so it is counted
      // separately in the summary and never called a miss.
      if (!keep) unexplained.push([reader, q, want]);
      else explained++;
    }
    const why = staleReason(keep, hits, want);
    if (why) stale.push([reader, q, why]);
    if (hits.length > WIDE) wide++;
    // Only for a zero, and only when nobody has already written the verdict:
    // it costs a corpus sweep per query and a recorded zero has had its
    // diagnosis done once already.
    const absent = (!hits.length && !keep) ? await wordsFor(q, want) : null;
    rows.push([q, hits, keep, missed, want, absent]);
  }
  // A gate prints what failed, not 273 lines of what did not.
  const show = CHECK_PLAN ? []
    : ONLY_ZERO ? rows.filter(r => !r[1].length || r[3] || r[1].length > WIDE)
    : rows;
  if (!show.length) continue;
  console.log(`\n${reader}\n`);
  for (const [q, hits, keep, missed, want, absent] of show) {
    const mark = markFor(hits, keep, want).padEnd(4);
    const tail = missed ? (keep || `wanted ${want}`)
               : hits.length > WIDE ? (keep || "a tenth of the site — investigate")
               : hits.length ? hits[0]
               : (keep || "nothing — investigate");
    console.log(`  ${mark}  ${JSON.stringify(q).padEnd(40)} ${String(hits.length).padStart(3)}  ${tail.slice(0, 72)}`);
    if (absent && absent.corpus.length) {
      const gone = absent.corpus.filter(([, n]) => n === 0);
      // "every word is here" is true and unhelpful when one of them is here
      // four times. The conjunction requires every word of the query in one
      // card, so the rarest is the binding constraint — the same reasoning the
      // relaxation stage uses when it keeps the rarest word and drops the rest.
      // Naming it turns "investigate" into a place to start.
      const rarest = absent.corpus.slice().sort((a, b) => a[1] - b[1])[0];
      console.log(`        in the corpus: ` +
        absent.corpus.map(([w, n]) => `${w} ${n}`).join(" · ") +
        (gone.length
          ? `\n        → ${gone.map(([w]) => `“${w}”`).join(", ")} ` +
            `${gone.length > 1 ? "are" : "is"} not on the site — the reader's word, not a missing card`
          : `\n        → every word is here; “${rarest[0]}” at ${rarest[1]} is the binding one, ` +
            `and no card carries it with the rest`));
      if (absent.inWant) {
        const missing = absent.inWant.filter(([, ok]) => !ok).map(([w]) => `“${w}”`);
        console.log(`        in ${want}: ` +
          (missing.length
            ? `${missing.join(", ")} ${missing.length > 1 ? "are" : "is"} not in the card that should answer`
            : `every word is in the wanted card — the matcher, not the prose`));
      }
    }
  }
}

await browser.close();

// Before any finding: a note that has gone false is a defect in this file, not
// a fact about the site, and every number below is read through it.
if (stale.length) {
  console.log(`\n${stale.length} recorded verdict(s) no longer describe the row they sit on — ` +
              `re-read the query, then correct or delete the note:`);
  stale.forEach(([r, q, why]) => console.log(`  ${JSON.stringify(q)}  (${r})\n      ${why}`));
}

console.log(`\n${total} quer(ies) · ${total - zeros - wrong} answered · ` +
            `${zeros} found nothing` +
            (wrong ? ` · ${wrong} found the wrong card` : "") +
            `, of which ${explained} are recorded as deliberate` +
            (wide ? ` · ${wide} returned more than 60` : "") + ".");
if (unexplained.length) {
  console.log(`\n${unexplained.length} unexplained miss(es) — read this file's docstring before ` +
              `acting, then either fix the prose, write the card, or record which kind it is:`);
  unexplained.forEach(([r, q, want]) =>
    console.log(`  ${JSON.stringify(q)}  (${r})${want ? `  — wanted ${want}` : ""}`));
}
if (stale.length) {
  console.log(`\n${stale.length} of the recorded verdicts above are stale, and they are the ` +
              `first thing to fix: the counts on this page are read through them.`);
}
if (CHECK_PLAN) {
  if (READER_ARG) {
    console.log("\n::error::--check-plan cannot run with --reader: the row describes the whole census.");
    process.exit(2);
  }
  const cell = planCell(readFileSync(PLAN, "utf-8"));
  if (cell === null) {
    console.log(`\n::error::plan.md no longer has a ${JSON.stringify(PLAN_ROW)} row to check.`);
    process.exit(2);
  }
  const expected = [
    ["answered", total - zeros - wrong],
    ["queries", total],
    ["unexplained", unexplained.length],
    ["zeros", zeros],
    ["wrong-card", wrong],
    ["wide", wide],
  ];
  const gone = expected.filter(([, v]) => !carries(cell, v));
  if (gone.length) {
    console.log(`\n${JSON.stringify(PLAN_ROW)}: the row does not carry ` +
                gone.map(([n, v]) => `${v} (${n})`).join(", "));
    console.log(`    row says  ${cell}`);
    console.log(`    this run  ${expected.map(([n, v]) => `${n} ${v}`).join(" · ")}`);
    console.log("\nThe row is one of the four `check_plan_numbers.py` cannot derive. " +
                "This is where it is derived.");
    process.exit(1);
  }
  const drift = headlineDrift(cell, total - zeros - wrong, total, unexplained.length, zeros, wrong);
  if (drift.length) {
    console.log(`\n${JSON.stringify(PLAN_ROW)}: ${drift.join("; ")}.`);
    process.exit(1);
  }
  console.log(`\nplan.md's ${JSON.stringify(PLAN_ROW)} row carries all six of this run's numbers, ` +
              "and its headline states them.");
  process.exit(0);
}
console.log("\nA census, not a gate — see this file's docstring.");
