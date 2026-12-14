# Plan — the live file

> The roadmap history lives in [`plan-archive.md`](plan-archive.md). This file is what a
> session reads before it starts: how the work is done, what the good cards look like, what
> is being measured, and the most recent records.

## Where things are

This file was 22,745 lines, and its own risk register named that as the problem:
*"the plan outgrows its own readability — the useful part is the last few hundred lines"*,
scored **open, and now acute**. It named the fix too, and the trigger: *option 1 when the
live queue next empties.* The queue emptied — every census clean — so the closed programmes
and 242 session records moved to **`plan-archive.md`**, line for line, nothing edited.

**It has now happened a second time, and on a condition rather than a judgement.** The
threshold the register set for itself — 8,000 lines, reported by `check_plan_numbers.py` on
every run — fired at 8,020, and 45 more records moved the same way. Lines conserved exactly:
28,992 before, 4,227 + 24,765 after. The number that made the first split acute was somebody
noticing; the number that made the second one happen was a tool printing a warning.

**And a third time, at 8,009,** two months later, on the commit that wrote a request into the
file. The same warning, the same option, and 45 more records moved oldest-first: 32,774 lines
before the move and 4,092 + 28,682 after it, which leaves 22 records here.

What is left here is what a session actually reads.

| Section | What it is | State |
|---|---|---|
| **The session operating manual** | The loop, the ordering constraints, and ten failures with their guards | 📘 **start here** |
| **The card rubric** | What the good cards have, measured from forty written in one session | 📘 reference |
| **Phase 11 — the verification debt** | What is dated, and why the denominator is not countable. A standing discipline, not a queue | 📘 living |
| **The risk register, revisited** | Four accumulation risks that only a measurement could find | 📘 living |
| **Knowledge integration** | Seven items of incoming study notes mapped onto the domains — the first queue in a while that arrived as a list, and three of its seven destinations moved when they were checked. Conducted: one moved again, one of the five concepts §2 called absent was written behind a hyphen, and nine of the reader's sixteen misses found the wrong sense of a word | ✅ **shipped** — see its §6 |
| **csvistool** | An outbound link to [csvistool.com](https://csvistool.com/), Georgia Tech's data-structures visualizer, and its 41 concepts checked against the site. Half already have a card to hang a link on, 12 of 40 searches return nothing, and one cluster (minimum spanning trees and union-find) is a real gap. Conducted: 39 deep links on the cards that already teach each concept, the gap and both candidates written, and a reader that opened at 0 of 16 closed at 16 of 16 | ✅ **shipped** — see its §5 |
| **Study notes, batch two** | Study notes on databases, SQL, regex, pandas and Java, checked against the site. The notes are in SQL Server and Java, and the site is in Postgres and Python, so most of the concepts are written and most of the words are not. UML is now asked for by both batches, twelve claims should not reach a card as written, and two regex examples were broken by the spelling sweep | ✅ **shipped** — see its §8 |
| **Content ideas** | A request for more content to add, in the same clean look. 839 candidate phrases in 17 reader groups, each checked against the content and against the built page's search: 81 are owned by a title, 452 are mentioned in passing and 306 are absent. The largest finding was not on the list: the page is headed *Cycles, Concepts &amp; Diagrams* and 58 of 1,503 hand-written topics carry a shape. Twenty diagrams from components that already exist, about thirty-five candidate cards, exam paths that need no new content, and a look contract with one hole in it. First wave conducted: the hole fixed and gated, the exam reader at 16 of 16, the UML lines drawn, six cards and a topic. Second wave conducted: twelve cards over ten rows, the reader's second batch at 23 of 23, and three tools fixed at their own edges. Third wave conducted: a topic and ten cards over five rows, twelve connectors drawn, the reader's third batch at 16 of 16, and two census answers that were coincidences. Fourth wave conducted: seven theory cards, the theory reader at 15 of 15, and a spelling gate taught a suffix. Fifth wave conducted: three topics and eight cards in the human domains, each under its row's condition, at 17 of 17. Sixth wave conducted: three quotes topics, every line read at its source, two lines moved to Misattributed, at 10 of 10. Seventh wave conducted: the nineteen remaining pictures of §2 in fourteen domains, eight of them drawn with another component than their row named, and two numbers corrected by drawing them. Eighth wave conducted: four exam paths over topics that exist, a path as a deck, the two gaps the census carried, search that no longer reads acronym expansions, and a spelling gate that knows prefixes. Ninth wave conducted: §16's list emptied, five topics for the A+ objectives the paths skipped and a Security+ SY0-801 path read from CompTIA's own objectives. Tenth wave conducted: four more exam paths, PenTest+, CySA+, Linux+ and CISSP, each read from the exam body's own document, and six topics for the objectives they found with nothing to point at. Eleventh wave conducted: a SecurityX path read from CompTIA's own document, and the two CISSP objectives the tenth left, one of which SecurityX needed too. Fourteenth wave conducted: MD-102 and MS-102 paths read from Microsoft's study guides, AZ-800 found retired and its tag corrected, and the gaps both outlines found listed as the next queue. Fifteenth wave conducted: four topics for MS-102's Defender XDR area, each read from Microsoft's own pages first, at 13 of 13. Sixteenth wave conducted: MS-102's identity and Purview gaps, four topics at 13 of 13, and IdFix found retired. Seventeenth wave conducted: MS-102's last three Defender objectives, three topics at 13 of 13, and the standalone Defender Threat Intelligence portal found retired. Eighteenth wave conducted: four of MD-102's seven gaps at 13 of 13, the Semi-Annual Enterprise Channel found merged into Monthly Enterprise and Windows Backup for Organizations found renamed. Nineteenth wave conducted: MD-102's last three gaps at 13 of 13, and three of the four Security Copilot agents in Intune found retired. Twentieth wave conducted: RASP and IAST from NIST's catalog, and a CKA path read from the Linux Foundation's outline with its three gaps, at 15 of 15, and Ingress NGINX found retired. Twenty-first wave conducted: a GCIH path read from GIAC's objectives and a topic for SANS's DAIR, at 5 of 5, and two statements about NIST SP 800-61 corrected. Twenty-second wave conducted: an AWS SAA-C03 path read from AWS's exam guide, topics for its three gaps, and two AWS services found closed to new customers. Twenty-third wave conducted: seven services the guide gives as examples and the site had never mentioned, at 15 of 15. Twenty-fourth wave conducted: the guide's remaining examples and in-scope services, at 17 of 17, and a discovery service found closed. Twenty-fifth wave conducted: cards inside the AWS topics that already owned each subject, and purpose-built databases, at 15 of 15. Twenty-sixth wave conducted: the NAT instance and AWS's regional NAT gateway, after which every service the SAA-C03 task statements name is on the site. Twenty-seventh wave conducted: a Google Cloud Associate Cloud Engineer path read from Google's exam guide, three gap topics, and Cloud Functions found renamed. Twenty-eighth wave conducted: Deployment Manager's retirement written as a retirement, and two more groups of the guide's items, at 12 of 12. Twenty-ninth wave conducted: the guide's operations and storage items, as cards in the topics that owned them, at 10 of 10. Thirtieth wave conducted: the AI+ tag found to name no CompTIA exam, replaced with SecAI+ and a 30-step path. Thirty-first wave conducted: OWASP's 2026 lists for LLM applications and for agents, and the EU AI Act's dates after the AI Omnibus. Thirty-second wave conducted: NIST AI RMF's seven characteristics and its Generative AI Profile, and a card that had put NIST's name on somebody else's list. Thirty-third wave conducted: OWASP Top 10:2025 in the three topics that teach it, with a map from 2021. Thirty-fourth wave conducted: NIST CSF 2.0's six functions wherever `grc` named five, in NIST's own colors. Thirty-fifth wave conducted: SecAI+'s words for what two `blueteam` topics already taught, and a PenTest+ badge two exams old. Thirty-sixth wave conducted: ATT&amp;CK version 19's fifteen tactics. Thirty-seventh wave conducted: NIST IR 8547's post-quantum dates, HQC, and AES-128 as NIST rates it. Thirty-eighth wave conducted: public TLS certificate lifetimes falling to 47 days, and revocation after Let's Encrypt ended OCSP. Thirty-ninth wave conducted: the EU Cyber Resilience Act, a regulation the site had never named. Fortieth wave conducted: the CIS Controls named at version 8.1, and Kerberos RC4 against Microsoft's current defaults. Forty-first wave conducted: how a package repository is trusted, in the thinnest topic on the site, and Netlify Functions at the owner's request. Forty-second wave conducted: three thin topics deepened from FM 6-0, NVD and GitHub's documentation, and the visual baseline's failure traced to a Playwright version. Forty-third wave conducted: the last three thin topics, a SQL puzzle run on PostgreSQL 16, HTTP errors read by the layer that sends them and what certifications cost to keep, and a gate taught to check a row's headline. Forty-fourth wave conducted: the twelve oldest dated claims re-checked against their owners' current pages, seven corrected, and CI green on the first pull request since the runner pin. Forty-fifth wave conducted: the twenty-two `m365` claims from September re-checked, four corrected. Forty-sixth wave conducted: the seventeen `endpoint`, `infra` and `cloud` claims from September, two corrected and six given their owners' pages in place of secondhand sources. Forty-seventh wave conducted: September's last twenty-six claims, the csvistool routes confirmed against the live site, and no dated claim left older than October. Forty-eighth wave conducted: the October claim's page read at last, and every dated claim on the site checked this month. Forty-ninth wave conducted: Phase 11's tier-gating pass redone against Microsoft's pages, two of three claims corrected. Fiftieth wave conducted: the product-names class, eight stale names corrected in seventeen topics from their owners' pages, and the rename guard's own current names found aged. Fifty-first wave conducted: the registry's other twenty-three current names re-checked on their owners' pages, all twenty-three current, and each entry now dated. Fifty-second wave conducted: the thirty comparison tables read, two cells corrected on their owners' pages, and a census query the fiftieth wave broke put back. Fifty-fourth wave conducted: Microsoft's 2026 certification retirements, AZ-500 gone and MS-102 going, corrected on the roadmap and the MS-102 path. Fifty-fifth wave conducted: an AB-650 path read from Microsoft's study guide, the header tags moved off MS-102 and MEM, and AB-650's gaps listed as the next queue. Fifty-sixth wave conducted: Microsoft 365 Copilot's settings, the first AB-650 gap, read from six Microsoft pages, at 5 of 5. Fifty-seventh wave conducted: agents in Microsoft 365, the agent registry, Entra Agent ID and Conditional Access for agents, at 5 of 5. Fifty-eighth wave conducted: running Copilot, its credits, spending policies, usage reports and release timing, and Microsoft 365 E7 in the licensing table, at 6 of 6. Fifty-ninth wave conducted: Copilot's data readiness and Purview for AI, as cards in the two topics that own them, at 5 of 5. Sixtieth wave conducted: AB-650's last three gaps, Microsoft 365 Backup, Copilot in Teams meetings and network connectivity, as cards, at 3 of 3, and every gap the guide showed now answered. Sixty-first wave conducted: an AZ-802 path read from Microsoft's study guide, the exam that replaced AZ-800 and AZ-801, with the infra header tag moved to it and its gaps listed. Sixty-second wave conducted: read-only domain controllers and domain controllers in Azure, AZ-802's first gap, at 4 of 4, and a stamping tool taught where a topic ends. Sixty-third wave conducted: Azure Files and Azure File Sync, AZ-802's second gap, as a card in File Services, at 3 of 3. Sixty-fourth wave conducted: Hyper-V's own features, AZ-802's third gap, as a card in the Hyper-V topic, at 4 of 4. Sixty-fifth wave conducted: Windows Server storage, AZ-802's fourth gap, as two cards, at 3 of 3 | ✅ **shipped** — see its §9 to §184 in `plan-archive.md` and §185 to §228 here |
| **Error codes and packaging** | Three items from the owner, added as written: an error-code lookup in the header's row of buttons, the Intune and MECM codes compared, and MSI, .intunewin and EXE explained. Each checked against the site first, with the owner's guide to MSI against EXE in MECM kept beside them as written | ✅ **shipped** — see its §5, §6 for a code the owner found missing, and §7 for the fourteen the pages named without a row |
| Domain shape | The connectivity graph: hubs, broadcasters, islands. Both navigation layers complete — 0 hand-written orphans, 0 hand-written topics off a path, and **both halves now derived**: the second was prose for weeks while three topics were off one | 📘 reference |
| Session records | The recent ones. The rest are in `plan-archive.md`, oldest first — **the counts are the *Session records* row of the measured-state table**, and were a second copy here that had been wrong by five since the split | 📘 living |

**Everything closed is in [`plan-archive.md`](plan-archive.md)** — the July 2026 review,
the content roadmaps, Phases 3 to 10, the Execution Handbook, the calculus track and the
worked specifications. It is kept rather than deleted because this file's most-quoted
passages are the ones explaining why something was *rejected*, and nobody would write those
twice.

**The measured state, as of the last session record.** Every number below is produced by a
tool in `tools/`, not by anybody's recollection, and `make census` prints the first four.
**Thirteen of the seventeen rows** are checked by `check_plan_numbers.py` in `make check`.
When it first ran there were eleven, and **nine of the eleven were wrong**, the page budget
by a factor of twelve. It names the four it cannot derive on every run rather than letting
them pass as verified — and **naming is not checking**, which one of the four then proved:
that row's headline stayed current for four waves while the three sub-counts in the same
sentence drifted by eight, because nothing read them. A fourteenth row is checked now,
by `query_probe.mjs --check-plan` in `make all` and CI, on the argument that the browser
the row needs was already running. Three are left, and all three want a stopwatch:

| Measure | Value | Tool |
|---|---|---|
| Topics | **1,718** across 30 domains | `depth_report.py` |
| Thin (one card, under 1,800 chars) | **0**, 0% — and `--thin` prints badge, position and xref count beside each, because a short topic can be short by design. Three of the eight were not: two military lookup cards and a domain preamble each had a judgement they were not making. The forty-first wave took a seventh off the list: `linux`'s *Package Management*, the thinnest topic on the site, which had a table of commands and nothing on how a repository is trusted. The forty-second wave took three more: the two military lookup topics, neither of which said that their numbers name only one of FM 6-0's three kinds of staff officer, and `devops`'s supply-chain overview, which never named the pipeline's own dependencies. The forty-third wave took the last three: `data`'s interview topic, `web`'s full-stack overview and `eng`'s certification roadmap, each given the card its table implied and never wrote. When those cards landed the row still read **3** while the tool printed 0, and `check_plan_numbers.py` passed it on the 0 of *0%*; it checks each row's headline now | `depth_report.py` |
| Mean chars per concept card | **1,608**, or **1,314 excluding verdicts** — the second is the padding counter-metric. It has tracked the first within two across every wave this session, which is the shape to want: the two numbers moving together | `depth_report.py` |
| Orphans | **60**, every one generated, **0 deep** | `orphan_report.py` |
| Near-duplicate pairs | **99** (41 by overlap, 58 by containment) — 79 explained by §3, 20 read and recorded, **0 unread** | `near_duplicates.py` |
| Reader questions answered | **2,463 of 2,485**, **0 unexplained** — two hundred and fifteen batches. The newest is the two-hundred-and-sixteenth wave's, 3 queries for two claims that Learn pages updated in November 2026 make more exact, answered by corrections to *Azure Application Gateway &amp; Front Door — Listeners, Routing Rules, Origins &amp; Caching* in `cloud` and *Teams Direct Routing — Pairing the SBC, Voice Routes, Translation Rules, Location-Based Routing &amp; Media Bypass* in `m365`, and added before them. It opened at **1 of 3** and closed at 3 of 3: *direct routing ipv6* relaxes to *routing* and *ipv6* and finds the Direct Routing topic among twelve, now that its firewall sentence names the IPv6 signaling range; *teams sbc ipv6 range* relaxes to *sbc* and *ipv6* and finds it among four; and *front door classic new profiles*, added to guard the Front Door topic through its correction, found it among two before and after. No other query moved: the new words, *IPv6*, *2603:1063:400::/40* and *1 April 2025*, reach no older query. Before it came the two-hundred-and-fifteenth wave's, 4 queries for four claims that Learn pages updated in December 2026 no longer support, answered by corrections to *Microsoft's Security Frameworks — MCRA, the Cloud Security Benchmark &amp; the Security Adoption Framework* in `sec`, *Securing AI Workloads in Azure — the AI Gateway, Foundry Guardrails &amp; Copilot Studio's Real-Time Protection* and *Fabric Lakehouses &amp; Spark — Tables and Files, Notebooks, Delta Maintenance, V-Order, Structured Streaming &amp; Spark Performance* in `cloud`, and *Teams Voice Applications — Auto Attendants, Call Queues, Resource Accounts &amp; Teams Phone Agent* in `m365`, and added before them. It opened at **1 of 4**, three zeros, and closed at 4 of 4: *mcra latest version december* relaxes to *mcra* and finds the frameworks topic among two, now that it names the December 2026 release; *does a hosted agent use its model's guardrail*, which already found the guardrails topic through *hosted* and *guardrail*, now finds a sentence that answers it; *british columbia permanent daylight saving time* relaxes to *columbia* and finds the voice applications topic alone; and *when does the native execution engine help most* relaxes to *native*, *execution* and *help* and finds the lakehouses topic among two. The census after the first build caught one older query one card wider: *how long do we keep backups*, 29 to 30, through the new clause's *keeps its hours*, so the clause says the auto attendant *needs a time zone at the new offset* instead. What moved for good: eight queries narrow by one card each, with words that left their topics — the MCRA topic leaves *microsoft foundry*, *foundry classic* and *foundry user role* with the June release's *Microsoft Foundry*, the voice applications topic leaves *share a copilot page*, *copilot create report page*, *edit in pages* and *the user changed their name* with *setup page* and *changed by hand*, and the lakehouses topic leaves *too many open files* with *open-source Spark* — and three gain the guardrails topic, *prompt agent* and *hosted agent* from 2 to 3 and *copilot harness* from 1 to 2, because it now says how each kind of agent is judged. Before it came the two-hundred-and-fourteenth wave's, 3 queries for the decommissioning of Application Gateway's v1 gateways, answered by a correction to *Azure Application Gateway &amp; Front Door — Listeners, Routing Rules, Origins &amp; Caching* in `cloud`, and added before it. It opened at **0 of 3**, two zeros and a miss, and closed at 3 of 3, each query relaxing to *v1* and its rarest word: *application gateway v1 decommissioning* finds the topic alone, through the FAQ's own word; *is application gateway v1 still supported*, which found three SAP topics through *supported*, finds it beside them now that it says *no longer supported* where it said *without support*; and *application gateway v1 traffic disruption* finds it alone. The census after the first build caught two things the draft did: *traffic disruption* stayed at zero, since *disrupted* does not hold *disruption*, so the clause took the migration page's own *traffic disruptions*; and *custom themes*, recorded as wide at 191, went to 192, because the search offers both *theme* and *them* as singulars of *themes* and the clause's *through them* met the topic's *custom probes*, so the clause says *they* instead. Nothing else moved. Before it came the two-hundred-and-thirteenth wave's, 3 queries for the end of Power BI's Q&amp;A in February 2027 and the retirement of Targeted release, answered by corrections to *Power BI Report Interactivity — Bookmarks, Buttons, Drillthrough, Tooltips, Edit Interactions, the Selection Pane, Sorting &amp; Sync Slicers* in `cloud` and to *Running Copilot — Copilot Credits, Spending Policies, the Usage Report &amp; When Features Arrive* in `m365`, and added before them. It opened at **0 of 3**, two zeros and a miss, and closed at 3 of 3: *q&amp;a explorer going away* finds the buttons topic alone, through the Q&amp;A button's row; *targeted release retirement* relaxes to *targeted* and *retirement* and finds Running Copilot among two, through its verdict's *before its retirement*; and *targeted release for selected users*, which found the Enrollment Status Page and org-settings topics, finds it beside them, through Microsoft's mapping for that option. The census after the first build caught three older queries the draft had moved: *targeted release retired* and *q&amp;a visual deprecated* went to zero when *retired* and *deprecated* left their cards, and both words went back; and *the log says success and the data is wrong* went from 20 to 53, because the verdict's *successor* had gone, *success* grew rarer, and *says* crossed the relaxation's ratio of four and was dropped, so the verdict was rewritten to answer its old claim in its own words, *a successor of the same shape*, and the query went back to 20. What moved for good: *deferred release*, *organization profile tab* and *release preferences* narrow from 8, 11 and 4 to the two topics that now hold each phrase, and three queries gained one card each, Running Copilot through *mapping* and the org-settings topic twice through *exceptions*. Before it came the two-hundred-and-twelfth wave's, 2 queries for Microsoft's rename of Microsoft 365 Copilot to Microsoft Copilot, answered by a sentence in *Copilot Grounding — Microsoft Graph, the Semantic Index, Purview &amp; Defender: What Copilot Can Read and What Stops It* that says the license keeps the old name, and by the new title of *Microsoft Copilot Settings — Where Each Control Lives, Web Search &amp; the AI Providers That See Your Data*, both in `m365`, and added before them. It opened at **0 of 2**, two that found other cards, and closed at 2 of 2: *microsoft copilot settings*, at 29 before the title moved, now finds the seven topics that carry the title as a phrase, the topic and the six that cite it, and *microsoft 365 copilot renamed*, which no topic answers whole, relaxes to *365*, *copilot* and *renamed* and finds the grounding topic among five. A third, *microsoft 365 copilot new name*, was written and dropped before the edit, since it already found the grounding topic among 23 through a *new* and a *name* that have nothing to do with the rename. The census after the build found one more, one card wider: *rename a copilot chat*, 4 to 5, through *renamed* in the new sentence, keeping its first card. Before it came the two-hundred-and-tenth wave's, 4 queries for Entra's retirement of Microsoft-provided SMS and voice, answered by corrections to *Multi-Factor Authentication — Layers of Proof* in `sec` and *Self-Service Password Reset &amp; Password Protection* in `m365`, and added before them. It opened at **0 of 4**, four zeros, and closed at 4 of 4: *sms and voice retired* and *sspr text message retirement* find their topic alone, and *telephony provider security store* and *passkeys by default* lead with it, the search relaxing each to its rarest word, *telephony* in six topics and *passkeys* in seven. `tools/screen_draft.py` caught one older query before the build: *for a time* and *dates* would have put *date time group*, recorded as wide at 66, at 67, and the clause said *for now* instead. The censuses after the builds found four more, each one card wider. Two were reworded away: *front door classic retirement*, which no topic answers whole and the search relaxes to *door* and *retirement*, gained the MFA topic ahead of the one it wants, through an older sentence's *data center door* and the new *The retirement comes*, so the topic says *are retired* and the query meant for it became *sms and voice retired*; and *how do i push back on a deadline* gained it through *not out of the deadline*, which went with the temporary opt-out to the fact anchor. Two stay, each keeping its first card: *always allow security admin rule*, 14 to 15, and *publish agent to the agent store*, 11 to 12, through *Microsoft Security Store*, the service's own name, in the SSPR topic. Before it came the two-hundred-and-fifth wave's, 46 queries for AB-730's fourth and last gap, answered by a new `m365` topic, *Copilot Cowork — Delegating Multi-Step Work, Skills, Approvals, Reviewing Results, Scheduled Prompts & Known Limitations*, and added before it. It opened at **0 of 46**, twelve zeros and thirty-four that found other cards, none wider than 9: seven older `m365` topics that mention Cowork from the admin's side, and two that say *coworker*, which a word longer than four letters matches inside. A scan for the words earlier waves have had to take out found *first*, *time*, *belongs*, *updates*, *works*, *work* in Work IQ and *work or school accounts*, and *owner*, none of which moved a census query past 60, and two that would have: *changed*, twice in *persists until changed*, which became *until the user picks another* because it would have put *the user changed their name* at 60, and *Microsoft Graph* in the title of an xref to *Copilot Grounding*, which came out, the two topics linked by related links instead. The same scan found *vs* and *existing* missing from the draft: *vs* went in as *Learn's FAQ on Chat vs Cowork*, *existing* as *Editing an existing Word file*. `tools/screen_draft.py` listed eight older queries holding every word, none of them at 60, the nearest *allow once or always allow* at 58 and *too many open files* at 57. The draft screen answered all 46, found the topic as one card more for 173 older queries, narrowed three and widened five: *blast radius incident graph* from 11 cards to 56 through the xref's *Graph*, *entra verified id* from 9 to 14 through *Microsoft Entra ID sign-in*, which became *signed in as them*, *prebuilt layout* from 1 to 10 through *layouts*, which went from the Adaptive Cards sentence, *extract usage right* from 1 to 4 through a row for the EXTRACT right, which came out, and *waf anomaly score* from 1 to 2 through *score*, which stays because *cowork skill report score* needs it. Screened again after those edits and the second reading, it moved 211, and the census after the build moved the same 211: the 46 answered, 162 older queries by one card, *waf anomaly score* among them, and three narrowed, each keeping its card, *revoke encrypted email* from 8 cards to 3 and *where are copilot prompts stored* from 20 to 8 because with the topic counted the search no longer drops a word from them, and *scheduled prompts* from 12 to 2, which now stops at an exact match. *allow once or always allow* stands at 59 and *too many open files* at 58; *do while loop*, *port already in use* and *what is our data retention policy* stay at exactly 60, the topic holding none of *while*, *loop*, *already*, *port* or *retention*. Read for first cards, it found the topic leading 5 of the 46, alone each time; thirty fall back to *cowork* alone and return ten cards, where page order puts this topic eighth, after the two that say *coworker* and five of the older `m365` ones. Before it came the two-hundred-and-fourth wave's, 45 queries for AB-730's third gap, answered by a new `m365` topic, *Copilot in Meetings — Preparing, the Facilitator Agent, Catching Up, Intelligent Recap & Copilot Pages*, and added before it. It opened at **0 of 45**, twenty-three zeros and twenty-two that found other cards, *edit in pages* the widest at 38. A scan for the words earlier waves have had to take out found *first*, *time* in *time zone* and *time left*, *belongs*, *updates*, *dates*, *works* in two card titles and inside *Workspace*, *join* in the catch-up card's title and the recap's join markers, *work* in Work IQ and *work or school account*, and *owner*; none moved a census query past 60. The same scan found *prep*, *showing* and *vs* missing from the draft: *prep* went in as *For meeting prep*, *showing* into the header of the table of reasons Facilitator isn't showing the agenda, and *vs* into the first card's verdict and the Pages card's *Copilot page vs Loop page*, with the FAQ's sentence added to its anchor. `tools/screen_draft.py` listed thirteen older queries holding every word, among them the recorded zero *the user says the file is gone*, whose *gone* became *has been deleted* and *no longer available*, *which of these two alerts do i work first*, recorded wide, whose *alerts* became *warns*, and *i cannot remember any of this* at 57, whose *remember* became *keep*. The draft screen answered all 45, found the topic as one card more for 122 older queries, narrowed one, keeping its card, and moved three the wrong way: *port already in use* and *what is our data retention policy* from 60 cards to 61, so the draft's three *already* came out and *a retention choice* became *decides what is kept, not who is named*, and *direct guest join* from its one card to 9, through *a licensed guest*, which became *a licensed participant*. The census after the build moved 165: the 45 answered, 119 older queries by one, three fewer than the screen found before those edits and the second reading, and *what does copilot remember about me* narrowed from 2 cards to the one it wants, because with the topic counted the search no longer drops *remember*. The three the screen moved the wrong way are back where they were, and *do while loop* now stands at exactly 60, through six *while* and the Loop page Facilitator writes its notes in, a product's name that can't come out. Read for first cards, it found the topic leading 16 of the 45, 15 of them alone. Before it came the two-hundred-and-third wave's, 42 queries for AB-730's second gap, answered by a new `m365` topic, *Drafting & Analyzing Business Content With Copilot — Work IQ, Connectors, Word, Excel, PowerPoint, Outlook, Images, Charts & Checking the Result*, and added before it. It opened at **0 of 42**, seven zeros and thirty-five that found other cards, *allow once or always allow* the widest at 56. *work iq* already wants the grounding topic, so this wave asks *work iq button* instead. A scan for the words earlier waves have had to take out found *work* and *works* in Work IQ and work content, *first*, *time*, *graph* in Microsoft Graph and in a cross-reference's title, and *updated*; none moved a census query past 60. The same scan found *supported*, *types*, *dall-e* and *validate* missing from the draft, and each went in where a card already said the thing, *DALL·E* as the *DALL-E* one Support page writes. `tools/screen_draft.py` listed *port already in use* at exactly 60, matched through *ports* inside *supports* and *Support's*, and *do while loop* at 59, so the draft's three *already* and its one *while* came out. On the final draft it listed five, three recorded as wide, *allow once or always allow* at 56 and *too many open files* at 55, which the census after put at 57 and 56. The draft screen answered all 42, found the topic as one card more for 109 older queries, narrowed three, each keeping its card, and widened two: *revoke encrypted email*, 3 cards to 8, through *email* again, and *fabric mirroring*, 5 to 8, through *Fabricate* in a cross-reference to the *Hallucination* topic, which brought *fabric* to exactly four times *mirroring*'s count of topics. The cross-reference became a See also link, which the search doesn't read. *email* stays, because the topic's own *reference an email in copilot* needs it, and *revoke encrypted email* keeps its card among 8. The census after the build agreed with the screen, less *fabric mirroring*: 155 moved, the 42 answered, 109 older queries by one, one widened and three narrowed, each keeping its card: *content credentials* from 35 cards to 2, the Foundry image topic and this one, through the phrase in the Image Creator sentence, and *save a copilot prompt* from 18 to 6 and *who can use copilot cowork* from 8 to 7, because with the topic counted the search no longer drops one of their words. Read for first cards, it found the topic leading 5 of the 42, all alone. With Support's *the Work IQ button* and *turn off Work IQ* in the topic, a census after the rebuild took *work iq button* and *turn off work iq* from 6 cards to the topic alone and moved nothing else. *allow once or always allow* stays at 57 although the connectors card now holds the phrase: a lone phrase hit whose slug carries none of the query's words widens by design. Before it came the two-hundred-and-second wave's, 40 queries for AB-730's first gap, answered by a new `m365` topic, *Copilot Memory & Chat History — Response Modes, Custom Instructions, Saved Memories, Notebooks & Workspaces*, and added before it. It opened at **0 of 40**, eight zeros and thirty-two that found other cards, *filter chats by agent* the widest at 18. A scan for the words earlier waves have had to take out found *works* inside *Workspaces*, the product's own name, *work* in *work insights* and *Work IQ*, *Memory updated*, the notice's own words, and *Microsoft Graph*; none moved a census query past 60. `tools/screen_draft.py` listed eight older queries holding every word. *how long to keep logs* and *what is our data retention policy* stood at exactly 60, so the draft's *long cited reports* became *cited research reports* and its five *policy* and *policies* became *Purview retention*, *retention rules* and *a retention rule*; *the user says the file is gone*, a recorded zero whose four words two earlier topics had each widened to 33 cards, lost *says* and *gone*. The screen still matched *how long to keep logs* through *longs*, inside *belongs* and then inside *alongside*, and both words went. The first draft screen answered all 40 and moved two older queries the wrong way: *delete copilot activity history* went from 11 cards to the new topic alone, losing the card it wants, through the dialog's name, *Delete Copilot activity history*, which became *the dialog that opens*; and *revoke encrypted email* went from 3 cards to 8 a second time, through *email*, which the topic now writes as *mail*. On the final draft the screen answered all 40, found the topic as one card more for 76 older queries and narrowed two, each keeping its card: *work iq* from 4 cards to 2, the grounding topic and this one, and *can windows home join a domain* from 3 to its one card, because with *Home* counted once more the search no longer drops *windows*. The census after the build agreed exactly: 118 moved, the 40 answered, 76 by one and the same two narrowed. Read for first cards, it found the topic leading 8 of the 40, 7 of them alone, and *filter chats by agent*, the study guide's own bullet, at 19 cards with a card on botnets first. The chat-history table already said the thing, as *Filter the conversation history by agent*; with the cell in the guide's words, a census after the rebuild took the query to the topic alone and moved no other line. Before it came the two-hundredth wave's, 38 queries for AB-900's sixth and last gap, answered by a new `m365` topic, *Administering Agents — User Access, Sharing, Approval Requests, Activity Reports & Block, Delete or Reassign*, and added before it. It opened at **0 of 38**, three zeros and thirty-five that found other cards, *who can share agents* the widest at 61. A scan for the words earlier waves have had to take out found *belongs*, which became *make it a step in*; it still finds *time* in *agent run-time*, the metric's own name, which moved no census query past 60. The first draft screen answered all 38 and moved four older queries the wrong way. *ownerless agents* went from 6 cards to the new topic alone, losing the card it wants, and *custom security attributes* from 25 to 2, each to an exact phrase in the draft; *revoke encrypted email* went from 3 cards to 8 through *emails*; and *copilot training on prompts* narrowed through a cross-reference whose title says *Prompts*. The phrases were reworded and the cross-reference came out. The word screen then listed *no users can access agents* at exactly 60 and *who can share agents* at 61, and with those phrases whole in the topic both went to its one card, as *block an agent* did from 54 once the topic said *To block an agent*. On the final draft the screen answered all 38, found the topic as one card more for 87 older queries and narrowed two, each keeping its card. The census after the build agreed: 86 older queries moved, 79 by one, five by two and two narrowed. The five by two had gained the fifth gap's topic as well, whose Researcher card was corrected in the same wave in words that hold *locking*, *lifecycle* and *activity*. *copilot training on prompts* went from 17 cards to 5 with its card kept, because with the new topic counted the search no longer drops one of its words; and *dag reports sharepoint*, which the last wave widened from 5 cards to 10, came back to 6 with its wanted card first and the new topic second, matched through *Data Access Governance*, the expansion of *DAG*, in a cross-reference's title. Read for first cards, the census found the topic leading 7 of the 38. Four more asked in the study guide's own words, and with *configure user access to agents*, *the agent approval process*, *install an agent for all users* and *the agent lifecycle* in the topic, a second census took those four from 22, 17, 30 and 21 cards to the topic alone and moved nothing else. Before it came the hundred-and-ninety-ninth wave's, 37 queries for AB-900's fifth gap, answered by a new `m365` topic, *Copilot or an Agent — Researcher, Analyst, Custom Agents & the Prompts People Save, Share, Schedule and Delete*, and added before it. It opened at **0 of 37**, six zeros and thirty-one that found other cards, *share a prompt with a team* the widest at 38. A scan for the words earlier waves have had to take out found *first* twice, *time* in *takes its time*, *long* in *long-form* and *already*, and each was reworded; it still finds *graph* in a cross-reference whose title names Microsoft Graph, which moved no census query past 60. The same scan found *capabilities*, *multiple*, *limit*, *pin* and *retirement* missing from the draft, and each went in where a card already said the thing. The first draft screen answered 36 and widened two older queries, *revoke encrypted email* and *dag reports sharepoint*. The first went from 3 cards to 8 because one more topic holding *email* tipped the search's relaxation ratio and the word was dropped, so *email* and *encrypted* came out of the visible text. The query left unanswered, *how long does researcher take*, found nothing until *long* went back in as *how long it takes*, after which `tools/screen_draft.py` listed *how long to keep logs*, at exactly 60, until the card that named the audit log named Purview's audit records instead. On the final draft the screen answered all 37 and still widened one, *dag reports sharepoint*, 5 cards to 10. It keeps its card, but it now relaxes to *dag* alone and lists Airflow and Spark beside it: the topic's *SharePoint* brought that word to exactly four times *dag*'s count of topics, the ratio at which the search drops the commoner word, so any new topic naming SharePoint would have done the same. The census after the build agreed with the screen. A second, after the topic called the two agents by Learn's names, *the Researcher agent* and *the Analyst agent*, and used the exam's phrase, *the built-in capabilities of Copilot and agents*, took those three queries from 3, 11 and 2 cards to the topic alone. A third, after a cross-reference to *Agents in Microsoft 365* dropped the word *sponsor*, took *entra agent id sponsor* back to that topic alone, which this one had come ahead of with a sentence that only pointed there: 116 counts moved, the 37 answered, 78 by exactly one and the one widened, and *dlp for copilot prompts* kept its 5 cards with its wanted card now first, the oversharing topic traded for this one. Before it came the hundred-and-ninety-eighth wave's, 36 queries for AB-900's fourth gap, answered by a new `m365` topic, *Oversharing in SharePoint — Data Access Governance Reports, Site Access Reviews & Restricted Access Control*, and added before it. It opened at **0 of 36**, seven zeros and twenty-nine that found other cards, *data risk assessment* the widest at 35. A scan for the words earlier waves have had to take out found *long*, *works* and *time-bound*, and each was reworded, and a cross-reference whose title names Microsoft Graph gave way to another; it still finds *owner*, which a topic that hands the cleanup to site owners cannot do without, and *times* inside *sometimes*, the prerequisites page's own word, which moved none of the three census queries that hold it. The same scan found *troubleshoot*, *surfacing* and *licensing* missing from the draft, and each went in where a card already said the thing. `tools/screen_draft.py` listed *what is our data retention policy*, at exactly 60 since the last wave, so every visible *retention* came out of the topic again; on the final draft it lists four queries, two recorded as wide and two answered at 50 and 52, each of which the topic takes one card closer to 60. The draft screen answered all 36, narrowed two older queries, each keeping its card, traded one card for another in a third, and widened none. The first census after the splice found what the screen could not: *sharepoint advanced management* went from 7 cards to 19 where the screen had said 2. The registry had been given SharePoint meanings for *SAM* and *DAG*, so that the annotator would stop expanding them as Security Account Manager and Database Availability Group, and the search mapped a query that is exactly an acronym's expansion to the acronym in every domain: fourteen of the 19 had nothing to do with SharePoint, five on Windows' Security Account Manager, eight whose sample code names someone Sam, seven of them beginner scripting topics, and a productivity topic's *Email Sam*. The screen had missed it because it injects a draft into the page as last built, and the page had not been built since the registry changed. The meanings came back out and the topic gave each name in full with its acronym once in parentheses, and a census after that rebuild agreed with the screen exactly; then `make check`'s contradiction gate failed on *SharePoint Advanced Management (SAM)*, against a dictionary whose only SAM was Security Account Manager. So the meanings went back in, *SAM*'s with a domain map, and the search changed instead: an expansion now maps back to an acronym with more than one meaning only in the domains whose map names that meaning. That closed an older leak as well, *security account manager* from 16 cards to 9, the scripting and productivity topics' Sams gone, and *sharepoint advanced management* ends at 5. The final census: 90 counts moved, the 36 answered, 50 by exactly one, one by two and three narrowed, each keeping its card, and the traded query kept its count. Before it came the hundred-and-ninety-seventh wave's, 36 queries for AB-900's third gap, answered by a new `m365` topic, *Purview Risk Tools — Compliance Manager, DLP Alerts, Communication Compliance & Activity Explorer*, and added before it. It opened at **0 of 36**, fourteen zeros and twenty-two that found other cards, *compliance manager* the widest at 28. A scan for the words earlier waves have had to take out found *time* in *at a time* and *real time*, *long* in *how long*, *dates* inside *validates*, and *changed*, and each was reworded. The same scan found *storage limit* and *delay* missing from the draft, and both went in where a card already said the thing; it still finds *long* missing, the one word of *how long are dlp alerts kept* the draft cannot take, and the search's relaxation answers that query without it. `tools/screen_draft.py` first listed *what is our data retention policy*, at exactly 60, with all three of its words in the draft, so every visible *retention* came out of the topic; on the final draft it lists six queries, three recorded as wide and three answered at 51 to 53, each of which the topic takes one card closer to 60. The first draft screen answered all 36, narrowed three older queries, each keeping its card, and widened three. *unified labeling client* went from 1 card to 5 through *client*, and the clause that held it came out. *onedrive is not syncing* went from 2 to 6 and *paginated report vs power bi report* from 6 to 8, the relaxation the last wave met: the draft's *OneDrive* and *BI* each put a common word in enough topics that the search answered with the rarer word alone. Both words stayed, OneDrive among the locations DLP scans and activity explorer reports and Power BI among the sources whose labeling events activity explorer lacks, and both queries stay answered, their cards among the 6 and the 8. The census after the build agreed with the second screen exactly: 138 counts moved, the 36 answered, 97 by exactly one, three narrowed and two widened. Before it came the hundred-and-ninety-sixth wave's, 36 queries for AB-900's second gap, answered by a new `m365` topic, *Copilot Grounding — Microsoft Graph, the Semantic Index, Purview & Defender: What Copilot Can Read and What Stops It*, and added before it. It opened at **0 of 36**, fourteen zeros and twenty-two that found other cards, *user level index* the widest at 30. A scan for the words earlier waves have had to take out found *graph* eleven times and *work* three, every one of them in *Microsoft Graph* or *Work IQ*, the names the topic is about, so all of them stayed. The same scan found six query words missing from the draft, *accesses*, *exclude*, *stored*, *XPIA*, *training* and *EU*, and each went in where a card already said the thing in other words. `tools/screen_draft.py` listed five queries holding every word: four recorded as wide, the last wave's two among them, and *what is our data retention policy* at 59, which the topic takes to exactly 60, the edge the census still counts as answered. The first draft screen answered all 36, narrowed five older queries, each keeping its card, and widened two. *onedrive is not syncing* went from 2 cards to 6: the draft's *OneDrive* put that word in four times as many topics as *syncing*, so the search's relaxation dropped it and answered with *syncing* alone. The sentence was reworded to the tenant setting it was about, and the second screen found that widening gone. *blast radius incident graph* went from 11 to 56 the same way, through *graph*, which the topic cannot drop since Microsoft Graph is its subject; it stays answered, its card among the 56. The census after the build agreed with the second screen but for one query more up by one: 89 counts moved, the 36 answered, 47 by exactly one, five narrowed and one widened. Before it came the hundred-and-ninety-fifth wave's, 36 queries for AB-900's first gap, answered by a new `m365` topic, *Org Settings & Enterprise Applications — Tenant-Wide Switches in the Microsoft 365 and Entra Admin Centers*, and added before it. It opened at **0 of 36**, nine zeros and twenty-seven that found other cards, *custom themes* the widest at 181. A scan for the words earlier waves have had to take out found *updates* twice, which holds *dates*, *unchanged*, which holds *changed*, *owner* seven times and *work* once; both *updates*, *unchanged* and one *owner* came out, and the other *owner*s stayed as the Billing account owner role, group owners and a service principal's owners, and *Work* as a word in the name of the Break-Glass topic the card links to. The same scan found every query's words in the draft. `tools/screen_draft.py` listed five queries holding every word: two recorded as wide, *what is a service principal* at 51, and two of the wave's own, *custom themes* at 181 and *change organization name* at 97. The draft screen answered 34 of the 36, narrowed one older query, *create server audit to url* from 8 cards to 6, keeping its card, and widened nothing. It could not answer those two: each phrase is in one card, this one, and a lone exact hit whose slug doesn't name the query escalates to the all-words stage, which reaches 182 and 98 cards through words most cards hold. Both are recorded as wide and inherent with the wanted card in the set, because only a second card saying either phrase would stop the escalation, and writing one for that reason is the keyword stuffing kind 3 forbids. The census after the build agreed but for three counts the draft screen could not see: 86 counts moved, 78 by exactly one, and the correction the wave made to *Break-Glass Accounts*, whose test row said many tenants expire passwords by default and now says they never expire unless a policy is set, put *passwords never expire by default* at 2 cards rather than 27, two exact hits stopping the widening, and took *password expiration policy* and *group expiration auto renew* each up by two, the second card in each being that topic. Each kept its card. Before it came the hundred-and-ninety-third wave's, 36 queries for AZ-120's seventh and last gap, answered by a new `cloud` topic, *SAP on Azure Operations — Azure Monitor for SAP Solutions, Starting and Stopping Through the Workload Center, LaMa, and the Cost Levers*, and added before it. It opened at **0 of 36**, nineteen zeros and seventeen that found other cards, *native storage extension* the widest at 8. A scan for the words earlier waves have had to take out found *time* twice, *changed* once and again inside *exchanged*, *works* twice and *networking*, and all came out; *workspace*, which holds *works*, stayed four times as the Log Analytics resource's name, and *Accelerated Networking* stayed as the feature's. The same scan found two queries whose words the draft lacked, *serverfarms subnet delegation* needing *delegation* and *reserved instances sap* needing *reserved*, before either screen ran. `tools/screen_draft.py` listed nine older queries holding every word: four recorded as wide, and *what is a load balancer*, *i cannot remember any of this*, *what is a service principal*, *check disk space* and *what is our data retention policy* at 50 to 58. The draft held *remember* once, which came out; the other four the draft takes one card higher and none past 60, the retention query to 59. The draft screen answered all 36 and narrowed three, *alert processing rule* from 12 cards to 2, *subnet delegation* from 3 to 2 and *ip flow verify* from 4 to 2, each keeping its card: the draft holds each as a phrase, and two exact hits stop the search widening. It widened three, none past 60 and none losing its card: *floating static route* from 1 to 9 and *managed service for prometheus* from 1 to 7, because the draft is a second card holding all their words, which turns a lone hit into a widened answer that keeps only the rarest word; and *intune suite included in e3* from 1 to 2, because the draft's *included* lifts that word to four times the rarest one's card count and the search drops it as filler, which lets in the licensing card that names E3. The census after the build agreed: 182 counts moved, 174 by exactly one, the 36 answered, the three narrowings and the two wider widenings. Before it came the hundred-and-ninety-second wave's, 30 queries for AZ-120's sixth gap, answered by a new `cloud` topic, *SAP on Azure Disaster Recovery & Backup — Site Recovery Replicates the VMs, the Database Replicates Itself, Backint and Snapshot Backups, and a Tested Failover*, and added before it. It opened at **0 of 30**, sixteen zeros and fourteen that found other cards, *table consistency check* at 27 through *consistency* and *check* alone. A scan for the words earlier waves have had to take out found *first*, *time* three times, *long*, *updated*, *join* twice, *work* and *geography* twice, which holds *graph*, and all came out; *recovery time objective* became *RTO*, so the expansion carries *time* where search does not read it, and *accelerated networking* stayed as the feature's name. The same scan found four queries whose words the draft lacked, three needing *DR* and one *sapmnt*, before either screen ran. `tools/screen_draft.py` listed eight older queries holding every word: three recorded as wide, and *job runs failed*, *what is a default gateway*, *what is a load balancer*, *check disk space* and *what is our data retention policy* at 50 to 57. The draft held *job* only in *the plan's job*, which became *for the plan to rebuild*; the other four the draft takes one card higher and none past 60, the retention query to 58. The draft screen answered all 30, widened nothing and narrowed two, *cross region restore* from 20 cards to 2 and *write accelerator* from 8 to 2, each keeping its card, and the census after the build agreed: 137 counts moved, 131 by exactly one, the 30 answered, the two narrowings, and *azure site recovery failover* and *azure sql failover group* up by two, the second card being wave 190's storage topic, whose Performance Plus sentence now names Site Recovery's support matrix. Before it came the hundred-and-ninety-first wave's, 30 queries for AZ-120's fifth gap, answered by a new `cloud` topic, *SAP on Azure High Availability — Composite SLAs, Zones, Pacemaker Fencing With SBD or the Azure Fence Agent, Clustered ASCS and HANA, the Load Balancer in Front and Restarts*, and added before it. It opened at **0 of 30**, twenty-two zeros and eight that found other cards, *fence agent managed identity* and *linux fence agent role* at 10 through *fence* alone. A scan for the words earlier waves have had to take out found *frameworks* and *networks*, which hold *works*, *rejoins*, which holds *joins*, *slow* and *work* before either screen ran, and all came out; *Premium* stayed as the name of the disks, and *timestamps*, which holds *times*, as the setting a census query asks for. `tools/screen_draft.py` listed five older queries holding every word, *job runs failed*, *what is a default gateway*, *what is a load balancer*, *windows won't boot* and *too many open files*, at 50 to 52, each of which the draft takes one card higher and none past 60. The draft screen answered all 30 and widened one query: *floating static route*, a CompTIA card's, went from 1 card to 8, because the draft held all three of its words, *Floating IP*, a *static* address and *a route to the Azure API*, so the wide stage found 2 cards and the relaxation then fell back to *floating*. *Route* became *path*, and the query went back to 1. The screen also predicted sixteen narrowings, and the census after the build agreed with it exactly: 113 counts moved, 67 by exactly one, the 30 answered, and the sixteen SAP queries that had been answered by the 10 topics holding *sap*, *sap licensing on azure*, *sap transport directory azure files* and *firewall between sap and database* among them, now at 1 to 7 cards, each keeping its card. *Sap* is in 11 topics now, one past `NARROW`, so the relaxation can no longer fall back to it alone and keeps the pair. Before it came the hundred-and-ninetieth wave's, 28 queries for AZ-120's fourth gap, answered by a new `cloud` topic, *SAP on Azure Networking &amp; Storage — No Appliance Between the Tiers, Accelerated Networking, Proximity Placement Groups, Disk Caching, Write Accelerator and NFS Volumes*, and added before it. It opened at **0 of 28**, sixteen zeros and twelve that found other cards, *network virtual appliance sap database* and *firewall between sap and database* at 9. A scan for the words earlier waves have had to take out found *networking*, which holds *working*, *networks*, which holds *works*, *times*, *time*, *long*, *belongs*, which holds *longs*, *already*, *changed* and *first* before either screen ran; all came out but the feature name *Accelerated Networking*, and *Premium*, which earlier waves wrote around, stayed as the name of the disk types the topic is about. `tools/screen_draft.py` listed four older queries holding every word: *how do i prove it is not the network*, past 60 before the draft, and *too many open files*, *what is a load balancer* and *windows won't boot*, at 50, 51 and 52, each of which the draft would have taken one card higher. *Reboots*, *many*, *open*, *opens* and *improve* were reworded, and only *what is a load balancer* was left. The first draft screen answered 27 and missed *anchor vm ascs proximity placement group*: the draft wrote *ASCS/SCS*, the search folds a slash between 2 letters away, so the page held the one word *ascsscs*, and *ascs*, 4 letters and so matched as a whole word, couldn't find it. The draft says *ASCS or SCS* now, and the second screen answered all 28. Both screens widened *azure firewall premium idps*, the hundred-and-seventeenth wave's, from 1 card to 10: *premium* is in 40 topics now, exactly four times *idps*'s 10, so the relaxation stage drops it, and the query still finds its card among the 10. Earlier waves wrote around the word because their uses of it were incidental; here it is the product's name, so the widening is kept as a trade, and the query stays at 10 until another topic names IDPS. The census after the build agreed with the screen: 87 counts moved, 56 by exactly one, the 28 answered, the 2 narrowings the screen predicted, *expressroute route filter* 10 to 6 and *expressroute global reach* 10 to 7, each keeping its card, and the widening. Before it came the hundred-and-eighty-ninth wave's, 28 queries for AZ-120's third gap, answered by a new `cloud` topic, *SAP on Azure Compute — Choosing a Certified VM, the VM Extension for SAP, Images, and Deployment by Framework or Workload Center*, and added before it. It opened at **0 of 28**, eighteen zeros and ten that found other cards, *workload virtual instance* at 15. A scan for the words earlier waves have had to take out found *times*, *works*, *first*, *ownership*, which holds *owner*, and *networking*, which holds *working*, before either screen ran; all came out but the feature name *accelerated networking*. `tools/screen_draft.py` listed six older queries holding every word: three past 60 before the draft, and *what is a default gateway*, *what is a load balancer* and *windows won't boot*, at 50, 50 and 51. The draft screen answered 27 and left 1 unmoved, and of the older queries it lost 1 and widened 1. The lost one was *sap hana certified iaas platforms*, the hundred-and-eighty-seventh wave's: the draft held the directory's name as an exact phrase, so the strict phrase answered with the new topic alone; reworded, the query finds both. The unmoved one was *m-series sap hana*, because the draft said *M-family*; it says *M-series* now. The widened one, *entra verified id*, from 8 cards to 13, was the relaxation stage's ratio again: *id* sat just under four times *verified*, and the extension's `msi_res_id` setting, which the search reads as *msi res id*, tipped it, so *id* was dropped. The setting's name left the visible text for the fact anchor, the draft injected by hand put the query back at 8, and the census after the build agreed with the screen: 98 counts moved, 90 by exactly one, and the other 8 were 5 new queries and the 3 narrowings the screen predicted, *nva in virtual wan hub* 7 to 3, *sap netweaver saml* 2 to 1 and *how long do instance role credentials last* 4 to 2, each keeping its card. Before it came the hundred-and-eighty-eighth wave's, 28 queries for AZ-120's second gap, answered by a new `cloud` topic, *SAP on Azure Identity &amp; RISE — Entra SSO for SAP and Its SaaS Apps, RBAC, Azure Policy &amp; Landing Zones, and Connecting a RISE Landscape*, and added before it. It opened at **0 of 28**, nineteen zeros and nine that found other cards, *azure policy for sap* among the four at 7. A scan for the words earlier waves have had to take out found *geography*, which holds *graph*, and *belongs*, which holds *longs*, before either screen ran, and they came out. `tools/screen_draft.py` listed six older queries holding every word: four past 60 before the draft, and *how does a vpn actually work* and *what is our data retention policy*, which it takes from 54 and 56 to 55 and 57. The draft screen answered 27 and widened one: *technology infrastructure resilience*, from 1 card to 3, through *resilience*, which went; a sentence on certificate rollover answered the 28th, *saml certificate rollover*. Screened again, the draft answered all 28, and 104 older queries took it as one card more, 3 narrowed, 1 traded a card, and none widened or passed 60. The census after the first build disagreed once: *blast radius incident graph* went from 11 cards to 56, the hundred-and-eightieth wave's edge again, *graph* in 228 topics against four times *blast*'s 57. The new *graph* was not in the topic. A meaning for *ECC* filed under *Enterprise*, *ERP Central Component*, had carried the whole entry, *Elliptic Curve Cryptography* with it, into the acronym domain's *By Area — Enterprise* topic. The meaning came out, *ECC* goes unannotated in `cloud`, as eight other acronyms go unannotated in one domain or more, the topic spells *ERP Central Component* out, and the census after the second build matched the draft screen query for query. Before it came the hundred-and-eighty-seventh wave's, 26 queries for AZ-120's first gap, answered by a new `cloud` topic, *SAP on Azure Planning — SAPS Sizing, the SAP Notes That Gate Support, Supported Scenarios, vCPU Quotas, Licensing &amp; Support, and the Migration Choice*, and added before it. It opened at **0 of 26**, twenty-one zeros and five that found other cards, *software provisioning manager* at 7. A scan for the words earlier waves have had to take out found *already*, *time* and *downtimes*, which carries *times*, before either screen ran, and they came out. `tools/screen_draft.py` then flagged one older query the draft would have moved: *how long to keep logs*, at exactly 60, through *alongside*, which holds *longs*, the plural the search tries for *long*. Both went, and so did *frameworks*, whose *works* reached *how does a vpn actually work* at 54, and *slow*, which reached *the database is slow*, already past 60; *i cannot install software* and *how do i prove it is not the network*, past 60 before the draft, were left. The draft screen answered all 26 and found 54 older queries taking the draft as one card more, none narrowed, widened, traded or past 60. Two corrections after it, an overstated *every combination* and a *because* the planning guide doesn't say, took *item pairing* off the topic through *pairing*, so the census after the build moved the 26 and 53 older queries that found the topic as one more card, and nothing else. Before it came the hundred-and-eighty-fifth wave's, 20 queries for PL-300's seventh gap, answered by a new `cloud` topic, *Securing a Power BI Semantic Model — Model Permissions, Row-Level Security, Dynamic Rules, Role Membership, Object-Level Security &amp; Sensitivity Labels*, and added before it. It opened at **0 of 20**, ten zeros and ten that found other cards, *semantic model build permission* and *manage permissions semantic model* at 13. A scan for the words earlier waves have had to take out found *already*, *sometimes* and *two* before either screen ran, and they came out. `tools/screen_draft.py` then flagged two older queries: *i cannot remember any of this*, at 56, through *remembering*, which went, and *the user says the file is gone*, which it counted as staying at 0. The draft screen answered all 20 and found that one stale, a recorded zero that returned 34 through the draft's *gone*, with a loss and three widenings: the draft's *export underlying data*, an exact phrase, took *export underlying data* from 4 cards to 2; *owner* and *ownership* widened *intune provisioning client group owner* from 3 to 18; *join*, in a table heading, widened *direct guest join* from 1 to 9; and *dynamic* widened *dynamic per recipient subscription* from 2 to 3. The phrase and the three words went, and a probe of the six queries put each back where it began but the last, which keeps its answer through the word the topic is about. The census after the build moved the 20, 65 older queries that found the topic as one more card, two more than the draft screen counted before the fixes, five that narrowed and kept their answers through *DAX* and *paginated*, and that widening. Before it came the hundred-and-eighty-fourth wave's, 20 queries for PL-300's sixth gap, answered by a new `cloud` topic, *Distributing Power BI Content — Workspace Apps, Org Apps, Dashboards, Subscriptions &amp; Data Alerts*, and added before it. It opened at **0 of 20**, three zeros and seventeen that found other cards, *update a published app* at 23. `tools/screen_draft.py` flagged three older queries through incidental words, *already*, *time* and *changed*, and the words came out. The draft screen then found a loss, three widenings and a miss: the draft's *Activator rule*, an exact phrase, took *activator rule*'s answer away; *Premium* and *Fabric* widened *azure firewall premium idps* from 1 card to 10 and *fabric mirroring* from 5 to 8 again; and *push apps to end users* needed *push* and *end users*, which Learn's own heading uses and the draft did not. The phrase, the capacity names and the reader's words were fixed, and a narrowing through *experience* went with its word. A third run moved only the 20, 40 older queries that found the topic as one more card, two that narrowed and kept their answers through words the topic is about, *slicers* and *alert*, and *bidirectional relationship power bi*, which widened from 2 cards to 7 and kept its answer, because the topic is the twenty-eighth card to hold *BI*, four times the seven that hold *bidirectional*. The census after the build agreed with that run on all 63. Before it came the hundred-and-eighty-third wave's, 20 queries for PL-300's fifth gap, answered by a new `cloud` topic, *Patterns &amp; Trends in Power BI — the Analyze Feature, Groups, Bins &amp; Clusters, AI Visuals, the Analytics Pane &amp; Anomalies*, and added before it. It opened at **0 of 20**, seven zeros and thirteen that found other cards, *find where this distribution is different* at 25. `tools/screen_draft.py` flagged three older queries through incidental words, *changed*, *date* and *already*, the last of them holding *port already in use* at 60, one card from losing its answer, and the words came out. The draft screen then found a trade the word screen cannot see: the topic's *DirectQuery* stopped the search relaxing *import vs directquery* to its rarer word, and its *imported data* put the topic in the set that holds both. The data became *loaded into the model*, and the query narrowed instead. Two of the 20 needed words the draft did not hold, *binning* and *identify*, and two narrowings through incidental words, *slicers*, and *wants* with *experiences*, went with their words. A third run moved only the 20, 32 older queries that found the topic as one more card, and four that narrowed and kept their answers through words the topic is about, *DirectQuery* twice, *calculated* and *waterfall*. The census after the build agreed with that run on all 56. Before it came the hundred-and-eighty-second wave's, 20 queries for the second half of PL-300's fourth gap, answered by a new `cloud` topic, *Power BI Reports for Every Reader — Mobile Layout, Accessibility, Export Data, Personalize Visuals &amp; Automatic Page Refresh*, and added before it. It opened at **0 of 20**, six zeros and fourteen that found other cards, *change detection measure* at 19. `tools/screen_draft.py` flagged four older queries through incidental words, *user*, *says*, *gone*, *changed*, *already* and *fails*, and the words came out. The draft screen then found three widenings and two trades the word screen cannot see: *azure firewall premium idps* from 1 card to 10 again, this time through *Premium P*, *fabric mirroring* from 5 to 8 through *Fabric F*, *optimize for large audience* from 1 to 3 through *audience*, and two conditional-formatting queries that traded a card through *conditional* and *percent*. The capacities became *an F or a P SKU* and the other words came out, and a second run moved only the 20, 56 older queries that found the topic as one more card, and eight that narrowed and kept their answers, because the topic holds words of theirs it is about, *formatting*, *slicer*, *bookmark* and *reset*, *page navigator*, *Direct Lake*, *priority* and *most restrictive*, and *limit*, which one of the 20 needs. The census after the build agreed with that run on all 84. Before it came the hundred-and-eighty-first wave's, 18 queries for the first half of PL-300's fourth gap, answered by a new `cloud` topic, *Power BI Report Interactivity — Bookmarks, Buttons, Drillthrough, Tooltips, Edit Interactions, the Selection Pane, Sorting &amp; Sync Slicers*, and added before it. It opened at **0 of 18**, four zeros and fourteen that found other cards, *group visuals power bi* at 10. Two screens read the draft before the splice. `tools/screen_draft.py` flagged five older queries through incidental words, *say*, *gone*, *already*, *nobody*, *fails* and *time*, and the words came out. The new draft screen, `query_probe.mjs --draft`, then searched every query on the page with the draft put in and found what the first cannot see: *blast radius incident graph* from 11 cards to 56 and *azure firewall premium idps* from 1 to 10, the two the hundred-and-eightieth wave found only after its build, this time through *Geography* in a DAX example and *Premium Per User* in an aside, and *waf rate limit rule* narrowed from 11 to 9 through *limits*. All three were put back before the splice, and the census after the build agreed with the screen's second run on every query: the 18 answered, and 33 older queries found the topic as one more card. Before it came the hundred-and-eightieth wave's, 16 queries for PL-300's third gap, answered by a new `cloud` topic, *Building a Power BI Report — Choosing a Visual, the Format Pane, Report Themes, Conditional Formatting, Slicers &amp; Filters, Paginated Reports &amp; Copilot*, and added before it. It opened at **0 of 16**, seven zeros and nine that found other cards, *lock filter power bi* at 15. `tools/screen_draft.py` read the draft before the splice and flagged four: *port already in use*, at 60, and *the user changed their name*, at 59, through *already* and *changed*; *date time group*, recorded as wide by two, through *group*; and *it works the first time and fails after that*, through *fail*. The four words came out of the visible text and a second run flagged none. The first build answered all 16 and put no query over 60, but it moved two the screen does not look for, because neither was near the line, wide or a zero, and each turned on how many cards hold a word rather than on whether the draft holds the query: *blast radius incident graph* went from 11 cards to 56, because *geography* and *Background graphics* hold *graph* and one more topic holding it tipped the search's ratio rule, which then dropped it from the words it keeps; and *azure firewall premium idps* went from 1 to 10, because *Premium Per User* made *premium* common enough for the search to answer with *idps* alone. A location field *such as a city*, a tenant's *region*, a report *set to print backgrounds* and *PPU*, the abbreviation the site already used six times, put both back, at 11 and at 1. Fifty-six older queries found the topic as one more card and kept their answers, and four narrowed and kept theirs: *onelake shortcuts* and *onelake integration for semantic models* from 10 cards to 7, because the topic's *OneLake* made the word alone an answer of eleven cards and the search answers with one word alone only while it finds ten cards or fewer; and *image builder managed identity* from 10 to 3 and *visual query builder* from 10 to 4, the same way, through *Report Builder*. Before it came the hundred-and-seventy-ninth wave's, 16 queries for PL-300's second gap, answered by a new `cloud` topic, *Date Tables &amp; Time Intelligence in Power BI — Mark as Date Table, Auto Date/Time, Calendar-Based Time Intelligence, Semi-Additive Measures, Quick Measures, Statistical Functions &amp; Column Properties*, and added before it. It opened at **0 of 16**, five zeros and eleven that found other cards, *week to date* at 77. The order held this time, and the screen was a script rather than a reading: given the census taken before the splice and the draft, it flags every query at or near the line, every wide one and every recorded zero whose content words are all in the draft. It is now `tools/screen_draft.py`, which reads the search's own matching rules out of `script.js`, where the first version had restated them looser, and on this draft the two flag the same. Beside the topic's own *week to date* it flagged three: *date time group*, through *Groups* in the name of the relationships topic, which a cross-reference had put in a card; *port already in use*, at 60, through *already*, with *port* found as *ports*, the plural the search also tries, inside *reports*; and *nobody owns this service*, through *nobody* and *own*. The cross-reference became prose and a related link, the two words were rewritten, and a second run flagged only *week to date*. The first build answered all 16, moved no query over 60, made no recorded verdict stale and left all twelve wide queries where they were. Forty older queries found the topic as one more card and kept their answers. Three narrowed and kept theirs, through one word: *dataflow* had been in ten topics as the relaxation stage counts them, the most a single kept word may answer with, so *copy activity vs dataflow*, *dataflow refresh history* and *dataflow exactly once* each answered with the same ten, labeled *these contain “dataflow”*. The topic's one *dataflow*, named as a home for a shared date table, made it eleven, and each now keeps a second word, *activity*, *refresh* and *exactly*, for 5, 6 and 6 cards. Before it came the hundred-and-seventy-eighth wave's, 16 queries for PL-300's first gap, answered by a new `cloud` topic, *Power Query in Power BI Desktop — Privacy Levels, Credentials, Parameters, Profiling, Errors, Data Types, Unpivoting, JSON, Reference Queries, Merges &amp; Appends*, and added before it. It opened at **0 of 16**, five zeros and eleven that found other cards, *reference vs duplicate query* at 25. The order slipped this time: the draft was written while the path wave's gates ran, before the queries existed, and it was not screened against the queries at or near the line before the splice, so the first build's census did that work. It answered 15: *disable load staging query* found nothing, because the card said *disabling* and the search does not stem, and quoting the heading Microsoft's data reduction guidance gives the advice, *Disable Power Query query load*, answered it. No query crossed 60. One recorded verdict went stale: *date time group*, recorded as wide by one at 61, went to 62, because the topic has a Date/Time type and a Group by command, and its note now says wide by two. Sixty-eight older queries found the topic as one more card and kept their answers, and one narrowed and kept its: *fabric mirroring* from 7 cards to 5, because the topic's link to the Data Factory topic made it a fifth topic holding both words, and the search now answers with both rather than with *mirroring* alone, which had brought in RAID's. The same build put the search suite's ceiling for *how do i find a file* one over, 170 topics against 169, and raising it found the page's widening cap fixed at 184, a share of 1,534 topics rather than of the site: the cap now tracks the corpus, 203 today, and not one census answer moved. Before it came the hundred-and-seventy-sixth wave's, 16 queries for DP-600's fifth gap, answered by a new `cloud` topic, *Views, Stored Procedures &amp; Functions in a Fabric Warehouse — the SQL and Visual Query Editors &amp; OneLake Integration for Eventhouses and Semantic Models*, and added before it. It opened at **0 of 16**, six zeros and ten that found other cards, *save as view* at 20. The drafts were screened before the splice against every query at or near the line and every kind 3 zero a new topic has reached by chance, and this time the word kept out was *date*, not *group*: the cards cannot avoid *GROUP BY*, and the link to the warehouse topic carries *Time Travel* in its name, so *date time group*, recorded as wide by one at 61, needed only *date* to grow. With it went *changed*, *log* and *logs*, *already*, *says*, *gone* and *audit*. The first build answered 15: *visual query builder* found only other cards, because the topic never said *builder*, and naming the term Microsoft's tutorial uses answered it. No query crossed 60 and no recorded verdict went stale. A hundred and twelve older queries found the topic as one more card and kept their answers, and two wide ones grew by one, *which of these two alerts do i work first* to 144 and *it works the first time and fails after that* to 88. Five moved further and kept theirs: *stored access policy* narrowed from 48 cards to 31, because the topic's many *stored* kept *access* among the terms; *metadata mirroring* widened from 1 to 7, because the topic holds both words, so the word stage found two cards where it had found one and relaxation then dropped *metadata*, bringing in every topic with *mirroring*, RAID's among them; *materialized view kql* narrowed from 4 to 2, its terms now *materialized* and *kql*; and *calculation groups* from 5 to 2 and *shared semantic model* from 12 to 2, each phrase now in a second topic, the second through the name of a linked topic. Before it came the hundred-and-seventy-fifth wave's, 16 queries for DP-600's fourth gap, answered by a new `cloud` topic, *Power BI Development Lifecycle — Desktop Projects, TMDL, PBIR, the XMLA Endpoint, Templates, Data Source Files, Shared Semantic Models &amp; Impact Analysis*, and added before it. It opened at **0 of 16**, eight zeros and eight that found other cards, among them *build permission* at 59: its phrase was in one topic, so the search widened to the two words. The drafts were screened before the splice against every query at or near the line and every kind 3 zero a new topic has reached by chance: no *group*, no *log* or *logs*, no *already*, no *says* or *gone*, and no *audit*. The first build answered all 16, moved no query over 60 and made no recorded verdict stale, and *build permission* narrowed to 2, its phrase now in two topics. Sixty-four older queries found the topic as one more card and kept their answers. Three narrowed and kept theirs: *private endpoint feed workspace* from 4 cards to 1, because the topic's *feed* made the query's rarest word commoner and *private* is no longer four times as common, so it stays; *offset index window dax* from 5 to 1 the same way, with *DAX* in one more topic, so *offset* stays; and *pivot table* from 12 to 2, because the topic's *PivotTables* put the phrase in a second topic and the search widens past a phrase only when it finds one. *Nobody owns this service*, wide and inherent, went from 158 to 159. Before it came the hundred-and-seventy-fourth wave's, 16 queries for DP-600's third gap, answered by a new `cloud` topic, *Optimizing a Semantic Model — Performance Analyzer, DAX Query View, Incremental Refresh, Direct Lake's Cold and Warm States &amp; Lighter Report Pages*, and added before it. It opened at **0 of 16**, six zeros and ten that found other cards, after one query was rewritten before the topic existed: *detect data changes* returned 90 cards, its three words being ordinary ones, and *incremental refresh detect data changes* returned none. The first build answered all 16 and moved no query over 60, because the drafts were screened before the splice for every word the queries at or near the line need: no *group* anywhere, since *date* and *time* are on every card and *date time group* sits at 61, so the visible text speaks of Parquet data and segments, and the term *row group* survives only in the anchors; no *log* or *logs*; and no *already*, and no word with *ports* inside it. It did make one recorded verdict stale. *The user says the file is gone*, kept at zero because no topic held all four words, found the new topic at 34 through *says* in a card title, *user*, *file* and one *gone* in a sentence about dropped segments; *gone* became *removed* and the query went back to zero. *Audit standard 180 days* found it as a third card through an *audit column* and the 180 milliseconds of Microsoft's five-visual example, and Microsoft's other name for the column, a *last-update column*, took it back to 2. Sixty-four older queries found the topic as one more card and kept their answers. Three widened further and kept theirs: *copilot ai providers subprocessor* from 1 card to 5, *who can use copilot cowork* from 3 to 5 and *materialized view kql* from 1 to 4, because the topic's *Copilot* and *KQL* made each of those words four times as common as the query's rarest, so the search now drops it. Four narrowed: *hybrid table* from 26 to 2, *field parameters* from 21 to 2 and *capacity metrics app* from 5 to 2, because each phrase is now in two topics and the search widens past a phrase only when it finds one; and *cross database query fabric* from 14 to 11, because the topic's many *query* made the search keep *database* in its place. *It works the first time and fails after that*, wide and inherent, went from 86 to 87. Before it came the hundred-and-seventy-third wave's, 16 queries for the other half of DP-600's second gap, answered by a new `cloud` topic, *Semantic Model Relationships — Cardinality, Cross-Filter Direction, Inactive Paths, Bridge Tables, Calculation Groups, Dynamic Format Strings &amp; Field Parameters*, and added before it. It opened at **0 of 16**, five zeros and eleven that found other cards, and the first build answered all 16 and moved no query over 60, because the drafts were read against the three queries that sat at or over the line before they were spliced: no *time* anywhere in a topic that says *date* and *group* throughout, which would have taken *date time group* from 61 to 62; no *logs*; and no *already*, and no word with *ports* inside it. Twenty-eight older queries found the topic as one more card and kept their answers, and four moved further. *Setting up a new laptop* widened from 13 cards to 34 and kept its answer: the topic's *New measure* and *New parameter* made *new* four times as common as *laptop*, so the search now drops it. *Secured virtual hub firewall manager* narrowed from 8 to 2, because a calculation item that refers to a *secured* object made *secured* commoner and *hub* is no longer four times as common, so it stays; *DAX user-defined functions* narrowed from 3 to 2 the same way, with *DAX* in one more topic, so *user-defined* stays. *Limited relationship* narrowed from 5 to 2, because the phrase is now in two topics and the search widens past a phrase only when it finds one. Before it came the hundred-and-seventy-second wave's, 16 queries for DP-600's second gap, answered by a new `cloud` topic, *DAX — Row and Filter Context, CALCULATE, Variables, Iterators, Window Functions &amp; Information Functions*, and added before it. It opened at **0 of 16**, ten zeros and six that found other cards, and the first build answered 16 and pushed two of the three queries at 60 over the line. *Port already in use* reached the topic only through the plural its matcher also tries, `ports`, inside *exports* and inside two *report's* whose apostrophes the search folds away; three rewordings that read the same took it back to 60. *Date time group* reached it through a table named Date, a run time and a table grouped by color, each word doing its ordinary job, and is recorded as wide by one and inherent, with the military card that spells the format out inside the set. Twenty-two older queries each found the topic as one more card and kept their answers; *semantic model refresh failed* narrowed from 4 cards to 1, the one it wants, because *semantic* and *refresh* are each in one more topic now and *failed* is no longer four times as common as the rarer of them, so the search stopped dropping it; *how long to keep logs* at 60 and *check disk space* at 47 held. Before it came the hundred-and-seventy-first wave's, 15 queries for DP-600's first gap, answered by a new `cloud` topic, *Semantic Model Storage Modes — Import, DirectQuery, Dual, Direct Lake, Composite Models &amp; the Large Model Format*, and added before it. It opened at **0 of 15**, five zeros and ten that found other cards, and the first build answered 15 and made one recorded verdict stale: *the same query is fast sometimes and slow other times*, kept at zero as kind 3 because no topic held all its words, found the new topic, which did, with *sometimes* only in the DirectQuery card's sentence on why security can decide for DirectQuery. The sentence reads the same without the word, and the second build answered 15 of 15 with the verdict true again. Sixty-one older queries each found the topic as one more card and kept their answers; *onelake security* narrowed from 7 cards to 2, now that a second topic says the phrase, and *optimize and vacuum* from 10 to 4 and *materialized view kql* from 3 to 1, each on a word one more topic now holds; the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-ninth wave's, 12 queries for DP-700's streaming-engine choice, answered by a new card, *Choosing an engine*, in *Real-Time Intelligence — Eventstreams, Eventhouses, Retention and Caching, Update Policies, Windowing &amp; Activator*, and added before it. It opened at **5 of 12**: five found the topic through words its other cards hold, six were zeros and one found other cards. The first build answered 10. *Medallion architecture* stayed at zero because the card said *medallion design*, and *exactly-once delta sink* because the card wrote *exactly once* without the hyphen, which the search drops inside a word on both sides, so the query looked for *exactlyonce*. The card says *medallion architecture* and *exactly-once* now, and the second build answered 12 of 12. Nineteen older queries each found the topic as one more card and kept their answers, among them *foreach activity*, *structured streaming checkpoint* and *trigger interval streaming*; *which of these two alerts do i work first*, wide by record, went from 142 to 143, and the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-eighth wave's, 16 queries for DP-700's last gap, answered by a new `cloud` topic, *Monitoring Fabric — the Monitor Hub, Workspace Monitoring, Capacity Metrics, Refresh Failures, Alerts &amp; Errors by Item*, and added before it. It opened at **0 of 16**, seven zeros and nine that found other cards, and the first build answered 15 and widened *open mirroring* from 1 card to 6: the topic said *open* and named *mirroring* in a cross-reference, so a query whose phrase found one card found both its words in a second and relaxed. *Scheduled refresh disabled* stayed off the topic, which wrote that Power BI *deactivates* a schedule. The topic says *disables* now and has no *open*, and the second build answered 16 of 16 with *open mirroring* back at 1. Four older queries narrowed and kept their answers: *query insights* from 15 cards to 2 and *real-time hub* from 6 to 2, now that a second topic says each phrase, and *email sending limit exceeded* from 10 to 2 and *advanced hunting kql* from 4 to 3, each on a word one more topic now holds; the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-seventh wave's, 14 queries for DP-700's sixth gap, answered by a new `cloud` topic, *Real-Time Intelligence — Eventstreams, Eventhouses, Retention and Caching, Update Policies, Windowing &amp; Activator*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and the first build answered 14 of 14 but widened *setting up a new laptop* from 13 cards to 34: *new* stood at 471 topics, one below four times *laptop*'s 118, and a table cell's *new rows* tipped it. The cell says *arriving rows* now, the query is back at 13, and it joins the queries that sit one topic below the ratio. Six older queries narrowed and kept their answers, four on *lakehouse* and two on *kafka*, each a word one more topic now holds; the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-sixth wave's, 14 queries for DP-700's fifth gap, answered by a new `cloud` topic, *Fabric Data Warehouse — Loading, Object-, Column- and Row-Level Security, Masking, Statistics, Query Insights &amp; Time Travel*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and the first build answered 13: *direct lake fallback* stayed at zero because the card said Power BI *falls back* without the noun. The word went in and the second build answered 14 of 14, with the three queries at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* at 11 and 16. Three older queries narrowed and kept their answers: *item permissions* from 26 cards to 2, now that a second topic says the phrase, *compute optimizer* from 10 to 2, and *replace a file server with azure files* from 22 to 13. Before it came the hundred-and-sixty-fifth wave's, 14 queries for DP-700's fourth gap, answered by a new `cloud` topic, *Fabric Lakehouses &amp; Spark — Tables and Files, Notebooks, Delta Maintenance, V-Order, Structured Streaming &amp; Spark Performance*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and closed at 14 of 14 on the first build with no older query moved by more than one card: the three queries at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* at 11 and 16. Microsoft's pages carried two of the words those queries turn on, *disk-level* and the *loop* in read-eval-print loop, and neither reached the cards. Before it came the hundred-and-sixty-fourth wave's, 14 queries for DP-700's third gap, answered by a new `cloud` topic, *Data Factory in Fabric — Pipelines, Activities, Parameters, Triggers, Dataflow Gen2, Copy Job &amp; Mirroring*, and added before it. It opened at **0 of 14**, seven zeros and seven that found other cards, and the first build answered 13 and pushed *date time group* to 61: the card wrote *datetime*, which is that query's first two words joined, the very alternate the matcher builds for a reader who types them run together, and the topic already said *groups*. *Pipeline failure notification* missed because the card said failed runs send email without Microsoft's name for it. The card now says *timestamp* and *failure notifications*, and the second build answered 14 of 14 with *date time group* back at 60. Three older queries moved without losing an answer: *event hubs kafka* narrowed from 8 cards to 1 and *variable library* from 17 to 2, and *no experience but i want the job* widened from 9 to 16, because *job* stood at 371 topics, one below four times *experience*'s 93, and a topic about the copy job cannot avoid the word. Before it came the hundred-and-sixty-third wave's, 14 queries for DP-700's second gap, answered by a new `cloud` topic, *Fabric Lifecycle Management — Git Integration, Deployment Pipelines, Deployment Rules &amp; Database Projects*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and closed at 14 of 14 on the first build, with the three queries at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* still at 11 and 16; *deployment rules* went from 59 cards to one, the topic's own phrase. Two older queries narrowed and kept their answers, the relaxation stage's ratio working the other way from the hundred-and-sixtieth wave: one more topic containing *studio*, 12 now, put *real-time*'s 44 under four times the rarest word, so *copilot studio real-time protection* stopped dropping it and went from 5 cards to 2, and one more containing *syncing*, 6 now, stopped *onedrive is not syncing* relaxing to *syncing* alone, 5 cards to 2. Before it came the hundred-and-sixty-second wave's, 14 queries for DP-700's first gap, answered by a new `cloud` topic, *Fabric Workspaces &amp; Capacities — Capacity Units, Throttling, Workspace Roles, Item Permissions, Domains, Endorsement &amp; Spark Settings*, and added before it. It opened at **0 of 14**, eight zeros and six that found other cards, and closed at 14 of 14 on the first build, with *port already in use*, *date time group* and *how long to keep logs* at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* still at 11 and 16. The draft was read first for the words those queries turn on, *graph* inside *geographic* among them, and the topic's name lost *SKUs* before it went in, so the annotator's expansion would land in the text rather than the title; the queries' wanted slug was corrected once to match. Before it came the hundred-and-sixtieth wave's, 12 queries for AI-103's last gap, answered by a new `cloud` topic, *Image &amp; Video Generation in Foundry — GPT-Image Models, Editing and Inpainting, Sora 2, Content Filters and Content Credentials*, and added before it. It opened at **0 of 12**, six zeros and six that found other cards, and the first build answered all 12 but widened two older queries without adding a match to either: *blast radius incident graph* went from 11 cards to 56 and *the log says success and the data is wrong* from 16 to 49. The topic was one more containing *graph*, inside *cryptographically*, which took that word to 228 topics, exactly four times *blast*'s 57, and one more containing *says*, which took it to 472, exactly four times *success*'s 118; at that ratio the relaxation stage drops the commoner word. The topic now says *digitally signed* and puts its three *says* sentences another way, and the second build closed at 12 of 12 with both queries back at 11 and 16, *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47. Both sit one topic below the ratio now, at 227 and 471, so the next topic to contain *graph* or *says* widens them again. Before it came the hundred-and-fifty-ninth wave's, 14 queries for AI-103's sixth gap, answered by a new `cloud` topic, *Azure Speech &amp; Translator — Real-Time, Fast and Batch Transcription, Custom Speech, Neural Voices and SSML, Speech Translation, Voice Live*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and the first build answered 13: *multichannel transcription* stayed at zero because the card described two channels transcribed apart without Microsoft's word for it. The word went in and the second build closed at 14 of 14, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-eighth wave's, 14 queries for AI-103's fifth gap, answered by a new `cloud` topic, *Foundry Evaluations, Tracing &amp; Red Teaming — Evaluators, Continuous Evaluation, the Monitoring Dashboard and Content Safety*, and added before it. It opened at **0 of 14**, five zeros and nine that found other cards, and the first build left two misses. *Evaluate rag responses* stayed at zero because the topic said evaluation and evaluators but never *evaluate*. *Foundry user role*, answered by the *Microsoft Foundry* topic since the hundred-and-fifty-fourth wave, found only the new topic, because its card named the role as the phrase *the Foundry User role*, and a phrase match ends the search before the word-by-word stage that had found the right card. The phrase was reworded to *the role of Foundry User*, a sentence on evaluating RAG responses went in, and the second build closed at 14 of 14, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-seventh wave's, 14 queries for AI-103's fourth gap, answered by a new `cloud` topic, *Content Understanding &amp; Document Intelligence — Analyzers, Fields, Confidence and Grounding, Prebuilt and Custom Models*, and added before it. It opened at **0 of 14**, seven zeros and seven that found other cards, and closed at 14 of 14 on the first build, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47; the topic leaves out the same words as the last, and *group* besides, since a field type of that name would have given it all three words of *date time group*. Before it came the hundred-and-fifty-sixth wave's, 14 queries for AI-103's third gap, answered by a new `cloud` topic, *Foundry IQ (Azure AI Search) — Classic Search and Agentic Retrieval, Indexers and Skillsets, Hybrid and Semantic Ranking, Keys &amp; Roles*, and added before it. It opened at **0 of 14**, nine zeros and five that found other cards, and closed at 14 of 14 on the first build, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47: the topic leaves out *already*, *keep* and every word with *dates* inside it, a word that each of those three queries needs. Before it came the hundred-and-fifty-fifth wave's, 13 queries for AI-103's second gap, answered by a new `cloud` topic, *Foundry Agent Service — Prompt, Voice and Hosted Agents, Conversations, Toolboxes, Memory &amp; Agent Identity*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, which also pushed an answered query over the ceiling: *date time group* read 61, because the matcher offers *dates* as the plural of *date*, and at five letters it matches inside a longer word — here *consolidates*, in a sentence on how the memory service merges what it extracts. The verb was replaced and the query returned to 60, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-fourth wave's, 13 queries for AI-103's first gap, answered by a new `cloud` topic, *Microsoft Foundry — the Foundry Resource and Projects, Model Deployments, Quotas &amp; Keyless Access*, and added before it. It opened at **0 of 13**, two zeros and eleven that found other cards, and closed at 13 of 13 on the first build, which also woke a recorded zero: *the user says the file is gone* read 34, because a verdict said Foundry's names had *come and gone*, and one more *gone* on the site was enough to change how the query relaxed. The verdict was reworded and the zero returned, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-second wave's, 6 queries for MS-721's last gap, the network readiness tools, answered by a new card in *Teams Call Quality* and added before it. It opened at **0 of 6**, one zero and five that found other cards, after a seventh, *teams bandwidth requirements*, was dropped for being answered before the card existed, and closed at 6 of 6 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-first wave's, 13 queries for MS-721's Teams Rooms and devices gap, answered by a new `m365` topic, *Teams Rooms &amp; Devices — Rooms Basic and Pro, Room Resource Accounts, Pro Management, Third-Party Join &amp; SIP Gateway*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fiftieth wave's, 13 queries for MS-721's calling features gap, answered by a new `m365` topic, *Teams Phone Calling Features — Dial Plans, Call Park, Caller ID, Voicemail, Delegation &amp; Shared Calling*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-ninth wave's, 13 queries for MS-721's Direct Routing gap, answered by a new `m365` topic, *Teams Direct Routing — Pairing the SBC, Voice Routes, Translation Rules, Location-Based Routing &amp; Media Bypass*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, with *port already in use* at 60 and *check disk space* at 47, though the topic says *port* and *ports* throughout and never *already*. Before it came the hundred-and-forty-eighth wave's, 12 queries for MS-721's dynamic emergency calling gap, answered by a new `m365` topic, *Teams Emergency Calling — Emergency Addresses, Dynamic Locations, Emergency Policies &amp; Remote Workers*, and added before it. It opened at **0 of 12**, seven zeros and five that found other cards, and closed at 12 of 12 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-seventh wave's, 11 queries for MS-721's voice applications gap, answered by a new `m365` topic, *Teams Voice Applications — Auto Attendants, Call Queues, Resource Accounts &amp; Teams Phone Agent*, and added before it. It opened at **0 of 11**, four zeros and seven that found other cards, and closed at 11 of 11 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-sixth wave's, 11 queries for MS-721's meetings and events gap, answered by a new `m365` topic, *Teams Meetings &amp; Events — Webinars, Town Halls, eCDN, Teams Premium &amp; Audio Conferencing*, and added before it. It opened at **0 of 11**, eight zeros and three that found other cards, and closed at 11 of 11 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-fourth wave's, 8 queries for DP-300's platform edges, answered by three cards, SQL Server enabled by Azure Arc in *Azure Arc*, SQL database in Fabric in *Azure Data Integration &amp; Analytics* and BACPAC and DACPAC in *Azure Migration*, and added before them. It opened at **0 of 8**, six zeros and two that found other cards, and closed at 8 of 8 on the first build, but *port already in use* rose to 61 and read WIDE: the BACPAC card said what Azure SQL Database *supports*, and the search matches the plural *ports* anywhere inside a word, so the migration topic, which already held *already* and *use*, now matched all three. The card says *the surface area of Azure SQL Database*, Microsoft's own phrase, and the query returns its 60 again. Before it came the hundred-and-forty-third wave's, 12 queries for DP-300's HA/DR gap, answered by a new `cloud` topic, *SQL Server HA/DR on Azure — Always On Availability Groups, Failover Cluster Instances, Log Shipping &amp; the Managed Instance Link*, and added before it. It opened at **0 of 12**, two zeros and ten that found other cards, after *managed instance link*, which an earlier wave's census already asks of the migration topic, became *managed instance link failback*, and closed at 12 of 12 on the first build. *check disk space* moved from 46 cards to 47, the new topic naming Azure shared disks and Storage Spaces Direct, and still finds its card. Before it came the hundred-and-forty-second wave's, 10 queries for DP-300's automation gap, answered by a new `data` topic, *SQL Server Agent &amp; Elastic Jobs — Jobs, Schedules, Alerts, Operators, Proxies &amp; Database Mail*, and added before it. It opened at **0 of 10**, three zeros and seven that found other cards, and closed at 10 of 10 after one prose fix: *sql agent job* kept returning only *Azure Databases*, the one card holding the words as a phrase, because the search keeps a lone phrase hit whose slug carries a word of the query, and *sql* is in that slug. The topic now calls Managed Instance's jobs *SQL Agent jobs*, Microsoft's own name for them, and the query returns both cards. Before it came the hundred-and-forty-first wave's, 18 queries for DP-300's monitoring and maintenance gap, answered by two new `data` topics, *SQL Server Monitoring — Extended Events, Intelligent Insights &amp; the Retiring Database Watcher* and *SQL Server Maintenance — Indexes, Statistics, DBCC CHECKDB, Resource Governor, Compression &amp; Partitioning*, and added before them. It opened at **0 of 18**, seven zeros and eleven that found other cards, and closed at 18 of 18 on the first build, with the two older queries the last waves broke and restored unmoved: *port already in use* at 60 and *check disk space* at 46. Before it came the hundred-and-fortieth wave's, 10 queries for DP-300's query performance gap, answered by a new `data` topic, *SQL Server Query Performance — Query Store, DMVs, Execution Plans, Blocking &amp; Automatic Tuning*, and added before it. It opened at **0 of 10**, three zeros and seven that found other cards, after *query store*, which returned 92 cards before any topic existed, became *query store sql server*, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-ninth wave's, 10 queries for DP-300's security gap, answered by a new `cloud` topic, *Securing Azure SQL — Entra Authentication, TDE, Always Encrypted, Dynamic Data Masking &amp; Ledger*, and added before it. It opened at **0 of 10**, four zeros and six that found other cards, and closed at 10 of 10 on the first build, though an older query, *check disk space*, fell to a miss on that build: one more topic holding *disk* changed which word the search's relaxation keeps. The topic says *storage* and *data file* instead, and the query returns its 46 cards again. Before it came the hundred-and-thirty-seventh wave's, 10 queries for SC-100's last three gaps, answered by cards in three topics that own them: *External Collaboration*, *Microsoft Defender for Cloud* and *Azure Security*, and added before them. It opened at **0 of 10**, three zeros and seven that found other cards, and closed at 10 of 10 on the first build, with *port already in use* pushed to 61 by a card's *uses*, which the search stems to *use*, until the card said *puts* instead. Before it came the hundred-and-thirty-sixth wave's, 10 queries for SC-100's Security Service Edge gap, answered by a new `sec` topic, *Microsoft Entra Internet Access — the Identity-Aware Web Gateway, Microsoft Traffic &amp; Universal Tenant Restrictions*, and added before it. It opened at **0 of 10**, four zeros and six that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-fifth wave's, 10 queries for SC-100's OT gap, answered by a new `sec` topic, *Microsoft Defender for IoT — Agentless OT Monitoring, Network Sensors &amp; Analytics Engines*, and by a card on ATT&amp;CK's three matrices in `threat`'s *MITRE ATT&amp;CK Framework*, and added before them. It opened at **1 of 10**, seven zeros and two that found other cards, the one answered a coincidence: *impair* matched *Defense Impairment*. It closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-fourth wave's, 10 queries for SC-100's exposure gap, answered by a new `sec` topic, *Microsoft Security Exposure Management — Attack Paths, Choke Points, Initiatives &amp; Defender EASM*, and added before it. It opened at **0 of 10**, three zeros and seven that found other cards, and closed at 10 of 10 on the first build, after one query that duplicated another batch's word for word was reworded before the topic was written. Before it came the hundred-and-thirty-third wave's, 10 queries for SC-100's privileged access gap, answered by a new `sec` topic, *Privileged Access Strategy — the Enterprise Access Model, Security Levels &amp; Privileged Access Workstations*, and added before it. It opened at **0 of 10**, four zeros and six that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-second wave's, 10 queries for SC-100's frameworks gap, answered by a new `sec` topic, *Microsoft's Security Frameworks — MCRA, the Cloud Security Benchmark &amp; the Security Adoption Framework*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirtieth wave's, 10 queries for AZ-140's image gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Images — VM Image Builder, Custom Image Templates &amp; Azure Compute Gallery*, and added before it. It opened at **0 of 10**, seven zeros and three that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-ninth wave's, 10 queries for AZ-140's client gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Clients — Windows App, Redirection, Multimedia Redirection &amp; Teams*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build, after the draft wrote *VDI* where it had said *virtual desktops*, the word a query asked for. Before it came the hundred-and-twenty-eighth wave's, 10 queries for AZ-140's apps gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Apps — Application Groups, Workspaces, RemoteApp &amp; App Attach*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-seventh wave's, 10 queries for AZ-140's network gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Networking — DS Shortpath, DS Multipath, QoS &amp; Private Link*, and added before it. It opened at **0 of 10**, seven zeros and three that found other cards, and closed at 10 of 10 on the first build; *rdp shortpath* and *rdp multipath*, the exam's names, find the topic beside the new ones. Before it came the hundred-and-twenty-sixth wave's, 10 queries for AZ-140's host pool gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Host Pools — Pooled vs Personal, Load Balancing, Start VM on Connect &amp; Licensing*, and added before it. It opened at **0 of 10**, two zeros and eight that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-fifth wave's, 10 queries for AZ-140's FSLogix gap, answered by a new `endpoint` topic, *FSLogix — Profile Containers, ODFC, Cloud Cache &amp; Application Masking*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-third wave's, 10 queries for AZ-305's migration gap, answered by a new `cloud` topic, *Azure Migration — Cloud Adoption Framework Strategies, Azure Catalyst, Database Migration &amp; Data Box*, and added before it. It opened at **0 of 10**, two zeros and eight that found other cards, and closed at 10 of 10 on the first build; *azure migrate*, the name a reader learned first, finds the topic through *formerly*. Before it came the hundred-and-twenty-second wave's, 9 queries for AZ-305's data integration and analytics gap, answered by a new `cloud` topic, *Azure Data Integration &amp; Analytics — Data Factory, Fabric, Databricks, Synapse &amp; Stream Analytics*, and added before it. It opened at **0 of 9**, seven zeros and two that found other cards, and closed at 9 of 9 on the first build. Before it came the hundred-and-twenty-first wave's, 10 queries for AZ-305's application architecture gaps, answered by a new `cloud` topic, *Azure Application Architecture — Messaging, Events, API Management, Caching &amp; Configuration*, and added before it. It opened at **0 of 10**, seven zeros and three that found other cards, and closed at 10 of 10 on the first build, with *FIFO* and *retirement* written in from the start. Before it came the hundred-and-twentieth wave's, 9 queries for AZ-305's data, key and compute gaps, answered by two cards in *Azure Databases*, one in *Azure Security* and one in *Azure PaaS Compute*, added before them. It opened at **2 of 9**, four zeros and three that found other cards, and closed at 9 of 9 on the first build. Before it came the hundred-and-nineteenth wave's, 9 queries for AZ-305's framework gaps, answered by a card in *Well-Architected &amp; the Architecture Framework* and two in *Landing Zones &amp; Multi-Account Structure*, added before them. It opened at **1 of 9**, five zeros and three that found other cards, and closed at 9 of 9 on the first build. Before it came the hundred-and-seventeenth wave's, 14 queries for AZ-700's last gaps, Azure Firewall and the Web Application Firewall, answered by two new `cloud` topics, *Azure Firewall — SKUs, Rule Processing, Firewall Policy &amp; Forced Tunneling* and *Azure Web Application Firewall — Policies, Detection &amp; Prevention, Rule Sets &amp; Exclusions*, and added before them. It opened at **0 of 14**, four zeros and ten that found other cards, and closed at 14 of 14 on the first build. Before it came the hundred-and-sixteenth wave's, 6 queries for AZ-700's Private Link and service endpoint gaps, answered by a new `cloud` topic, *Azure Private Link &amp; Service Endpoints — Private Endpoints, DNS, Your Own Service &amp; Endpoint Policies*, and added before it. It opened at **0 of 6** and closed at 6 of 6 on the first build, every query in words the topic already used. Before it came the hundred-and-fifteenth wave's, 9 queries for AZ-700's Application Gateway and Front Door gaps, answered by a new `cloud` topic, *Azure Application Gateway &amp; Front Door — Listeners, Routing Rules, Origins &amp; Caching*, and added before it. It opened at **0 of 9**, seven zeros and two that found other cards, and closed at 9 of 9 once the topic used three of the readers' words it had written around: *retirement* twice, where it had said *retired* and *retires*, and *autoscale*, which the search does not find inside *autoscaling*. One verdict's *already* put *port already in use* over the wide line a third time and was reworded. Before it came the hundred-and-fourteenth wave's, 7 queries for AZ-700's Load Balancer gaps, answered by a new `cloud` topic, *Azure Load Balancer — Standard Only, NAT Rules, Outbound SNAT &amp; the Gateway and Global Kinds*, and added before it. It opened at **0 of 7**, four zeros and three that found other cards, and closed at 7 of 7 once the outbound card named *SNAT port exhaustion*, Microsoft's phrase and the reader's, where it had said only that the default allocation runs out. Before it came the hundred-and-thirteenth wave's, 6 queries for AZ-700's Virtual WAN gaps, answered by a new `cloud` topic, *Azure Virtual WAN — Hubs, Scale Units, Route Tables &amp; What Basic Leaves Out*, and added before it. It opened at **0 of 6**, one zero and five that found other cards, and closed at 6 of 6 once the isolation verdict said *VNets*, the reader's word, where the topic had written *virtual networks* throughout. Before it came the hundred-and-twelfth wave's, 9 queries for AZ-700's ExpressRoute gaps, answered by a new `cloud` topic, *Azure ExpressRoute — A Private Circuit, Two Peerings &amp; the Options That Change Its Reach*, and added before it. It opened at **0 of 9**, four zeros and five that found other cards, and closed at 9 of 9 with no query replaced and no word changed for it. Before it came the hundred-and-eleventh wave's, 9 queries for AZ-700's VPN gateway gaps, answered by a new `cloud` topic, *Azure VPN Gateway — Site-to-Site, Point-to-Site &amp; the Settings Both Ends Must Match*, and added before it. It opened at **0 of 9**, one zero and eight that found other cards, and closed at 9 of 9 once the local network gateway sentence said *the on-premises site*: the search folds *point-to-site* into one word, and *site*, at four letters, has to stand alone to match. The topic's first verdict said *already*, which put *port already in use* back over the wide line at 61, as a card had in the wave before; the verdict was reworded. Before it came the hundred-and-tenth wave's, 8 queries for AZ-700's network monitoring gaps, answered by cards in four `cloud` topics, *Azure Troubleshooting Playbook*, *Azure Monitor, Log Analytics &amp; KQL*, *Azure Security* and *Microsoft Defender for Cloud*, and added before them. One first-draft query, *packet capture on an azure vm*, already reached the playbook and was replaced before the cards with *vpn gateway troubleshoot*. It opened at **0 of 8**, two zeros and six that found other cards, and closed at 8 of 8 once the flow logs card said *retirement*, the reader's word. On the way, the explorer card named *Defender for Servers Plan 2* as a phrase, the second card on the site to do so, and the search's strict stage, finding two cards rather than one, stopped widening, so the older query *defender for servers plan 2* lost the hardening topic it wants; the card now says *Defender for Servers, on its Plan 2*, and the query is answered again. Before it came the hundred-and-ninth wave's, 6 queries for AZ-700's addressing and routing gaps, answered by two cards in `cloud`'s *Azure Networking* and added before them. One first-draft query, *azure route server*, already reached that topic, whose text had all three words in other senses, and was replaced before the cards with *nva bgp peering*. It opened at **0 of 6**, one zero and five that found other cards, and closed at 6 of 6. Before it came the hundred-and-seventh wave's, 6 queries for SC-401's last gaps, answered by cards in `m365`'s *Retention Policies vs Retention Labels* and *eDiscovery, Content Search &amp; the Audit Log* and in `sec`'s *The Insider Threat Program* and added before them. One first-draft query, *audit premium*, already reached the eDiscovery topic through its eDiscovery (Premium) and was replaced before the cards with *audit standard 180 days*. It opened at **0 of 6**, two zeros and four that found other cards, and closed at 6 of 6. Before it came the hundred-and-sixth wave's, 5 queries for SC-401's encryption and DLP gaps, answered by a card in `m365`'s *Mail Flow* and one in its *Sensitivity Labels &amp; DLP* and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 once the cards said *email* and *Endpoint DLP*, the words the queries used. Before it came the hundred-and-fifth wave's, the thousandth answer, 5 queries for SC-401's classification and labeling gaps, answered by a card in `m365`'s *Sensitive Information Types &amp; Endpoint DLP* and one in its *Sensitivity Labels &amp; DLP* and added before them. Two first-draft queries, *publish sensitivity labels to users* and *label files on a network share*, already reached the labels topic and were replaced before the cards with *unified labeling client* and *scanner discovery mode*. It opened at **0 of 5**, four zeros and one that found other cards, and closed at 5 of 5. Before it came the hundred-and-third wave's, 6 queries for SC-200's last gaps, answered by a card in `blueteam`'s *Threat Hunting — Assume Breach, Go Looking* and one in `m365`'s *eDiscovery, Content Search &amp; the Audit Log* and added before them. It opened at **0 of 6**, two zeros and four that found other cards, and closed at 6 of 6 once the Graph card asked, in the reader's words, which app called the Graph API. Before it came the hundred-and-second wave's, 6 queries for SC-200's Sentinel gaps, answered by two cards in `cloud`'s *Microsoft Sentinel* and added before them. It opened at **0 of 6**, two zeros and four that found other cards, and closed at 6 of 6 with no query replaced. Before it came the hundred-and-first wave's, 4 queries for SC-200's Windows Event Forwarding, answered by a card in `blueteam`'s *Windows Event Logs — The IDs That Matter* and added before it. Two first-draft queries, *windows event forwarding* and *windows event collector*, already reached that topic, whose existing card says to forward logs to a collector, and were replaced before the card with *wef subscription* and *read existing events*. It opened at **0 of 4**, three zeros and one that found other cards, and closed at 4 of 4. Before it came the hundredth wave's, past a thousand queries, 5 queries for SC-200's Defender for Endpoint gaps, answered by two cards in `endpoint`'s *Defender for Endpoint &amp; Intune* and added before them. It opened at **0 of 5**, one zero and four that found other cards, after a first-draft query, *live response*, was replaced before the cards: its two words already met in 60 topics, and the card would have made it 61, wide. Its replacement, *live response session*, is the button's own name. Before it came the ninety-ninth wave's, 6 queries for SC-200's Defender XDR gaps, answered by three cards in `m365`'s *Defender XDR Incidents &amp; Advanced Hunting* and added before them. It opened at **0 of 6**, three zeros and three that found other cards, and closed at 6 of 6 once two cards used the words Microsoft and the reader share: *case management*, which the cases card had not said, and *natural language*, where it had said plain language. Before it came the ninety-seventh wave's, 5 queries for SC-300's last gap, answered by a card in `m365`'s *Secure Score &amp; the Tenant Baseline* and one in `cloud`'s *Entra ID — Sign-In &amp; Conditional Access Troubleshooting* and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 once the provisioning card said in the reader's words that a user was not provisioned. Before it came the ninety-sixth wave's, 5 queries for SC-300's attribute and governance gaps, answered by a card in `cloud`'s *Azure Hierarchy, RBAC Scopes &amp; Policy* and one in `m365`'s *Entra ID Governance* and added before them. It opened at **0 of 5**, all five finding other cards, and closed at 5 of 5 with no query replaced. Before it came the ninety-fifth wave's, 5 queries for SC-300's authentication gaps and Application Proxy, answered by two cards in `sec`, one in *Multi-Factor Authentication* and one in *ZTNA*, and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 with no query replaced and no word changed. `application proxy` finds its card among 38, because 37 other topics hold both words, as the baseline showed; the census lists hits in domain order, not by rank. Before it came the ninety-fourth wave's, 5 queries for SC-300's role and tenant gaps, answered by two cards in `m365`, one in *Admin Roles &amp; Least Privilege* and one in *External Collaboration*, and added before them. It opened at **0 of 5**, one zero and four that found other cards, after a first-draft query for administrative units, which an existing topic already answers, was replaced, and closed at 5 of 5 once the cross-tenant card said in plain words that it keeps users in sync between tenants; that query finds its card among 13. Before it came the ninety-second wave's, 5 queries for AZ-104's Azure DNS and Advisor, answered by a card in `cloud`'s *Azure Networking* and one in its *Cloud Cost Control* and added before them. It opened at **0 of 5**, three zeros and two that found other cards, after one first-draft query that already matched was replaced, and closed at 5 of 5. Before it came the ninety-first wave's, 5 queries for AZ-104's Azure Monitor alerting, answered by a card in `cloud`'s *Azure Monitor, Log Analytics &amp; KQL* and added before it. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5 once the card used Microsoft's names for its alert types and its heading for maintenance windows. Before it came the ninetieth wave's, 5 queries for AZ-104's storage access and tools, answered by two cards in `cloud`'s *Azure Compute &amp; Storage* and one in `infra`'s *File Services* and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-ninth wave's, 5 queries for AZ-104's blob and file data protection, answered by a card in `cloud`'s *Azure Compute &amp; Storage* and one in `infra`'s *File Services* and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-eighth wave's, 5 queries for AZ-104's backup and recovery, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-sixth wave's, 3 queries for MD-102's device query, answered by a card in `endpoint`'s *Microsoft Intune* and added before it. It opened at **0 of 3**, one zero and two that found other cards, and closed at 3 of 3 once the card's verdict used Microsoft's own words for the checks it replaces. Before it came the eighty-fifth wave's, 5 queries for SC-500's data controls, answered by a card in `cloud`'s *Azure Databases* and one in its *Azure Compute &amp; Storage* and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-fourth wave's, 5 queries for SC-500's VM security, answered by a card in `cloud`'s *Azure Compute &amp; Storage* and one in its *Azure Arc* and added before them. It opened at **0 of 5**, three zeros and two that found other cards, and closed at 5 of 5. Before it came the eighty-third wave's, 5 queries for SC-500's network services, answered by a card in `cloud`'s *Azure Networking* and one in `sec`'s *ZTNA* and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5. Before it came the eighty-second wave's, 5 queries for SC-500's AI workloads in Azure, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, three zeros and two that found other cards, and closed at 5 of 5. Before it came the eighty-first wave's, 5 queries for SC-500's Microsoft Sentinel items, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, four zeros and one that found other cards, and closed at 5 of 5. Before it came the eightieth wave's, 5 queries for SC-500's Defender for Cloud plans, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5. Before it came the seventy-seventh wave's, 3 queries for MD-102's specialty devices, answered by a card in `endpoint`'s shared and kiosk devices topic and added before it. It opened at **0 of 3**, all three zeros, and closed at 3 of 3 after one wording fix: the card said *LifeGuard Over-the-Air* and the reader typed `ota`. Before it came the seventy-sixth wave's, 3 queries for MD-102's enrollment time grouping and Samsung Knox Mobile Enrollment, answered by cards in two `endpoint` topics and added before them. It opened at **0 of 3**, all three zeros, and closed at 3 of 3. Before it came the seventy-fifth wave's, 3 queries for MD-102's custom compliance, BitLocker key rotation and troubleshooting pane, answered by cards in three `endpoint` topics and added before them. It opened at **0 of 3**, two zeros and one that found other cards, and closed at 3 of 3. Before it came the seventy-third wave's, 4 queries for AZ-802's AD delegation and DNS policies, answered by cards in two existing topics and added before them. It opened at **1 of 4**, `ad delegation service administrators` already answered, two zeros and one that found other cards, and closed at 4 of 4. Before it came the seventy-second wave's, 4 queries for the Hyper-V VM's own configuration, answered by a card in the Hyper-V topic and added before it. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4. Before it came the seventy-first wave's, 3 queries for PowerShell remoting's second hop, answered by a card in the JEA topic and added before it. It opened at **0 of 3**, two zeros and one that found another card, and closed at 3 of 3; the card's own words also took `protected users group` from the sixty-sixth wave's topic, until that topic said *the Protected Users group* itself. Before it came the seventieth wave's, 4 queries for AZ-802's SMB Direct, Storage QoS and connection security rules, answered by cards in three existing topics and added before them. It opened at **1 of 4**, `smb direct rdma` already answered by the SMB topic's version table, one zero and two that found other cards, and closed at 4 of 4. Before it came the sixty-ninth wave's, 4 queries for the Hyper-V items AZ-802 lists and the sixty-fourth wave left, answered by a card in the Hyper-V topic and added before it. It opened at **0 of 4**, three zeros and one that found other cards, and closed at 4 of 4. Before it came the sixty-eighth wave's, 3 queries for AZ-802's access to Azure VMs, answered by a card in `cloud`'s Azure networking topic and added before it. It opened at **0 of 3**, two zeros and one that found another card, and closed at 3 of 3. Before it came the sixty-seventh wave's, 6 queries for AZ-802's monitoring tools and SmartScreen, answered by a new topic and a card and added before them. It opened at **0 of 6**, four zeros and two that found other cards, and closed at 6 of 6 with no wording fix. Before it came the sixty-sixth wave's, 4 queries for AZ-802's Windows Server security, answered by a new topic and added before it. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4 after one wording fix: the topic said *Local Security Authority* and *isolated*, and the reader typed `lsa` and `isolation`. Before it came the sixty-fifth wave's, 3 queries for AZ-802's Windows Server storage, answered by cards in two existing topics and added before them. It opened at **0 of 3**, all three finding other cards, and closed at 3 of 3. Before it came the sixty-fourth wave's, 4 queries for AZ-802's Hyper-V features, answered by a card in the Hyper-V topic and added before it. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4, `powershell direct` among twenty-seven. Before it came the sixty-third wave's, 3 queries for AZ-802's Azure Files and Azure File Sync, answered by a card in *File Services* and added before it. It opened at **0 of 3**, one zero and two that found other cards, and closed at 3 of 3, each among two to thirteen. Before it came the sixty-second wave's, 4 queries for AZ-802's read-only domain controllers and domain controllers in Azure, added before the topic. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4 after one wording fix: the card described administrator role separation without using Microsoft's name for it. Before it came the sixtieth wave's, 3 queries for AB-650's last gaps, answered by cards in three existing topics and added before them. It opened at **0 of 3**, one zero and two that found other cards, and closed at 3 of 3 with no wording fix. Before it came the fifty-ninth wave's, 5 queries for AB-650's data readiness and Purview for AI, answered by cards in two existing topics and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5 with no wording fix. Before it came the fifty-eighth wave's, 6 queries for AB-650's monitoring of AI services and for Microsoft 365 E7, added to *a service desk engineer* before the topic. It opened at **0 of 6**, three zeros and three that found other cards, and closed at 6 of 6 after one wording fix: Microsoft's page says Targeted release *will be retired*, and the card had said *retires*, which does not contain the reader's *retired*. Before it came the fifty-seventh wave's, 5 queries for AB-650's agents, added to *a service desk engineer* before the topic. It opened at **0 of 5**, two zeros and three that found other cards, `agent registry` among thirteen, and closed at 5 of 5 after one wording fix: the card said an agent *loses its owner*, and Microsoft's page and the reader say *ownerless*. Four find the topic alone. Before it came the fifty-sixth wave's, 5 queries for AB-650's Copilot settings, added to *a service desk engineer* before the topic. It opened at **0 of 5**, all zeros, on a site that had never said how Copilot's controls work, and closed at 5 of 5: four alone, and `turn off web search in copilot` among eight, behind a general card on AI tools. Before it came the fifty-fourth wave's, 3 queries for Microsoft's 2026 certification retirements, added to *somebody looking for a job* before the roadmap was corrected. It opened at **1 of 3**: `what replaces ms-102` reached the roadmap on the exam's code, and `az-500 retired` and `sc-500 certification` were zeros, the second a code the site had never written. It closed at 3 of 3, two alone. Before it came the fifty-second wave's, 2 queries for the comparison-table cells it corrected, added to *somebody with a cloud bill and a pager* before the edits. It opened at **2 of 2**, both alone, because the cells were wrong rather than missing, and it closed the same: the census measures whether a reader arrives, and this wave fixed what they found. Before it came the fiftieth wave's three, 7 queries for product names measured against the page before the renames: 3 added to *a service desk engineer*, 1 to *a Linux or platform engineer* and 3 to *somebody with a cloud bill and a pager*. They opened at **3 of 7**: `wdac`, `msonline retired` and `google cloud observability` already reached their topics on the old wording, `hcp terraform` was a zero, a name the site had never written, and three found other cards, `microsoft configuration manager` among sixteen because the topic still carried the 2019 name. They closed at 7 of 7 with no wording fix, three alone. Before them came the forty-ninth wave's, 2 queries for the licensing claims it rewrote, added to *a service desk engineer* and measured against the page before the rewrite. It opened at **0 of 2**, both finding other cards, and closed at 2 of 2 after two wording fixes, *includes* and *requirement*, the words the reader types. Before it came the forty-seventh wave's two: 1 query for the DSM's next edition, added to *a learner meeting a subject*, and 1 for how long cloud credentials last, added to *somebody with a cloud bill and a pager*, both measured against the page before the corrections were built. They opened at **0 of 2** and closed at 2 of 2, both alone, with no wording fix. Before them came the forty-sixth wave's, 2 queries for the endpoint and infra claims it corrected, added to *a service desk engineer* and measured against the page before the corrections were built. It opened at **0 of 2**, both zeros, and closed at 2 of 2, one alone, after one wording fix: the reader asks what is *included* in E3, and the card said E3 *includes*. Before it came the forty-fifth wave's, 3 queries for the m365 claims it re-checked, added to *a service desk engineer* before the corrections. It opened at **1 of 3**: `admin.cloud.microsoft` already reached the tenant topic, which named the address in passing, and two were zeros. It closed at 3 of 3, two alone, after three wording fixes: Microsoft's own terms, *quarantine retention period* and *expiration policy*, and *auto-renews*, because a four-letter word must match a whole word and *automatically* does not contain the word *auto*. Before it came the forty-fourth wave's two: 4 queries for the Microsoft claims it re-checked, added to *a service desk engineer*, and 1 for a price the memory shortage moved, added to *somebody looking for a job*, all before the corrections. They opened at **2 of 5**: `shared mailbox size limit` and `gmsa password length` already reached their topics on ordinary words, around claims that were vague or wrong, and three were zeros. They closed at 5 of 5, one alone, after one wording fix: the Pi line said *dearer*, and the reader asks what it *costs*. Before them came the forty-third wave's three: 3 queries for the second-highest-salary puzzle added to *somebody looking for a job*, 3 for which layer sent an HTTP error added to *somebody debugging their own code*, and 3 for what certifications cost to keep added to *somebody revising for a CompTIA exam*, all before the cards. They opened at **1 of 9**, four zeros and four that found other cards; `second highest salary` already reached the interview topic, whose table named the puzzle without doing it. They closed at 9 of 9, two alone and seven among two to nine, after three wording fixes that put the reader's words in the cards: each status code's name, *Gateway Timeout* among them, *CEUs* beside continuing education units, and *requirements*. Before them came the forty-second wave's two: 6 queries for the staff officers FM 6-0 describes added to *a learner meeting a subject*, and 4 for a CI pipeline's own dependencies added to *a Linux or platform engineer*, all before the cards. They opened at **0 of 10**, six zeros and four that found other cards, `what does the s-3 do` among them reaching forty on its letters, and closed at 10 of 10: five alone, and five among two to forty-one. Before them came the forty-first wave's, 3 queries for how a package repository is trusted, added to *a Linux or platform engineer* before the card. It opened at **0 of 3** and closed at 3 of 3, all alone. Before it came the fortieth wave's two: 2 queries for the CIS Controls' version and parts added to *somebody answerable to an auditor*, and 2 for Kerberos after CVE-2026-20833 added to *a SOC analyst or defender*, all before the fixes. They opened at **0 of 4**, all zeros, and closed at 4 of 4, all four alone; the two Kerberos terms closed only once they were in the row's visible text and not just its fact anchor, which search does not read. Before them came the thirty-ninth wave's, 3 queries for the EU Cyber Resilience Act, added to *somebody answerable to an auditor* before the card. It opened at **1 of 3**, and that one by coincidence: `cyber resilience act` reached the regulatory topic through *cyber*, *resilience* and *act* in three unrelated sentences, on a site that had never named the regulation. It closed at 3 of 3, the regulation's name alone. Before it came the thirty-eighth wave's, 4 queries for public TLS certificate lifetimes and the end of OCSP at Let's Encrypt, added to *a Linux or platform engineer* before the cards. It opened at **0 of 4**, all zeros, and closed at 4 of 4: two alone, and `47 day certificates` and `ocsp turned off` among five and six. Before it came the thirty-seventh wave's, 4 queries for NIST's post-quantum transition report and HQC, added to *somebody revising for a CompTIA exam* before the cards. It opened at **1 of 4**: `post-quantum migration deadline` reached the topic on ordinary words, and `nist ir 8547`, `hqc` and `is aes-128 quantum safe` were zeros, the first two words the site had never written. It closed at 4 of 4, three alone. Before it came the thirty-sixth wave's, 3 queries for ATT&CK version 19's fifteen tactics, added to *a SOC analyst or defender* before the cards. It opened at **1 of 3**: the old name, `defense evasion`, already reached the framework topic, and the two new names were zeros. It closed at 3 of 3, each among two. Before it came the thirty-fifth wave's, 6 queries for the rest of SecAI+'s summary terms, added to *somebody revising for a CompTIA exam*. It opened at **4 of 6**: four already reached a fitting topic, and two found other cards, `alert correlation` because the correlation topic never says *alert*, and `behavior analysis` because the UEBA topic says *analytics*. It closed at 6 of 6, those two alone, with one sourced sentence in each topic. Before it came the thirty-fourth wave's, 3 queries for NIST CSF 2.0, added to *somebody answerable to an auditor* before the fixes. It opened at **2 of 3**: the two about the functions were already answered, because the errors were inside cards the reader could find, and only `technology infrastructure resilience`, one of NIST's category names, was a zero. It closed at 3 of 3, that one alone. A census measures whether the reader reaches a card, not whether the card is right, and this wave was the second kind. Before it came the thirty-third wave's, 5 queries for OWASP Top 10:2025, added to *somebody revising for a CompTIA exam* before the cards. It opened at **0 of 5**, one zero, `mishandling of exceptional conditions`, and four that found other cards. It closed at 5 of 5, all five among three to six topics, after one wording fix: the first closing run found `security logging and alerting failures` in two topics but not the one it wanted, which wrote the category with an ampersand, as OWASP's introduction does, and now writes *and*, as OWASP's list does. Before it came the thirty-second wave's, 6 queries for NIST's AI RMF and its Generative AI Profile, added to *somebody revising for a CompTIA exam* before the cards. It opened at **0 of 6**, five zeros, every one a term NIST uses and the site never had, and `valid and reliable` reaching twelve cards on ordinary words. It closed at 6 of 6: three alone, two among two, and `valid and reliable` among thirteen, because a phrase found in one topic whose address holds neither word widens, and TCP's reliability comes first in page order. Before it came the thirty-first wave's two: 8 queries for OWASP's 2026 lists added to *somebody revising for a CompTIA exam*, and 4 for the EU AI Act's dates after the AI Omnibus added to *somebody answerable to an auditor*, both before the cards. They opened at **0 of 12**, ten zeros and two that found other cards by coincidence: `unbounded consumption` reached the Azure Functions card, whose cheapest plan is called Consumption and whose dearest runs unbounded, and `denial of wallet` the observability topic's card on attacker-controlled cardinality, which is one. They closed at 12 of 12, three alone and nine among two to four. Before them came the thirtieth wave's, 7 queries for CompTIA's SecAI+, added to *somebody revising for a CompTIA exam* before its path. It opened at **5 of 7**, because the site had the subjects and lacked two of the exam's words: CompTIA's name for its largest domain, `securing ai systems`, and the field's standard term, `adversarial machine learning`, each of which found other cards. It closed at 7 of 7 with a sentence in each topic using the term; one finds its topic alone and six among two to ten, `data poisoning attack` behind DNS cache poisoning in first place. Before it came the twenty-ninth wave's, 10 queries for the ACE guide's operations and storage items, answered by cards in existing GCP topics. It opened at **1 of 10**, four zeros, five that found other cards and one already reaching its topic on ordinary words, and closed at 10 of 10, five alone and five among two to eleven. Before it came the twenty-eighth wave's, 12 queries for Deployment Manager's retirement and two more of the ACE guide's gaps, added to *somebody with a cloud bill and a pager* before the topics. It opened at **0 of 12**, five zeros and seven that found other cards, and closed at 12 of 12, five alone and seven among two to ten. On the way it briefly answered an old recorded zero by accident: `terraform state locked` matched the Deployment Manager card's *new users blocked*, because search matches inside words and *blocked* holds *locked*; the census reported the note as stale, and the row now says *refused*. Before it came the twenty-seventh wave's, 12 queries for gaps Google's Associate Cloud Engineer guide shows, added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 12**, five zeros, `eventarc` and `workforce identity federation` among words the site had never written, and seven that found other cards, `cloud run functions` reaching 30 and none of them about the product, which the site still called by its old name; it closed at 12 of 12, four alone and eight among two to fifteen. Before it came the twenty-sixth wave's, 3 queries for task 4.4's NAT instance and per-zone gateways, a card added to the AWS VPC topic. It opened at **2 of 3**: two reached the VPC topic on ordinary words, a topic that priced NAT gateways and never named the NAT instance, and `regional nat gateway` found one other card, because AWS had added the regional kind since the topic was written. It closed at 3 of 3. Before it came the twenty-fifth wave's, 15 queries for the guide's last task-statement examples and five in-scope databases, most of them answered by cards added to existing topics. It opened at **3 of 15**, the first batch to open above zero: three reached their existing topic on ordinary words without it naming the thing asked for, nine were zeros and three found other cards. It closed at 15 of 15, twelve alone and three among two to five. The wave also answered an old recorded zero: `nat gateway is the biggest line on the bill` reaches the cost control topic, whose new Compute Optimizer card names NAT gateways among what it rightsizes, beside the card on finding which resource a bill line comes from; it is recorded as answered, with a note that the per-GB reason the line is large is in another topic the query does not reach. Before it came the twenty-fourth wave's, 17 queries for the SAA-C03 guide's remaining examples and in-scope gaps, added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 17**, eleven zeros, `rekognition`, `sagemaker` and `appflow` among words the site had never written, and six that found other cards, `aws config rules` reaching 31 and none of them about AWS Config, and closed at 17 of 17 after two wording fixes made before the first run, each giving a card AWS's own words: *AWS DMS* beside the service's full name, and *migrate* where the Classic Load Balancer card had said *migrating*, because search matches inside words and *migrate* is not inside *migrating*. Twelve find their topic alone and five among two to seven. Before it came the twenty-third wave's, 15 queries for seven services the SAA-C03 guide names as examples, added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 15**, twelve zeros, `valkey` and `quicksight` among words the site had never written, and three that found other cards, `aws backup vault lock` reaching six and none of them about AWS Backup, and closed at 15 of 15 with no prose fix: eight find their topic alone and seven among two to six. The three Cognito queries return five cards each because search matches inside words, and `cognito` is inside *incognito*, which the browser shortcut and web cards use for private windows. Before it came the twenty-second wave's, 14 queries for the AWS SAA-C03 outline's gaps added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 14**, seven zeros, `eventbridge`, `kinesis` and `datasync` among words the site had never written, and seven that found other cards, and closed at 14 of 14 after one prose fix: `step functions express` reached 27 cards on ordinary words until the Express verdict named the service in full, and it finds its topic alone now. Eight find their topic alone and six among two to six. Before it came the twenty-first wave's, 5 queries for DAIR and NIST's 2025 revision added to *a SOC analyst or defender* before the topic. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 once one query's want moved to the card that actually answered it: `nist 800-61 rev 3` had been aimed at the PICERL topic, and the DAIR topic's third card is about that revision. Before it came the twentieth wave's two: 4 queries for RASP and IAST added to *somebody revising for a CompTIA exam*, which opened at **0 of 4**, all zeros, and 11 for the CKA outline's gaps added to *a Linux or platform engineer*, which opened at **0 of 11**, seven zeros and four that found other cards. Both closed in full, 15 of 15, after two prose fixes that put the reader's form of a word in a card, `expired` beside the certificates and `throttling` beside the CPU limit; ten find their topic alone. The wave also pushed two old queries over the wide line, `i cannot install software` and `why do we use containers`, each to 61 by ordinary words in the new Kubernetes topics, and both now carry verdicts; the Docker card the second wants is still among its answers. Before them came the nineteenth wave's, 13 queries for MD-102's last three gaps, added to *a service desk engineer* before their topics. It opened at **0 of 13**, seven zeros and six that found other cards, `policy configuration agent` among them reaching 21 cards and none of them about Intune, and closed at 13 of 13 after two prose fixes: `vbs not running` is the name of Autopatch's own alert, which the Hotpatch card mentioned without naming, and `approval request expired` stopped at a governance card holding all three words until the approval card used Microsoft's status name, *Expired*. Six find their topic alone and seven among two to sixteen. Before it came the eighteenth wave's, 13 queries for four of MD-102's gaps, added to *a service desk engineer* before their topics. It opened at **0 of 13**, four zeros and nine that found other cards, `app control for business` among them reaching 34 cards and none of them about App Control, and closed at 13 of 13: eight find their topic alone and five find it among two to twenty. The old zero `the user says the file is gone` was answered by coincidence a second wave running, this time by the Microsoft 365 Apps topic's *the slow lane is gone*; the phrase was reworded, and the query's note now records that its words are common enough for this to recur. Before it came the seventeenth wave's, 13 queries for MS-102's last three Defender objectives, added to *a SOC analyst or defender* before their topics. It opened at **0 of 13**, eight zeros and five that found other cards, `alert policy email notifications` among them reaching fourteen cards and none of them about alert policies, and closed at 13 of 13: seven find their topic alone and six find it among two to fifteen. The wave also gave an old zero an answer it should not have had: `the user says the file is gone` reached the threat intelligence topic, which held *users*, *says*, *files* and *gone* in four unrelated sentences, and relaxation widened that one match to 33 cards. *A portal that is gone* became *a portal that no longer exists*, and the query is back to the zero its note records. Before it came the sixteenth wave's, 13 queries for MS-102's identity and Purview objectives, added to *a service desk engineer* before their topics. It opened at **0 of 13**, nine zeros and four that found other cards, and closed at 13 of 13 after one prose fix: `helpdesk admin for one office only` lacked only *office*, which is what the card's example of a region meant. The wave also took an old query's answer away for an hour. `bitlocker recovery key` had matched one card exactly and widened to the BitLocker topic; the administrative units card's *BitLocker recovery keys* made two exact matches, so search stopped widening, and the BitLocker topic, which said *recovery key* but never Microsoft's full name for it, dropped out. It says the full name in its table now. Before it came the fifteenth wave's, 13 queries for MS-102's Defender XDR objectives, added to *a SOC analyst or defender* before their topics. It opened at **0 of 13**, five zeros and eight that found other cards, `exposure score` among them reaching ten cards and none of them about Microsoft's product, and closed at 13 of 13: five find their topic alone and eight find it among two to eighteen. Before it came the twelfth wave's, 8 queries for the owner's packaging and error-code items, added to *a service desk engineer* before their topics. It opened at **0 of 8**, one zero and seven that found other cards, and closed at 8 of 8. The same topic gave an older question its target: `the software installed but does not appear`, recorded with none, now names the error-code topic, which says it in those words. Before it came the eleventh wave's, 8 queries for CISSP 1.6 and 7.15, added to *somebody revising for a CompTIA exam* before their topics. It opened at **0 of 8**, four zeros and four that found the wrong card, `cobit` among them reaching only the acronym dictionary, and closed at 8 of 8: five find their topic alone and three find it among two or three. Before it came the tenth wave's, 18 queries for six objectives four exam outlines had no topic for, added to *somebody revising for a CompTIA exam* before their topics. It opened at **0 of 18**, eleven zeros and seven that found the wrong card, `incident communication plan` among them reaching 23 topics and none of them a plan, and closed at 18 of 18: fourteen find their topic alone, and four find it among two to eight. Before it came the ninth wave's, 16 queries for the five A+ objectives the exam paths skipped, added to *somebody revising for a CompTIA exam* before their topics. It opened at **0 of 16**, ten zeros and six that found the wrong card, and closed at 16 of 16 with three `endpoint` topics and two in `hw`. Two closed in prose, each by the card saying what the reader asked in the reader's words: `windows 11 tpm requirement` once the card called them Windows 11's requirements, and `fat32 file size limit` once it named FAT32's file size limit. Before it came the sixth wave's, 10 queries for §4 rows 32 to 34, the quotes, added to *a learner meeting a subject* before their topics. It opened at **0 of 10**, all ten zeros, and closed at 10 of 10, with every line in the three topics read at its source first. Before it came the fifth wave's, 17 queries for *Content ideas* §4 rows 28 to 31 and 35, added before their cards to two readers that already ask about those subjects, *a learner meeting a subject* and *somebody looking for a job*. It opened at **0 of 17** and closed at 17 of 17: 14 zeros and 3 that found the wrong card, `active listening` among them through load balancers and nmap. One closed in prose, not a card: `depressed for weeks` needed the low-mood topic to use the reader's word. Before it came *a student on a theory course*, the second reader *Content ideas* §7.3 named: 15 queries for its fourth wave, seven rows, added before their cards. It opened at **0 of 15** and closed at 15 of 15: 8 zeros and 7 that found the wrong card, `segmentation fault` among them through network segmentation. Before it, the exam reader's third batch, 16 queries for the third wave, opened at **0 of 16** and closed at 16 of 16: 12 zeros and 4 that found the wrong card, `pivot table` among them through *pivot* and *table* in threat and grc cards. Its second, 23 queries for the second wave, opened at **0 of 23** and closed at 23 of 23: 16 zeros and 7 that found the wrong card, among them three that reached only the acronym dictionary and one an AI card that happens to contain *tone* and *probe*. Its first batch, *somebody revising for a CompTIA exam*, was added the same way for the first wave's five rows. It opened at **0 of 16** and closed at 16 of 16: 8 zeros and 8 that found the wrong card. Four of the zeros were words the site had never written, among them `scannow` and `pbq`, and `crc errors` reached a modular-arithmetic card. The wave also disturbed one old query: `the user has two accounts` sat on the wide threshold at 60 and went to 61, and it carried a verdict naming the gap underneath it until the eighth wave wrote that gap as its own topic, which the query now finds alone. The reader before it, *somebody looking up a character code or a handshape*, was added from a request for the ASCII character set with ASL added to it, before the card was written. It opened at **0 of 12** and closed at 12 of 12: five zeros, and seven that found cards but never the chart. `asl` was a zero the corpus counted fifteen times, every one inside another word: *asleep*, ASLR, Maslow, SASL. The reader before it, *a student with a data structures course*, was added from *csvistool* the same way. It opened at **0 of 16** and closed at 16 of 16, the first reader to open with nothing answered: eleven zeros, and five that find the wrong card. The one before that, *a student on a software engineering course*, was added from *Knowledge integration* the same way. It opened at 9 of 25 and closed at 25 of 25, and **nine of its first sixteen misses found cards, just not the right ones**: `logic gates` reaches pipeline gates and `multi core processor` the GDPR's data processor, the wrong-sense shape the last two queue sections found in chip subtitles and in *stack* and *queue*, counted here for the first time. Before that, *a student on a SQL Server and Java course* opened at 14 of 15 missing and closed at 15 of 15. The first two subject-shaped ones opened at a third missing; the ten symptom-shaped ones at **two thirds**, and that gap is the census's most repeated finding — batches seventeen and eighteen opened at 22 of 29 and 20 of 28 — the same two thirds twice more. Of the **21** zeros and **1** wrong-card, all are recorded verdicts. Two recorded zeros left that list by coincidence in the third wave, and their notes say so. `the user says the file is gone` matched the Windows tools topic with `user` found only inside the expansion of UDP, until the eighth wave stopped search matching inside expansions and it went back to zero, which is what a reader gets. `the usb ports on one side stopped working` matched a connector card's *wider on one side*, and relaxation added Motherboard Anatomy, which was half an answer until the eighth wave wrote the card it needed there. The 11 wide results are verdicts too, and all six of these numbers are checked against a live census by `query_probe.mjs --check-plan` — the row needs a browser, so the browser checks it. The staleness check reports a verdict that has stopped describing its row, and it has now caught two, both on a note of its own author's: the first time the note was right and the check was wrong — `\bzeros?\b` was matching *zero* inside **zero-touch** — and the second time the note was simply out of date, which is what it is for. The wrong-card one is kept on purpose: `the intern deleted the wrong thing` asks the site to contain a word it has no reason to contain, and writing one in is the keyword stuffing the census exists to refuse | `query_probe.mjs` |
| Learning paths | **143 paths, 3,098 steps, 1,658 of 1,718 topics, 0 hand-written topics off a path** | `check_paths.py` |
| Related links | **1,658 topics, 6,786 links, 0 one-way** — one mainland of **1,642 (99%)** and **one** island: `math`, 16 of 16, which is a decision rather than a backlog. It read *three reference-domain islands* until somebody measured how much of each island's domain was already connected — 29 of `shortcut`'s 36 and 3 of `quotes`' 6 — and `orphan_report.py` prints that figure now | `suggest_related.py --check` |
| Page budget | **0% raw** headroom — room for ~1 more topic | `page_budget.py` |
| Throttled load | **~3.0 s** = 0.5 s shell + 1.0 s script.js + ~190 ms/MB — *this container only* | `measure_load.mjs` |
| Search &amp; heap at 3x the content | **86 ms · 93 MB** at 4,602 indexed topics — search is not the constraint, load is | `measure_load.mjs --synthetic` |
| Depth tail | **10th percentile 2,378 chars**, median 4,055 — the number a deepening wave has to move | `depth_report.py` |
| Dated claims | **250 volatile spans and 2,056 fact anchors: 2,306 dated claims**, and **3** console candidates — all three read and recorded as false positives in `context()`'s docstring. The denominator is still not countable and that is Phase 11 §3's whole finding; the numerator always was, and spent a year in prose because nobody noticed the difference. It rose by two in the V2 pass, against §6's counter-discipline that a rising count is not automatically progress — both are limits a card **designs around**, which is the one case §5 says a span is right for, and the same pass rewrote nothing because the other ten claims were never facts about the world. It rose by eighteen with the csvistool deep links, one anchor per line of links, which is the rise csvistool §1 asked for: a route is a key in someone else's repository, and one rename there breaks it silently. It rose by one with the ASCII chart's source link, and that anchor records that this container could not fetch the page rather than claiming a check. It rose by one more with GCM's random-nonce limit in the cipher-modes card, and that anchor says the NIST figure was confirmed in search results and the PDF was not fetched. One more for Cisco's default administrative distances, said the same way, and two for the Windows repair ladder: Microsoft's DISM-before-SFC order and the two failed starts that open WinRE. And one for CompTIA's rule that a virtual PBQ cannot be skipped and returned to, which this container could not fetch from comptia.org and says so. Two more for Cisco's syslog defaults in the severity card: the trap level that ships as informational, and the two messages one interface going down produces, both confirmed in search results with the pages not fetched. Three more in the cabling and discovery cards, said the same way: the standard's preference for T568A, Cisco's rule that fixing speed and duplex turns Auto-MDI-X off, and the CDP and LLDP timers. One more for the Excel versions that have XLOOKUP, one for the A+ objective numbers behind the malware removal steps, one for the two exercise studies the header image's numbers were checked against, two in `cs` for ECC memory's code and the Mars Pathfinder mutex, and five in `military` for the transition programs, the 9-line, the date-time group and METT-TC, said the same way. The date-time group's anchor says that no source was found for it, which is what an anchor is for. Two in `mind` date the health services' two-week line and the COBRA trial, and one in `philosophy` records which translation the Epicurus quotation is from. Four in `quotes` record the pages each line was read on, fetched this time and not only searched. One more in `military` records where Boyd's line from Orient to Act was read about, and that both primary PDFs refused the fetch, and one in `blueteam` dates the Pyramid of Pain to Bianco in 2013 from a secondary overview, his post unread. One in `infra` records that an Enforced link moves to the end of processing, from Microsoft's pages as quoted in search, and one in `m365` that a rule setting the spam level to −1 cannot pass malware or high-confidence phishing, said the same way. Two in `infra`'s two-accounts topic date how sync matches a user and how long a deleted one can be restored, and three in `endpoint` date the edition differences, subscription activation, and the MBR, GPT and Windows 11 limits. Three in `hw` date the file systems' limits and support, NTFS permissions on copy and move, and Backblaze's SMART figures, which are from its 2016 data. Ten more in the tenth wave's six topics, all from search results with the pages not fetched: two in `linux` for dracut's `mkinitrd` wrapper and libvirt's open network mode, three in `threat` for ATT&CK's injection and side-loading numbers and Sysmon's events, three in `sec` for the DES search, the padding oracles and the side-channel papers, and two in `ops` for the NIS2 and Form 8-K clocks. Eleven more in the twelfth wave's two `endpoint` topics. Eight are from Microsoft's own pages, fetched and read — the Windows Installer, Intune and Configuration Manager error references, msiexec's switches, the Win32 content prep tool and both tools' app settings — and one from Inno Setup's documentation. Two are from search results and say so: NSIS's case-sensitive switch, whose manual page refused the request, and Intune's default return codes, which Microsoft's page says exist without listing them. Twenty-one more anchors and four spans in the fifteenth wave's four Defender topics, every anchor from a Microsoft page fetched and read, with the date Microsoft last updated it. The spans mark the console paths, where the portal is and where a setting lives, because those are what Microsoft renames, and the console count asked for them: it went from three to six when the topics landed and back to three when the spans did. Thirteen more anchors and two spans in the sixteenth wave's four topics. Twelve anchors are from Microsoft pages fetched and read; the thirteenth records IdFix's retirement from its own repository, beside the 404 that Microsoft's page about it now returns. One older anchor changed too: *One User, Two Accounts* had cited the July 2026 hard-match hardening from search results, and now says the sync-errors page was read. Sixteen more anchors and three spans in the seventeenth wave's three topics, every anchor from a Microsoft page fetched and read, among them the cmdlet reference that documents `Set-ProtectionAlert`'s `NotifyUser` as reserved for Microsoft's own use. The console count went from three to six when the topics landed, all three new ones naming the Defender portal, and back to three when the spans did, the same as in the fifteenth wave. Seventeen more anchors and two spans in the eighteenth wave's four `endpoint` topics, every anchor from a Microsoft page fetched and read; two record changes a deployment guide may predate, the Semi-Annual Enterprise Channel unified into Monthly Enterprise from Version 2606 in July 2026, and Windows Backup for Organizations renamed *Windows settings backup and restore*. Ten more anchors and three spans in the nineteenth wave's three `endpoint` topics, one of them recording the retirement dates of three Security Copilot agents from the agents' own pages, which Microsoft's overview of Copilot in Intune still lists. The console count went to four when the Copilot topic named the Intune admin center, and back to three with a span. Seventeen more anchors in the twentieth wave's four topics: two in `sec` from NIST SP 800-53's own catalog, read as the OSCAL JSON NIST publishes, one recording that SecurityX names RASP and IAST, one from OWASP, and thirteen in `devops` from kubernetes.io, among them the etcd page's fix of 27 October 2026 to its restore steps and the November 2025 notice retiring Ingress NGINX. Seven more in the twenty-first wave: six in the DAIR topic, from SANS's announcement of 15 September 2026, its poster of 13 October, NIST's page for SP 800-61 Revision 3 and GIAC's GCIH page, and one beside the PICERL card's corrected account of where its six steps came from. Eighteen more in the twenty-second wave's three `cloud` topics, every one from an AWS page fetched and read, among them two closures the SAA-C03 guide predates: Snowball Edge and FSx File Gateway are no longer available to new customers, and the guide's in-scope list still names the Snow Family. Twenty-two more in the twenty-third wave's five `cloud` topics, every one from an AWS page fetched and read, among them the AWS Quick guide's own history recording QuickSight's rename on 9 October 2025. Twenty-three more in the twenty-fourth wave's five `cloud` topics, all from AWS pages fetched and read, among them Application Discovery Service's closure to new customers on 7 November 2025 and SageMaker's rename to SageMaker AI on 3 December 2024. Fourteen more in the twenty-fifth wave's eight cards in six existing `cloud` topics and one new one, all from AWS pages fetched and read, among them gp3's ceiling of 80,000 IOPS and the rule that hibernation cannot be turned on after launch. Five more in the twenty-sixth wave's NAT card, among them AWS's regional NAT gateway, which spreads across zones by itself, and the NAT AMI's end of maintenance on 31 December 2023. Thirteen more in the twenty-seventh wave's three Google Cloud topics, from Google's pages fetched and read, among them the blog post of 21 August 2024 that renamed Cloud Functions. Twelve more in the twenty-eighth wave, two of them Google's notice that Deployment Manager's support ended on 31 March 2026 and its description of Infrastructure Manager. Ten more in the twenty-ninth wave's five cards in existing GCP topics, among them the 30-day default log retention and the charge for keeping logs longer, applied since 1 April 2023. Two more in the thirtieth wave's `ai` topics: SecAI+'s domain weights from CompTIA's exam page, and the date of NIST's adversarial machine learning taxonomy, AI 100-2 E2025, from NIST's publication page, both fetched and read. Five more in the thirty-first wave's three `ai` topics, all from pages fetched and read: OWASP's 2026 list of LLM risks twice, where the governance topic names it and where the security topic's table explains it; its 2023/24 and 2025 editions, for what changed between them; its agentic list; and the Commission's AI Act page, last updated 19 October 2026, for the dates the AI Omnibus moved. Five more in the thirty-second wave's two `ai` topics, all from NIST's own pages fetched and read: the AI RMF's seven characteristics and its four functions from NIST's AI Resource Center, the framework page's dates twice, where the ethics topic and the governance topic give them, and the Generative AI Profile's twelve risks from its PDF. Six more in the thirty-third wave's three OWASP topics, all from OWASP's pages fetched and read: the 2025 list three times, once in each topic that teaches it; the introduction's account of what changed since 2021; four category pages' details; and the foundation's about page for its current name. Four more in the thirty-fourth wave's three `grc` topics, all from NIST's CSF documents fetched and read: version 2.0's six functions twice, its 22 categories, and version 1.1's categories, for the names a list carried over from 2018. Two more in the thirty-fifth wave's two `blueteam` topics, both CompTIA's SecAI+ page, for the exam's words for what those topics already taught. Two more in the thirty-sixth wave's two `threat` cards, both from MITRE's ATT&CK pages fetched and read, for version 19's split of Defense Evasion. Two more in the thirty-seventh wave's post-quantum topic, both NIST's: IR 8547 as published in October 2026, read as its PDF, and the March 2025 release that chose HQC. Two more in the thirty-eighth wave's PKI topic: the CA/Browser Forum's Baseline Requirements 2.3.1 for the lifetime schedule, read as its PDF, and Let's Encrypt's two posts on ending OCSP. One more in the thirty-ninth wave's regulatory landscape topic, from the Commission's two pages on the Cyber Resilience Act. Two more in the fortieth wave: CIS's pages for the Controls' version and parts, and Microsoft's KB5073381 with its Kerberos guidance for the end of RC4 as a domain controller's default. Three more in the forty-first wave's *Package Management*, from Debian's apt-key(8) and sources.list(5) and DNF's configuration reference. Five more in the forty-second wave: three in `military`, two from FM 6-0 read as its PDF and one recording the Joint Staff's J-7 from search results, because jcs.mil refused the fetch; and two in `devops`, from NVD's record of CVE-2025-30066 and GitHub's pages on pinning actions and on workflow lockfiles. Four more in the forty-third wave: two in `data`, PostgreSQL's documentation on how nulls sort and a record of the queries run on PostgreSQL 16 that fill the card's table; one in `web` from RFC 9110 and RFC 6585; and one in `eng` from six certification bodies' renewal pages, all fetched and read. The forty-fourth wave re-checked the twelve claims last checked in August, the oldest on the site, and found seven that had moved or were wrong. It re-dated eleven, removed one span, a used-hardware price no authority publishes, and added nine anchors, each saying what its claim was checked against: Microsoft's pages for gMSA passwords, shared mailboxes, message trace, holds and the What If tool; NIST's SP 800-57 PDF; the eCFR; Fortinet's product matrix; LangChain's and LlamaIndex's own pages; and Raspberry Pi's price posts. The forty-fifth wave re-checked the twenty-two `m365` claims from September, re-dated all of them and added nine anchors: the admin consoles' addresses, requested one by one, and Microsoft's pages for quarantine, SharePoint's limits, group expiry, Graph batching and guest access. The forty-sixth wave re-checked the seventeen `endpoint`, `infra` and `cloud` claims from September, re-dated them, replaced six anchors' secondhand sources with the owners' pages and added four. The forty-seventh wave re-checked September's last twenty-six claims, eighteen of them csvistool routes, confirmed against the live site's own bundle because its repository is outside this session's GitHub scope; it added three anchors, and no claim on the site is now older than October. The forty-eighth wave read the one October claim's page, a link an earlier container could not fetch, and every dated claim on the site has now been checked this month. The forty-ninth wave redid Phase 11's tier-gating pass against Microsoft's own pages and added three anchors, one per licensing claim it corrected or confirmed. The fiftieth wave added eight beside the product names it corrected, each from the owner's page: Google's for Deployment Manager's end, the SecOps rebrand and Google Cloud Observability, AWS's for Security Hub CSPM, HashiCorp's for HCP Terraform, and Microsoft's for Configuration Manager's name and release cadence, App Control for Business and the PowerShell modules' retirement. The fifty-second wave added two beside the comparison-table cells it corrected: Microsoft's retirement notice for Azure CDN (classic) and Google's page on cost anomaly detection. The fifty-fourth wave added one beside the certification roadmap, from Microsoft's credentials roundup and the certification pages for AZ-500, MS-102, SC-500 and AB-650. The fifty-sixth wave's Copilot settings topic added six anchors and two spans, every anchor from a Microsoft page fetched and read: the settings page, web search, the AI providers' terms, Cowork, Copilot Search and connectors, and the spans on the two menu paths a rename would move. The fifty-seventh wave's agents topic added four anchors and a span, from Agent 365's overview, the agent registry, Entra's governance of agent identities and Conditional Access for agents. The fifty-eighth wave added eight and a span: seven in its topic on running Copilot, from Microsoft's pages on usage-based billing, spending policies, monitoring spend, the usage report, Copilot controls, the AI disclaimer and release options, and one beside the licensing table's new E7 row. The fifty-ninth wave added five anchors and a span in two cards, from Microsoft's pages on SharePoint Advanced Management, Restricted Content Discovery, Restricted SharePoint Search's retirement, DLP for Copilot and DSPM for AI; the span is on the SharePoint admin center, which the console census counted as a fourth candidate until it was dated. The sixtieth wave added three anchors and two spans in AB-650's last three cards, from Microsoft's pages on Microsoft 365 Backup, Copilot in Teams meetings and network connectivity; one span went on the admin center the Backup card names, the census's fourth candidate a second time. The sixty-second wave added three in its topic on read-only domain controllers and domain controllers in Azure, from Microsoft's security groups reference, its RODC installation page and the Azure Architecture Center. The sixty-third wave added three in its Azure File Sync card, from Microsoft's pages on Azure Files, Azure File Sync and cloud tiering. The sixty-fourth wave added four in its Hyper-V card, from Microsoft's pages on PowerShell Direct, nested virtualization, checkpoints and Hyper-V Replica. The sixty-fifth wave added three in two storage cards, from Microsoft's pages on Storage Spaces Direct, Storage Replica and SMB over QUIC. The sixty-sixth wave added five in its server-hardening topic, from Microsoft's pages on Credential Guard, the Protected Users group, the Windows Server 2025 security baseline, Defender for Servers and exploit protection; the row's sentence for it was missed then and written in the sixty-seventh. The sixty-seventh wave added nine anchors and a span: two in a SmartScreen card, from Microsoft's SmartScreen overview and its settings page, and seven in its monitoring topic, from Microsoft's pages on logman, `logman create counter`, Windows Admin Center's server tools, System Insights and managing it, data collection rules and monitoring Azure VMs. The span is on Windows Admin Center, a name the console census matches. The sixty-eighth wave added three in its card on reaching Azure VMs, from Microsoft's pages on just-in-time VM access, Azure Bastion and Bastion's configuration settings. The sixty-ninth wave added four in its Hyper-V hardware card, from Microsoft's pages on enhanced session mode, Discrete Device Assignment and GPU partitioning, and the Azure Local host network page that its Windows Server docs link for Switch Embedded Teaming. The seventieth wave added three in three cards, from Microsoft's pages on SMB Direct, Storage Quality of Service and managing Windows Firewall from the command line. The seventy-first wave added one in its second-hop card, from the PowerShell team's page on the second hop. The seventy-second wave added five in its card on the Hyper-V VM's own settings, from Microsoft's pages on creating a virtual switch, Hyper-V's overview, `New-VHD`, integration services and `Set-VMMemory`. The seventy-third wave added two, one in each of its cards, from Microsoft's pages on delegating administration through OUs and on DNS policies. The seventy-fifth wave added three anchors and two spans in MD-102's device-operations cards, from Microsoft's pages on BitLocker with Intune, custom compliance and the troubleshooting dashboard; the spans date the two console paths the cards name. The seventy-sixth wave added two in its enrollment cards, from Microsoft's pages on enrollment time grouping and Samsung Knox Mobile Enrollment. The seventy-seventh wave added four anchors and a span in its specialty devices card, from Microsoft's pages on Teams Rooms' supported policies, Windows Holographic, Zebra's Mobility Extensions and Zebra LifeGuard Over-the-Air; the span dates the connector's console path. The eightieth wave added six anchors and a span in its Defender for Cloud topic, from Microsoft's pages on Defender for Cloud, its two CSPM plans, regulatory compliance, and Defender for Storage, Key Vault and AI threat protection; the span dates the move into the Defender portal, which a fact anchor had named first and the console census counted. The eighty-first wave added seven anchors and a span: six in its Microsoft Sentinel topic, from Microsoft's pages on Sentinel's roles, its content, syslog and CEF through the Azure Monitor agent, automation rules, and tables, tiers and retention, and one in *Azure Security*'s Sentinel card, where the tiers it named were out of date; the span dates the end of Sentinel in the Azure portal on 31 March 2027. The eighty-second wave added five anchors and three spans in its topic on securing AI workloads in Azure, from Microsoft's pages on the AI gateway in API Management, configuring a gateway for Foundry, Foundry's guardrails, Copilot Studio's external threat detection and the Data and AI security dashboard; the spans date how Foundry now reaches API Management, the guardrails still in preview with groundedness detection's retirement on 30 April 2027, and the Power Platform admin center path for Copilot Studio's threat detection. The eighty-third wave added six in two cards: four in *Azure Networking*, from Microsoft's pages on Virtual Network Manager, its security admin rules, the secured virtual hub and Virtual WAN's routing intent, and two in *ZTNA*, from its pages on Entra Private Access and Quick Access. The eighty-fourth wave added two anchors and a span: one in *Azure Compute &amp; Storage*'s trusted launch card, from Microsoft's trusted launch page, and one in *Azure Arc*'s Machine Configuration card, from its overview, where the span dates the Linux upgrade that page announces for November 2026. The eighty-fifth wave added five in two cards: three in *Azure Databases*' auditing card, from Microsoft's pages on SQL Database auditing, server- and database-level policies and Managed Instance auditing, and two in *Azure Compute &amp; Storage*'s access policies card, from its pages on stored access policies and shared access signatures. The eighty-sixth wave added one anchor and a span in *Microsoft Intune*'s device query card, from Microsoft's device query page, at its new address under Intune's advanced analytics; the span dates where the admin center puts it. The eighty-eighth wave added five in its Azure Backup and Site Recovery topic, from Microsoft's pages on Azure Backup, the Recovery Services vault and the Backup vault, Azure Backup's security and cyber recovery, and Site Recovery. The eighty-ninth wave added four in two cards: two in *Azure Compute &amp; Storage*'s blob data protection card, from Microsoft's data protection overview and its object replication page, and two in *File Services*' Azure Files card, from its pages on share snapshots and share soft delete. The ninetieth wave added four in three cards: one for the storage firewall's network rules and two for AzCopy and Storage Explorer in *Azure Compute &amp; Storage*, and one for Azure Files' identity-based access in *File Services*, all from Microsoft's own pages; Storage Explorer's anchor says its page still carries a 2019 date while describing 2026 releases. The ninety-first wave added four in *Azure Monitor, Log Analytics &amp; KQL*'s alerting card, from Microsoft's pages on alert types, action groups, alert processing rules and Connection monitor. The ninety-second wave added four in two cards: two in *Azure Networking*'s Azure DNS card, from Microsoft's DNS overview and its Private DNS page, and two in *Cloud Cost Control*, from its budgets tutorial and the Advisor introduction. The ninety-fourth wave added three in two `m365` cards: two in *Admin Roles &amp; Least Privilege*'s card on narrowing a role, from Microsoft's pages on PIM for Groups and protected actions, and one in *External Collaboration*'s card on its own tenants, from its page on cross-tenant synchronization. The ninety-fifth wave added three in two `sec` cards: two in *Multi-Factor Authentication*, from Microsoft's overview of certificate-based authentication and its page on registration campaigns, and one in *ZTNA*, from its page on publishing apps with Application Proxy. The ninety-sixth wave added three in two cards: one in `cloud`'s *Azure Hierarchy, RBAC Scopes &amp; Policy*, from Microsoft's page on custom security attributes, and two in `m365`'s *Entra ID Governance*, from its pages on terms of use and connected organizations. The console count went to four when that card's table named the admin center, and back to three when the cell was reworded, since where an administrator clicks was not the point. The ninety-seventh wave added two, one in `m365`'s *Secure Score &amp; the Tenant Baseline*, from Microsoft's page on the Identity Secure Score, and one in `cloud`'s *Entra ID — Sign-In &amp; Conditional Access Troubleshooting*, from its page on the provisioning logs. The ninety-ninth wave added four in `m365`'s *Defender XDR Incidents &amp; Advanced Hunting*: three from Microsoft's pages on automatic attack disruption, case management and Security Copilot in Defender, and one in the topic's automated investigation card, from two Defender for Endpoint pages that record a change the Defender XDR overview does not yet mention, automated investigation and response no longer running as a separate investigation experience from 1 September 2026. The hundredth wave added four in two `endpoint` cards in *Defender for Endpoint &amp; Intune*, from Microsoft's pages on response actions on a device, live response, device groups and automation levels; the response actions anchor records that its page still lists starting an automated investigation by hand. The hundred-and-first wave added two in `blueteam`'s *Windows Event Logs*, from Microsoft's page on Windows Event Forwarding and Sentinel's data connector reference. The hundred-and-second wave added four in two cards in `cloud`'s *Microsoft Sentinel*, from Microsoft's pages on threat detection, threat intelligence, custom tables and SOC optimization. The hundred-and-third wave added five: four in `blueteam`'s *Threat Hunting — Assume Breach, Go Looking*, from Microsoft's pages on the hunting graph, the Sentinel graph, Jupyter notebooks and Sentinel's MCP server, and one in `m365`'s *eDiscovery, Content Search &amp; the Audit Log*, from its page on Microsoft Graph activity logs. The hundred-and-fifth wave added five in two `m365` cards, from Microsoft's pages on trainable classifiers, Data explorer with the classifiers overview and content explorer, publishing sensitivity labels, the Information Protection client and its scanner. The hundred-and-sixth wave added five in two `m365` cards, from Microsoft's pages on Purview Message Encryption, Advanced Message Encryption, the DLP policy reference, Adaptive Protection and Endpoint DLP's just-in-time protection. The hundred-and-seventh wave added five in three cards: one in `m365`'s *Retention Policies vs Retention Labels*, from Microsoft's page on adaptive scopes; two in `sec`'s *The Insider Threat Program*, from its pages on Insider Risk Management and its policy templates; and two in `m365`'s *eDiscovery, Content Search &amp; the Audit Log*, from its pages on Purview's auditing solutions and audit log retention policies. The hundred-and-ninth wave added eight in two cards in `cloud`'s *Azure Networking*: three in its addressing card, from Microsoft's pages on public IP address prefixes, custom IP prefixes and subnet delegation, and five in its routing card, from its pages on virtual network traffic routing, forced tunneling and its Default Site, and Azure Route Server's overview and FAQ. The hundred-and-tenth wave added ten anchors and a span in four `cloud` cards: three in *Azure Troubleshooting Playbook*'s Network Watcher card, from Microsoft's pages on Network Watcher, IP flow verify and next hop; three in *Azure Monitor, Log Analytics &amp; KQL*'s flow logs card, from its pages on virtual network flow logs, Network Watcher and network insights, with the span dating NSG flow logs' retirement on 30 September 2027; two in *Azure Security*'s DDoS card, from the DDoS Protection overview and its tier comparison; and two in *Microsoft Defender for Cloud*'s card on the cloud security graph, from its pages on cloud security explorer and attack paths. The hundred-and-eleventh wave added ten anchors and a span in its new *Azure VPN Gateway* topic, from Microsoft's pages on VPN Gateway's configuration settings and its SKUs, custom IPsec/IKE policies, highly available connections, point-to-site VPN, the Always On device tunnel, Azure Network Adapter and Azure Extended Network; the span dates the Extended Network extension's absence from Windows Admin Center 2410 and the manually registered VPN clients' end on 31 March 2028. The hundred-and-twelfth wave added fourteen in its new *Azure ExpressRoute* topic, from Microsoft's pages on ExpressRoute, its connectivity models, circuits and peering, the FAQ, route filters for Microsoft peering, ExpressRoute gateways, disaster recovery with private peering, BFD, FastPath, Global Reach, ExpressRoute Direct and encryption. The hundred-and-thirteenth wave added six anchors and a span in its new *Azure Virtual WAN* topic, from Microsoft's pages on Virtual WAN, virtual hub settings, Virtual WAN gateway settings, virtual hub routing and NVAs in a Virtual WAN hub; the span dates the end of new VMware SD-WAN deployments in a hub, from the end of June 2026. The hundred-and-fourteenth wave added eight anchors and a span in its new *Azure Load Balancer* topic, from Microsoft's pages on Load Balancer's SKUs, the Basic upgrade, inbound NAT rules, HA ports, SNAT, outbound rules, Gateway Load Balancer and the global load balancer; the span dates inbound NAT pools' end, closed to new pools from 15 November 2026 and retired on 30 September 2027. The hundred-and-fifteenth wave added fifteen anchors and a span in its new *Azure Application Gateway &amp; Front Door* topic, from Microsoft's pages on Application Gateway, its v1 retirement, components, backend settings, health probes, TLS, rewrites and scaling, and on Front Door's tier comparison, classic retirement, route matching, caching, rule sets, Private Link origins and TLS; the span dates Front Door (classic)'s retirement on 31 March 2027 and Azure CDN Standard from Microsoft (classic)'s on 30 September 2027. The hundred-and-sixteenth wave added seven anchors and no span in its new *Azure Private Link &amp; Service Endpoints* topic, from Microsoft's pages on private endpoints, their DNS zone values and DNS integration, private endpoint network policies, Private Link service, service endpoints and service endpoint policies; nothing in it is dated ahead. The hundred-and-seventeenth wave added twenty-five anchors and no span in its two new topics, *Azure Firewall* and *Azure Web Application Firewall*, from Microsoft's pages on Azure Firewall's SKUs and features, rule processing, threat intelligence and Premium, Firewall Manager's policies and architectures, the secured virtual hub, the management NIC, forced tunneling, SNAT ranges and the DNS proxy, and on the WAF's policies, custom rules, rate limiting, modes, rule sets and exclusions on Application Gateway and Front Door; nothing in them is dated ahead. The hundred-and-nineteenth wave added twelve anchors and no span in three cards, one in *Well-Architected &amp; the Architecture Framework* and two in *Landing Zones &amp; Multi-Account Structure*, from Microsoft's pages on the Azure Well-Architected Framework and its pillars, the Cloud Adoption Framework, Azure landing zones, their design areas and implementation options, management groups, subscriptions and tagging. The hundred-and-twentieth wave added ten anchors and no span in four cards, two in *Azure Databases*, one in *Azure Security* and one in *Azure PaaS Compute*, from Microsoft's pages on Azure SQL's vCore tiers, serverless compute, elastic pools, business continuity, active geo-replication and failover groups, on choosing a key management solution and Managed HSM, and on Container Instances and Batch. The hundred-and-twenty-first wave added nine anchors and two spans in its new *Azure Application Architecture* topic, from Microsoft's pages comparing Event Grid, Event Hubs and Service Bus, on Event Grid and Event Hubs themselves, storage queues against Service Bus queues, API Management and its tiers, Azure Managed Redis, Azure Cache for Redis's retirement and App Configuration; the spans date the two steps of that retirement, the Enterprise tiers on 31 March 2027 and Basic, Standard and Premium on 30 September 2028. The hundred-and-twenty-second wave added seven anchors in its new *Azure Data Integration &amp; Analytics* topic, from Microsoft's pages on Data Factory, Synapse Analytics, Microsoft Fabric, OneLake, Data Lake Storage, Azure Databricks and Stream Analytics. The hundred-and-twenty-third wave added six anchors and one span in its new *Azure Migration* topic, from Microsoft's pages on the Cloud Adoption Framework's migration strategies, Azure Catalyst, the Database Migration Service, migrating to SQL Managed Instance, Data Box and migrating unstructured data; the span dates the 80 TB Data Box's retirement, region by region. The hundred-and-twenty-fifth wave added eight anchors and one span in its new *FSLogix* topic in `endpoint`, from Microsoft's pages on FSLogix itself, its container types, Cloud Cache, its storage options in Azure Virtual Desktop, its prerequisites and application masking; the span dates the April 2026 Windows Server update that moves Kerberos's default from RC4 to AES-SHA1. The hundred-and-twenty-sixth wave added seven anchors in its new *Azure Virtual Desktop Host Pools* topic in `endpoint`, from Microsoft's pages on Azure Virtual Desktop's terminology, host pool load balancing, Start VM on Connect, autoscale scaling plans and licensing. The hundred-and-twenty-seventh wave added six anchors and one span in its new *Azure Virtual Desktop Networking* topic in `endpoint`, from Microsoft's pages on DS Shortpath, DS Multipath, QoS and Private Link for Azure Virtual Desktop; the span dates the RDP labels Microsoft leaves in the Intune admin center and the Azure portal while the streaming stack's new name, Direct Stream, takes over. The hundred-and-twenty-eighth wave added three anchors and one span in its new *Azure Virtual Desktop Apps* topic in `endpoint`, from Microsoft's pages on Azure Virtual Desktop's terminology, publishing applications with RemoteApp, and App Attach; the span dates which tools can publish RemoteApp applications, the Azure portal and Azure PowerShell but not the Azure CLI. The hundred-and-twenty-ninth wave added five anchors and one span in its new *Azure Virtual Desktop Clients* topic in `endpoint`, from Microsoft's pages on Windows App, redirection over Direct Stream, the DS properties, multimedia redirection and Teams on Azure Virtual Desktop; the span dates the classic Teams app's end of availability in VDI on 1 April 2027. The hundred-and-thirtieth wave added three anchors in its new *Azure Virtual Desktop Images* topic in `endpoint`, from Microsoft's pages on Azure VM Image Builder, Azure Virtual Desktop's custom image templates and Azure Compute Gallery. The hundred-and-thirty-second wave added nine anchors and four spans in its new *Microsoft's Security Frameworks* topic in `sec`, from Microsoft's pages on the Security Adoption Framework, how existing guidance fits into it, its disciplines and business scenarios, the Zero Trust adoption framework, the MCRA and the cloud security benchmark's two versions; the spans date SC-100's guide still naming the Zero Trust adoption framework, the Rapid Modernization Plan's address now opening the framework's technologies page, the MCRA's June 2026 version, and MCSB v2's preview with its baselines still to come. The hundred-and-thirty-third wave added six anchors in its new *Privileged Access Strategy* topic in `sec`, from Microsoft's pages on the enterprise access model, the privileged access strategy and its security levels, privileged access devices, intermediaries, and emergency access accounts. The hundred-and-thirty-fourth wave added six anchors and one span in its new *Microsoft Security Exposure Management* topic in `sec`, from Microsoft's pages on Exposure Management, critical assets, attack paths, exposure insights, initiatives and Defender EASM; the span dates where the service runs, its public-cloud-only availability and the two halves of its overview. The hundred-and-thirty-fifth wave added three anchors and one span in its new *Microsoft Defender for IoT* topic in `sec`, from Microsoft's overview and architecture pages, and one anchor in a new card in `threat`'s *MITRE ATT&amp;CK Framework*, from MITRE's three matrix pages, two ICS tactic pages and the October 2026 (v20) updates page; the span dates which portals document the service and where its traffic is routed. The hundred-and-thirty-sixth wave added six anchors and one span in its new *Microsoft Entra Internet Access* topic in `sec`, from Microsoft's pages on Global Secure Access, its traffic forwarding profiles, Internet Access for all apps, the Microsoft traffic profile and Universal Tenant Restrictions; the span dates the admin center that manages it and the size of the network it runs on. The hundred-and-thirty-seventh wave added four anchors and one span in three cards: Verified ID in `m365`'s *External Collaboration*, cloud infrastructure entitlement management in *Microsoft Defender for Cloud*, and double encryption in *Azure Security*, from Microsoft's pages on Verified ID, CIEM in Defender for Cloud, double encryption and Azure Storage's infrastructure encryption; the span dates Entra Permissions Management's deprecation. The hundred-and-thirty-ninth wave added six anchors in its new *Securing Azure SQL* topic in `cloud`, from Microsoft's pages on Entra authentication for Azure SQL, TDE, Always Encrypted and its secure enclaves, dynamic data masking and ledger. The hundred-and-fortieth wave added six anchors in its new *SQL Server Query Performance* topic in `data`, from Microsoft's pages on execution plans, Query Store, dynamic management views, blocking, automatic tuning and intelligent query processing. The hundred-and-forty-first wave added nine anchors and five spans in its two new topics in `data`, *SQL Server Monitoring* and *SQL Server Maintenance*, from Microsoft's pages on Extended Events, Intelligent Insights, database watcher, index maintenance, statistics, DBCC CHECKDB, Resource Governor, data compression and partitioned tables; the spans date Intelligent Insights' preview, database watcher's retirement and what SQL Server 2025 adds to Resource Governor. The hundred-and-forty-second wave added nine anchors and two spans in its new *SQL Server Agent &amp; Elastic Jobs* topic in `data`, from Microsoft's pages on SQL Server Agent, creating a job, job history, alerts, operators, proxies, Database Mail, Agent in Managed Instance and elastic jobs; the spans date what Managed Instance's Agent leaves out and the elastic job agent's tiers. The hundred-and-forty-third wave added ten anchors and a span in its new *SQL Server HA/DR on Azure* topic in `cloud`, from Microsoft's pages on availability groups and their commit modes, availability groups and failover cluster instances on Azure virtual machines, business continuity there, log shipping, the Managed Instance link, Managed Instance failover groups, long-term retention and backup to URL; the span dates which SQL Server versions the link serves in which direction. The hundred-and-forty-fourth wave added four anchors and two spans in three cards in `cloud`, from Microsoft's pages on SQL Server enabled by Azure Arc, SQL database in Fabric, BACPAC export and data-tier applications; the spans date Arc's licensing and Extended Security Updates and Database Hub's preview. The hundred-and-forty-sixth wave added ten anchors and two spans in its new *Teams Meetings &amp; Events* topic in `m365`, from Microsoft's pages on meetings and events, planning events, who can schedule and attend them, Microsoft eCDN, Teams Premium, meeting templates, appointments and Audio Conferencing; the spans date the events' capacities and what Teams Premium kept after April 2026, with the Virtual Appointments app's end. The hundred-and-forty-seventh wave added eleven anchors and two spans in its new *Teams Voice Applications* topic in `m365`, from Microsoft's pages on resource accounts, voice applications' licensing, nesting, the overview of voice applications, auto attendant and call queue setup, holidays, call priorities, Teams Phone Agent's agents and queues and the supported configurations; the spans date Teams Phone Agent's availability and the time zone change three Canadian provinces forced on auto attendants. The hundred-and-forty-eighth wave added twelve anchors and two spans in its new *Teams Emergency Calling* topic in `m365`, from Microsoft's pages on managing emergency calling, dynamic emergency calling, emergency calling policies, emergency call routing policies, emergency locations and remote workers' addresses; the spans date the Teams web client's lack of dynamic emergency calling and the plus sign Teams clients no longer put before a Direct Routing emergency dial string. The hundred-and-forty-ninth wave added eight anchors and three spans in its new *Teams Direct Routing* topic in `m365`, from Microsoft's pages on planning Direct Routing, connecting the SBC, call routing, number translation, Location-Based Routing, media bypass, Local Media Optimization and the Survivable Branch Appliance; the spans date the SIP interface's TLS requirement, the Transport Relay port range Microsoft plans to replace, and the appliance's PowerShell-only setup. The hundred-and-fiftieth wave added eleven anchors and two spans in its new *Teams Phone Calling Features* topic in `m365`, from Microsoft's pages on dial plans, calling policies, call park, caller ID, Cloud Voicemail and its policies, group call pickup, delegation, Shared Calling and Teams Phone Mobile; the spans date voicemail triage with AI and where Shared Calling is unavailable, and they bring the count to a thousand. The hundred-and-fifty-first wave added eight anchors and one span in its new *Teams Rooms &amp; Devices* topic in `m365`, from Microsoft's pages on Teams Rooms licenses, room resource accounts, Conditional Access for rooms, Pro Management and its inventory, third-party meetings and SIP Gateway; the span dates SIP Gateway's absence from DoD. The hundred-and-fifty-second wave added three anchors and one span in a new card in *Teams Call Quality*, from Microsoft's pages on Network Planner, preparing the network for Teams and the Microsoft 365 network connectivity test; the span dates the test's address. The hundred-and-fifty-fourth wave added seven anchors and two spans in its new *Microsoft Foundry* topic in `cloud`, from Microsoft's pages on what Foundry is, its architecture, deployment types, quota, role-based access, Entra ID authentication and network isolation; the spans date instant access to models and the Foundry roles' rename. The hundred-and-fifty-fifth wave added ten anchors and one span in its new *Foundry Agent Service* topic in `cloud`, from Microsoft's pages on agents in Foundry, hosted agents, the runtime components, function calling, Toolbox, the MCP tool, memory, workflows and agent identity; the span dates the retirement of Foundry's workflows. The hundred-and-fifty-sixth wave added seventeen anchors and four spans in its new *Foundry IQ (Azure AI Search)* topic in `cloud`, from sixteen of Microsoft's pages on the service; the spans date the documentation's new title, the remote knowledge sources in preview, which source permissions are generally available and which in preview, and the Serverless tier's terms. The hundred-and-fifty-seventh wave added eleven anchors and four spans in its new *Content Understanding &amp; Document Intelligence* topic in `cloud`, from eight of Microsoft's pages on the two services; the spans date the containers as the only on-premises option, the API versions, which analyzers return confidence scores, and Document Intelligence's version retirements. The hundred-and-fifty-eighth wave added ten anchors and four spans in its new *Foundry Evaluations, Tracing &amp; Red Teaming* topic in `cloud`, from ten of Microsoft's pages on evaluation, evaluators, tracing, the monitoring dashboard, red teaming, guardrails and Azure AI Content Safety; the spans date which evaluators are in preview, where tracing is generally available, the regions for cloud red teaming, and Content Safety's retirements. The hundred-and-fifty-ninth wave added twelve anchors and three spans in its new *Azure Speech &amp; Translator* topic in `cloud`, from twelve of Microsoft's pages on Speech and Translator; the spans date batch transcription's best-effort timings with the newer transcription models, the models Voice Live offers, and the newest text translation API. The hundred-and-sixtieth wave added four anchors and two spans in its new *Image &amp; Video Generation in Foundry* topic in `cloud`, from three of Microsoft's pages, on the image models, Sora 2 and Content Credentials; the spans date which image models are generally available and which take an application, and Sora 2's preview limits. The hundred-and-sixty-second wave added ten anchors and two spans in its new *Fabric Workspaces &amp; Capacities* topic in `cloud`, from ten of Microsoft's pages on licenses and capacity, throttling, workspace roles, sharing, the permission model, OneLake security, domains, endorsement, Spark workspace settings and shortcuts; the spans date the retirement of the Power BI Premium P SKUs, and the throttling stages, which Microsoft reserves the right to change. The hundred-and-sixty-third wave added ten anchors and four spans in its new *Fabric Lifecycle Management* topic in `cloud`, from nine of Microsoft's pages on Git integration, the CI/CD workflow options, deployment pipelines and their rules, and warehouse and SQL database source control; the spans date the Git integration restriction of 28 February 2027 with the item types still in preview, the deployment plan's preview, deployment pipelines' end of support for semantic models without enhanced metadata, and warehouse source control's preview. The hundred-and-sixty-fourth wave added eight anchors and two spans in its new *Data Factory in Fabric* topic in `cloud`, from eight of Microsoft's pages on the choice among Fabric's data movement tools, activities, parameters, expressions, schedules and triggers, the copy job, Dataflow Gen2 and mirroring; the spans date interval-based schedules' preview, and Dataflow Gen2's move to Git support for every new item with mirroring for Google BigQuery reaching general availability. The hundred-and-sixty-fifth wave added ten anchors and three spans in its new *Fabric Lakehouses &amp; Spark* topic in `cloud`, from ten of Microsoft's pages on the lakehouse, its SQL analytics endpoint, notebooks, high concurrency mode, Spark runtimes, table maintenance, V-Order, streaming, the native execution engine and autotune; the spans date which Spark runtime is generally available and which has its end of support announced, the Lakehouse Maintenance pipeline activity's preview, and autotune's preview. The hundred-and-sixty-sixth wave added ten anchors and two spans in its new *Fabric Data Warehouse* topic in `cloud`, from ten of Microsoft's pages on choosing a warehouse, loading it, its security, column- and row-level security, dynamic data masking, statistics, query insights, time travel and clones; the spans date the bulk copy API's preview and the preview label on time travel. The hundred-and-sixty-seventh wave added ten anchors and two spans in its new *Real-Time Intelligence* topic in `cloud`, from ten of Microsoft's pages on eventstreams, the Real-Time hub, eventhouses, data policies, update policies, materialized views, the SQL operator's windows, KQL's bin() and window functions, and Activator; the spans date the eventstream features in preview, and Activator's business event action | `check_volatility.py` |
| Gates | **48**, and the same 48 in `make all` and in CI | `check_gates.py` |
| Gate results | check · smoke **169** · search **59** · resilience **64** · axe 33/33 · mobile 16/16 · visual 2/2 · backup 3/3. The error-code lookup added one check to each of smoke, mobile and axe's two themes, the expand switch one to smoke, and the owner's 0x80070001 one more to smoke, and the codes the topics name one more. Visual is 0/2 in the container that ran the last session, and that is not a regression: its Playwright is 1.63.0, whose Chromium 153 draws the chip labels about 10% wider than the 1.56.0 CI pins (Chromium 141), and CI matched the same baselines 2/2 on 2026-10-11. `visual_test.mjs` names both versions now, and refuses `--update` under any Playwright but the pinned one | `make all` |
| Cards ending on a table with no verdict | **10**, all deliberate lookup tables in `military` — two of the original twelve turned out to have a judgement their table was carrying silently | `lint_content.py` |
| Session records | **44** here, **524** in `plan-archive.md` | `check_plan_numbers.py` |

**`make all` is the contract — and it held a claim it could not keep.** *If it passes, CI
passes* was written when `check_gates.py` was added, because the workflow had been red on
every push for nine commits while `make check` was green. The gate makes the two **lists**
agree and it did. It says nothing about whether every command on the agreed list can run in
the job it is listed in, and one could not: `query_probe.mjs --self-test` resolved Playwright
at import, `make check` is deliberately browser-free so its CI job installs no Node
toolchain, and the step exited 2 before it read its own flag. **CI was red on `main` for four
runs while `make all` was green on every machine that had Playwright installed.** Fixed by
resolving the browser at the point of use; the contract is true again, and the lesson is that
*the same gates* is a weaker guarantee than it reads as.

**Where new work comes from now.** The content programmes (Phases 7–10) are closed and the
navigation ones are complete, so the queue is no longer a list — it is whichever census
reports something a human should read. In practice this session that meant: a reader
question returning nothing (two new cards), a duplicate pair with no stated difference (two
retitles), an acronym expanded wrongly (three fixes), a flashcard with a blank back, a quiz
that answered itself, a search returning half the site, and a stray `%` that killed every
link on the page. **None of those were on any list before the tool that found them ran.**

**If you read three things:** the session operating manual, the card rubric, and the
docstring of whichever census last reported something. Line numbers drift as records are
appended — the headings are stable, the numbers are a hint.
# The session operating manual

> Derived from one long session that shipped fifteen commits and moved the site from 1,401 to
> 1,432 topics. Not a description of how work *should* go — a record of the loop that
> actually worked, the order the tools must run in and why, and the ten specific ways this
> session got something wrong. The failure list is the valuable half.

## 1. The loop

```
 1  AUDIT      probe titles → verify each zero against the domain's real title list
 2  READ       open the two or three nearest existing cards, including their
               concept-card titles — not just their topic titles
 3  DRAFT      write to scratchpad, one file per card, named
 4  SPLICE     an EXPLICIT file list into data/<domain>.html, before the marker
 5  ANNOTATE   make acronyms          ← rewrites content; must precede the build
 6  LINT       python3 tools/lint_content.py   ← fastest signal, run it before building
 7  BUILD      make build
 8  CHECK      make check             ← every static gate, fails fast
 9  BROWSER    make test · make a11y · make visual
10  LINK       add bidirectional pairs to data/related.json, by hand
11  REBUILD    make build && make check       ← the link edit changes the payload
12  SOCIAL     make og                ← the card embeds the topic count
13  RECORD     append a session record to plan.md while the reasons are still in mind
14  COMMIT     one wave, one commit, message says what was found as well as what shipped
15  PUSH       git push -u origin <branch>
```

**A new topic's loop has grown three steps since this was written, and their order is the point.**
Its census queries go into `tools/query_probe.mjs` before DRAFT, and run once on the page without
it, so they measure a site that does not yet answer them. Between DRAFT and SPLICE the draft is
screened twice: `python3 tools/screen_draft.py census-before.txt draft.html` for the queries at the
edge whose words it holds, which is fast and names the word, and `node tools/query_probe.mjs --draft
<domain> draft.html` for every query, on the built page with the draft put in, which is the search
itself. What either flags is fixed in the draft, and the census after the build is still the test.

## 2. Ordering constraints that are not preferences

| Must run before | Because |
|---|---|
| `gen_acronym_domain.py` → `annotate_acronyms.py` | The annotator reads the dictionary the generator emits from |
| `annotate_acronyms.py` → `build.py` | The annotator rewrites `data/*.html`; building first ships unannotated content |
| `lint_content.py` → `build.py` | Not required, but the linter finds cross-reference and slug errors in two seconds that the build takes ninety to surface |
| any content change → `make og` | The social card renders the topic count into the image |
| `related.json` edit → `make build` | The related map is a substituted payload, not a runtime fetch |
| `make build` → `make visual` | The visual test screenshots `index.html` |

**`make check` runs the gates in fail-fastest order** and that ordering is deliberate: markup
before lint before the expensive determinism and budget checks.

## 3. The ten failures this session, and the guard for each

| # | What happened | Guard |
|---|---|---|
| 1 | A scratchpad **glob** picked up two cards from a session two days earlier and shipped two topics twice | **Never glob a scratchpad.** Name the files. The duplicate-slug guard caught it by name with line numbers |
| 2 | **Five invented cross-references** — titles reconstructed from memory: "Long-Term Memory" for "Access to Your Own Data", "Has to Mean" for "Actually Means", "SPF, DKIM & DMARC" for the comma version | The linter names the correction every time. It is cheaper to run the linter than to check the title, so run the linter |
| 3 | Wrote **"whitelist"** where house style is "allowlist" | `check_renames.py`, already in `make check`. First time it caught same-session writing |
| 4 | A stray `<div class="topic-icon-none">` typed into a header | **Nothing catches this.** Re-read the first ten lines of each new card before splicing |
| 5 | A regex audit found `DP` inside `UDP`, `RA` inside `YARA`, `SCP` inside `OSCP` — half a 77-row finding was the regex looking at itself | `(?<![A-Za-z0-9])`. A token boundary is not a word boundary when the tokens are acronyms |
| 6 | Used `class="c-yellow"`, which does not exist | Grep `style.css` for the utility class before using one. Six exist; the rest are `style="color: var(--…)"`. **Now a gate:** the habit was got past nine times, and `check_css_vars.py` fails on a class no rule defines |
| 7 | Wrote a related-map target from memory; **slugs truncate at 60 characters** and the real id ended `…funds-i` | `suggest_related.py --check` names the missing target and the resulting one-way edge in the same run |
| 8 | Filed a new acronym under `"c": "Military"` — the acronym domain is generated **by category**, so one entry created a whole `By Area — Military` topic and moved the site count | Check the neighbours before inventing a category. A category field in a generated taxonomy is a structural decision |
| 9 | Probe zeros were **~60% phrasing misses**, including two cards written an hour earlier | Step 1 of the loop. Verify every zero against the real title list |
| 10 | Three wrong acronym expansions shipped in earlier sessions and were found by **reading**, not by any check — `IR` in a compiler card's title, `SMB` in "a home-lab / SMB choice", and `DAG` in the Exchange Server topic's title, expanded as a directed acyclic graph | The breadth census now surfaces the candidates. It cannot decide them |

**Six of ten were caught by a tool, three by reading, one by nothing.** That ratio is the
argument for both halves: the gates are worth their maintenance, and they are not a substitute
for re-reading what you wrote.

## 4. Session shape

| | Observed this session |
|---|---|
| Cards per commit | 2–5. Five is comfortable; more makes the commit message dishonest about what was checked |
| Time per card | Roughly 20 minutes of writing for a five-concept-card topic, plus the shared verification pass |
| Commit granularity | **One wave, one commit.** A wave is a domain and a theme. Mixing two domains in one commit makes the record useless later |
| What goes in the message | What was *found*, not only what shipped. The `ops` probe that returned nothing is in a commit message, and it is the most reusable line in it |
| When to stop a wave | When the audit's verified list is empty, not when the card count feels round |

## 5. The three habits that produced the good cards

1. **Read the neighbours' concept-card titles, not their topic titles.** An ADHD card was
   dropped before it was written because `productivity`'s *Study Systems That Survive a Brain
   That Won't Cooperate* already carried "design for the bad day" and body doubling — visible
   only from inside the card.
2. **Write the one sentence first.** The rubric's §1 test. Every good card this session had a
   sentence that was the reason it existed, and the ones that came out flat did not.
3. **Verify by measurement, not by assertion.** The 1,142 inline-margin conversion was proved
   with before-and-after screenshots: two byte-identical PNGs and one taller by exactly 10px,
   which was 5 × 2px and the predicted number. "This should be a no-op" is not the same claim
   as "this was".

## 6. What to do at the start of a session

In order, and none of them takes more than a minute:

```
git log --oneline -5              what did the last session do
tail -120 plan.md                 what did it say about why
make check                        is the tree clean before you touch it
python3 tools/lint_content.py     the census lines: thin counters, breadth, ai-tables
python3 tools/check_volatility.py the vendor-console queue
```

The last two exist because **a census nobody reads is decoration**, and this file has made
that mistake once already with a counter that rose 39% while being "tracked".


---

# The card rubric — what the good ones have, measured from what shipped

> Written after roughly forty cards in one session, by looking at which ones came out well
> and asking what they had in common. Not a style guide — the conventions live in
> `CONTRIBUTING.md`. This is about **what makes a card worth reading**, which no file here
> has ever stated, and which is the thing a future session most needs and is least likely to
> reconstruct.

## 1. The one test

**A card earns its place when it says something the reader could not have assembled from the
table alone.**

Every good card this session has one sentence that is the reason it exists:

| Card | The sentence |
|---|---|
| BEC | Every control you bought looks for a payload, and there isn't one |
| MFA Bypass | MFA authenticates a login, not a session |
| Infostealers | Revoke before reset, or the reset locks the door behind the intruder |
| Spanning Tree | An IP packet has a time-to-live; an Ethernet frame has nothing |
| MTU | Small things work and large things hang |
| Mainframe | The specification is the code |
| i18n | It is not translation, it is removing the assumptions that make translation impossible |
| Hallucination | A fabricated citation is formatted exactly as carefully as a real one |
| Anxiety | Avoidance is what keeps it alive |
| Risk register | The test is whether the entry can be wrong |
| Typography | Amateur design is usually not ugly — it is undecided |

If you cannot write that sentence for the card you are about to write, **you do not yet know
what the card is**, and writing it will produce a summary of the subject rather than a
contribution to it.

## 2. The five that all the good ones do

| | Property | What it looks like |
|---|---|---|
| 1 | **Names the inversion** | Says the thing that is true and contrary to instinct. "Call the bank before touching the mailbox." "Security advises and never approves." "A takedown is a window, not a fix" |
| 2 | **Gives the failure a fingerprint** | One-way audio. Solid port lights. Small things work, large things hang. A reader who meets the symptom recognises it, which is the whole return on reading |
| 3 | **Ranks honestly, with the limits** | Not a list of mitigations but a ranked one, each with what it does *not* do. The ranking is the content; an unranked list is a search result |
| 4 | **Says what it is not** | The scope sentence. "This is not a diagnosis." "DMARC is worth doing and is not a BEC control." Naming the boundary is what makes the rest trustworthy |
| 5 | **Ends on a decision** | The verdict is an instruction or a judgement, never a summary. If the last sentence restates the card, delete it and promote the second-to-last |

### How property 5 actually gets done, which nobody had written down

A verdict has to refer to the table above it without repeating it, and this site
solved that a long time ago in a way no file here had ever stated. **It names a
row by position.**

> *The last row is the one to design around.* · *Only the second row actually
> bounds the damage; the rest raise the effort.* · *Work down this table in
> order and stop at the first row that works.* · *The last row is the one that
> ruins a Friday.* · *Only one of these rows can fine you, and it is the one
> with dates attached.*

**431 of 2,716 verdicts — 16%, in 32 of the 35 domain files.** Measured, not
recalled, and the spread is the interesting half: this is not one author's tic
in one domain, it is the house form.

It works because it does the two things at once that a verdict has to. It is a
*judgement* — a claim about which row matters, which is the one thing a table
cannot state about itself — and it is a *pointer*, so the verdict never has to
restate the content it is ranking. A verdict that begins "The last row" has
already committed to saying something the table does not.

The practical rule: **if you cannot name which row matters, the table is
probably unranked**, and §3's listicle row applies to it rather than to the
verdict.

## 3. The failure modes, with their tells

| Failure | Tell | Fix |
|---|---|---|
| **Encyclopaedia card** | Reads like a definition. Could have been written without ever having used the thing | Find the failure mode. Every subject has one and it is always more interesting than the definition |
| **Listicle** | Seven items, none ranked, no verdict | Rank them. If they cannot be ranked they are not comparable and the table is wrong |
| **Restated verdict** | The closing sentence says what the table said | Cut it. A missing verdict is better than a redundant one |
| **Borrowed authority** | Cites a framework instead of making an argument | Say what the framework is *for*, and when it does not apply |
| **Padding** | Longer, and the concept-card count did not change | Phase 8 §7. Stop at three cards and ship |
| **Invented cross-reference** | A title reconstructed from memory | The linter catches it every time and names the correction. It caught five this session |

## 4. Length, honestly

The good cards this session ran **6,000 to 15,000 characters of source**, four to six concept
cards. That is not a target. The relationship runs the other way: a subject with four real
arguments produces four concept cards, and one with a single argument produces one and is
finished.

**Write until the material runs out, then stop.** The 330 thin cards in Phase 8 are not thin
because someone stopped early — they are thin because they were written to a form that only
had room for one idea.

## 5. What the tooling checks, and what it cannot

Worth stating so nobody assumes a green build means a good card.

| Checked mechanically | Not checked, ever |
|---|---|
| Markup, nesting, duplicate slugs | Whether the card is interesting |
| Cross-reference targets exist | Whether the cross-reference is apt |
| Acronym expansions match the dictionary | Whether the expansion is right *here* — six were wrong this session |
| No hard-coded colours; the verdict class is used | Whether the verdict says anything |
| Contradictions against other cards | Whether the claim is true |
| Freshness stamps, volatile claims dated | Whether the claim was ever verified |

**The checks protect the conventions. Nothing protects the content except the writing.** That
asymmetry is the reason this rubric exists in the same file as the tooling record.


---

# Phase 11 — the verification debt, and a measurement that did not work

Phases 8–10 all begin with a number. This one begins with a **failed attempt at a number**,
which is recorded in full because the failure is more useful than the estimate would have
been.

## 1. What is actually dated

The site carries two conventions for claims that age — `<span class="volatile"
data-checked="…">` for the claim itself, and `<!-- fact: … | source: … | checked: … -->` for
where a number came from. Together they cover the site's dated claims — **the count is the
*Dated claims* row of the measured-state table**, and is not repeated here.

It used to be repeated here, as *46 volatile spans and 5 fact anchors: 51 dated claims
across 1,432 topics*, and every figure in that sentence was wrong by the time anybody
read it. The register three sections down states the rule this section needed — *no number
is repeated here; each row points at the row of the measured-state table that carries its
figure, because a second copy would only be a second thing to go stale* — and wrote it
after being wrong in exactly this way. Phase 11 never got the fix, which is this file's
most-recorded shape: **a rule written for a category tends not to be applied to the case
that motivated it.**

The obvious next question is: 51 out of how many?

## 2. Three attempts to find the denominator, and why each was wrong

**Attempt one — pattern-match anything that looks like a fact.** Percentages, money,
durations, sizes, ports, version numbers, "up to N". Code blocks excluded. Result:
**1,206 matches**, of which 527 were "version numbers".

Reading a sample killed it immediately. The version pattern was matching IP addresses
(`192.168.0.0/16`), protocol names (`802.11`, `TLS 1.3`), availability figures (`99.999%`),
and pinned dependencies in example snippets. Almost none of it ages.

**Attempt two — narrow it.** Strip IP-like strings, availability nines, and standard
identifiers (`802.x`, `TLS 1.x`, `HTTP/2`, `IPv6`, `SHA-256`). Result: **584 matches**, which
looked defensible.

Reading a sample killed that one too. `money` was matching **shell variables** — `$1`, `$0`,
`awk -F:` — from prose that discusses scripting outside a `<pre>` block. `size/rate` was
matching **historical Wi-Fi rates**: "11 Mbps, 2.4 GHz, 1999" is a fact about 802.11b that
will be true forever.

**Attempt three — narrow again.** Not attempted, and that is the finding.

## 3. The conclusion, stated plainly

**There is no mechanical way to count ageing claims on this site at useful precision.** The
distinguishing property is not the *shape* of the text — it is whether the world can change
underneath it, and nothing in the markup carries that.

This is the same failure this file has recorded three times before, and the pattern is now
unmistakable:

| Check | First version matched | Fixed by |
|---|---|---|
| Hard-coded colours | Invoice numbers, ticket numbers, CSS examples | Requiring a colour *context* — a style or paint attribute |
| Ambiguous acronyms | Every note containing "also", including synonyms | Requiring evidence of *real use* in two domains |
| Vendor consoles | MMC, "cloud console", `old-admin.example.com` | Word boundaries and dropping generic phrases |
| **Ageing claims** | IP addresses, Wi-Fi standards, shell variables | **Nothing. There is no property to require** |

The first three had a narrowing available. This one does not, and **the right response to a
check that cannot be narrowed is to not ship it**, rather than to ship it with a footnote
that nobody will read.

## 4. What to do instead — enumerate the classes, not the instances

Ageing claims are not evenly distributed. They cluster in a small number of *kinds*, and
those kinds are enumerable by hand in a way the instances are not.

| Class | Ages because | Where it lives |
|---|---|---|
| **Console names and paths** | Vendors rename consoles every few years | `m365`, `cloud`, `endpoint` — already covered by `check_volatility.py`'s queue; the count is the *Dated claims* row |
| **Console hostnames** | They move — `endpoint.microsoft.com` became `intune.microsoft.com` | Same three domains; the enumerated-host rule added this session catches these |
| **Service limits and quotas** | Raised, lowered, or made configurable | `cloud`, `m365`, `data` — "5,000 items", "93 days", "20 requests per batch" |
| **Tier gating** | "Requires E5" is a licensing decision, not a technical fact | `m365` especially, and it is the class most likely to be quietly wrong |
| **Prices and ranges** | Obviously | `career` (salary and rates), `hw` (build budgets), `cloud` (commitment discounts) |
| **Default retention** | Changed by vendors without announcement | `m365`, `cloud`, `blueteam` |
| **Product names** | Rebranded — `check_renames.py` already guards a list of these | Everywhere; the guard exists and catches the ones it knows, and §10 is what the fiftieth wave found it knew |

**The work is a pass per class, not a pass per domain.** Searching the site for "requires E5"
finds every tier-gating claim in one query, and each either gets a dated span or gets
rewritten to remove the dependency — "check the current gating for your tier" is a sentence
that never ages.

## 5. The rewrite that beats dating

Worth stating because it is cheaper than the convention and the convention exists partly
because nobody has said this:

> A claim that is rewritten to not depend on a fact does not need a date.

| Ages | Does not |
|---|---|
| "Retention is 93 days" | "Retention is a tier-dependent default, currently around three months — check it, because it changes" |
| "Requires E5" | "Gated to the higher tiers; the exact gating moves and is worth confirming before designing around it" |
| "Costs about $80–150" | "Used enterprise mini PCs are the cheapest capable option; price them, because the market moves" |

**Dating a claim promises to re-check it. Rewriting it removes the promise.** The volatile
span is right where the specific number is the point — a limit you must design around. It is
the wrong tool where the number was only ever illustrative, and a good share of the 584
near-matches in §2 are that second kind.

## 6. The queue

| Wave | Class | Method |
|---|---|---|
| **V1** | Tier gating | Search for tier names and "requires"; rewrite or date. Highest wrongness risk on the site |
| **V2** | Service limits | Search for numbers followed by "items", "days", "requests", "GB"; date the ones that are designed around, rewrite the rest |
| **V3** | Prices | `career`, `hw`, `cloud`. Almost all should be rewritten rather than dated |
| **V4** | Default retention | Cross-check `m365`, `cloud` and `blueteam` against each other first — §9's contradiction pass applies here |
| **V5** | Re-audit console paths | `check_volatility.py` already reports this, and the count is the *Dated claims* row. It grows with each `m365` or `cloud` wave — it has, from 2 to 3 |
| **V6** | Product names | Added by §10. Read the site for old names, re-check `data/renames.json`'s current names against their owners' pages, and register every rename or closure a wave finds in the commit that records it |

**And the counter-discipline:** every wave should *reduce* the number of dated claims where
it can, by rewriting. A rising volatile-span count is not automatically progress — it can
mean the site is accumulating promises to re-check things that never needed a number.

## 7. Audit pass — V1, V3 and V5 read after Phase 7 closed

A pass over the three most concrete waves, done the way §4 prescribes — per class, by hand —
and the finding is the same one this phase opened with: **the site is already disciplined, and
the mechanical search over-matches exactly as predicted.**

| Wave | What the grep returned | What was actually actionable |
|---|---|---|
| **V1 — tier gating** | `E5`/`E3`/`P1`/`P2` across `m365`, `endpoint`, `eng`, `ops`, `productivity` | **~none.** `ops`/`productivity` `P1`/`P2` are incident priorities; `eng` `(E3)` is a footnote marker; `m365`'s `E3`/`E5` are the *subject* of the licensing card, not a gating claim. The one real claim — `m365`'s litigation-hold tier note — is already written in the §5 style: *"holds generally require the enterprise tier … find out which you have before promising counsel a capability."* |
| **V3 — prices** | `career` home-lab budgets, salary figures | The budget **tiers** (`$0` / `$0–50` / `$100–500`) are pedagogical anchors that do not age; the only genuinely volatile detail is the used-mini-PC range, already hedged with `~`. Rewriting the tier labels would damage the table it organises. Left as-is. |
| **V5 — console paths** | `check_volatility.py`'s 2 candidates (`Teams Voice`, `Reporting & Usage Analytics`) | **False positives.** The flagged mentions are generic prose — *"wired in through the admin center"*, *"data the admin center has never heard of"* — not console-path claims. The real console names in those cards (`Teams admin center`, `Entra admin center`) already carry `volatile` spans. |

Two things this pass also settled. **This session's 46 new cards are freshness-clean by
construction** — they were written mechanism-first, per the card rubric, and introduce no
undated price, limit or version claim, and `check_volatility.py`'s console candidates are all
pre-existing `m365` cards. A third has joined the two named above since this pass —
*Exchange Server On-Prem*, on the phrase **every Exchange admin meets**, where `admin` is a
job title rather than a console. It is read and recorded in `context()`'s docstring, which
is the right home for it: the regex cannot separate the two senses without evidence it does
not have, so the report prints the sentence and a person decides in a second. And the phase stays
**open as a standing discipline, not a queue** — §6's V5 grows with every `m365`/`cloud` wave,
so there is nothing to mark closed. The right output of a Phase 11 pass is this table, not a
pile of edits — which is the whole argument of §3.

## 8. Audit pass — V2 and V4, the two waves §7 did not read

§7 is titled *V1, V3 and V5* and nothing since said why the other two were
skipped. They were the queue's only genuinely outstanding items, so they were
read the way §4 prescribes: per class, by hand, with the instances enumerated
rather than pattern-matched.

**V4 — default retention.** Eighteen duration claims sit in a retention context
across the whole site. Five are vendor defaults and **all five already carry a
date**: the SharePoint recycle bin, Microsoft 365 Group soft delete, the Teams
expiry window, the audit-log horizon, and Azure Monitor's platform metrics. The
other thirteen are not claims about the world at all:

| What they are | Examples |
|---|---|
| Command and config examples | `--vacuum-time=7d`, `MaxRetentionSec=1month`, `find -mtime +30`, an SQL `INTERVAL '90 days'` |
| A sample policy inside a sample document | `grc`'s *delete after 3 years per schedule DR-014* |
| Advice about what **you** should set | `cloud`'s *14 or 30 days for application logs* |
| A rhetorical quote being challenged | `cloud`'s *"We keep 90 days"*, immediately answered with *Analytics vs Basic vs Archive behave differently* |
| A rule of thumb about money | `career`'s *3–6 months of expenses* |

The §9 cross-check V4 asks for also came back clean: `m365`, `cloud` and
`blueteam` do not contradict each other, and the two 93-day figures are
different subjects that happen to share a number.

**V2 — service limits.** Twelve limit-shaped claims outside code blocks, and
**two were real and undated**:

| Claim | Why it is a limit and not a fact |
|---|---|
| MongoDB's **16 MB** document ceiling | The card designs around it — *model as a separate collection* — which is §5's exact test for when a span is right |
| Entra Connect's **500-object** deletion threshold | A vendor default that is configurable, in a sentence whose durable half was already written: *know the threshold exists before you meet it* |

Both now carry a `volatile` span. The other ten are back-of-envelope anchors
(`eng` says so in the card title), a worked capacity example in quotes, a dry-run
output, a contract size band, and **SATA III's ~600 MB/s ceiling — which is a
standard, and therefore the Wi-Fi-rates case from §2 in different clothing.** A
number fixed by a published specification does not age however product-shaped it
looks.

### What the two passes together say

Five waves have now been read and the score is **four real edits across the
whole queue** — three in §7's reckoning and two here. Phase 11 opened by failing
to count the denominator and concluding the site was probably more disciplined
than a mechanical check could show. Two hand passes over five classes are the
evidence for that, and they cost an afternoon each rather than a permanent check
nobody trusts.

**The ratio is the finding.** Thirty claims examined, two actionable: the
mechanical searches over-match by roughly fifteen to one, exactly as §2 predicted
and for the same reason — the shape of a number says nothing about whether the
world can move underneath it. What separates them is always the sentence around
it, and reading that is a minute's work per instance and not automatable at all.

So V2 and V4 join V1, V3 and V5 as **read, not closed.** §6's waves are a
standing discipline: V5 grows with every `m365` or `cloud` wave, and V2 grows
with every card that designs around a vendor number.

## 9. What re-checking found that reading did not

§7 and §8 read the classes and judged the site disciplined: thirty claims examined, two actionable. Waves 44 to 48
then re-checked every dated claim against its owner's current page, and the yield was different in kind. **Of 78
claims re-checked, 14 had moved or were wrong**, and when wave 49 redid V1 the same way, two of the three tier-gating
claims it checked needed correcting. Reading asks whether a claim is the kind that ages; re-checking asks whether it
is true today, and only the second question finds a wrong one.

Two of the findings correct this phase's own advice.

**§5's rewrite can be wrong too.** *Holds generally require the enterprise tier* was written in §5's style, and §7
held it up as the model. It was false: Business Premium has Litigation Hold, and so do the cheaper plans with an
add-on. A rewrite that softens a fact still asserts it. The rule is to remove the dependency, not to blur it: *check
which of your plans includes holds* makes no claim, and *the enterprise tier* does.

**The vague claims did not age better than the precise ones.** Roughly half of the fourteen were precise claims the
world moved under: a price, a console address, a menu path, a framework's structure, a retention default. The other
half had overstated from the day they were written: *the enterprise tier*, *most platforms*, *any modern domain*, *the
whole mechanism*. A vague claim is harder to falsify, which is not the same as more likely to be right.

So the standing discipline gains a step. Reading a class finds the claims; re-checking each against its owner's page
is what finds the wrong ones, and `check_volatility.py`'s oldest-first list is the order to do it in.

## 10. The guard's own names were dated claims

§4 listed product names, and §6 never gave them a wave, because `check_renames.py` already guarded the class. The
fiftieth wave read it anyway, then re-checked what it read the way §9 says, and found the guard was two things that age.

**Its list had stopped growing.** Twenty-seven renames were on record, the newest from October 2025. A census of 330
candidate names and version strings, written from memory and matched in prose with the guard's own rule for what counts
as explained, found eight still used as though current, in seventeen topics. Two of them the site had already recorded
as changed somewhere else: Deployment Manager's retirement had its own topic from the twenty-eighth wave, and the App
Control topic of the eighteenth said what WDAC is called now. The tables that named them in passing never heard. A
rename written into one topic does not travel. The registry is what makes it travel, and the waves that found renames
had stopped adding them to it.

**Its current names had aged.** Each entry's `new` is a claim that a name is current, and nothing re-checked those
claims. The wave checked four, and all four were wrong, though each was checked because something had flagged it. Two
gave MECM's generation of names as current, four years after Microsoft moved on. Facebook Workplace's pointed at a
product that closed in May 2026. Docker Swarm mode's ran backwards, from the name Docker uses to the one it retired, and
could never fire, because the old name contains the new one. A guard with wrong data does worse than a missing one: it
offers the stale name as the fix. The fifty-first wave re-checked the other twenty-three, and every one held: the
wrong entries were exactly the ones something had already flagged. §57 has the likely reason.

So the class gets its wave after all, and it is §9's discipline turned on the guard: read the site for old names,
re-check the registry's current names against their owners' pages, and give the registry every rename a wave finds in
the same commit as the card that records it. The registry can now hold a closure as well as a rename, which is what
most of the waves' findings were.

## 11. Claims that announce their own expiry

§3 found no property that marks an ageing claim. There is a narrower one that can be required: a sentence in the
future tense about a year already reached, a deadline (*until*, *through*, *by*) in such a year, or a state that ends,
a preview, a *coming soon*, a *latest*. `check_volatility.py --expiry` reports those sentences, and the fifty-third
wave read every one. Fourteen came back. Ten were real claims, among them Deployment Manager's end, Ingress NGINX's
last maintenance, three agents in preview, the DSM's next edition and the TLS lifetime schedule, and all ten were right
and carried fact anchors checked this month. The other four were examples, a rhetorical *don't judge it by 2005*, and
a generic *latest version of an app*.

So the class a pattern can find is the class a careful writer already dates: a sentence that names its own deadline
invites the date beside it. The report is cheap and worth running with each dated-claims pass, because a claim of this
shape written undated would be the easiest error on the site to catch. It is not where the errors were. §9's fourteen
were defaults, limits, menu paths and overstatements, and none of them announced when it would expire.


---

# The risk register, revisited — four risks that only a measurement could find

The register in the Execution Handbook was written from imagination: *what could go wrong
with a project like this?* It was a good list and four of its entries are now mitigated. But
every risk on it is one somebody could think of without looking at the repository.

Phases 8–11 looked. These four were invisible until something was counted, and none of them
appears on the original list.

| Risk | Evidence when it was written | Where the number lives now | Reopens when | State |
|---|---|---|---|---|
| **Silent style drift** — the house form improves and earlier content is never revisited, so the site becomes two sites wearing one theme | 330 topics (23%) single-concept and under 1,800 chars, concentrated in domains written early. `data` was 93% thin | the **Thin** row of the measured state | `depth_report.py` puts thin above **2%**, or any one domain above 10% | ✅ **closed** |
| **Blind duplication** — the audit method governs new cards and has never looked backwards, so two sessions months apart both cover a subject and both cards ship | 36 title pairs at ≥50% token overlap. Two `script` cards on regular expressions, three Kubernetes cards across two domains | the **Near-duplicate pairs** row | `near_duplicates.py --unexplained` returns anything at all | ✅ **closed** |
| **Unreachable quality** — good cards exist and nothing links to them, so the reader who would benefit never arrives | 902 topics with no related-topic link, **159 of them with 3+ cards and 3,000+ chars** | the **Orphans** row | `orphan_report.py` reports a single **deep** orphan | ✅ **closed** |
| **Unfalsifiable freshness** — the site can state what it has dated and cannot state what it has not | Three attempts to count the denominator failed on IP addresses, Wi-Fi standards and shell variables | the **Dated claims** row carries the numerator; the denominator lives nowhere, and *that* is the risk — this row used to repeat the total inline, breaking the rule stated below it | never; there is no condition to watch, which is the finding | **Accepted, not mitigable.** Phase 11 §3 |

**Three of these were closed by a session that did not close them here.** The record
*"closing 'unreachable quality', the third open accumulation risk"* re-measured all four and
found the first three had fallen to 1%, 0 disagreements and 0 deep dead ends. It wrote that
down as a session record and left this table saying **Open**, so the register a session reads
to decide what to work on went on advertising three solved problems for weeks. Exactly the
defect the measured-state table above had, in the tool for deciding what to do about it.

**No number is repeated here.** Each row points at the row of the measured-state table that
carries its figure, because that table is checked by `check_plan_numbers.py` and a second
copy would only be a second thing to go stale — which is how this table got wrong in the
first place.

## What these four have in common

All four are **accumulation** risks rather than event risks. Nothing goes wrong on a
particular day; a small cost is paid per session and never collected. The original register
is full of event risks — a domain lapsing, data being cleared, a build breaking — and those
are the ones a person imagines, because they have a moment attached.

That suggests a habit rather than a mitigation: **once a phase, measure something nobody has
measured.** All four of these came from a single afternoon of counting things the repository
already contained, and every one of them was cheaper to find than it would have been to
predict.

### And a second habit, which the fifth risk demonstrated by accident

An accumulation risk has no moment attached, so it never becomes today's problem. The habit
above finds them. It does not say when to act on one, and "act when it gets bad" fails
precisely because *bad* has no threshold — the plan sat at 22,745 lines, nearly double the
length that made it acute, and no session ever decided that was the day.

The fifth risk was the only one that carried a **trigger**: *option 1 when the live queue
next empties.* That is a condition a session can evaluate by running the censuses it runs
anyway, and the session that found it true is the session that acted. It is the only risk in
this register that the file closed by its own instruction rather than by a person noticing.

So each row above now carries a **reopens when** column: not a target, a *condition*, phrased
so that a tool already in `make check` or `make census` decides it. A closed risk with no
reopen condition is a risk that will come back unannounced, which is how three of these came
to be advertised as open long after they were fixed — and how the fourth, which genuinely
cannot be measured, is honestly marked as having no condition at all.

## The fifth, which is about this file

| Risk | Reopens when | State |
|---|---|---|
| **The plan outgrows its own readability** — 11,600 lines, and the useful part is the last few hundred | `check_plan_numbers.py` reports the live file past **8,000 lines** | ✅ **Closed, reopened, and closed again.** Option 3 shipped, then option 1 at 22,745 lines by somebody noticing. The condition then fired on its own at **8,020**, and option 1 ran again — 45 records moved, 8,020 → 4,227, lines conserved. It fired a third time at **8,009**, and the same move took the file to 4,092. It fired a fourth time at **8,044**, in the seventy-ninth wave, and moving the oldest 45 records took it to 5,486. It fired a fifth time at **8,014**, in the hundred-and-thirty-first wave, and the same move took it to 6,869. It fired a sixth time at **8,036**, in the hundred-and-fifty-third wave, and the same move took it to 6,978. It fired a seventh time at **8,054**, in the hundred-and-seventy-second wave, and the same move took it to 6,890. It fired an eighth time at **8,065**, in the hundred-and-eighty-third wave, the first firing with fewer than 45 records to move, and moving the oldest 12, all but the four newest, took it to 7,592. It was due a ninth time with the hundred-and-eighty-seventh wave's record, at about 8,040, with seven records left to move, and the move the eighth firing named was made first: the *What shipped* sections §9 to §184, whose session records were already archived, moved whole to the end of `plan-archive.md`, taking the file from 7,917 lines to 3,221. **The reopen condition is the only part of this register that has ever been tested, and it worked** |

§6 of the backlog reality check said this in a milder form: *most of those 935 will never be
built, and the useful part of this file is the last two hundred lines*. That was true at
5,000 lines. At 11,600 it is more true, and this session added 1,300 of them.

Three honest options, and the file has already picked one before:

1. **Split it** — `plan.md` for the live queue, `plan-archive.md` for the phases that closed.
   Cheap, and it makes the live file scannable again.
2. **Prune it** — delete closed tracks outright, since Git holds them. The file's own advice
   in §6: *if it ever becomes discouraging, delete a track wholesale rather than carrying it
   as debt.*
3. **Leave it and index it** — a table of contents at the top with a one-line state per phase,
   so the reader can jump.

**Option 3 first, then option 1 when the live queue next empties.** Deleting is the option
that loses the record of *why* things were decided, and this file's most-quoted sections are
the ones explaining why something was rejected — which nobody would have written twice.

### Both were done, and the trigger is what made it decidable

Option 3 — the index — went in when this was written. Option 1 waited on a condition rather
than on somebody's judgement about when the file *felt* long, and that is the part worth
copying. The condition was **the live queue empties**, and it was checkable: every census
run and none of them reporting anything a person should read. The session that found that
true is the session that split the file, at 22,745 lines, nearly double the 11,600 that
made this risk acute.

**The split conserved lines rather than summarising them.** Every line of the original is in
exactly one of the two files, asserted by counting before either was written — because the
one thing that would make this a bad trade is losing a paragraph of reasoning to a tidy-up.

The one thing that was *not* moved is the superseded *"What's in this file"* table, which
still describes Phases 4–6 as planned and quotes ~828 remaining cards. It went to the
archive uncorrected. A plan that records what it expected beside what happened is worth more
than one that records only the outcome, and that table is the primary evidence for this
archive's most repeated lesson: **the backlog count was badly inflated.**

### And then it was marked Closed with no reopen condition

Which is the defect the section directly above diagnoses, in the one row that had earned the
right not to have it. The four accumulation risks each got a *reopens when* column and an
argument for why a closed risk without one **comes back unannounced**. The fifth — the only
risk here that the file closed by following its own instruction — was written up as a
success story and left with a State column and nothing else.

It went unnoticed because the evidence for it is the file you are reading, and a file does
not look long from inside a session that is adding to it. **This one added 1,353 lines, a
31% increase, without anybody thinking about length once.** That is precisely the accumulation
shape: a small cost per session, never collected, no day on which it becomes today's problem.

So the row has a condition now, and `check_plan_numbers.py` prints the line count on every
`make check` and warns past the threshold. It reports rather than fails, because a long plan
is not a broken build and gating it would mean a session that wrote a good record could not
commit it.

**8,000 is measured rather than chosen**: double the ~4,000 the split left, and a third of
the 22,745 that made it acute. Far enough away not to nag, close enough that the file is
still comfortably splittable on the day it fires.

The general form, which is the fourth instance this session of the same thing: **a rule
written for a category tends not to be applied to the case that motivated it.**
`check_renames` matched case-sensitively because its own example was lower case;
`check_css_vars` read only the stylesheet because its own example was in the stylesheet;
`script.js` was the one file missing a convention three others had; and the register's
reopen-condition rule was applied to every risk except the one that proved it was needed.


# Knowledge integration — a batch of study notes, and the seven destinations it named

> Source: an integration plan written against the live site from a batch of newly
> summarized notes (*Add to Garrett's study website.md*). It was filed here as **a queue,
> not a record**, and has since been conducted: §6 says what went where. It is also the first incoming work in a
> while that arrived as a *list* rather than from a census, which is worth saying out
> loud, because the first thing a list gets is the treatment this file gives every other
> hand-written number: it was checked against the tool.

**Seven items, seven destinations, and three of them moved.** Every target the plan named
was looked up in `data/domains.json` and grepped for in `data/*.html` before anything was
written down. Two destinations stand exactly as filed, three move to a different domain,
one splits in two, and one does not point at this repository at all.

**The reason they moved is worth more than the corrections.** The destinations were
derived from the site's **chip subtitles**, and the subtitles overlap. `devops` advertises
*"… Serverless · Architecture"* and `eng` is called **Software Engineering &amp;
Architecture**. `linux` advertises *"… RAID · Hardware"* and `hw` is a 28-topic domain
called **Hardware, Electronics &amp; Embedded**. A reader picking a home from the chip
row lands on the first domain that says the word — the same shape as *the card I wrote to
close a query used the site's words, not the reader's*, one layer up: the site's own
vocabulary is what a person navigates by, and two domains claiming one word is a
navigation bug before it is a filing error.

## 1. The seven items, as filed and as checked

| # | Source material | Destination as filed | Checked |
|---|---|---|---|
| 1 | AI in development (NLP, Copilot, code generation); AI accountability and ethical oversight | **AI &amp; Machine Learning** → the existing *AI Ethics* topic | ✅ **stands.** `ai` exists, its subtitle names *AI Ethics*, and the phrase appears in `data/ai.html` |
| 2 | Computer networks &amp; spanning trees — redundant paths, network loops | **Networking**, beside *Topologies* and *OSI* | ✅ **stands** — and is already written. `net`'s subtitle names both, and `Spanning Tree — Why a Loop Is Catastrophic, and What STP Does About It` is a live topic. This one is a **deepening**, not a card |
| 3 | Hardware architecture (multi-core, parallel computing); logic design (Karnaugh maps, NAND gates) | **Linux &amp; Systems**, under a *Hardware* sub-topic | ↪ **moves to `hw`.** `linux` does end its subtitle in *Hardware*, which is why it was picked, but `hw` is 28 topics and names *CPU &amp; memory*. Digital logic is `hw`; parallel computing as theory is `cs` |
| 4 | UML sequence diagrams, data flow diagrams, class/inheritance design, component-based software engineering (CBSE) | **DevOps, Platform &amp; Delivery**, to expand *Architecture* | ↪ **moves to `eng`.** `devops` ends its subtitle in *Architecture* — but `eng` **is** *Software Engineering &amp; Architecture*, 86 topics, subtitle *System Design · Architecture · Craft*. Delivery pipelines are `devops`; design notation is `eng` |
| 5 | Verification vs validation; SDLC methodologies (Agile, Waterfall, Spiral, Iterative); reliability metrics (MTBF, safety-critical) | **IT &amp; Security Operations**, enriching *ITIL*, *SRE*, *Observability* | ✂️ **splits.** MTBF and safety-critical go to `ops`, which already carries MTBF in prose. V&amp;V and the four methodologies go to `eng`, where `Agile — The Four Trade-offs, and What Gets Sold as Agile` and the Waterfall prose already are |
| 6 | WCAG, cognitive load theory, user/task analysis, UI heuristics (affordance, simplicity, feedback) | **Human** domain → a new *UX/UI &amp; Accessibility* module | ↪ **moves, and the named destination does not exist.** *Human* is a **nav chip-group**, not a domain, and it holds `philosophy` and `military`. Accessibility already lives in `web` (subtitle *… Performance · A11y*, two live topics, one of them the WCAG card). Cognitive load is prose in five files. See §3 |
| 7 | Site → notes: the security frameworks (MITRE ATT&amp;CK, NIST CSF 2.0, Zero Trust) back into the markdown | **The markdown notes**, fleshing out *Product Validation* | ↗️ **points outward.** Nothing in this repository changes. Recorded so the next session does not go looking for a card to write. See §4 |

## 2. What the site already has — grepped, not assumed

The plan describes the notes. This describes the site, which is the half that decides
whether an item is a card, a deepening, or a duplicate. Every row is a `grep` over
`data/*.html`, not a recollection:

| Concept | Where it is today | What that makes it |
|---|---|---|
| Spanning tree / loops | `net` — a full topic, plus the acronym dictionary | **Written.** Item 2 is a deepening at most |
| WCAG / accessibility | **six topics across five domains** — `web` (*WCAG &amp; ARIA*, *Accessibility Remediation*), `grc` (*Section 508*), `hw` (*Input Devices &amp; Accessibility Hardware*), `ops` (*Accessible IT*), `script` (*Building for Everyone*) | **Written, and scattered.** A new module would have to justify itself against `near_duplicates.py` before it wrote a line |
| Agile / Waterfall | `eng` — an Agile topic; Waterfall in prose in `eng`, `ops`, `web` | **Partial.** Spiral and Iterative are absent |
| MTBF / safety-critical | `grc`, `ops`, and the acronym dictionary — prose only | **Partial.** No topic owns it |
| Cognitive load | prose in `career`, `devops`, `eng`, `script`, `web` | **Partial**, and the five mentions are the argument for one card the others link to |
| UML / sequence diagrams | the acronym dictionary, and one `career` card | **Absent as content.** An expansion is not a card |
| Karnaugh maps · data flow diagrams · CBSE · the spiral model · affordance | **nowhere in `data/*.html`** | **Absent.** These five are the real new content in the batch |

**The batch is smaller than it looks, and the small part is the valuable part.** Of the
six inbound items, two are already written, three are partial, and the genuine gaps are
five named concepts. That ratio is the same one the reader-question census keeps
reporting: *what a list asks for and what the site is missing are different sets*, and
only the grep tells them apart.

## 3. Item 6 is a domain decision, not a filing decision

A new **UX/UI &amp; Accessibility** domain is the one item here that cannot be done by
appending cards. `scaffold_domain.py` exists for exactly this, and the cost is the rest of
the checklist: a chip in a group in `index-shell.html`, a color class, a `domain-intros`
entry, learning-path steps (`check_paths.py` gates *0 hand-written topics off a path*),
and enough related links to avoid becoming the site's second island — `math` is the first,
and is a **decision** rather than a backlog.

The honest reading of the grep is that **the accessibility half is already written and
scattered, and the UX half is not written at all.** Those are two different problems: the
first is a connectivity problem, and §3 of *Domain shape* below — the See-also layer in
`related.json` — is what it is solved with rather than by moving cards; the
second is four or five cards in `web`. A new domain is what you build when the cards
exist and cannot be filed — not before. **Deferred, with the condition stated: revisit if
the UX half reaches six or more cards in `web` and the see-also layer is still carrying
them.**

## 4. Item 7 points at the notes, and is the one to do first

Reverse integration — the site's `sec`, `threat` and `grc` material (MITRE ATT&amp;CK,
NIST CSF 2.0, Zero Trust) going *back* into the markdown notes — changes nothing in this
repository and needs nothing measured. It is also the cheapest item in the batch and the
only one with no dependency on any of the others, which is the ordering argument.

## 5. Before any of this is written

The rubric applies unchanged, and three of its checks bite this batch specifically:

1. **`query_probe.mjs` first, not last.** The question *does a reader asking this get
   nothing today* is answerable before the card is written, and four waves running have
   ended with a card that did not close its own query until the reader's word went in.
2. **`near_duplicates.py` for items 2, 5 and 6.** Three of the seven land next to content
   that already exists. A card that restates a live one is the failure mode this batch is
   most exposed to, and the register's *0 unread pairs* is the number it would move.
3. **A definition is not a card.** The source material is *"extensive definitions"* by its
   own description. The one test in the card rubric — that a card answers a question
   somebody actually has — is the filter that decides how many of the five absent concepts
   are worth writing, and the answer is allowed to be fewer than five.


## 6. What shipped

Conducted in one session, in §4's order where there was one, and recorded below as *Session —
conducting the first batch*. The reader, *a student on a software engineering course*, opened at
**9 of 25** and closed at **25 of 25**.

| # | Item | Where it went |
|---|---|---|
| 5.1 | The queries, before anything | A reader of 25, committed before any item was written. Where the answering card did not exist yet, its `want` named the topic being written into, so a result in the wrong sense of a word scored as the miss it was |
| 7 | Security frameworks back into the notes | A Markdown section for *Product Validation*, handed to the notes' owner. Nothing in this repository changed, as §4 said |
| 1 | AI accountability and ethical oversight | One card in *AI Ethics — The Human Side*: oversight fails by agreement. Automation bias, and five controls ranked by what each can prove. AI in development was already written |
| 3 | Multi-core, parallel computing, Karnaugh maps, NAND | **Moved again, to `cs`.** Truth tables and De Morgan are in *Boolean Algebra*, and the architecture stack is `cs` too. Two cards there: NAND as the primitive, and the Karnaugh map with the glitch its minimal circuit can make. *Amdahl's Law* already taught parallel computing and gained the reader's two phrases |
| 4 | UML, data flow diagrams, class design, CBSE | UML and class design shipped with batch two. **Data flow diagrams were written all along**: *Diagrams That Explain* spells it *data-flow*, and §2's grep did not allow for the hyphen. CBSE became a card in *Dependency Risk*: the component market arrived, and the contract did not |
| 5 | V&V, the SDLC methodologies, MTBF, safety-critical | A new `eng` topic, *SDLC Models*, before Agile. MTBF as a rate, with MTTR as the lever, in *BCP / DR — Key Metrics*; reliable is not safe, in *FMEA* |
| 6 | WCAG, cognitive load, task analysis, heuristics | The UX half, as a new `web` topic, *Usability*. **The domain stays deferred**: four cards in one topic, not the six §3's condition names. Cognitive load was not prose in five files: two were concept cards, and the new card points at them |
| 2 | Spanning trees | Written, and both of the reader's queries answered. The deepening is that a spanning tree is not a *minimum* one, which csvistool §3 needed from the other side, so it shipped with that card: one sentence in the STP card, and a link each way |

# csvistool — one outbound link, and the forty-one concepts behind it

> Source: a one-line request to link **[csvistool.com](https://csvistool.com/)** and add its
> concepts, **in this file only for now**. It was filed as **a queue, not a record**, and has
> since been conducted: §5 says what went where. The tool is the *CS 1332 Data Structures and Algorithms Visualizations* site
> from Georgia Tech: step-by-step animations with pseudocode, open source at
> [`csvistool/visualization-tool`](https://github.com/csvistool/visualization-tool), adapted
> from David Galles' USF visualizations and maintained by course TAs under Prof. Mary
> Hudachek-Buswell. **The concept list below comes from the tool's own registry,
> `src/AlgoList.js` at commit `4549799` (2026-04-23), not from its home page.** This
> container's network policy blocks `csvistool.com`, and the registry is what the home page
> renders from anyway.

**Two jobs, and one of them is a single line of HTML.** The link needs one `.extlink`
anchor. The concepts are 41 visualizations. About half already have a card on the site that
explains *when and why*, 12 of 40 searches for them return nothing, and one cluster is a
real gap.

**The tool and the site do different things, and that decides how the work is shaped.** Our
cards answer *which one, and why*. `Four Trees, Four Different Jobs` and `You Will Never Write
a Sort; You Will Choose One By Accident` are the model. The tool answers *how it moves*: step
through an AVL rotation, watch a probe sequence fill a table. **So the link goes on the card
that already explains the concept, and no card should narrate an animation in prose.** A
paragraph walking through a heap's sift-down step by step is the thing the tool exists to
make unnecessary.

## 1. The link: where it can go, and a trap for a link checker

**The convention exists and needs nothing new.** `.extlink` in `style.css` came in with the
DSM-5-TR fix: accent colour, dotted underline, `↗`, and the href printed on paper, with
`target="_blank" rel="noopener noreferrer"`. The content has three external links today: the
APA's DSM page from `mind` and `philosophy`, and one in `script`. An href is not a fetch, so the smoke test's *no off-site requests* check is
unaffected. **Embedding is not an option and should not be proposed:** `netlify.toml`
sets `default-src 'none'` with no `frame-src`, so an iframe of the tool is blocked by the
site's own CSP.

**The obvious home for a domain-wide link cannot hold one.** The `cs` landing card is built
from `data/domain-intros.json`, and `script.js` renders every field with `textContent`. A
link there means a new field and a renderer change, and then the axe, mobile and visual gates
all get a say. **Deep links on cards need no code at all.** The tool routes `/:algo` on its
registry keys, so `https://csvistool.com/AVL` opens the AVL animation directly.

| Order | Where | Cost |
|---|---|---|
| **1st** | Deep links on the eight topics that already teach a concept (seven in `cs`, one in `script`), placed where the concept is named, e.g. *watch it: [AVL](https://csvistool.com/AVL) · [2-4 tree](https://csvistool.com/BTree)* | Content only. Lint, build and check, nothing else |
| 2nd | One home-page link on the `cs` landing card | A `domain-intros.json` field **and** a `script.js` renderer. Only worth it if the deep links earn clicks, and nothing here measures that |

**The trap, found while reading the tool's source, and worth recording before anyone builds
a checker.** csvistool is a React single-page app on GitHub Pages. Deep paths are served by
`public/404.html`, the *spa-github-pages* redirect trick, which rewrites `/AVL` to `/?p=/AVL`
in JavaScript. A deep link should therefore **answer HTTP 404 and still work in every
browser**. That is GitHub Pages' documented behaviour for a custom 404 page, and it could not
be checked live from here because the host is blocked. The link-rot check was measured away
at *one external link on the whole site*. The thirty-odd deep links §2 calls for would reopen
that item, and **a naive checker would report every one of them dead.** If it gets built, it checks this host's
root and not its paths, or it follows the redirect the way a browser does.

**Reopened, and at what count.** The deep links shipped with fact anchors, one per line of links, and the link-rot item reopened at **37 external links, 34 of them on `csvistool.com`**, one per route. It closed the queue at **42, 39 of them on that host**, once the candidate cards had theirs. The trap above is the reason it is still not a gate: every one of them answers 404 by design, and the routes were checked against the tool's registry (`src/AlgoList.js` on `master`) rather than by fetching them, because this container cannot reach the host.

**The tool's key names disagree with the textbook, so link by label and not by key.**
`OpenHash` is labelled *HashMap (Probing)* and `ClosedHash` is *HashMap (Chaining)*. That
follows the *open/closed addressing* naming, the reverse of *open/closed hashing*, where
"open hashing" means chaining. Anchor text copied from the keys would say the opposite of what
the page shows. This is also the one sentence the `Hash Tables` card is missing (see §2).

**Every deep link is a dated claim.** A route is a registry key in someone else's repository,
and one rename would break it silently. Each link gets a Phase 11 fact anchor:
`<!-- fact: csvistool route /AVL | source: csvistool/visualization-tool src/AlgoList.js | checked: 2026-09 -->`.
`check_volatility.py` counts those, which moves the *Dated claims* row. That is the point: the
row goes up for a reason somebody can read.

## 2. The concepts, as the tool files them and as the site has them

Every row below was checked two ways: a grep over `data/*.html` with `acronym.html`
excluded, and **a search probe of the built page**, meaning `runSearch()` driven in Chromium
the way `query_probe.mjs` does it, over 40 queries a CS 1332 student would type. **12 of the
40 return nothing.** Paths are the tool's routes, all under `https://csvistool.com/`.

| Tool category | Concepts → route | On the site today | What that makes it |
|---|---|---|---|
| **Lists** (4) | ArrayList `/ArrayList` · Singly `/LinkedList` · Doubly `/DoublyLinkedList` · Circularly `/CircularlyLinkedList` | `cs` *Amortized Analysis — Why a Dynamic Array Is O(1)*; `cs` *Memory Layout & Cache Locality — Why Arrays Beat Linked Lists*; `script` *Data Structures — How Data is Organized in Memory*. Doubly linked: one mention, in a Rust card. Circular: **0** | **Link targets** for the first two. Doubly linked has one real hook the site lacks, the **LRU cache** (a hash map plus a doubly linked list). `LRU` appears only in the acronym dictionary and a Redis eviction table, so the hook is a sentence in `Memory Layout`, not a card. Circular: leave to the tool |
| **Stacks, Queues & Deques** (6) | array- and linked-backed each: `/StackArray` `/StackLL` `/QueueArray` `/QueueLL` `/DequeArray` `/DequeLL` | `script` *Choosing the Right Data Structure* (List · Tuple · Dict · Set · Queue · Stack). `LIFO` and `FIFO` appear twice each, both in `script`. The array-versus-linked split: **absent** | **Link targets** on the `script` card. The finding is the vocabulary: `stack data structure` returns **35 results, 0 in `cs`**, and the first is the OSI model. `queue data structure` returns 35, and the top three are `sec`/`threat`. *Stack* means tech stack, network stack and ELK stack across **141** mentions, and *queue* means message queue and triage queue across **228**. The same shape as the last batch's chip subtitles: a word the reader navigates by, already owned by another sense |
| **Trees & SkipList** (5) | BST `/BST` · Heap `/Heap` · AVL `/AVL` · 2-4 tree `/BTree` · SkipList `/SkipList` | `cs` *Trees — BST, Balanced, Heap, Trie*: `Four Trees, Four Different Jobs`, and `An Unbalanced BST Is a Linked List With Extra Steps`, which names AVL and red-black as the fix. 2-4 tree: **0**. Skip list: **0**, and `skip list` returns 31 results with none in `cs` because the words match separately | **Link targets** for BST, heap and AVL. 2-4 tree is one sentence in the existing B-tree card: it is a B-tree of order 4, and the structure a red-black tree encodes. **Skip list is a candidate card.** It has an operational hook: Redis sorted sets and the LSM memtable in LevelDB and RocksDB. It still has to pass the rubric's *a question somebody has* |
| **Maps** (3) | Chaining `/ClosedHash` · Probing `/OpenHash` · TreeMap `/TreeMap` | `cs` *Hash Tables — Collisions, Load Factor & the DoS*: `open addressing` twice, `separate chaining` **0**. `hashmap` → **0**; `treemap` → **0** | **Link target**, plus two **kind-1 zeros**. The site says *hash table* and *ordered map*, and the reader types Java's `HashMap` and `TreeMap`. Name both words in the prose. Add the open-hashing-versus-open-addressing sentence from §1 |
| **Sorting & Quickselect** (9) | Bubble `/BubbleSort` · Cocktail shaker `/CocktailSort` · Insertion `/InsertionSort` · Selection `/SelectionSort` · Quicksort `/Quicksort` · Quickselect `/Quickselect` · Merge `/MergeSort` · LSD radix `/LSDRadix` · Heapsort `/HeapSort` | `cs` *Sorting & Searching — Why Your Language Picked the One It Did*: quicksort, merge sort, heapsort and insertion sort sit under its Timsort / introsort / pdqsort table. Bubble: one mention. Selection: **0** (its only search result is an injection card). Cocktail: **0**. `quickselect` → **0**; `radix sort` → **0** | **Link targets** for the four the card covers. **Leave bubble, selection and cocktail to the tool.** They are teaching sorts, and the card's own thesis is *you will never write a sort*. **Quickselect is a candidate.** It finds the median or top-k without sorting everything, which is exactly what `cs` *Percentiles & Latency* needs to compute a p99. **Radix sort** is a section of the sorting card, not a topic: the one sort that is not a comparison sort, and so not bound by *n* log *n* |
| **Pattern Matching** (4) | Brute force `/BruteForce` · Boyer-Moore `/BoyerMoore` · KMP `/KMP` · Rabin-Karp `/RabinKarp` | All four are in `cs` *String Algorithms*, in the table under `Naive Search Is Usually Fine, Until the Data Is Adversarial`. `kmp` → **0**: the card writes *Knuth-Morris-Pratt* and never the three letters | **Link targets**, and the cheapest fix in the batch: one kind-1 zero closed by writing `(KMP)` |
| **Graphs** (7) | Representations `/CreateGraph` · Disjoint set `/DisjointSet` · BFS `/BFS` · DFS `/DFS` · Dijkstra `/Dijkstra` · Prim `/Prim` · Kruskal `/Kruskal` | `cs` *Graphs — Representation, Traversal & the Four Algorithms Worth Knowing*: `Adjacency List Unless the Graph Is Dense`, BFS, topological sort, Dijkstra, Bellman-Ford. **Depth-first search is not named in it.** `dfs` → 13 results, **0 in `cs`**: on this site DFS means Windows Distributed File System. `prim`, `kruskal`, `minimum spanning tree`, `disjoint set` → **0 each**, and `union find` returns four Python cards | **Link targets** for representation, BFS and Dijkstra. Depth-first is a **missing row** in a card that exists. **Minimum spanning trees and union-find are the batch's one real gap, see §3** |
| **DP & Extras** (3, plus 5 joke sorts) | LCS `/LCS` · Floyd-Warshall `/Floyd` · Splay tree `/SplayTree` · Drop, Sleep, Miracle, Bogo and Fred sort | `longest common subsequence` → **0**, `floyd-warshall` → **0**, `splay` → **0** (a first grep that said 96 was matching *display*). `cs` has edit distance as `Levenshtein Is Dynamic Programming You Will Actually Use` | **LCS is one sentence in the string card: it is what `diff` computes**, and every reader has run `git diff`. Floyd-Warshall is a row in the graphs table (all-pairs shortest paths, O(V³)), not a card. Splay tree and the joke sorts: **leave to the tool**. Two more joke entries, *LVA* and *Non-Linear Probing*, only appear on April 1–2 |

**The batch is 41 concepts, and it comes down to far fewer edits.** Each concept is counted
once, by what it needs besides its link:

| Needs | Concepts | Count |
|---|---|---|
| **Only the link.** Already taught, on one of **eight existing topics** (seven in `cs`, plus `script`'s *Choosing the Right Data Structure*) | ArrayList, singly linked list, the six stack / queue / deque routes, BST, heap, AVL, insertion sort, quicksort, merge sort, heapsort, brute force, Boyer-Moore, Rabin-Karp, graph representations, BFS, Dijkstra | **21** |
| **One word**, a kind-1 zero in `query_probe.mjs`'s terms | KMP, TreeMap, chaining and probing (the site says *hash table*, and neither `HashMap` nor `separate chaining` appears) | **4** |
| **One sentence or one table row** in a card that exists | depth-first search, 2-4 tree as a B-tree of order 4, LCS as `diff`, Floyd-Warshall, LSD radix, doubly linked list as half of an LRU cache | **6** |
| **A candidate card** that has to pass the rubric | Prim, Kruskal and disjoint set as one card (§3), then quickselect and skip list | **5**, in 1 to 3 cards |
| **Nothing written.** Linked from the nearest card at most, because the animation *is* the explanation and our "when" is "almost never" | bubble, selection and cocktail shaker sort, circular linked list, splay tree | **5** |

The five joke sorts are not counted. The open-hashing naming trap from §1 is one more
sentence, in the same edit as the chaining and probing words.

## 3. The one real gap: minimum spanning trees and union-find

Four of the twelve zeros are one topic: **`prim`, `kruskal`, `minimum spanning tree` and
`disjoint set`**. It is the fifth graph question, *what is the cheapest way to connect
everything?*, beside the four the graphs card already answers. It has an operational hook,
and a trap the site is well placed to explain:

- **The hook is `net`'s own spanning-tree card.** *Spanning Tree — Why a Loop Is
  Catastrophic, and What STP Does About It* builds a spanning tree, but not a minimum one.
  STP keeps each bridge's least-cost path **to the root**, which is a shortest-path tree.
  The two are routinely confused, and the difference is one sentence each way. It is a
  `related.json` pair between `cs` and `net`, the kind the connectivity section counts.
- **Union-find is the part that outlives the algorithm.** Kruskal needs it to reject an edge
  that would close a cycle. The same near-O(1) *are these two already connected?* is how
  duplicate accounts get merged and how network partitions get counted. That is the "when"
  the rubric asks for.

**Where it goes:** a concept card inside the existing `Graphs` topic, or a new `cs` topic if
`depth_report.py` says the host card is already long. `near_duplicates.py --title` goes
against the STP card before anything is written.

## 4. Before any of this is written

1. **Put the zeros into `query_probe.mjs` first.** Add a reader, *a student with a data
   structures course*, with the 12 zero queries from §2. That makes the zeros a tracked number,
   so every fix above can be seen to close its own query. The probe used here was a scratch
   copy of the census loop, and **a scratch file is how queries evaporated before**
   (`query_probe.mjs`'s own docstring).
2. **Deep links are content, so the loop applies unchanged:** lint, build, check, and
   `make og` only if the topic count moves. Fact anchors go in the same commit as the links,
   not in a later pass.
3. **The link-rot item reopens only once there are deep links.** Record the count it reopens
   at, and the 404 trap in §1, in the same commit, so the next session does not build a
   checker that fails on its first run.
4. **Card candidates face the rubric, not the tool's menu.** The tool covers a semester's
   syllabus, and that is no reason for the site to. Of the three candidates, the answer is
   allowed to be one.


## 5. What shipped

Conducted in one session, after *Knowledge integration*, in §4's order, and recorded below as
*Session — conducting csvistool*. The reader, *a student with a data structures course*, opened at
**0 of 16** and closed at **16 of 16**.

| § | Item | Where it went |
|---|---|---|
| 4.1 | The zeros, tracked first | A reader of 16: §2's twelve zeros, with `splay tree` for `splay`, and four queries that found the wrong card |
| 1 | The link | **39 deep links**, on the cards that already teach each concept, labelled by what the page shows and never by the tool's key. One fact anchor per line of links rather than per link: 18, each naming its routes. The home-page link on the `cs` landing card, §1's second row, is not built: its condition was that the deep links earn clicks, and nothing here measures clicks |
| 2 | The link-only concepts | Linked where the card names them, including the six stack, queue and deque routes on `script`'s chooser |
| 2 | Four words | `HashMap` and `TreeMap`, `(KMP)`, and *separate chaining*, beside the open-hashing trap. The tool itself files chaining under the route `ClosedHash` |
| 2 | Six sentences | Depth-first search as the BFS loop with a stack, in the traversal card, because the Graphs title promises four algorithms. Floyd-Warshall in the negative-weights verdict; the 2-4 tree as what a red-black tree encodes; LCS as what `diff` computes; LSD radix as the one sort not bound by *n* log *n*; the LRU cache as the linked list's famous resident |
| 3 | Minimum spanning trees and union-find | Two cards in *Graphs*, and the STP sentence from the other side, which was also *Knowledge integration*'s item 2 |
| 2 | The candidates | **Both passed**: quickselect in *Sorting & Searching*, pointing at *Percentiles & Latency* for streams, and the skip list in *Trees*. Neither narrates its animation |
| 2 | The five left to the tool | Bubble, selection and cocktail shaker sort, the circular list and the splay tree: linked, not written about, as §2 decided |
| 4.3 | Link rot | Reopened at 37 external links and closed the queue at **42, 39 of them on one host**, recorded beside §1's 404 trap. Still not a gate, for the reason the trap gives |

# Study notes, batch two — database, SQL and Java knowledge written in another dialect

> Source: study notes on databases, SQL, regex, pandas and Java, filed under the same name as
> the batch in *Knowledge integration* above (*Add to Garrett's study website.md*). That
> batch arrived as a plan with destinations. **This one arrives as the knowledge itself**, so
> the source names no destinations: every destination below is a lookup in
> `data/domains.json`, and every "on the site" is a grep over `data/*.html` with
> `acronym.html` excluded. Every zero is a search of the built page: `runSearch()` driven in
> Chromium the way `query_probe.mjs` does it, over 57 queries taken from the notes' own
> words. Filed as **a queue, not a record**, because nothing has shipped. The knowledge is kept
> in §7, grouped by subject.

**The notes use one dialect and the site uses another.** The notes were written against
SQL Server, Oracle and Java. The site is written against Postgres and Python:

| Across `data/*.html` | Mentions |
|---|---|
| Postgres | **106**, 39 of them in `data` |
| MySQL | 33 |
| SQL Server / T-SQL | **7**, and only 1 in `data` |
| Oracle | 9 |
| Python | **221** |
| Java, not JavaScript | **36**. The `script` Java card is about the JVM as a deployment choice |

So most of the batch's *concepts* are already on the site, and most of its *words* are not.
`clustered index` returns nothing. The site's four uses of *clustered* are about BigQuery
tables, policy exceptions bunching up in one department, and packet loss. *Indexes Explained*, the one card where
the term belongs, has **0**. `datediff`, `sp_executesql`, `pivot unpivot`,
`uml class diagram`, `markov decision process` and `smote` also return nothing. This is the
third batch in a row with the same shape, one layer further down each time. First the chip
subtitles overlapped, then *stack* and *queue* turned out to mean something else, and now it
is a whole dialect. **`data` has topics for Postgres, MySQL and SQLite, and none for SQL
Server.** Meanwhile `endpoint` describes MECM, which keeps its site database in
SQL Server and reports through SSRS. The site already depends on the one engine its data
domain never describes.

## 1. The knowledge by subject, and where each part lands

| # | Subject | Lands in | On the site today | What that makes it |
|---|---|---|---|---|
| 1 | **Database fundamentals, security and UML**: fields, data models, documentation, distributed databases, ACID, information classification, SQL injection, UML object and class diagrams, the composition diamond, persistence, schema theory | `data` · `grc` · `sec` · `eng` · `productivity` | ACID is a `data` topic. Information classification has 13 mentions, 10 of them in `grc` and `sec`. SQL injection has 21, and its home card is `sec` *The Injection Family*. **UML: 0, site-wide.** Schema theory: **0**, and *Learning How to Learn* has 0 each for *schema*, *prior knowledge* and *chunk* | **Written**, except UML and schema theory. UML has now been asked for by **both** batches, see §3 |
| 2 | **Database tools, formats and SQL facts**: Access, SQL\*Plus, SQL Server components, reporting tools, XML, JSON Schema, DQL, `REAL`, dynamic SQL, ERIC, UML association, foreign keys | `data`, and dynamic SQL goes to `sec` | Foreign keys are in `data` *The Relational Model*, JSON Schema in `ai` *Structured Output*, and DQL in `script` *SQL Query Reference*. Access, SQL\*Plus, PL/SQL, Tableau, Crystal Reports, Alteryx, ERIC, *controlled vocabulary* and `sp_executesql`: **0 each** | **Mostly product trivia.** Dynamic SQL is the exception, because it is the injection sink. The site shows that sink in Python and never in T-SQL, §2 |
| 3 | **SQL data types, DDL, joins and indexes**: BLOB, Boolean, column syntax, `DROP COLUMN`, `DATEDIFF`, right joins, where subqueries go, clustered indexes, temp tables, `DELETE` without `WHERE`, `UNIQUE` | `data` | 1NF is in *Normalization*, and right outer joins in *SQL Joins — Every Type, and the NULL Traps*. `UNIQUE` on existing rows is in *Indexes Explained*, which also has the sharper half the note misses, *A UNIQUE Index Does Not Stop Duplicate NULLs*. `DELETE` without `WHERE` is named in the first sentence of *Backups & Point-in-Time Recovery*. Clustered index: **0**. `DATEDIFF`: **0**. Temp tables: 1 mention, a connection-pooling caveat. BLOB: 12 mentions, 7 of them in `cloud` meaning Azure Blob Storage | **Written for the portable half, absent for the T-SQL half.** The clustered index is the one that matters, §2 |
| 4 | **SQL writes, set operations, pivoting and regex**: `INSERT … SELECT`, CTAS, Oracle `INSERT ALL`, set operators, `ROLLUP`/`CUBE`/`GROUPING SETS`, `PIVOT`/`UNPIVOT`, regex quantifiers and anchors, `LIKE` with bracket sets, binary collation | `data` · `script` | The set operators, `MINUS` included, are in *Subqueries, EXISTS & Set Operations* along with the NULL trap. `ROLLUP`/`CUBE`/`GROUPING SETS` is a row in *Aggregation*. Regex quantifiers, anchors, alternation and classes are in `script` *Regular Expressions (Regex)*. The subqueries card has **0** `INSERT` and **0** `UPDATE`. `PIVOT` has 2 case-sensitive hits, both in `pentest`, where pivoting means moving between hosts. `UNPIVOT`: **0** | **Written for the query half, absent for the DML half.** It needs one example in the subqueries card and one row in the aggregation card |
| 5 | **Python, pandas and AI**: `describe()`, `dropna()`, `def`, `**`, AI, reinforcement learning, MDPs, embeddings, confidence scoring, fraud detection and SMOTE, robotics, PUE, technological unemployment | `script` · `ai` · `ops` | `describe()` is in `script` *Data Analysis with pandas*. `dropna` appears once, in an `ai` card, not in the pandas one. RL: 4 mentions in `ai`. Embeddings: 37 mentions, 20 in `ai`. PUE is in `ops` *Green IT*, in a table that says what each metric leaves out. MDP, SMOTE, *technological unemployment* and *learning from demonstration*: **0 each** | **Written**, apart from two sentences in `ai` and one in the pandas card, §2 |
| 6 | **Java operators, types, algorithms and classes**: operators, identifiers, imports, primitives, widening, array memory, `Random`, binary search, selection and merge sort, O(M+N), interfaces, `final`, `String[] args`, `LinkedList`/`Deque`/`Queue`, graph loops, Dijkstra, base cases, Swing, zero-based indexing | `script` for Java, `cs` for the algorithms | Binary search, merge sort, Dijkstra and O(M+N) are in `cs`. Deque is in `script` *Choosing the Right Data Structure*. The `script` Java card has **0** each for *primitive*, `char`, `switch`, `final`, `import`, `javac` and *Unicode*, because it is about JIT warm-up and GC. Selection sort: **0**, and its one search result is an injection card | **The algorithms are written; the language is absent.** Selection sort stays with the tool, as csvistool §2 already decided |
| 7 | **Programming fundamentals in Java**: SDLC, case sensitivity, file naming, camelCase, immutable strings, `long`, `int` and `switch`, `char` values, `if`/`while`/`do-while`/`for`, infinite loops, methods, `Random`, operators | `script` beginner track | *Programming from Zero*, *Control Flow*, *Variables & Data Types*, *Working with Text* and *Programming Fundamentals* cover the language-neutral half. `do-while`: **0**, site-wide. *Control Flow* is a short JavaScript card with `for` and `while` only. *SDLC* has 7 mentions, all in `grc` and `sec`, all in the security and compliance sense | **Written.** `do-while` is one row in *Control Flow* |

## 2. What is worth writing, counted by what each item needs

| Needs | Items | Count |
|---|---|---|
| **Nothing.** Already on the site | ACID, distributed databases, foreign keys, 1NF, right outer join, the set operators, `ROLLUP`/`CUBE`/`GROUPING SETS`, regex quantifiers and anchors, `DELETE` without `WHERE`, `describe()`, embeddings, class imbalance, reinforcement learning, PUE, binary search, merge sort, Dijkstra, deque, SQL injection, information classification, JSON Schema, `UNIQUE` on existing rows | **22** |
| **A row or a sentence** in a card that exists | a clustered index, `PIVOT`, `INSERT … SELECT` and CTAS, `DATEDIFF`, `sp_executesql`, `dropna()`, MDP, SMOTE, `do-while`, schema theory | **10** |
| **A candidate card** that has to pass the rubric | UML (§3), SQL Server (§4), Java the language (§4) | **3** |
| **Nothing written.** Product facts and definitions: *a definition is not a card* | Access 1.0's release date, SQL\*Plus `serveroutput`, SQL Server's component list, Tableau / Crystal Reports / Alteryx, ERIC's controlled vocabulary, XML's angle brackets, `REAL`'s 7 digits, what database documentation holds, Swing's `fillOval` and `GridLayout`, robotics versus AI, technological unemployment as a definition | **11** |

`DELETE` without `WHERE` is in the first row because it is written: the PITR card names it
in its first sentence. The search misses it for another reason. The query returns **102**
results, because *delete*, *without* and *where* are all common words. That is a wide
result, not a gap.

The ten rows, each with the judgement that makes it more than a definition:

- **Clustered index**, in *Indexes Explained*. A clustered index means the table is stored
  in index order, so there is one per table. SQL Server and InnoDB cluster on the primary
  key. **Postgres has no clustered index:** `CLUSTER` reorders the table once, and later
  writes do not keep that order. A reader moving between the two engines needs that last
  clause, and the card is written for Postgres.
- **`sp_executesql`**, in *The Injection Family*. The note describes building a query in
  string variables and running it with `EXEC`, and that is the injectable form.
  `sp_executesql` with a parameter list is how T-SQL parameterizes a query. The card's own
  rule, *never string formatting*, is only shown in Python. The notes need this correction
  more than the site does, but the site needs it too.
- **`DATEDIFF`**, in *Time-Series & Event Data*, which already does date arithmetic with
  `date_trunc`. MySQL's version takes two arguments,
  `(end, start)`, and returns days. SQL Server's takes three, `(datepart, start, end)`, and
  counts **boundaries crossed**: `DATEDIFF(year, '2025-12-31', '2026-01-01')` is 1. The
  note's billing-cycle example is exactly where that difference bites.
- **`PIVOT`**, in *Aggregation*. In T-SQL and Oracle, `PIVOT` is shorthand for
  `SUM(CASE WHEN …)`. Postgres has neither and uses `FILTER` or `crosstab`. The card already
  shows `FILTER`, so this is one row. Keep the note's point that `UNPIVOT` cannot undo an
  aggregating `PIVOT`, and add that it also drops NULLs.
- **`INSERT … SELECT` and CTAS**, in *Subqueries*. One example. The note's real point, that
  a subquery can feed a write as well as a read, is the half the card is missing.
- **`dropna()`**, in the pandas card. The card shows `info()`'s non-null counts and never
  says what to do about them. Add `dropna()` beside `fillna()`, with the judgement that
  dropping rows silently changes the denominator of every later average.
- **SMOTE**, beside class imbalance in `ai`. The useful sentence is *resample the training
  split only.* SMOTE builds synthetic rows from neighboring real ones. If it runs before the
  train/test split, test rows help build the training data, and the score is a leak.
- **MDP**, one clause in the RL row: states, actions, a transition model and a reward. Most
  textbooks list the discount factor as a fifth element.
- **`do-while`**, in *Control Flow*. The loop that runs its body once before it checks the
  condition. JavaScript has it, so the card's own language can show it.
- **Schema theory**, in *Learning How to Learn*. New material sticks when it attaches to
  something already known. That is also the argument for this site's learning paths and
  related links, and the card could say so.

## 3. UML is the gap both batches named

Batch one's item 4 asked for UML sequence diagrams, data flow diagrams and class and
inheritance design. *Knowledge integration* §2 recorded UML as *absent as content: an
expansion is not a card*. This batch asks for class diagrams, object diagrams, the
composition diamond and association lines. **Two separate batches of notes asking for the
same missing thing is the strongest evidence this file has for a card.** It is stronger
than any single zero, because the reader-question census only ever counts one asker at a
time.

The rubric still decides what the card says. A notation reference is a definition. The
question somebody actually has is *which diagram do I draw, and when is one worth drawing
at all?* The site already has the hook: `script` *Object-Oriented Programming — Classes,
Objects & the 4 Pillars* never mentions composition. *Composition over inheritance* is the
design judgement that makes the solid-versus-hollow diamond matter. **Destination: `eng`**,
per batch one's §1 correction. It should be one topic covering class, sequence and object
diagrams, not three. Before writing, run `near_duplicates.py --title` against `eng`
*Schema & Data Modeling Patterns* and `data` *ER Modeling*. An ER diagram and a class
diagram overlap enough that readers will ask which one to draw.

## 4. Two more candidates the dialect raises — both decided since, see §8

- **SQL Server in `data`.** Postgres, MySQL and SQLite have topics and SQL Server has none.
  Yet SQL Server holds MECM's site database in `endpoint`, it is under Azure SQL in `cloud`,
  and it is the dialect of every T-SQL row in §2. That argument comes from the site's own
  dependencies, not from the notes. The case against: a product card is the shape the rubric
  distrusts most, and the T-SQL rows in §2 might carry the dialect without one.
  **Condition: write it if the §2 rows cannot be written without each one saying "in SQL
  Server". At that point the dialect is the topic.** Temp tables (`#` for local, `##` for
  global), bracket sets in `LIKE` and `_BIN` collations would go on that card and nowhere
  else.
- **Java the language in `script`.** The Java card answers *should this service run on the
  JVM?* The notes ask *why won't this compile?* The beginner track answers that question in
  JavaScript and Python, not Java, and a first-course Java card would be a second beginner track
  squeezed into one card. §5 is the argument for it anyway. The notes' most confident Java
  claims are the ones that are wrong, and a card on *what the course states too strongly*
  answers a question a student really has. **Not decided. Zero cards is an allowed answer.**

## 5. Claims in the notes that should not reach a card as written

Every claim was checked against the language or engine's documentation, or against a
counterexample. Most are right. The ones below are wrong, or right in only one dialect.
Several read like quiz answers, where the wording that earns the mark is stronger than the
fact:

| Note says | Actually | Where it would land |
|---|---|---|
| *SET statements do not allow for subqueries* | `UPDATE t SET c = (SELECT …)` is standard SQL, and T-SQL's `SET @v = (SELECT …)` works | `data` *Subqueries* |
| `^[S](haw\|ea)[n]` matches names *ending* with n | There is no `$`, so it also matches *Shawna* and *Seanna*. The pattern the note means is `^S(haw\|ea)n$`, and the brackets around single letters do nothing | `script` regex |
| *The standard SQL `LIKE` operator pairs with … bracketed character sets* | Standard `LIKE` has only `%` and `_`. Brackets are T-SQL (and Access). In Postgres and MySQL, `LIKE '%[7]%'` looks for a literal bracket | `data` |
| BLOB: *standard database management systems supporting maximum capacities up to 4 gigabytes* | 4 GB is MySQL's `LONGBLOB`. SQL Server's `varbinary(max)` is 2 GB, Postgres's `bytea` is 1 GB, and Oracle's `BLOB` runs to terabytes | `data` |
| A 10 × 5 array of 4-byte elements *allocates 200 bytes* | True in C. In Java, `int[10][5]` is eleven objects: one array of ten references and ten `int[5]` rows, each with its own header. The total is more than twice 200 | `script` Java |
| `int` *is required for switch statements* | Java can switch on `byte`, `short`, `char`, `int`, their wrappers, `String`, enums, and, since Java 21, patterns. It cannot switch on `long` | `script` Java |
| *A standard for loop requires three distinct components* | All three are optional. `for (;;)` is the idiomatic infinite loop | `script` *Control Flow* |
| *A Java source file must exactly match the name of the class it contains* | Only a **public** top-level class has to match. One file can hold several non-public classes | `script` Java |
| `char` *allocates 16 bits … which allows Java to natively support Unicode* | A `char` is one UTF-16 code unit. Characters outside the Basic Multilingual Plane, including most emoji, take two, so `"😀".length()` is 2 | `script` Java, beside *Encoding — Bytes, Text, and Why "It Works on My Machine"* |
| Selection sort *requires zero additional or auxiliary memory* | It needs O(1) extra memory, not zero: a temporary for the swap and two indices | `cs` |
| *Sorted lists provide the highest searching efficiency* | Only among lists. A hash table averages O(1), and `cs` *Hash Tables* covers it | `cs` |
| Merge sort's best case *remains tightly bound at θ(n log n)* | True of the textbook top-down merge sort. Timsort is a merge sort, and Java's sort for objects, and it is O(n) on already-sorted input. That is the thesis of `cs` *Sorting & Searching* | `cs` |

In two places the site is ahead of the notes, which is the reverse direction batch one's
item 7 opened:

- **`UNIQUE`.** The note says adding the constraint fails if duplicates exist. The site's
  *A UNIQUE Index Does Not Stop Duplicate NULLs* adds that Postgres allows any number of
  NULLs and SQL Server allows one. That is the half that bites in SQL Server, which is the
  note's own dialect.
- **Binary search.** The note says it halves the search space. The site's card says the
  classic `mid = (lo + hi) / 2` overflows in Java, which is the note's other language.

## 6. Before any of this is written

1. **First, fix the regex examples that the spelling sweep broke, because they are wrong
   now.** Checking the note's quantifier examples against `script` turned up two cards whose
   optional-quantifier example reads `colou?r → "color" or "color"`:
   `data/script.01-references.html:133`, and `data/script.03-python.html:1365` with a comma
   instead of *or*. The whole point of the pattern is the second spelling. Commit `656c1de`,
   the American-spelling sweep, rewrote *colour* wherever it counted as prose. In the first
   card nothing was in `<code>`, and in the second only the pattern was. The third copy, in
   `script.04`, survived because its whole table is a `<pre>`, which the checker skips. The
   fix is `<code>` around the whole example, not an `ALLOW` entry. The allow list is for
   names like *Fibre Channel*, and this is a quoted example of the very rule the checker
   enforces. Add a `check_spelling.py --self-test` fixture so the next sweep cannot do it
   again. **This is a correctness fix, and it does not depend on anything else in this
   section.**
2. **Put the zeros into `query_probe.mjs` before fixing anything.** Add a reader, *a student
   on a SQL Server and Java course*, with the zero queries from §1: `clustered index`,
   `datediff`, `sp_executesql`, `pivot unpivot`, `uml class diagram`,
   `composition vs aggregation`, `markov decision process`, `smote`, `widening conversion`,
   `sql like wildcard`, `case sensitive collation`, `schema theory`. The probe for this
   section ran from a scratch copy of the census loop, and scratch files are how queries
   went missing before.
3. **§5 is a gate on the notes, not a list of cards.** None of its rows is a card. They are
   claims that must not be copied across. The three that are also gaps in the site (`LIKE`
   brackets, `DATEDIFF`, Java's `char`) go in as the *caveat* in their row, not as the
   note's sentence.
4. **The notes are the source, and §5 corrects them.** §7 keeps their wording unchanged.
   Whether to correct them is up to the person who owns them. That is the same outward
   direction as batch one's item 7.

## 7. The knowledge, by subject

This is the knowledge from the notes, grouped by subject. The dates and titles the notes
arrived with are left out, because the knowledge is what goes on the site. The Java part
arrived with its Markdown escaped (`\*\*`, `\$`), and that is repaired. No bullet's wording
has changed.

<details>
<summary>Databases, SQL, regex, pandas, AI and Java</summary>

### Databases, SQL and regex

#### Database fundamentals, security and UML

* **Database Fundamentals & Modeling**
  * A field is the foundational building block of a database table, representing a single piece of data or attribute.
  * Tables can be sorted by different fields to arrange and view records in specific sequences.
  * Data models and abstract data models are conceptual tools that simplify ideas, define specific subjects, and represent data and its underlying relationships.
  * Typical database documentation maintains static information like structural layouts, data dictionaries, security matrices, and operational schedules, rather than dynamic metrics like exact record counts or table sizes.
  * In a distributed database, data is intended to be shared and accessed by authorized users across multiple connected network sites, not restricted solely to a local site.
  * Database transactions adhere strictly to the ACID model properties: Atomicity, Consistency, Isolation, and Durability.
* **Database Security**
  * Information classification defines and categorizes the specific types of data that must be secured under a database security policy.
  * Hackers and SQL injection attacks are direct malicious threats to the integrity of database systems.
* **UML & Object-Oriented Principles**
  * An object diagram captures a specific snapshot of instances, their values, and their relationships at a discrete point in time.
  * The bottom compartment of a UML class diagram box contains methods or operations (executable functions), which are generally denoted by parentheses.
  * A solid diamond in a UML class diagram represents a composition relationship, indicating a strong whole-part connection where parts are strictly dependent on the parent object's lifecycle.
  * Persistence denotes an object's lifetime, describing its ability to retain its state and exist beyond the execution period of the process that created it.
* **Cognitive Theory**
  * Schema theory proposes that human knowledge is structured and stored in memory as cognitive frameworks or units (schemata) that organize, interpret, and process information.

#### Database tools, formats and SQL facts

* **Microsoft Access:** The first version of the software (Access 1.0) was officially released in November 1992\.
* **SQL\*Plus Commands:** The instruction set serveroutput ON is an environment setting for the SQL\*Plus client tool used to display PL/SQL block output; it is not a native SQL or PL/SQL command.
* **MS SQL Server Components:** The platform includes the core Database Engine for storage, Reporting Services (SSRS) for report management, and Full-Text Search for advanced character data querying.
* **Relational Database Design:** Establishing inter-relationships between records links disparate data points, enabling complex queries that retrieve contextualized and relevant information tailored to specific tasks.
* **Database Reporting Tools:** Applications such as Tableau, Crystal Reports, and Alteryx connect to existing data sources to extract, analyze, and visualize information, rather than acting as raw data storage.
* **XML Structure:** Elements are the structural components defined by tags (e.g., \<color\>, \<brand\>) and are distinct from the actual data values they contain. These markup tags are enclosed within less-than (\<) and greater-than (\>) angle brackets.
* **JSON Schemas:** A schema serves as a foundational blueprint, providing a standardized method to dictate and validate the expected data format, required fields, and structural hierarchy within a JSON payload.
* **Data Query Language (DQL):** DQL is a subset of SQL focused exclusively on data retrieval, distinguished by consisting primarily of the single SELECT statement.
* **SQL Data Types:** The REAL data type is a floating-point format that provides 7 digits of precision.
* **Dynamic SQL:** This technique involves declaring string and integer variables to construct a SQL query dynamically at runtime, which is then executed using commands like EXEC.
* **Bibliographic Databases:** Systems like ERIC utilize a controlled vocabulary—an indexed list of standardized, specialized terminology—to ensure accurate and consistent subject retrieval.
* **UML Diagrams:** An association represents a general relationship between classes and is visually depicted as a simple connecting line.
* **Relational Keys:** A foreign key is a column in a database table that references the primary key of another table (e.g., an Artist table containing a genreID to link to a Genre table).

#### SQL data types, DDL, joins and indexes

* **BLOB Capacity:** A Binary Large Object (BLOB) stores large binary data objects, with standard database management systems supporting maximum capacities up to 4 gigabytes.
* **Boolean Data Type:** A Boolean data type is a primitive programming and database type designed to store binary logic values representing true or false.
* **Table Definition Syntax:** In SQL table definitions, the column name comes first, followed by the data type and optional constraints. A comma is required at the end of the line if it is not the last column in the sequence.
* **Dropping Columns:** The ALTER TABLE statement combined with the DROP COLUMN clause is standard SQL used to delete an existing column and its data from a table.
* **Date Differences:** The DATEDIFF function calculates the difference between two date values, making it ideal for determining elapsed days for events like billing cycles.
* **Right Outer Joins:** A right outer join returns all records from the right table and only the matched records from the left table, guaranteeing the inclusion of right-table records regardless of matches.
* **Subquery Placement:** Subqueries are valid and commonly used within SELECT, FROM, and WHERE clauses. SET statements do not allow for subqueries.
* **Index Categories:** Clustered and non-clustered indexes are the two primary structural categories used in relational databases to organize and accelerate data retrieval.
* **Temporary Tables:** Temporary tables store transient session data and are meant to be dropped or cleared regularly. In systems like SQL Server, they are prefixed with a hash symbol (e.g., `#table_name`) and are removed using the standard DROP TABLE command including that prefix.
* **DELETE Statements:** Omitting the WHERE clause in a DELETE statement removes every single record from the target table because there is no condition to filter the rows.
* **SQL Purpose:** SQL is a comprehensive language used to store, retrieve, and search or query information within relational database management systems.
* **UNIQUE Constraints:** Adding a UNIQUE constraint to an existing table requires all current rows to have unique values in that column. If duplicates already exist, the database cannot enforce the constraint and the statement will fail.

#### SQL Subqueries & Data Manipulation

* Subqueries can be integrated directly into Data Manipulation Language (DML) statements (`INSERT`, `UPDATE`, `DELETE`) instead of standard `SELECT` retrieval queries.
* An `INSERT` subquery selects a specific subset of rows from a source table and adds them into a destination table.
* The `CREATE TABLE AS SELECT` (CTAS) statement creates a new table and populates it using the filtered results of a query from an original table.
* Multi-table inserts allow a single source query to distribute rows across multiple target tables simultaneously, which eliminates repetitive queries and reduces redundant code.
* In Oracle, the conditional `INSERT ALL` statement routes and inserts rows into multiple separate target tables based on specified logical criteria.
* If a database system lacks native multi-table insert support, the behavior can be simulated using database triggers or stored procedures/functions.

#### SQL Set Operations

* Standard SQL set operators include `UNION`, `INTERSECT`, and `EXCEPT` (or `MINUS`).
* The `UNION` operator combines result sets from multiple queries vertically into a single dataset (analogous to adding names to the bottom of a list), whereas a `JOIN` combines columns horizontally.
* A `UNION` command combines `SELECT` statements and supports standard clauses like `WHERE`.
* The `EXCEPT` operator isolates data by returning only the rows from the first query that are not present in the second query's results.

#### SQL Grouping & Data Pivoting

* `ROLLUP`, `CUBE`, and `GROUPING SETS` are extensions used exclusively with the `GROUP BY` clause (not `ORDER BY`) to generate aggregate subtotals and grand totals.
* `ROLLUP` specifically generates hierarchical subtotals for the specified groupings along with a grand total row where all grouped columns evaluate to `NULL`.
* The `PIVOT` operator rotates data by converting unique values from rows into separate columns in the output table.
* Because the `PIVOT` operator typically aggregates data and collapses granular records, executing `UNPIVOT` cannot fully reverse the transformation and restores only a portion of the original information.

#### Regular Expressions (Regex) & Pattern Matching

* Regular expressions are specialized patterns used to search, match, and manipulate text data; they cannot evaluate, compute, or validate mathematical equation answers.
* A single period (`.`) acts as a wildcard representing any single character.
* Quantifiers dictate repetition: `{2,3}` requires the preceding character to appear two to three consecutive times; `{5,}` requires five or more occurrences; `{2}` requires exactly two.
* Grouping combined with a quantifier, such as `(Ma){2}`, matches the exact consecutive repetition of a substring sequence (e.g., "MaMa").
* Anchors and alternations like `^[S](haw|ea)[n]` filter for records starting (`^`) with 'S', followed by either "haw" or "ea" (`|`), and ending with 'n'.
* Character ranges like `[0-9]` match any single digit and can be integrated with exact strings to form strict patterns (e.g., `91[0-9]4`).
* The standard SQL `LIKE` operator pairs with wildcards (`%`) and bracketed character sets/ranges (e.g., `%[7][8][9]%` or `%[P][A-Z][T]%`) to find specific consecutive sequences anywhere within a string.
* The `NOT LIKE` operator explicitly excludes records containing a specified substring sequence.
* Case sensitivity in SQL pattern matching can be strictly enforced by applying a binary collation (e.g., `COLLATE Latin1_General_BIN`) to the query.

### Python, pandas and AI

* **Python & Pandas for Data Science**
  * **Pandas** is the standard Python library for 2D tabular data manipulation, operating fundamentally on the DataFrame structure.
  * The **`describe()`** method calculates key descriptive statistics (count, mean, standard deviation, min, max, quartiles) for a rapid numerical overview of dataset distributions.
  * The **`dropna()`** method filters datasets by removing any rows or columns containing null values.
  * Python functions are declared using the **`def`** keyword, and the **`**`** operator executes exponentiation.
* **Machine Learning & Artificial Intelligence**
  * **Artificial Intelligence** is a core branch of computer science focused on algorithms and systems that perform tasks requiring human intelligence.
  * **Reinforcement Learning** relies on agents learning optimal decision-making by interacting with an environment and receiving feedback via rewards or penalties.
  * A **Markov Decision Process (MDP)** requires four essential elements: states, a transition model, available actions, and a reward function.
  * **NLP Embeddings** map discrete text tokens into continuous dense vectors to capture semantic meaning and relationships.
  * **Confidence Scoring** allows individual AI subsystems to communicate uncertainty, enabling integrated systems to safely navigate ambiguous scenarios by weighing inputs appropriately.
  * **Fraud Detection Models** effectively minimize false positives while catching complex patterns by combining feature engineering, addressing class imbalance (e.g., using SMOTE), and deploying hybrid architectures like gradient boosting paired with autoencoders.
* **Robotics, Infrastructure & Economics**
  * **Robotics vs. AI:** Robotics is the physical machinery, while AI provides the cognitive software; AI integration shifts robot programming from rigid, line-by-line manual scripting to data-driven adaptability and learning from demonstration.
  * **Power Usage Effectiveness (PUE)** is the standard metric for data center energy efficiency, calculated as the ratio of total facility energy consumption to the energy used strictly by computing equipment.
  * **Technological Unemployment** is a primary economic concern as advanced AI and automation algorithms displace human workers across various sectors.

### Java, algorithms and programming fundamentals

#### Java operators, types and complexity

* **Operators & Syntax:**
  * The forward slash (`/`) is used for division, while the percent sign (`%`) is the modulo operator used to calculate the remainder of a division operation.
  * A single equal sign (`=`) is an assignment operator; a double equal sign (`==`) is required to evaluate equality within conditional boolean expressions (e.g., `if` statements).
  * Valid Java identifiers cannot contain spaces or reserved keywords. A string like `ifElse` compiles successfully as a name, even though it bypasses the all-caps convention for constants.
  * Utilizing external APIs, such as the `File` class from `java.io`, requires an explicit import statement to prevent the compiler from throwing a "cannot find symbol" error.

* **Data Types & Memory Allocation:**
  * `boolean` is a built-in primitive data type in Java, strictly holding true or false values.
  * The `char` primitive allocates 16 bits of memory, which allows Java to natively support Unicode character encoding.
  * Java implicitly handles widening conversions, automatically safely promoting smaller primitive types (like `short`) into larger ones (like `int`) without manual casting.
  * The total memory allocation for a multi-dimensional array is the product of its dimensions and the byte size of its data type (e.g., a $10 \times 5$ array of 4-byte elements allocates $10 \times 5 \times 4 = 200$ bytes).
  * The Java `Random` class generates pseudorandom numbers, meaning it relies on a deterministic mathematical algorithm rather than true environmental randomness.

* **Algorithms & Time Complexity:**
  * **Binary Search:** Initiates by isolating the middle element of a strictly sorted array to recursively eliminate half the search space, yielding an optimal time complexity of $O(\log n)$.
  * **Selection Sort:** Operates strictly in-place, meaning it swaps elements within the original array boundaries and requires zero additional or auxiliary memory.
  * **Merge Sort:** Because its recursive divide-and-conquer logic executes identically regardless of initial element arrangement, its best-case (and average/worst-case) time complexity remains tightly bound at $\theta(n \log n)$.
  * **Linear Iteration:** When sequentially executing two unnested loops of independent sizes ($M$ and $N$), the time complexity scales additively to $O(M+N)$.

#### Java Object-Oriented Programming & Classes

* A Java class implements an interface by matching the interface name and providing the required method implementations.
* Classes use the implements keyword to incorporate an interface.
* Declaring a class as final prevents other classes from creating subclasses from it.
* To instantiate a new class object in Java, declare the type, variable name, and assign it using the new keyword and constructor.
* The main method uses String\[\] args to accept and process command-line arguments.

#### Data Structures & Algorithms

* Sorted lists provide the highest searching efficiency by enabling binary search algorithms ($O(\log n)$).
* The addLast() method appends a new element specifically to the tail of a LinkedList.
* The poll method in the Queue interface retrieves and removes the front element.
* A double-ended queue (deque) allows insertion and removal at both ends, operating as either a queue or a stack.
* A graph loop is defined as an edge that originates and terminates at the same vertex.
* Dijkstra's algorithm is used to find the shortest path between two vertices on a weighted graph.
* Recursive search methods require a proper base case or exit point to prevent infinite recursion.
* A browser history serves as a real-world example of a doubly-linked list due to bidirectional traversal.
* A Map functions as an associative array by storing data in key-value pairs.
* A two-dimensional array can be conceptualized as a matrix of rows and columns.

#### Java Syntax, Arrays & Control Flow

* The fillOval graphics method fills an elliptical shape with the current color using specified bounds.
* The \!= operator checks if two variables are not equal.
* Layout managers like GridLayout are applied directly to a container using setLayout().
* The Java Random class uses a pseudorandom number generator algorithm.
* Java arrays use zero-based indexing, meaning the fifth element is accessed at index 4\.
* The LinkedList class can be used to instantiate a Deque.
* A standard array iteration loop starts at index 0 and iterates while less than myArray.length.
* The long primitive data type is appropriate for storing extremely large integer values.
* Placing one while loop inside the body of another creates a nested loop structure.

#### Programming fundamentals in Java

* **Programming Fundamentals & SDLC**
  * A computer program is a set of step-by-step instructions designed to complete a specific task or solve a problem.
  * Programming encompasses describing a problem in code and giving the computer specific instructions to solve it.
  * After writing code, the immediate next phase in the software development lifecycle is testing and debugging.
* **Java Syntax & Structure**
  * Java is strictly case-sensitive (e.g., keywords like public must be lowercase), and string literals require double quotes (") rather than single quotes (').
  * A Java source file must exactly match the name of the class it contains (e.g., class WelcomeWorld compiles via javac WelcomeWorld.java).
  * Standard Java naming conventions dictate that method names use camelCase and start with a lowercase letter (e.g., updateRates).
  * Strings are immutable in Java; methods like .toUpperCase() return a newly created string rather than modifying the original variable.
* **Data Types & Variables**
  * The long data type is used for large 64-bit integers (e.g., numbers in the billions) to prevent calculation overflow.
  * The int data type stores standard whole numbers without decimals, and is required for switch statements that evaluate integer cases.
  * The char data type represents characters based on their underlying integer ASCII/Unicode values (e.g., 65 maps to the uppercase letter 'A').
* **Control Flow & Loops**
  * An if statement block is skipped entirely if its controlling condition evaluates to false.
  * A while loop executes its code block continuously as long as its condition remains true.
  * A do-while loop evaluates its condition at the very end of the statement, guaranteeing that the code block executes at least one time.
  * A standard for loop requires three distinct components enclosed in parentheses and separated by semicolons: initialization, boolean condition, and an increment/decrement step (e.g., for(i=0; i\<10; i++)).
  * Infinite loops occur when a condition never evaluates to false. This typically happens if the control variable is missing an update step inside the loop or is incremented/decremented in the wrong direction.
* **Object-Oriented Programming & Built-in Classes**
  * Methods define the behaviors and specific actions that an object can perform when invoked.
  * The Java Random class uses a deterministic algorithm to generate sequences, meaning it produces *pseudorandom* numbers rather than truly random ones.
  * An operator is a specific symbol that represents a mathematical, logical, or relational operation and instructs the compiler to execute that action.

</details>

## 8. What shipped

Conducted in one session, in the order §6 set, and recorded below as *Session — conducting
batch two*. The student reader opened at **1 of 15** and closed at **15 of 15**.

| § | Item | Where it went |
|---|---|---|
| 6.1 | The broken `colou?r` examples | Fixed in two `script` cards, plus a contrast guard in `check_spelling.py`. Reading the table beside them found an older class of the same bug: eight control bytes where `\b` and `\a` had gone through non-raw Python strings. `check_markup.py` now fails on them |
| 6.2 | The zeros in `query_probe.mjs` | A reader, *a student on a SQL Server and Java course*, committed before any fix |
| 2 | Clustered index, `PIVOT`, `INSERT … SELECT`, `DATEDIFF` | A concept card each in *Indexes Explained*, *Aggregation* and *Subqueries*; a row in *Time-Series & Event Data* |
| 2 | `sp_executesql` | *The Injection Family*: a stored procedure that builds its query with `+` and runs it with `EXEC` is string formatting with a database at both ends |
| 2 | MDP, SMOTE, `dropna()`, `do-while`, schema theory | A sentence or a card in `ai`, `script` and `productivity`. Reading the RL cards found **DPO** expanded as *Data Protection Officer* in an RLHF title; the dictionary has both meanings now |
| 3 | UML | A new `eng` topic: the six line styles as claims about lifetime, composition over inheritance, object and sequence diagrams |
| 4 | SQL Server | **Not a product card.** The §2 rows could each be written as a comparison, so the dialect was the topic: a new `data` topic, *SQL Dialects — The Differences That Run Without an Error* |
| 4 | Java the language | One concept card on the existing Java topic, *The Rules a First Java Course States Too Strongly*, which is §5 turned into the question a student has |
| 5 | Claims not to copy | Each went in as the caveat in its row, never as the note's sentence: `SET` and subqueries, `LIKE` brackets, `DATEDIFF`, the Java rows |


# Content ideas — 839 candidates checked against the site, and the look they have to keep

> Source: a request to *update the plan with more content ideas to add, with the same clean
> look*. Filed as **a queue, not a record**: no card was written and nothing in `data/`
> changed. It is the fourth piece of incoming work to arrive as a list, and the first where
> this file wrote the list itself, so it got the treatment every list here gets, with less
> excuse for skipping it. **839 candidate phrases in 17 reader groups**, each checked two
> ways: a pattern over `data/*.html` with the generated acronym pages excluded, and
> `runSearch()` driven in Chromium on the built page the way `query_probe.mjs` does it. The
> whole list is kept in §8, because a scratch file is how queries evaporated before.

**The largest finding was not on the list.** The page's own heading is *Cycles, Concepts
&amp; Diagrams*, and **58 of 1,503 hand-written topics** carry anything beyond a concept
card, a table and a code block. Nine contain an inline SVG, and six of those are in `math`.
Fifteen of the twenty-nine hand-written domains have none at all. The components to draw
with already exist, follow the theme, and most are used in exactly one place. §2.

**The list came down the way lists here do.** Of 839 phrases, **81 are owned by a title**,
452 are mentioned somewhere and no title owns them, and **306 are absent**. 238 return
nothing from search outside the acronym dictionary. The count of owned phrases was 125 on
the first pass and 107 on the second, and both were wrong: see §3. What is worth writing is
about thirty-five cards, grouped in §4, and the answer is allowed to be fewer.

**"The same clean look" is checkable, and it has one hole.** The look is seven everyday
components, ten shapes and six color classes, counted in §1. Everything about it is gated except one thing: a
class in the content that no rule in `style.css` defines. Nine table cells use one today.

**And one kind of content needs no card at all.** There are 102 learning paths and none is
named for an exam, on a site whose header reads *CompTIA, Tech &amp; Life Reference*. A path
is an order over topics that exist, so it adds nothing to the page's look. §5.

## 1. The look, measured — what "the same clean look" is made of

A class census over the 35 files in `data/`: 294 distinct class names, and the look a
reader sees is a short list of them. The first table is the part every topic uses.

| What the reader sees | Class | Uses | Domains |
|---|---|---|---|
| A card: label, title, prose | `concept-card` | 4,357 | 30 |
| A table | `ref-table` | 2,412 | 30 |
| The sentence under a table | `concept-desc verdict` | 2,756 | 29 |
| Code | `code-block` | 821 | 28 |
| A pointer to another card | `xref` | 549 | 28 |
| A claim with a date on it | `volatile` | 47 | 11 |
| A link off the site | `extlink` | 42 | 4 |
| Color | `c-cyan` 3,358 · `c-amber` 3,001 · `c-muted` 1,646 · `c-green` 446 · `c-red` 295 · `c-purple` 17 | | |

`ai-table` is the older table design, 358 uses in 16 domains. `CONTRIBUTING.md` already
says not to use it for new content and not to convert what exists.

The second table is the part almost nothing uses. These are the shapes, counted by how
many hand-written topics carry each. A topic can carry more than one.

| Shape | Classes | Topics |
|---|---|---|
| Card grid | `card-grid` with `g-card`, and the one-off grids `zt-pillars`, `topo-grid`, `diamond-grid`, `pki-flow` | 24 |
| Numbered rows, for a cycle or a ranked list | `kc-row`, `lifecycle` with `lc-step`, `nist-row`, `owasp-item` | 13 |
| Callout bar | `info-bar` | 9 |
| Inline SVG | `topo-svg`, `math-svg`, `asl-hand`, `role-svg` | 9 |
| Step tiles, for a sequence | `dora-seq`, `flow-step`, `ml-flow`, `boot-seq`, `pt-phase` | 6 |
| Layer stack | `layer-stack` | 2 |
| Tree, and permission bits | `tree`, `perm-row` | 2 |
| Matrix | `risk-matrix` | 1 |
| Widget | `url-codec-wrap` | 1 |
| Image file | `asl-chart` | 1 |

**The names are historical and the components are not.** `dora-seq` is a flex row of
tiles that wraps, and it was written for one DHCP sequence. `kc-row` was the kill chain.
Every one of them has its rules in `style.css` and no fixed count of items. Reuse them
under the names they have. Renaming is a redesign, and it moves nothing for the reader.

**So the contract for new content is five rules, and four of them are already gated.**

1. A topic is the canonical skeleton in `CONTRIBUTING.md` and a card is a `concept-card`.
   `check_markup.py` proves it is well-formed and `lint_content.py` holds the conventions.
2. A table is a `ref-table`, and it is followed by a `concept-desc verdict` that names a
   row. `lint_content.py` counts the tables that end a card without one.
3. A color is one of the six classes above or `style="color: var(--…)"`. A hex literal
   fails the build, and so does a `var()` that is never declared.
4. A picture is inline SVG colored by classes in `style.css`. No image host, no font from
   elsewhere and no iframe: `netlify.toml` sets `default-src 'none'` and the smoke test
   asserts zero off-site requests.
5. A shape reuses a component from the second table before it adds one. A new component
   is a design change. It owes the smoke test a theme check with presence asserted before
   behavior, the mobile gate at 375 px, contrast in both themes, print, and
   `page_budget.py`. The contrast half is by hand until the topic is in the set
   `a11y_test.mjs` scans, which the last record named and did not build.

**The hole is in rule 3.** Fifteen class names are used in content and have no rule in
`style.css`. Three of them were meant to color something and color nothing:

| Class | Where | What it was meant to be |
|---|---|---|
| `c-yellow` | 9 table cells in 6 files: `cloud` 3, `web` 2, `blueteam` 1, `redteam` 1, `script.05-platform` 1, `script.06-admin-automation` 1 | The caution tone between green and red. The house class is `c-amber`. The cells beside them use `c-red` and `c-green`, not `c-amber` as this cell first said. Fixed, see §9 |
| `m` | 61 spans in code blocks: `cs` 27, `infra` 19, `sec` 15 | A number literal. This is a Pygments token name; the house token is `num` |
| `nd` | 1 span in `cs` | A decorator, also a Pygments name |

The other twelve are `layer-1` to `layer-7` on the OSI stack and five one-offs. They were
counted and not read. **`c-yellow` is failure 6 in the operating manual, by name.** Its
guard was *grep `style.css` for the utility class before using one*, which is a habit and
not a gate, and nine cells have got past it since. It is the `var(--bg1)` bug that
`check_css_vars.py` was written for, one layer over: a name that does not exist, failing
silently, and producing a plausible wrong color in place of a missing one.

## 2. The site is named for diagrams, and 58 topics draw anything

| | Hand-written topics |
|---|---|
| All | 1,503 |
| Carry any shape from §1's second table | **58**, 3.9% |
| The same, not counting a callout bar as a shape | 52 |
| Contain an inline SVG | **9**: `math` 6, `net` 1, `productivity` 1, `eng` 1 |
| Domains with no shape at all | **15 of 29**: `blueteam`, `career`, `cloud`, `cs`, `data`, `devops`, `endpoint`, `hw`, `infra`, `m365`, `mind`, `quotes`, `redteam`, `shortcut`, `web` |

**Fifty of the 58 carry an all-caps badge, which is mostly the mark of the first cards**:
*REFERENCE MODEL*, *VISUAL MODELS*, *6-PHASE CYCLE*. They are the OSI stack, the
topologies, DORA, the kill chain, the boot chain and the risk matrix. 194 topics have a
badge like that, so a quarter of them have a shape. **Of the other 1,309 topics, eight
do**: one zero-trust card, the ASL topic, and six in `math`, each
drawn on purpose. The programmes that wrote everything else used the first table in §1 and
nothing from the second. Phase 8 found this shape in depth, as the first accumulation risk:
the house form improved and the earlier content was never revisited. This is that risk
running the other way. The early form had pictures, and the later content never picked
them up.

**90 titles name a shape, and 75 of those draw none.** The words counted are *flow*,
*lifecycle*, *handshake*, *cycle*, *pipeline*, *chain*, *hierarchy*, *topology*, *layer*,
*tree*, *diagram*, *anatomy*, *loop*, *pyramid*, *matrix*, *ladder*, *graph*, *sequence*,
*stage* and *phase*. The list is generous. *Supply chain* and *Microsoft Graph* are on it,
and neither promises a picture. A looser list that adds *model*, *process*, *path* and
*structure* gives 139 of 162, and that number should not be quoted.

**Four of the 75 are about pictures and contain none.** `eng` *UML — Class, Object &amp;
Sequence Diagrams, and the Diamond Everybody Draws Backwards* describes six line styles in
words. Its table's first column reads *Hollow diamond, at the whole* and *Hollow triangle,
dashed line, at the interface*. That column is a description of a drawing. `career` *Diagrams That Explain — The Small Number of Shapes
Worth Using* does not show a shape. `hw` *Motherboard Anatomy — Chipsets, PCIe Lanes &amp;
the Block Diagram* has no block diagram. `ops` *Priority, Impact &amp; Urgency — A Matrix
People Actually Apply* has no matrix, and `grc` *Risk Management Lifecycle* already
carries the component.

### The rule for a picture, which is the rubric's one test turned sideways

**A picture earns its place when it shows a location, an order or a containment that the
prose can only assert.** `net` *Network Topologies* is the model. Its verdict says the five
diagrams hide the difference between physical and logical, and that the only row that
matters is where the single point of failure is. That is a judgement about the pictures.
A diagram that restates its table is the picture version of a restated verdict, and the
rubric's fix for that is to cut it.

Twenty to draw, in the order the evidence ranks them. Every one uses a component that
exists, and *inline SVG* below means drawn with the `topo-svg` or `msv-*` rules already in
`style.css`. That none of the twenty needs a line of new CSS is a claim, and §7 says how to
test it on one topic first.

| # | Topic | What to draw | Component | What the picture says that the table cannot |
|---|---|---|---|---|
| 1 | `eng` *UML* | The six lines | Inline SVG in the table's first column | The card already says which mark is drawn the wrong way round. It should be visible |
| 2 | `career` *Diagrams That Explain* | The shapes it recommends | `card-grid` of small SVGs | A card about choosing a shape, read without seeing one |
| 3 | `hw` *Motherboard Anatomy* | The block diagram the title names | Inline SVG | Which lanes come from the CPU and which from the chipset, which is the card's whole argument about budget |
| 4 | `ops` *Priority, Impact &amp; Urgency* | The matrix | `risk-matrix` | The cell where two teams disagree is a position, not a sentence |
| 5 | `eng` *SDLC Models* | The V | Inline SVG | Each test level sits opposite the design level it checks. That pairing is the model |
| 6 | `net` *Spanning Tree* | Three switches in a triangle, one port blocked | `topo-svg`, with `topo-hot` marking the port | Where the block is, and what loops when it is removed |
| 7 | `net` *TCP vs UDP* | The handshake and the teardown | `dora-seq` | The half-open state has a position, and a SYN flood lives in it |
| 8 | `net` *NAT in Practice* | One flow, with the address pair rewritten at each hop | `dora-seq` | Hairpinning is a path, and the failing one is the one that turns back |
| 9 | `sec` *OT vs IT &amp; the Purdue Model* | The levels | `layer-stack` | The boundary between IT and OT is a line between two layers |
| 10 | `sec` *Network Security Architecture* | Zones, and the directions allowed between them | `topo-svg` | The arrow that is missing. Egress filtering is an absence |
| 11 | `cs` *Trees* | The same seven keys, balanced and degenerate | Inline SVG | The card is titled *An Unbalanced BST Is a Linked List With Extra Steps*. That is a picture |
| 12 | `cs` *Caches &amp; the Memory Hierarchy* | The ladder, with the numbers on it | `layer-stack` | The gaps between rungs are orders of magnitude, and a table flattens them |
| 13 | `cs` *Merkle Trees* | One changed leaf, and the hashes that change with it | Inline SVG | The path from leaf to root is the proof |
| 14 | `military` *OODA Loop*, *The Intelligence Cycle* | The cycle | `lifecycle`, used in two topics today | The site's heading begins with *Cycles* |
| 15 | `blueteam` *Detection Tuning &amp; the Pyramid of Pain* | The pyramid | `layer-stack` | Cost to the attacker rises with height, and the cheap indicators are the wide ones |
| 16 | `devops` *CI/CD Pipeline Design* | Stages, with the gate between them | `dora-seq` | A gate is a position between two stages |
| 17 | `cloud` *Azure Hierarchy, RBAC Scopes &amp; Policy* | Management group to resource | `layer-stack` | Inheritance runs one way, and the picture has a direction |
| 18 | `infra` *Processing Order &amp; Precedence* | LSDOU as a stack | `layer-stack` | The last writer wins, and last is at the bottom |
| 19 | `m365` *Mail Flow* | The path a message takes | `dora-seq` | Where a message can die, in order |
| 20 | `web` *Flexbox*, *CSS Grid* | The axes | Inline SVG | Main axis and cross axis are directions |

**What the ASL records already established, and it applies to every row above.** A
drawing is a claim, and the check is weaker than a source: render it at size and read it
against its own description. That caught four hands on the first pass. A caption needs
`--cyan-2` and not `--cyan` to pass contrast in light mode. axe skips single-character
text, so a clean scan is not evidence about one-letter labels. A grid fits three to a row
under 640 px, and its media query goes below the base rule. And the theme check has to
click, which is how the open palette was found. None of that needs rediscovering.

## 3. 839 candidates, by who would ask

The census groups its queries by reader because that is how the gaps cluster. This list
did the same. Six groups are exam candidates, because 16 of the 30 domain headers carry a
certification tag and no reader in `query_probe.mjs` is revising for one. Four are
courses: the calculus that `math` follows, the software engineering and Java that the
earlier batches named, and the two a computer science degree puts beside them. The rest
are the Human, Growth and Reference chips.

Each phrase was classified by the strongest place it appears. *Owned* means a topic title
or a concept-card title contains it, in the sense that reader means. *Mentioned* means it
is in the prose and no title carries it. *Absent* means it is nowhere in hand-written
content in that sense. *Zero* is what search returns once the acronym dictionary is set
aside.

| Reader | Phrases | Owned | Mentioned | Absent | Zero |
|---|---|---|---|---|---|
| A Security+ candidate | 86 | 16 | 52 | 18 | 16 |
| A Network+ candidate | 83 | 10 | 55 | 18 | 19 |
| An A+ candidate | 66 | 6 | 32 | 28 | 14 |
| A CISSP or SecurityX candidate | 54 | 3 | 19 | 32 | 23 |
| A CySA+ candidate | 52 | 8 | 36 | 8 | 7 |
| A Linux+ candidate | 57 | 9 | 36 | 12 | 10 |
| A calculus student | 60 | 1 | 39 | 20 | 12 |
| A student on a discrete maths or theory course | 41 | 2 | 16 | 23 | 19 |
| A student on an operating systems or compilers course | 33 | 4 | 15 | 14 | 7 |
| A student on a software engineering or Java course | 51 | 5 | 24 | 22 | 8 |
| Somebody at a keyboard, looking something up | 40 | 3 | 15 | 22 | 16 |
| A reader of the philosophy domain | 48 | 4 | 28 | 16 | 19 |
| A reader of the mind domain | 27 | 0 | 20 | 7 | 5 |
| A student building a study routine | 38 | 3 | 22 | 13 | 8 |
| Somebody building a career, veterans included | 39 | 3 | 19 | 17 | 18 |
| Somebody reading military structure | 32 | 3 | 17 | 12 | 9 |
| Somebody looking for the source of a line | 32 | 1 | 7 | 24 | 28 |
| **All** | **839** | **81** | **452** | **306** | **238** |

**Three things the table says.**

- **The site is a mention deep on the exams and a card deep on almost none of them.** Of
  the 398 exam phrases, 52 are owned, 230 are mentioned and 116 are absent. By exam, the
  share present in any form runs CySA+ 85%, Security+ 79%, Linux+ 79%, Network+ 78%, A+
  58%, and CISSP or SecurityX 41%. The two lowest are the Windows desk and the theory,
  which §4 comes back to.
- **The mind domain owns none of its 27.** Twenty are mentioned, and the mentions are
  mostly in other domains: `depress` appears once on the site, in `productivity`.
- **The quotes domain is the least covered against its own premise.** 24 of 32 names are
  absent from a domain whose subtitle is *with the work cited, and the misattributions
  named*.

**What these numbers are not.** The exam phrases were written from memory of the outlines.
The outlines were not fetched, so this is a sample of objective vocabulary and not a
coverage figure for any exam. *Mentioned* is an upper bound on coverage, because a mention
can be the other sense of the word. And *absent* is a statement about a phrase. The
calculus group is the proof: `integration by parts` is absent and the cheat sheet has a
row named *By parts*.

### The owned count was wrong twice, and the second error is the site's oldest finding

The first pass said **125 owned**. The matcher put a trailing word boundary on every
pattern and compiled any pattern containing a capital letter case-sensitively. So
`Kerberoast` could not match inside *Kerberoasting*, and `NTFS permissions` missed a topic
titled *Share vs NTFS Permissions*. Fixed, the count was **107**.

Then the owner of each of the 107 was read, and **26 came off**. The title that owned
the phrase was about something else: the other sense of the word, or a longer word that
begins the same way.

| Phrase | The title that owned it |
|---|---|
| `certificate signing request`, as `CSR` | *SSR, SSG, ISR &amp; CSR*, which is client-side rendering |
| `loopback address` | *Processing Order &amp; Precedence — LSDOU, Enforcement &amp; Loopback* |
| `amplification attack` | *You Pay for Cheap Writes in Read and Space Amplification*, in the LSM topic |
| `out-of-band management` | *Out-of-Band Verification Is the Key*, in a social engineering card |
| `common criteria` | *The CC (Common Criteria) Control Families*, which is SOC 2's |
| `journaling` | *Filesystems From the Inside — Inodes, Journaling &amp; Crash Consistency* |
| `second-order thinking` | *Second-Order Injection Passes Every Test* |
| `cynicism` | *Exhaustion · Cynicism · Inefficacy*, in the burnout card |
| `bit shift` | *Shift Left &amp; Wire Into CI* |
| `glba`, as `Gramm` | *The sudoers Grammar, and the Commands That Are a Root Shell* |

The other sixteen are the same shape: `lfi rfi` found *RFI, RFP, RFQ*, `efs` found AWS
EFS, `java generics` found TypeScript's, `virtual desktops` found VDI. **A quarter of what
a title appeared to own, it owned in another sense.** *Knowledge integration* counted this
for the first time, nine of a reader's first sixteen misses. *csvistool* found it in
*stack* and *queue*. It is the reason every `want` in the census names a topic and not a
count. The final figure is **81**. The 452 mentioned phrases were not read one by one, so
the same error is still in that number at some rate nobody measured.

## 4. What is worth writing — clusters, not phrases

A definition is not a card. The 306 absent phrases are mostly definitions, and the filter
is the rubric's one test: a question somebody has, and a sentence the table could not have
supplied. Where several absent phrases are one question, they are one row below. Every
count is a grep over `data/*.html` with `acronym.html` excluded.

**Every sentence in the fourth column is a draft, written from memory in a container that
fetched nothing.** It is there to show the card has an argument, which is the rubric's
test. It is not there to be copied. *Study notes, batch two* §5 found twelve confident
claims that should not reach a card as written, and the same treatment applies to these
before anything ships.

### Security and networking — the words the exams use and the site does not

| # | Cluster | On the site today | Lands in | The sentence, as a draft |
|---|---|---|---|---|
| 1 | **Block-cipher modes** | `ECB` 0, `CTR` 0, *mode of operation* 0. `CBC` 4 and `GCM` 1, all in `sec`, named and never explained | `sec`, a card in *Cryptography Algorithm Reference* | *AES-256* is half a sentence. The mode decides whether equal blocks of plaintext stay visible in the ciphertext, and ECB leaves them visible |
| 2 | **The formal models**: Bell-LaPadula, Biba, Clark-Wilson, Brewer-Nash | 0 each. `grc` has *CISSP — 8 Domains Overview* and two domains carry the SecX tag | `sec`, in *Access Control Models*, one card and 2,742 characters today | Bell-LaPadula and Biba are one diagram read in opposite directions. The first stops secrets flowing down and the second stops bad data flowing up |
| 3 | **Zero trust's two boxes**: the decision point and the enforcement point | *policy enforcement point* 0, *policy decision point* 0, `800-207` 0, against three zero-trust topics | `sec`, *Zero Trust — Never Trust, Always Verify*, with a diagram | Zero trust is something that decides and something that enforces, and most products sell the second |
| 4 | **Biometric error rates**: false acceptance, false rejection, the crossover | *biometric* 9 mentions; the three rates 0 | `sec`, *Multi-Factor Authentication — Layers of Proof* | The crossover rate is for comparing sensors. Where the threshold is set is a separate decision about which error you can afford |
| 5 | **The fraud controls**: separation of duties, dual control, job rotation, mandatory vacation | *separation of duties* 1; the other three at most 1 between them | `sec`, *The Insider Threat Program* | Mandatory vacation is a detective control. A fraud that needs its author present stops working when they are away |
| 6 | **Maximum tolerable downtime** | 0, against `RTO` 28 | `ops`, a row in *BCP / DR — Key Metrics* | An RTO is a target. The maximum tolerable downtime is the limit it has to fit inside, and the business sets that one |
| 7 | **Agreement types**: MOU, MOA, MSA, SOW, NDA, BPA | *memorandum of understanding* 0, *master service agreement* 0 | `grc`, *Third-Party Risk* | Which of these can be enforced, and which only records an intention |
| 8 | **Race conditions and TOCTOU** | *race condition* 3, all in passing; `TOCTOU` 0 | `sec`, beside *The Injection Family* | The check and the use are two moments, and the attack lives between them |
| 9 | **Reading interface counters** | *CRC error*, *input error*, *runt*, *late collision* 0 each; *duplex mismatch* 2 | `net`, *Network Troubleshooting — A Systematic Approach* | A duplex mismatch has a fingerprint: late collisions on the half-duplex end and CRC errors on the other |
| 10 | **Which route wins** | *administrative distance* 0, `VLSM` 0; *longest prefix* 1, and that one is in `script` | `net`, *Routing Protocols — How Routers Find the Best Path* | The most specific route wins before trust is consulted. Administrative distance only decides between sources that offer the same prefix |
| 11 | **The physical layer's vocabulary**: attenuation, T568A and B, MDF and IDF, the demarc, TDR and OTDR, the toner probe | 0 each | `net`, *Structured Cabling, Racks &amp; Fiber in Practice* and *The Field Toolkit*, with the pinout drawn | The demarc is where the fault stops being yours, which is why it is the first thing to find |
| 12 | **LLDP and CDP** | 0 | `net`, *Network Documentation That Stays Current* | A switch already knows what is plugged into each port. Documentation that asks the neighbors does not go stale the same way |
| 13 | **Syslog severity** | `syslog` 18 mentions; the eight levels as a table 0 | `ops`, *Structured Logging &amp; Log Pipelines* | Severity is chosen by whoever wrote the log line, so it records an opinion formed before your incident existed |

### The desk and the exam

| # | Cluster | On the site today | Lands in | The sentence, as a draft |
|---|---|---|---|---|
| 14 | **The Windows repair ladder**: Safe Mode, SFC and DISM, System Restore, the recovery environment, reset | *Safe Mode* 0, *System Restore* 0, `WinRE` 0; *blue screen* or *stop code* 2 | `endpoint`, a new topic. `ops` *"Why Is My Laptop Slow?"* is the model | Work down from the repair that keeps the most. Each rung gives up more of the machine's state for a better chance of booting |
| 15 | **The built-in tools and the Run box** | `chkdsk`, `diskpart`, `robocopy`, `msconfig`, `regedit`, `pathping` 0 each. `ncpa.cpl`, `appwiz.cpl`, `devmgmt.msc`, `msinfo32`, `dxdiag` 0 each | `shortcut`, a lookup beside *System &amp; General*. Short by design | `robocopy /MIR` deletes at the destination. That is the flag's meaning and its commonest accident, and `linux` already has the same card about a trailing slash |
| 16 | **Malware removal as a sequence** | *malware removal* 0 | `ops` or `threat`, as `dora-seq` | The order is the content: quarantine before anything is cleaned, restore points off before the scan and back on after it, and the user's education last |
| 17 | **Connectors, to recognize by sight** | `RJ11` 0, *F-type* 1, *Lightning* 0, in a topic that is one card | `net`, *Cabling, Connectors &amp; Ethernet Standards*, as the site's second picture grid | A+ asks for a connector by its shape, and the card describes it by its name |
| 18 | **Excel an administrator uses** | `XLOOKUP` 0, `VLOOKUP` 0, *pivot table* 0, *conditional formatting* 0. The domain's subtitle says *Excel* and the topic is 1,621 characters | `shortcut`, *Microsoft Office (Excel/Word)*, linked to `data` *Aggregation* | `VLOOKUP` defaults to an approximate match, so the common mistake returns a plausible wrong row and no error |
| 19 | **Performance-based questions** | *performance-based* 0, `PBQ` 0, *test anxiety* 0 | `productivity`, a card in *Exam Technique* | The simulations usually come first and take the most minutes, so the order you answer in is a decision |
| 20 | **Exercise and learning** | *workout* 0. Exercise is mentioned beside study in two topics, and no card is about it | `productivity`, beside *Sleep* | Condition, not a sentence: see below |

**Row 20 is about the picture at the top of every page.** `Img/Studying-Tips.png` teaches
four things: sleep patterns, the 25 and 5 Pomodoro, a workout timeframe, and naps. Sleep
has a topic, and naps are in it. Pomodoro is a card in *Time Management*. The third pillar
says *20 minutes of moderate exercise before study* and *exercise four hours after
learning*, and those two numbers are in the image and nowhere in the text. They are the
one part of the page's first screen that nothing on the site has checked. The card either
cites the study behind each number or does not repeat the number.

### The theory under the tools

| # | Cluster | On the site today | Lands in | The sentence, as a draft |
|---|---|---|---|---|
| 21 | **Computability**: Turing machines, the halting problem | *Turing* 0, *halting* 0, *decidable* 0 | `cs`, a card in *P, NP &amp; Knowing When to Stop Looking for an Exact Answer* | No tool can decide what an arbitrary program will do, which is why every scanner settles for patterns and every scanner misses or over-reports |
| 22 | **Regular and context-free** | *context-free* 0, *pumping* 0 | `cs`, *String Algorithms — Matching, Edit Distance &amp; Where Regex Fits* | *You cannot parse HTML with a regular expression* is a theorem about nesting, not an opinion about style |
| 23 | **Detecting and correcting errors**: parity, CRC, Hamming | *Hamming* 0; `CRC` in one `cs` card | `cs`, linked to `hw` *Memory Deep* for ECC | Detection and correction are different purchases. A CRC can only tell you to ask again, and ECC memory fixes the bit without asking |
| 24 | **Bitwise operations** | *bitwise* 0 | `cs`, linked to `net` subnetting and `linux` permissions | A subnet mask and a permission mask are the same move: AND against a mask |
| 25 | **The classic synchronization problems** | *priority inversion*, *producer-consumer*, *dining philosophers* 0 each | `cs`, *Deadlock &amp; Livelock* | Priority inversion is the least important task holding up the most important one, and the fix is to lend it the priority |
| 26 | **Test design**: equivalence classes, boundary values, mutation testing | 0 each | `script`, *Testing Strategy — Why and How to Test* | Coverage counts the lines the tests ran. Mutation testing counts the bugs they would have noticed |
| 27 | **Stack, heap and the segmentation fault** | *segmentation fault* 0, *linker* 0, *the heap* 0 | `cs`, *Memory Layout &amp; Cache Locality* | A segmentation fault is the operating system doing its job. The mistake happened earlier, and somewhere else |

### The human domains, and the quotes

| # | Cluster | On the site today | Lands in | The sentence, as a draft |
|---|---|---|---|---|
| 28 | **Low mood** | `depress` once on the whole site, in `productivity` | `mind` | Condition, not a sentence: see below |
| 29 | **Listening, and saying the uncomfortable thing** | *active listening* 0, *assertive* 0. *Communication &amp; Relationships* is four cards in 928 characters | `mind`, a deepening and not a new topic | The topic has four headings and no argument yet, which is Phase 8's thin shape in a topic that escaped the count by having four cards |
| 30 | **The programs a separating service member can use** | `SkillBridge` 0, `CLEP` or `DSST` 0, *Joint Services Transcript* 0, `USAJOBS` or *federal resume* 0, `TSP` 0, *VA loan* 0 | `military`, *Transitioning Out*, whose two cards are already titled for it | Every row is a dated claim about somebody else's program. Fact anchors in the same commit, or it does not ship |
| 31 | **The rival schools**: Epicureanism beside Stoicism, Confucianism beside Taoism | `Epicur` 0, `Confuci` 0 | `philosophy`, one topic each | Epicurus is remembered for indulgence and taught the opposite. Confucianism and Taoism answer one question in opposite directions |
| 32 | **Computing lines, with the paper cited** | Kernighan, Brooks, Hoare, Hopper 0 each; Knuth 1, in `cs` | `quotes`, a new topic | See the gate below |
| 33 | **The named laws**: Conway, Goodhart, Brooks, Hyrum, Postel, Chesterton's fence, Hofstadter | Conway 4 and Goodhart 1, both in `eng`; the rest 0 | `quotes`, linked from `eng` | Several of the wordings people quote belong to somebody other than the name on the law |
| 34 | **Strategy lines** | *Sun Tzu* 0, *Clausewitz* 0; Moltke 1, Eisenhower 1 | `quotes`, linked from `military` | See the gate below |
| 35 | **Report and order formats**: 9-line, METT-TC, date-time group, MGRS, WARNO and FRAGO, CCIR | 0 each; `SALUTE` and `SITREP` are present | `military`, as rows in *Military Communication Standards* and *MDMP &amp; the OPORD* | A lookup, short by design, like the ten the measured state already lists |

**Row 28 has a condition in place of a sentence, and it is the row to be most careful
with.** A domain with *Anxiety*, *Burnout*, *Motivation*, *CBT and DBT* and *Getting
Professional Help* has no card for the commonest reason somebody opens it. *Anxiety* set
the precedent: the scope sentence says it is not a diagnosis, and the DSM link was fixed to
point at the source. A low-mood card follows that precedent, ends at *Getting Professional
Help*, and is not written from memory.

**Rows 32 to 34 have a gate the rest do not.** The domain's premise is the citation.
*Sourcing a Quotation* is the method card, and it says a line is real when the work can be
named. This container fetched nothing, so every attribution in those three rows is
unchecked. A line ships with its source read, or it is listed under *Misattributed*, or it
is left out.

**The order to write in.** Rows 1, 9, 10, 14 and 19 first. Each has a fingerprint, a
count of zero where the site already has the host topic, and a reader the header
advertises to. One wave is one domain and one theme, so that is four commits and not one.

## 5. Exam paths — order, with no new content

| | |
|---|---|
| Learning paths | 102 |
| Named for an exam | **0**. `paths.json` has *Security+* 0 times, *CySA* 0, *PenTest+* 0, *Linux+* 0, *CISSP* 0, and *Network+* and *A+* once each, in a blurb |
| Domain headers carrying a certification tag | 16 of the 30 |
| What exam mode can be scoped to | All domains, one domain, the study list, or what is due. Not a path |
| What a print pack can be scoped to | A domain, **a path**, or the study list |
| The topic about choosing a certification | `eng` *Cert Roadmaps — Choosing a Path*, one card, 1,590 characters, and one of the seven thin topics |

**A path is an order over topics that exist.** It is rendered by the study tools as a
checklist, so it adds no component, no color and no card. An exam path is a print pack the
day it is written. `network-foundations` already says in its blurb that it is *the path a
Network+ syllabus takes*, and it is named for the subject and not the exam, so a reader
looking for the exam does not find it.

**Writing one is also an audit.** A path ordered by an exam's objective domains needs a
topic for every step. A step with nothing to point at is a candidate with a named asker,
which is stronger evidence than a phrase from §3.

Three things to settle before the first one:

1. **The outline is somebody else's document and it changes.** An exam code is a dated
   claim. It gets a fact anchor in `paths.json`'s commit, and the outline is fetched and
   read first. This file's 398 phrases are not a substitute for it.
2. **A path names the objective domains. It does not reproduce the outline.**
3. **`check_paths.py` gates *0 hand-written topics off a path*, and an exam path does not
   move that number.** It adds steps over topics that are on a path already, so the
   *Learning paths* row changes in paths and steps only.

**Named and not built: a path as a scope for exam mode.** `stScopeOptions()` offers
domains. Adding paths is one option group in a select, it is the one feature named for
exams, and it is code and not content. The smoke test would have to cover it. The
condition is that an exam path exists first.

## 6. Decided against, or not this file's call

| Idea | Verdict | Why |
|---|---|---|
| A Java language track | **Stays decided.** 22 of the 51 phrases in that group are absent, and 12 of those are Java the language | *Study notes, batch two* §4 called it a second beginner track squeezed into one card and shipped one card. The evidence that would reopen it is the evidence UML had: a second batch of notes asking for the same thing |
| Calculus beyond the course | **The owner's syllabus decides** | `math` follows one course, chapter by chapter. Newton's method, linear approximation, partial derivatives, Euler's method, integrating factors and hyperbolic functions are absent, and nothing here knows whether the course teaches them. What a revision domain usually wants next is worked examples, and that is a different request |
| A theory-of-computation domain | **Cards in `cs`, not a domain** | Rows 21 and 22 are two cards. *Knowledge integration* §3 set the rule: a domain is what you build when the cards exist and cannot be filed |
| A UX domain | **Still deferred** | The condition was six cards in `web`. There are four |
| Symptom phrases in existing cards | **No** | `query_probe.mjs` calls this kind 3 and forbids it. Row 14 is a new topic because the causes are absent, which is the test for kind 2 |
| Converting `ai-table` to `ref-table` | **No** | `CONTRIBUTING.md`: that is a redesign |
| Anything fetched from another host | **No** | The CSP and the smoke test both refuse it, and that refusal is part of the look |

## 7. Before any of this is written

1. **Fix the hole in the look first, as its own commit.** Nine `c-yellow` cells become
   `c-amber`, and `m` and `nd` become the house tokens. It is mechanical, so by
   `CONTRIBUTING.md`'s own rule it does not share a commit with content. Prove it with
   `make equiv`: the nine cells and 62 spans change computed color and nothing else does.
2. **Then gate it.** A class in `data/*.html` with no rule in `style.css` should fail
   `make check`, the way an undeclared `var()` does. `check_css_vars.py` is the place and
   its docstring is already the argument. It needs an allow list for the twelve structural
   names, read first, and a self-test.
3. **Put the readers into `query_probe.mjs` before the first card.** Two are worth
   tracking: *somebody revising for a CompTIA exam*, seeded from the daggered phrases in
   the six exam groups of §8, and *a student on a theory course*. Each `want` names the
   topic being written into, so a wrong-sense result scores as the miss it is. §3 is the
   argument for that.
4. **`near_duplicates.py --title` before rows 2, 3, 13 and 16.** Each lands beside content
   that exists: access control models, three zero-trust topics, several logging topics,
   two malware-analysis topics.
5. **One picture first, measured, before twenty.** Row 1 of §2. If the UML lines cannot be
   drawn in the table's first column without a new rule, §2's claim that the wave needs no
   CSS is false, and that is worth finding out on one topic.
6. **Budget.** `page_budget.py` has room for about 745 topics. Thirty-seven hands cost
   about 30 KB, so twenty diagrams are a rounding error against the byte budget. Run it
   anyway. A picture grid is where `content_elements` goes, and row 17 of §4 is one.

## 8. The candidates, by reader

All 839, so the next session starts from what this one measured. A dagger marks a phrase
whose search returns nothing outside the acronym dictionary. *Owned* is after the
wrong-sense correction in §3.

<details>
<summary>839 phrases in 17 groups</summary>

#### A Security+ candidate — 86

* **Absent (18):** `control categories` · `directive control` · `policy enforcement point`† · `honeyfile`† · `backout plan`† · `steganography`† · `data masking` · `key stretching`† · `vm escape` · `side loading` · `bloatware`† · `time of check`† · `snmp trap`† · `identity proofing`† · `ephemeral credentials` · `memorandum of understanding`† · `master service agreement`† · `due care`
* **Mentioned, and no title owns it (52):** `gap analysis` · `non-repudiation` · `access control vestibule`† · `bollards` · `honeytoken` · `maintenance window` · `secure enclave` · `salting` · `blockchain` · `ocsp stapling` · `wildcard certificate` · `certificate signing request` · `self-signed certificate` · `jailbreaking` · `logic bomb` · `keylogger` · `amplification attack` · `on-path attack`† · `credential replay` · `downgrade attack` · `birthday attack` · `directory traversal` · `race condition` · `impossible travel` · `fail open` · `fail closed` · `jump server` · `data sovereignty` · `data in use` · `hot site` · `warm site` · `cold site` · `cope cyod`† · `secure cookies` · `exposure factor` · `scap` · `file integrity monitoring` · `dns filtering` · `time-of-day restrictions`† · `password manager` · `guard rails` · `legal hold` · `data controller` · `risk appetite` · `risk tolerance` · `key risk indicator` · `single loss expectancy` · `annualized loss expectancy` · `business impact analysis` · `right-to-audit clause` · `due diligence` · `passive reconnaissance`
* **Owned by a title (16):** `compensating control` · `key escrow` · `certificate revocation list` · `typosquatting` · `pretexting` · `rootkit` · `screened subnet`† · `tabletop exercise` · `site survey` · `netflow` · `password vaulting` · `acceptable use policy` · `data custodian` · `data steward` · `right to be forgotten` · `known environment`

#### A Network+ candidate — 83

* **Absent (18):** `administrative distance`† · `vlsm`† · `lldp`† · `attenuation`† · `t568a t568b`† · `mdf idf`† · `demarcation point`† · `vxlan`† · `ipam`† · `iperf`† · `syslog severity`† · `nat64`† · `channel bonding`† · `mac flooding` · `time-domain reflectometer`† · `toner probe` · `crc errors` · `runts giants`†
* **Mentioned, and no title owns it (55):** `ospf areas` · `eigrp` · `link aggregation` · `jumbo frames` · `port mirroring`† · `native vlan` · `voice vlan` · `dhcp snooping` · `dynamic arp inspection` · `arp` · `arp spoofing` · `collision domain` · `broadcast domain` · `csma/cd`† · `duplex mismatch` · `auto-mdix`† · `single-mode fiber` · `multimode fiber` · `sfp transceiver` · `crosstalk` · `plenum` · `rack unit` · `split horizon` · `traceroute` · `snmp` · `mib oid` · `dscp` · `multicast` · `igmp` · `slaac` · `dual stack` · `link-local address` · `loopback address` · `rfc 1918` · `router on a stick` · `band steering` · `captive portal` · `mesh wifi` · `antenna types` · `rssi` · `evil twin` · `rogue access point` · `deauthentication` · `vlan hopping` · `dns poisoning` · `out-of-band management` · `console port` · `tftp` · `ipsec` · `gre tunnel` · `spine leaf` · `three-tier network` · `north-south east-west`† · `storm control` · `tacacs+`
* **Owned by a title (10):** `vrrp` · `mac address table` · `power over ethernet` · `mpls` · `ntp stratum` · `icmp` · `anycast` · `apipa` · `port address translation` · `bpdu guard`

#### An A+ candidate — 66

* **Absent (28):** `thermal printer` · `3d printer` · `sodimm` · `lightning cable`† · `rj11`† · `type 1 hypervisor` · `vdi`† · `chkdsk`† · `diskpart`† · `robocopy`† · `pathping`† · `disk management` · `msconfig`† · `regedit`† · `time machine` · `malware removal` · `safe mode` · `system restore` · `windows recovery environment` · `no boot device` · `incremental backup` · `safety data sheet` · `surge protector`† · `vnc`† · `efs` · `driver rollback` · `dead pixels` · `liquid damage`
* **Mentioned, and no title owns it (32):** `laser printing process`† · `fuser` · `impact printer` · `ddr5` · `tpm` · `boot order` · `m.2` · `hdmi` · `displayport` · `f-type connector`† · `sfc scannow`† · `gpupdate` · `event viewer` · `device manager` · `task scheduler` · `exfat` · `keychain` · `gatekeeper` · `blue screen` · `upnp` · `wps` · `degaussing` · `grandfather father son` · `synthetic full backup` · `esd` · `eula` · `drm` · `batch file` · `uac` · `roaming profile` · `folder redirection` · `battery swelling`
* **Owned by a title (6):** `motherboard form factor` · `secure boot` · `differential backup` · `windows hello` · `ntfs permissions` · `beep codes`

#### A CISSP or SecurityX candidate — 54

* **Absent (32):** `bell-lapadula`† · `biba`† · `clark-wilson`† · `brewer-nash`† · `reference monitor` · `trusted computing base` · `common criteria` · `kerckhoffs`† · `one-time pad`† · `ecb mode`† · `split knowledge` · `dual control` · `job rotation` · `mandatory vacation`† · `maximum tolerable downtime`† · `cpted`† · `polyinstantiation`† · `data remanence`† · `crossover error rate` · `false acceptance rate`† · `nist 800-63`† · `synthetic transactions`† · `cobit`† · `fair model` · `nist 800-30`† · `nist 800-207`† · `coppa`† · `itar`† · `iso 22301`† · `iso 31000`† · `soc 1` · `ssae 18`†
* **Mentioned, and no title owns it (19):** `covert channel` · `gcm` · `hmac` · `forward secrecy` · `separation of duties` · `need to know` · `fire suppression` · `micro-segmentation` · `full interruption test` · `togaf` · `sabsa` · `cis controls` · `nist 800-37` · `nist 800-61` · `nist 800-171` · `sox` · `glba` · `ferpa` · `fisma`
* **Owned by a title (3):** `diffie-hellman` · `nist 800-53` · `cmmc`

#### A CySA+ candidate — 52

* **Absent (8):** `stored xss` · `lfi rfi`† · `integer overflow` · `ssvc`† · `amsi`† · `dll sideloading`† · `process hollowing`† · `shadow copies`
* **Mentioned, and no title owns it (36):** `cvss vector` · `credentialed scan` · `reflected xss`† · `dom xss` · `parameterized queries` · `write blocker` · `order of volatility` · `tlp traffic light protocol`† · `kev catalog` · `cwe` · `applocker` · `process injection` · `golden ticket` · `silver ticket` · `pass the hash` · `kerberoasting` · `as-rep roasting` · `dcsync` · `llmnr poisoning` · `smb signing` · `credential guard` · `event id 4624` · `event id 4688` · `event id 7045` · `dns tunneling` · `domain generation algorithm` · `fast flux` · `ja3` · `prefetch` · `shimcache` · `amcache` · `mft` · `usn journal` · `registry hives` · `srum` · `shellbags`
* **Owned by a title (8):** `beaconing` · `email header analysis` · `fuzzing` · `csrf` · `output encoding` · `mean time to detect` · `epss` · `lsass`

#### A Linux+ candidate — 57

* **Absent (12):** `swap space` · `udev`† · `nice renice`† · `mdadm`† · `disk quota` · `selinux booleans`† · `cups`† · `pxe boot`† · `anacron`† · `dmidecode`† · `kickstart`† · `case statement`
* **Mentioned, and no title owns it (36):** `hard link` · `symbolic link` · `umask` · `setfacl` · `chattr` · `fstab` · `runlevels` · `systemd targets` · `kernel modules` · `sysctl` · `ulimit` · `timedatectl` · `nmcli` · `firewalld` · `gpg` · `here document` · `kernel panic` · `oom killer` · `rsyslog` · `sssd` · `chrony` · `wayland`† · `flatpak` · `compile from source` · `shared libraries` · `zombie process` · `/proc filesystem` · `fsck` · `file descriptors` · `nohup` · `dmesg` · `vmstat` · `lsof` · `cloud-init` · `bash arrays` · `trap`
* **Owned by a title (9):** `sticky bit` · `suid` · `environment variables` · `apparmor` · `initramfs` · `iscsi` · `inode` · `job control` · `exit codes`

#### A calculus student — 60

* **Absent (20):** `integration by parts` · `shell method` · `epsilon delta`† · `limits at infinity` · `newton's method`† · `linear approximation`† · `polar coordinates`† · `partial derivative` · `logarithmic differentiation` · `hyperbolic functions`† · `work integral` · `geometric series` · `integral test` · `euler's method`† · `logistic growth`† · `integrating factor`† · `completing the square`† · `complex numbers` · `binomial theorem`† · `sigma notation`
* **Mentioned, and no title owns it (39):** `chain rule` · `product rule` · `quotient rule` · `l'hopital` · `related rates` · `optimization problems` · `u-substitution` · `partial fractions` · `trig substitution` · `improper integral` · `taylor series` · `maclaurin` · `ratio test` · `disk method` · `arc length` · `fundamental theorem of calculus` · `riemann sum` · `mean value theorem` · `separable differential equation` · `exponential growth` · `parametric equations`† · `dot product` · `cross product` · `inverse trig derivatives` · `concavity` · `inflection point` · `second derivative test` · `critical points` · `area between curves` · `power series` · `alternating series` · `slope field` · `quadratic formula` · `asymptotes` · `inverse functions` · `law of sines` · `law of cosines` · `double angle` · `conic sections`†
* **Owned by a title (1):** `interval of convergence`

#### A student on a discrete maths or theory course — 41

* **Absent (23):** `logical equivalence`† · `predicate logic`† · `pigeonhole principle`† · `combinations` · `inclusion exclusion` · `recurrence relation`† · `master theorem`† · `power set` · `equivalence relation`† · `injective surjective`† · `euler path`† · `pumping lemma`† · `context-free grammar`† · `turing machine` · `halting problem`† · `decidability`† · `fermat's little theorem`† · `chinese remainder theorem`† · `hamming code`† · `huffman coding`† · `multiplexer` · `bitwise operators`† · `gray code`
* **Mentioned, and no title owns it (16):** `permutations` · `partial order` · `graph coloring` · `finite automata`† · `regular language` · `np-complete` · `reduction` · `traveling salesman` · `knapsack` · `euclidean algorithm`† · `parity bit` · `cyclic redundancy check` · `flip-flop` · `finite state machine` · `floating point` · `bit shift`
* **Owned by a title (2):** `truth table` · `proof by induction`

#### A student on an operating systems or compilers course — 33

* **Absent (14):** `priority inversion` · `producer consumer` · `dining philosophers`† · `banker's algorithm`† · `fragmentation` · `device driver` · `von neumann`† · `cache associativity`† · `linker` · `abstract syntax tree`† · `bnf grammar`† · `symbol table` · `stack vs heap` · `segmentation fault`
* **Mentioned, and no title owns it (15):** `interrupt` · `kernel mode user mode` · `fork exec` · `round robin` · `page fault` · `page replacement` · `malloc` · `fetch decode execute` · `registers` · `branch prediction` · `static vs dynamic linking` · `pointers` · `memory leak` · `calling convention` · `stack frame`
* **Owned by a title (4):** `system call` · `thrashing` · `risc cisc`† · `reference counting`

#### A student on a software engineering or Java course — 51

* **Absent (22):** `use case diagram` · `activity diagram` · `factory pattern` · `strategy pattern` · `decorator pattern` · `adapter pattern` · `equivalence partitioning`† · `boundary value analysis` · `mutation testing` · `cyclomatic complexity`† · `javadoc`† · `checked exceptions` · `java generics` · `java collections` · `interface vs abstract class` · `equals and hashcode`† · `stringbuilder`† · `autoboxing`† · `pass by value` · `jdk jre`† · `synchronized` · `java streams`
* **Mentioned, and no title owns it (24):** `functional vs non-functional requirements` · `state diagram` · `singleton` · `observer pattern` · `mvc` · `dependency injection` · `unit test` · `integration test` · `acceptance test` · `regression test` · `smoke test` · `black box testing` · `code coverage` · `test pyramid` · `code smell` · `pair programming` · `overloading vs overriding`† · `maven gradle` · `junit` · `lambda` · `null pointer exception` · `array index out of bounds` · `access modifiers` · `constructors`
* **Owned by a title (5):** `acceptance criteria` · `white box testing` · `test-driven development` · `polymorphism` · `encapsulation`

#### Somebody at a keyboard, looking something up — 40

* **Absent (22):** `ncpa.cpl`† · `appwiz.cpl`† · `devmgmt.msc`† · `msinfo32`† · `dxdiag`† · `clipboard history` · `xlookup`† · `vlookup`† · `pivot table` · `conditional formatting` · `outlook shortcuts`† · `teams shortcuts` · `powerpoint`† · `google docs` · `latex` · `html entities` · `alt codes` · `xpath`† · `winget`† · `chocolatey`† · `powertoys`† · `windows terminal`
* **Mentioned, and no title owns it (15):** `services.msc` · `compmgmt.msc` · `mstsc` · `run commands` · `virtual desktops` · `markdown syntax`† · `mime types` · `strftime` · `printf format` · `homebrew`† · `finder shortcuts`† · `firefox shortcuts` · `nano` · `emacs` · `man pages`
* **Owned by a title (3):** `http status codes` · `toml` · `csv pitfalls`

#### A reader of the philosophy domain — 48

* **Absent (16):** `epicureanism`† · `cynicism` · `confucianism`† · `hinduism`† · `shinto`† · `bushido`† · `free will`† · `karma`† · `yoga`† · `shamanism`† · `tarot`† · `runes` · `chakras`† · `game theory`† · `first principles` · `second-order thinking`†
* **Mentioned, and no title owns it (28):** `skepticism` · `virtue ethics` · `plato` · `socratic method`† · `nietzsche` · `kant` · `utilitarianism` · `nihilism` · `logotherapy`† · `ikigai` · `wabi-sabi` · `memento mori` · `amor fati` · `tai chi` · `meditation` · `mindfulness` · `breathwork`† · `norse paganism` · `animism` · `ogham` · `wheel of the year` · `moon phases`† · `herbalism` · `hermeticism`† · `sunk cost` · `confirmation bias` · `dunning-kruger` · `survivorship bias`†
* **Owned by a title (4):** `zen` · `dichotomy of control` · `occam's razor` · `hanlon's razor`

#### A reader of the mind domain — 27

* **Absent (7):** `anger` · `self-compassion`† · `assertiveness`† · `active listening` · `doomscrolling`† · `ptsd`† · `moral injury`†
* **Mentioned, and no title owns it (20):** `depression` · `adhd` · `grief` · `panic attack` · `social anxiety` · `perfectionism` · `boundaries` · `loneliness` · `alcohol` · `caffeine` · `exercise` · `journaling` · `gratitude` · `insomnia` · `night shift` · `eye strain` · `carpal tunnel` · `standing desk` · `posture` · `hydration`
* **Owned by a title (0):** none

#### A student building a study routine — 38

* **Absent (13):** `mind map` · `sq3r`† · `leitner`† · `reading a textbook` · `test anxiety` · `all-nighter`† · `second brain` · `bullet journal`† · `peg system`† · `chunking` · `dual coding`† · `elaboration`† · `performance-based questions`†
* **Mentioned, and no title owns it (22):** `pomodoro` · `getting things done` · `eisenhower matrix` · `zettelkasten` · `cornell notes` · `feynman technique` · `active recall` · `anki` · `speed reading` · `reading a paper` · `cramming` · `flow state` · `naps` · `exercise before studying` · `parkinson's law` · `pareto principle` · `habit stacking` · `body doubling` · `mnemonics` · `practice tests` · `mistake journal` · `exam voucher`
* **Owned by a title (3):** `deep work` · `two-minute rule` · `study schedule`

#### Somebody building a career, veterans included — 39

* **Absent (17):** `cover letter` · `portfolio` · `usajobs`† · `gs pay scale`† · `federal resume`† · `skillbridge`† · `clep`† · `joint services transcript`† · `vr&e` · `va loan`† · `thrift savings plan`† · `resignation letter`† · `job scam`† · `bootcamp`† · `open source contribution`† · `background check` · `w2 vs 1099`†
* **Mentioned, and no title owns it (19):** `linkedin profile` · `star method` · `take-home assignment`† · `internship`† · `dod 8140`† · `two weeks notice` · `exit interview` · `performance review` · `performance improvement plan` · `first week at a new job` · `recruiter` · `apprenticeship` · `capture the flag` · `conference talk` · `rsu equity`† · `401k` · `roth ira` · `credit score` · `non-compete`
* **Owned by a title (3):** `behavioral interview`† · `security clearance` · `emergency fund`

#### Somebody reading military structure — 32

* **Absent (12):** `space force` · `9-line medevac`† · `mett-tc`† · `date time group` · `mgrs` · `tempest`† · `dd-214`† · `va disability`† · `chain of command` · `warno frago`† · `ccir`† · `ipb`†
* **Mentioned, and no title owns it (17):** `navy ranks`† · `air force ranks` · `marine ranks` · `coast guard` · `warrant officer` · `pay grades` · `salute report` · `sitrep` · `bluf` · `zulu time` · `radio prowords` · `common access card` · `siprnet` · `comsec` · `controlled unclassified information` · `emass` · `course of action`
* **Owned by a title (3):** `nato phonetic alphabet` · `military time` · `authority to operate`

#### Somebody looking for the source of a line — 32

* **Absent (24):** `premature optimization`† · `kernighan debugging`† · `brooks's law`† · `hoare billion dollar`† · `postel's law`† · `hyrum's law`† · `chesterton's fence`† · `hofstadter's law`† · `gall's law`† · `murphy's law`† · `moore's law`† · `metcalfe's law`† · `wirth's law`† · `linus's law`† · `sturgeon's law`† · `peter principle`† · `grace hopper`† · `sun tzu`† · `clausewitz`† · `musashi`† · `bruce lee`† · `confucius`† · `rumi`† · `thoreau`†
* **Mentioned, and no title owns it (7):** `goodhart's law` · `dijkstra quote`† · `moltke`† · `eisenhower plans`† · `einstein insanity`† · `feynman` · `frankl`
* **Owned by a title (1):** `conway's law`

</details>

**§9 to §184 are in `plan-archive.md`**, at its end, under *Content ideas, continued*: the *What shipped* sections
from the first wave to the hundred-and-seventy-ninth, moved whole and in their order in the hundred-and-eighty-seventh
wave, because their session records were already there. Their numbers are kept, so a reference to any of them still
names its section. From §185 on they are here, beside their session records.

## 185. What shipped — the hundred-and-eightieth wave, the report the path was missing

Recorded below as *Session — the hundred-and-eightieth wave, and two answers the screen could not see*. §184's
queue, PL-300's third gap, as a new `cloud` topic placed after *Optimizing a Semantic Model* and before *Power BI
Development Lifecycle*: *Building a Power BI Report — Choosing a Visual, the Format Pane, Report Themes, Conditional
Formatting, Slicers &amp; Filters, Paginated Reports &amp; Copilot*. Four of the path's seven gaps remain.

| Card | What it says | Read on |
|---|---|---|
| Choosing a visual | Microsoft's visuals sorted by what each helps a reader see, from comparison and trend, part to whole and distribution to exact figures, targets and the AI visuals, and its checklist's four questions; the visual Power BI picks for a field selected first; preview visuals, and the Q&A visual's deprecation in December 2026; custom visuals from AppSource, what certification adds, the organizational store and a .pbiviz file, and Microsoft's three warnings about them | Microsoft Learn's *Visualizations overview in Power BI*, 19 November 2026, *Add visualizations to a Power BI report*, 1 December 2025, and *What are custom visuals in Power BI and where can I get them?*, 15 December 2025 |
| The Format pane | The Visual tab and what belongs to a type, theme colors against More colors, data labels and total labels; the General tab's sections, from size, position, title and heading level through Data format, header icons and tooltips to alt text; Reset to default; and with nothing selected, the page: its canvas types and sizes, vertical alignment, page view and the author's aids | *Get started formatting report visualizations*, 1 September 2026, *Format pane General tab overview*, 24 April 2026, and *Apply page size and settings in a Power BI report*, 31 August 2026 |
| Report themes | The base theme and a custom theme layered over it; the Themes gallery and its built-in themes, Copilot's among them; a theme color as a position in the palette and a color from More colors as a value; what a visual formatted by hand keeps and what Reset to default removes; the theme file's four parts, its schema and what it cannot carry; a measure that returns a theme color's name | *Use report themes in Power BI*, 31 August 2026, cited twice, and *Create custom report themes in Power BI Desktop*, 31 August 2026 |
| Conditional formatting | The fx button and the table's own menu; gradient, rules and field value; a rule in Percent as a share of the range, and percentages entered as decimals; a text status colored through a measure that returns text, and a SELECTEDVALUE switch that keeps a category one color; data bars, icons and web URLs; titles and subtitles from a measure, USERCULTURE, and where expression-based titles stop; NaN, and printed backgrounds | *Conditional formatting in Power BI visuals*, 1 July 2026, *Apply conditional formatting in tables and matrices*, 1 December 2025, and *Create expression-based titles and subtitles*, 17 February 2026 |
| Slicing and filtering | The Filters pane's three levels and drillthrough; automatic and manual filters and the five kinds that arrive with use, with what an author can do to each; basic and advanced filtering; cross-highlighting against cross-filtering; locked and hidden filters, the hidden pane, report settings, persistent filters and the Apply button; the slicer's forms, Select all stored inverted, pasted values, the relative time slicer in UTC, and sync slicers | *Filters and highlighting in Power BI reports*, 29 August 2025, *Types of filters in Power BI reports*, 1 November 2025, *Add a filter to a report in Power BI*, 1 October 2025, *Format filters in Power BI reports*, 21 October 2026, *Slicers overview in Power BI*, 19 October 2026, and *Create a relative time slicer or filter in Power BI*, 21 April 2026 |
| Paginated reports | Exploration against printing, and the long table that scrolls in one and runs to pages in the other; Microsoft's reasons to choose a paginated report, from exact layouts and VB.NET expressions to rendering formats, native queries, parameters, subreports, the tablix and mail merge; Report Builder and .rdl, SSRS compatibility, embedded data sources, the gateway, the licenses that publish, what the service does with one, and the paginated report visual | *When to use paginated reports in Power BI*, 30 December 2024, *What are paginated reports in Power BI?*, 1 December 2025, and *Visualizations overview in Power BI* for the visual |
| Copilot | What it needs, from the tenant switch to a paid capacity and the region; Suggest content for this report, a page from a prompt, and what Copilot won't do to one; the Q&A switch and the three models it creates no page for, implicit measures disabled among them; the narrative visual, which reads the canvas, can't be edited and changes only when its button is pressed; and Microsoft's preparation guide for the model, with the 200 characters of a description Copilot reads | *Create and edit Power BI reports with Copilot*, 6 July 2026, *Create a narrative visual with Copilot for Power BI*, 11 May 2026, and *Optimize your semantic model for Copilot in Power BI*, 6 July 2026 |

**Twenty-three pages fetched and read, twenty-two cited.** The pages are Power BI's own, from its documentation's
sections on visuals, creating reports, guidance and paginated reports, and the scope is the eleven skills the PL-300
study guide, read for the hundred-and-seventy-seventh wave, lists under *Create reports*. Twenty-five
anchors cite twenty-two pages, each by its ms.date. *Visualizations overview in Power BI* is cited three times, twice
in the first card and once in the paginated card for the paginated report visual, because the visual's own page, at
the address its name suggests, returned Microsoft's 404 page. *Use report themes in Power BI* is cited twice. One page
was read and not cited: *Change settings for Power BI reports*, 1 November 2025, read for the report settings the
slicing card names, which *Format filters in Power BI reports* states in the words the card uses.

**Two spans.** Two of the first card's claims will change without the card changing: the Q&A visual is *scheduled
to be deprecated in December 2026*, which is this month, and custom visuals are licensed through the *Microsoft 365
admin center*, a console's name, which `check_volatility.py` flagged as a fourth console candidate until it was dated.
Both are spans now, and the candidates are back to three. Whoever rechecks the first should read the Copilot card
with it: Copilot builds a page only with the model's Q&A feature switch on, and neither page says whether that switch
outlives the Q&A visual. The same card draws one consequence its source leaves to the reader. Copilot creates no page
for a model with implicit measures disabled, which the card reads as the *Discourage implicit measures* property the
date-table topic describes, so a model set up that way gives up Copilot's report pages.

**Links and the path.** The topic carries ten links both ways: *Optimizing a Semantic Model*, *Date Tables &amp; Time
Intelligence in Power BI*, *DAX — Row and Filter Context*, *Semantic Model Relationships*, *Power BI Development
Lifecycle*, *The Semantic Layer &amp; Metrics*, which the Copilot card's last paragraph names, *Web Accessibility
(a11y) — WCAG &amp; ARIA*, for the General tab's heading level and alt text, *Descriptive vs Inferential*, *Power BI
Governance*, and *Theming &amp; Dark Mode*, whose semantic tokens are the web's form of a theme color held as a
position. The PL-300 path grows from 28 steps to 29, the topic after *Optimizing a Semantic Model* and before
*Descriptive vs Inferential*, where the path turns from modeling the data to visualizing it. Its blurb says three gaps
are filled, names the four that remain, and opens the third skill area with building the report.

**The screen, and the two it could not see.** `tools/screen_draft.py` read the draft before the splice and flagged four
queries, through four words: *already*, *changed*, *group* and *fail*. Each came out of the visible text, and a second
run flagged none. The first build then moved two queries the screen does not look at: *blast radius incident graph*
went from 11 cards to 56, and *azure firewall premium idps* from 1 to 10. Neither was near the line, wide or a zero,
and the draft held neither query's words. Both moved through the search's relaxation, which drops a query's commonest
word while four times as many topics hold it as hold its rarest, down to two words, and then answers with the rarer
word alone when the other is that common and the rarer alone finds ten cards or fewer. One more topic holding *graph*, through
*geography* and *Background graphics*, made it common enough to drop; one more holding *premium*, through *Premium Per
User*, made *idps* alone the answer. A location field *such as a city*, a tenant's *region*, a browser *set to print
backgrounds* and *PPU*, which `cloud` already used six times, put both back. The screen reads only whether the draft
holds a query's words. One that counted, for every query, how many topics hold each of its words with and without
the draft, and ran the relaxation on both counts, would have flagged both; that is the screen's next rule.

**Four narrowed, through two words.** *Onelake shortcuts* and *onelake integration for semantic models* answered with
ten cards before the splice through *onelake* alone, and *image builder managed identity* and *visual query builder*
with ten through *builder* alone. Ten is `NARROW`. The topic's *OneLake* and its *Report Builder* made each word's
answer eleven cards, so the search keeps a second word and answers with 7, 7, 3 and 4. Every one still holds its wanted card.

**The page budget** fell by nine topics, to ~164. This topic cost the page 53,730 bytes with its links and its path
step, so the 1.1 MB left holds about 20 topics like it, four fewer than the last wave counted. It is the longest of
the three gap topics, 44,616 and 47,093 bytes before it, because it carries ten of the eleven skills the study guide
lists under *Create reports*; the eleventh, visual calculations, is the DAX topic's and already on the path. The next
gap holds the thirteen listed under *Enhance reports for usability and storytelling*.

**The queue.** PL-300's fourth gap: a report made usable and told as a story — bookmarks, custom tooltips,
interactions between visuals, navigation, sorting, the sync slicers this topic names in one sentence, the Selection
pane, drillthrough, export settings, mobile layouts, personalized visuals, accessible design and automatic page
refresh — read on Microsoft Learn first, with its census queries written before the draft and the draft screened
before the splice. Before it, the screen's next rule.

## 186. What shipped — the hundred-and-eighty-first wave, the screen that runs the search, and the report a reader moves through

Recorded below as *Session — the hundred-and-eighty-first wave, and the moves found before the splice*. §185's queue,
in its order. First the screen's next rule, as `query_probe.mjs --draft`; then the first half of PL-300's fourth gap,
as a new `cloud` topic placed after *Building a Power BI Report* and before *Power BI Development Lifecycle*: *Power BI
Report Interactivity — Bookmarks, Buttons, Drillthrough, Tooltips, Edit Interactions, the Selection Pane, Sorting &amp;
Sync Slicers*. Three and a half of the path's seven gaps remain.

**The draft screen.** §185 asked for a screen that counted how many topics hold each of a query's words with and
without the draft, and ran the relaxation on both counts. It was built as the search itself instead: `node
tools/query_probe.mjs --draft DOMAIN FILE` loads the built page, searches every census query, puts the draft into its
domain's source as the build would, with the id `assign_topic_ids()` would stamp, searches every query again and lists
each one that moved, and how: a recorded verdict made stale, a card lost, a crossing of 60, the wrong card, widened,
traded, narrowed or answered. A query that found the draft as one card more is counted, not listed. Restating the
relaxation in Python would have been a copy of the page's rules, looser than the page, which is the mistake the word
screen's first version made with the matching rules. It was checked against the
hundred-and-eightieth wave from a worktree at that wave's parent commit. On the draft as it stood before the fix it
listed *blast radius incident graph* 11 to 56 and *azure firewall premium idps* 1 to 10, and its 79 moved queries were
the 79 counts that changed between that wave's census before the splice and its census after the first build; on the
topic as shipped it listed 76, the 76 that changed by the final build. It lists a third widening §185 did not
mention, *waf anomaly score* from 1 card to 2, which kept its wanted card. A draft file holding two topics is refused
with exit 2. It runs in about five minutes here, against a second or two for `screen_draft.py`, which is why the loop
runs the word screen first; the manual's loop section says so and why.

| Card | What it says | Read on |
|---|---|---|
| Interactions between visuals | The default cross-filtering and cross-highlighting, what each does to the other visual and the three chart types that can only be cross-filtered; Ctrl+click, the lasso and its 3,500 points, and the keyboard's route to it; Edit interactions' Filter, Highlight and None, pair by pair and saved with the report; slicers filtering other slicers; drilling, which moves nothing else until Apply drill down filters to is set to Entire page; and the matrix that errs | Microsoft Learn's *Change how visuals interact in a Power BI report*, 21 April 2026, *Filters and highlighting in Power BI reports*, 29 August 2025, *Multiselect data elements, data points, and visuals in Power BI*, 1 November 2025, and *Slicers overview in Power BI*, 19 October 2026 |
| Bookmarks | What a bookmark captures; report bookmarks and personal ones; Data, Display, Current page and All or Selected visuals, and Microsoft's advice to turn Data off on a bookmark that switches views; the slide show, groups and ungrouping; Update after a visibility change; three cautions | *Create report bookmarks in Power BI to share insights and build stories*, 1 December 2025, cited twice here and once in the next card |
| The Selection pane | Every object on the page, the eye icon and the bookmark that records it, and the slicer that filters while hidden; groups in Desktop, nesting, layer order, hiding a group, selecting inside one, merging two, a group's background, and the modern visual header grouping needs | The bookmarks page, and *Group visuals in Power BI Desktop reports*, 17 February 2026 |
| Buttons and navigators | Five states and what each card sets per state; the nine actions, from Back to Data function, and the numeric measure an action can't take; Ctrl+click; page and bookmark navigators, what each keeps in step, bookmark groups for two navigators, deselection, layout and the selected state; one active bookmark per report; a destination chosen by a slicer; Microsoft's accessibility advice for a navigator | *Create and configure buttons in Power BI reports*, 1 December 2025, and *Create page and bookmark navigators*, 5 February 2026 |
| Drillthrough | Drillthrough against drill mode; the drillthrough well, compound filters and the Back button added by itself; the right-click and the button; Microsoft's checks when the page isn't offered or filters wrongly; the disabled button; the menu's order in the service; cross-report drillthrough's five conditions | *Drillthrough in Power BI reports: Navigate to detailed insights*, 2 March 2026 |
| Tooltips | Three kinds on one visual; the Tooltip well, its aggregations, Tooltip fields only, the sentence template with its field and field-parameter references, and an ISINSCOPE label for a drillable axis; the visuals with the full set and the tables without a well; the report page tooltip, made, assigned and limited; the Help tooltip | *Tooltips overview*, 24 April 2026, *Visual tooltips in Power BI*, 7 June 2026, and *Create report tooltips in Power BI*, 3 March 2026 |
| Sorting and synced slicers | More options' four sorts and the visuals that can't sort; Shift+select for multiple columns; what the report keeps for a reader and Reset to default; Sort by column as the author's; Sync and Visible, the hidden synced slicer, sync groups and composite models; Apply all and Clear all slicers, Microsoft's 66 queries to 6 and 24 needless, the pending clock and the hidden last button | *Change how a chart is sorted in a Power BI report*, 1 December 2025, *Slicers overview in Power BI*, and *Create Apply all and Clear all slicers buttons in Power BI reports*, 1 December 2025 |

**Fifteen pages read for the topic, fourteen cited.** Seventeen anchors cite the fourteen, each by its ms.date: the
bookmarks page three times and the slicers overview twice. The fifteenth, *Customize buttons in Power BI reports*, 1
December 2025, was read for the button card and says nothing the card needs that the buttons page doesn't. One page
contradicts itself, and the card follows its list: *Create and configure buttons* says buttons have *four possible
states* and then names five, Loading the fifth, so the card says five. Two pages name one switch differently: *Create
report tooltips* turns a page into a tooltip with the *Tooltip* slider on the Page information card, and *Visual
tooltips* troubleshoots it as *Allow use as tooltip*, so the card says only that the Page information card turns the
page into a tooltip. One span: the Data function action is offered only with the *translytical task flows preview* on,
and a preview's name is what changes first. Nine more pages, for the gap's second half, were fetched with these and
wait for the next wave: three on mobile layouts, one each on export and personalized visuals, three on accessibility
and one on automatic page refresh.

**The split.** The study guide lists thirteen skills under *Enhance reports for usability and storytelling*. The topic
before this one carries ten of *Create reports*' eleven in 53,730 bytes, and thirteen in one topic would have run far
past it, so the gap is two topics: this one the eight about moving through a report,
bookmarks, custom tooltips, interactions, navigation, sorting, sync slicers, the Selection pane and drillthrough, and
the next the five about who reads it and on what, export settings, mobile layouts, personalized visuals, accessible
design and automatic page refresh. The PL-300 blurb says the fourth gap is half filled and names both halves.

**What the two screens found.** `tools/screen_draft.py` flagged five older queries whose every word the draft held,
none through the topic's subject: *the user says the file is gone*, a recorded zero, through *say* and *gone*; *port
already in use*, at 60, through *already*; *nobody owns this service* through *nobody*; *it works the first time and
fails after that* through *fails* and *time*; and *date time group*, recorded as wide, through *time*, which *at a
time* and *eleven times* both hold, because a form longer than `SHORT_TERM`'s four letters matches inside a word. The words came
out and a second run flagged none. The draft screen then found the two queries §185 found only after the build, by
the same route and through new words: *blast radius incident graph* from 11 to 56 through *Geography* in the tooltip
card's DAX, and *azure firewall premium idps* from 1 to 10 through *Premium Per User* in a sentence on who can share
a report with buttons, and narrowed *waf rate limit rule* from 11 to 9 through *Three limits*. The table became
*Location*, the sentence came out, the cautions became cautions, and a second run moved only the 18 new queries and
33 that found the topic as one more card. The census after the build agreed with it query for query.

**Links and the path.** Ten links both ways: *Building a Power BI Report*, *Date Tables &amp; Time Intelligence in
Power BI*, for Sort by column, *DAX — Row and Filter Context*, for ISINSCOPE and SELECTEDVALUE, *Semantic Model
Relationships*, for field parameters and the relationships a drillthrough filter crosses, *Optimizing a Semantic
Model*, for Performance analyzer and the queries a slicer sends, *Semantic Model Storage Modes*, for composite models,
*Power BI Governance*, for the workspace cross-report drillthrough needs, *Web Accessibility (a11y) — WCAG &amp;
ARIA*, for alt text, focus order and what a screen reader can't read, *Usability — Affordances, Heuristics &amp; Why
the User Pushed the Pull Door*, `web`'s, for buttons that look like what they do, and *Descriptive vs Inferential*.
The PL-300 path grows from 29 steps to 30, the topic after *Building a Power BI Report*.

**The queue.** The second half of PL-300's fourth gap: export settings, mobile layouts, personalized visuals, accessible
design and automatic page refresh, from the nine pages already fetched, read on Microsoft Learn first, with its census
queries written before the draft and both screens run before the splice.

## 187. What shipped — the hundred-and-eighty-second wave, the report for every reader

Recorded below as *Session — the hundred-and-eighty-second wave, and the capacity names that moved the search*. §186's
queue, as it stood: the second half of PL-300's fourth gap, as a new `cloud` topic placed after *Power BI Report
Interactivity* and before *Power BI Development Lifecycle*: *Power BI Reports for Every Reader — Mobile Layout,
Accessibility, Export Data, Personalize Visuals &amp; Automatic Page Refresh*. The fourth gap is filled, and three of
the path's seven remain.

| Card | What it says | Read on |
|---|---|---|
| Mobile layout | Where a mobile layout shows, the phone app held upright, and where it never does, a browser; mobile layout view's canvas and its Page visuals, Visualizations and Selection panes; the three things the canvas doesn't do; auto-create, what it reads and what defeats it | *Create mobile-optimized Power BI reports*; *Mobile layout view in Power BI* |
| Designing for a phone | Both layouts built together and a page as the template; what to cut; 323 points, one visual under another, six to eight points apart, top to bottom; no scroll bar inside a visual; the four minimum sizes and the visuals in each, with *Card (New)*'s name as the one span | *Best practices for creating mobile-optimized reports* |
| Accessible design | The three standards; keyboard, screen reader, high contrast, focus mode and Show data table, built in; alt text, tab order, titles, markers, contrast and eight hard color pairs, the author's; the checklist; authoring by keyboard | *Overview of accessibility in Power BI*; *Design Power BI reports for accessibility*; *Create accessible reports in Power BI Desktop* |
| Export data | Summarized, current-layout and underlying data; three formats with their ceilings and the label each carries; Desktop's .csv; DirectQuery's 16 MB; when underlying data doesn't work; what changes on the way out; the mobile apps | *Export data from a Power BI visualization* |
| Export settings | The report's three choices and where they're set; the tenant above them and the reader's permissions below; sensitivity labels, Defender for Cloud Apps and dashboard tiles; the gateway timeout | *Export data from a Power BI visualization* |
| Personalize visuals | The five changes a reader can make and the personal bookmark that keeps them; on and off by report, page and visual; a perspective written in TMDL and chosen per page; the limits, phones and publish to web among them | *Let users personalize visuals in a report* |
| Automatic page refresh | Fixed interval and change detection; the floor in shared and dedicated capacity; which storage modes support which type; what a refresh costs and the safeguards that slow it | *Automatic page refresh in Power BI* |

**Nine pages read, nine cited.** The nine were fetched in the hundred-and-eighty-first wave and read again for this
one. Twenty-three anchors cite them, each by its ms.date: the export page five times, the mobile best practices four,
the accessibility design page, personalized visuals and automatic page refresh three each, mobile layout view twice,
and the other three once. Two pages say less in one place than in another, and the cards follow the fuller one. The
export page's walkthrough offers two choices, summarized and underlying data, and its considerations name a third,
*Data with current layout*, with its own limit, so the card names three. The page refresh page says the Page refresh
card appears only with a DirectQuery source, and its table then supports Direct Lake and live connections to a semantic
model, so the card says a DirectQuery source or a live connection that supports it. Microsoft's list of hard color
pairs spells *grey*; the site writes American English and says *gray*. One span: *Card (New)* is a visual's name that
will change when the card it replaces is retired.

**What the two screens found.** `tools/screen_draft.py` flagged four older queries whose every word the draft held,
none through the topic's subject: *the user says the file is gone*, a recorded zero, through *users*, *says* and
*gone*; *the user changed their name*, at 59, through *changed*; *port already in use*, at 60, through *already*; and
*it works the first time and fails after that*, recorded as wide, through *fails*. The words came out, *Premium Per
User* among them, and a second run flagged none. The draft screen then found five moves the word screen cannot see,
each through a word that changed which word the search lets go: *azure firewall premium idps* from 1 card to 10
through *Premium P*, the same query the last two waves moved through *Premium Per User*; *fabric mirroring* from 5 to
8 through *Fabric F*; *optimize for large audience* from 1 to 3 through *audience*; and *conditional formatting rules
percent* and *data bars conditional formatting*, each trading a card through *conditional* and *percent*. The capacity
types became *an F or a P SKU*, with *PPU* as before, and a second run moved only the 20 new queries, 56 that found
the topic as one more card, and eight that narrowed and kept their answers, through words the topic is about:
*formatting*, *slicer*, *bookmark* and *reset*, *page navigator*, *Direct Lake*, *priority* and *most restrictive*,
and *limit*, which *csv export row limit*, one of the 20, needs. The census after the build agreed with that run on
all 84.

**A pattern the screens now name.** Three waves running, a capacity's name has moved *azure firewall premium idps*:
*premium* sits a card or two from the search's ratio rule, and a topic about a Power BI capacity is likely to hold it. The
draft screen finds the move before the splice; the word screen can't, because the query's other words aren't in the
draft. *An F or a P SKU*, or *PPU*, says the same to a reader, and the Fabric capacities topic, one of this topic's
links, says what an F SKU is and that the P SKUs are being retired.

**Links and the path.** Ten links both ways: *Power BI Report Interactivity*, for personal bookmarks, the Selection
pane's tab order and the bookmarks auto-create keeps working; *Building a Power BI Report*, for the Format pane, alt
text and themes; *Web Accessibility (a11y) — WCAG &amp; ARIA*, for contrast, alt text and focus order; *Responsive
Design — Fluid, Mobile-First*, `web`'s, for the phone layout; *Semantic Model Storage Modes*, for the DirectQuery
page refresh needs; *Power BI Governance*, for Build permission and the tenant setting above the report; *Sensitivity
Labels &amp; DLP*, for the label an export carries; *Fabric Workspaces &amp; Capacities*, for the capacity that sets
page refresh's floor; *Optimizing a Semantic Model*, for Performance analyzer; and *Power BI Development Lifecycle*,
for TMDL view, where a perspective is written. The PL-300 path grows from 30 steps to 31, the topic after *Power BI
Report Interactivity*, and its blurb says the first four gaps are filled, the fourth as two topics.

**The queue.** PL-300's fifth gap, patterns and trends in Power BI: the Analyze feature, grouping, binning and
clustering, AI visuals, reference lines, error bars and forecasting, outliers and anomalies, and Copilot's summary of
a semantic model. Read on Microsoft Learn first, with its census queries written before the draft and both screens
run before the splice.

## 188. What shipped — the hundred-and-eighty-third wave, patterns and trends

Recorded below as *Session — the hundred-and-eighty-third wave, and the word the draft never said*. §187's queue:
PL-300's fifth gap, as a new `cloud` topic placed after *Power BI Reports for Every Reader* and before *Power BI
Development Lifecycle*: *Patterns &amp; Trends in Power BI — the Analyze Feature, Groups, Bins &amp; Clusters, AI
Visuals, the Analytics Pane &amp; Anomalies*. Its seven cards follow the study guide's six skills for *Identify
patterns and trends*, with *Use AI visuals* split in two. Five of the path's seven gaps are filled, and two remain.

| Card | What it says | Read on |
|---|---|---|
| The Analyze feature | Explain the increase, from the point before, with its four visuals and how it ranks the columns; Find where this distribution is different, up to three filters, relative for an additive measure and absolute for a non-additive one; the + that adds a result to the report; what neither can use or run on | *Apply insights in Power BI to explain fluctuations in visuals*; *Apply insights in Power BI to discover where distributions vary* |
| Groups, bins and clusters | Ctrl-select and Group, the Groups dialog and the Other group; a bin size on a numeric or time field or a calculated column, never a measure; Automatically find clusters, the blank Number of clusters, and a table for more than two measures | *Use grouping and binning in Power BI Desktop*; *Apply clustering techniques*, a training unit |
| Key influencers | The two tabs and counts; the table level the analysis runs at, and Expand by; categorical and continuous analysis, the regressions on ML.NET, the Wald test and the decision tree; the sample, the minimum observations and what it doesn't support | *Create key influencers visualizations* |
| Decomposition tree | Splits in any order and what cross-filtering keeps; AI splits, high, low and relative; locked levels; the limits; the Q&amp;A visual going away and the narrative visual's two modes | *Create and view decomposition tree visuals in Power BI*; *Introduction: Use natural language to explore data with Power BI Q&amp;A*; *Create smart narrative summaries*; *Create a narrative visual with Copilot for Power BI* |
| The Analytics pane | Trend, constant and computed lines and the charts each goes on; symmetry shading; several lines of a kind; what a percentile line needs; error bars by field or by percentage, the error band and the tooltip; the forecast | *Use the Analytics pane in Power BI* |
| Outliers and anomalies | The rule first, then a scatter chart and a measure; anomaly detection's expected range, sensitivity and explanations with their strength; its limits; the Insights pane's anomalies, trends and KPI analysis | *Identify outliers with Power BI visuals*, a training unit; *Anomaly detection tutorial for Power BI*; *Find Insights in your reports (preview)* |
| Copilot and the model | *Summarize the model*; the grounding data and what it leaves out; why preparation decides the answer; the capacity, tenant setting and Desktop workspace Copilot needs; the prompt limit and the 24-hour cache | *Use Copilot with Power BI reports and semantic models*; *Use Copilot with semantic models*; *Copilot for Power BI overview*; *Use Copilot in Power BI Desktop* |

**Twenty-one pages read, seventeen cited.** Twenty-four addresses were fetched before the census: two returned a 404,
the documentation's own pages for clustering and for error bars, and the training module's overview came back without
its text. Of the 21 that read, 32 anchors cite 17, each by its ms.date: key influencers five times, explain the
increase and the Analytics pane four each, the decomposition tree three, find where different, grouping and binning
and anomaly detection twice each, and ten pages once. Read and not cited: the scatter chart and line chart pages, the
Q&amp;A visual's page, which says what the Q&amp;A introduction says, and *Create and Edit Power BI Reports with
Copilot*. With clustering's page gone, the card reads the PL-300 training unit that teaches it, and the outlier card
reads the unit beside it; the error bars now live in the Analytics pane's page. Microsoft dates Q&amp;A twice: the
visuals overview, which *Building a Power BI Report* cites, has the Q&amp;A visual scheduled for deprecation in
December 2026, and the Q&amp;A pages say every Q&amp;A experience goes away in February 2027. The two don't conflict,
one being a visual and the other every form of it, and the new topic's one span carries the second. The page that
explains a distribution shows the overall values in *grey*; the card says *gray*. The outlier measure is the site's
own, two standard deviations over `ALLSELECTED`, written for the card rather than copied from the training unit's.

**What the two screens found.** `tools/screen_draft.py` flagged three older queries whose every word the draft held:
*the user changed their name*, at 59, through *changed*; *date time group*, recorded as wide by two, through *date*;
and *port already in use*, at 60, through *already*, which the draft would have taken to 61 and lost. *Date* was in
one sentence, the Insights pane's need for a built-in date hierarchy, and the sentence came out with its anchor's
clause; *unchanged* became the page's own *the same schema, data and instructions*, and *already* went. A second run
flagged none. The draft screen then answered 18 of the 20 and found one trade: the topic's *DirectQuery*, in three
cards, made *directquery* too common for the search to relax *import vs directquery* to it alone, and the topic's
*imported data* put it among the cards that hold both words. The percentile line's *imported data* became *data
loaded into the model*. The two it missed needed a word the draft didn't hold: *grouping and binning power bi* had no
*binning*, and *identify outliers power bi* no *identify*. Two narrowings went with their incidental words, *sync
slicers across pages* through *slicers* and *no experience but i want the job* through *wants* and *experiences*. A
third run moved only the 20, 32 older queries that found the topic as one more card, and four that narrowed and kept
their answers, through words the topic is about: *import vs directquery* from 10 cards to 9 and *directquery million
row limit* from 10 to 2, through *DirectQuery*; *measure vs calculated column* from 10 to 8, through *calculated*; and
*waterfall vs agile* from 6 to 2, through *waterfall*. The census after the build agreed with that run on all 56.

**The word a reader types.** Both misses were the reader's word and not the page's: Microsoft's grouping page is
titled *Use grouping and binning*, and the draft said *bin* and *bins* without the noun; the training unit says
*identifying outliers*, and the draft said *differs significantly*. The census queries were written from the study
guide's own words, which is what found them, and the screens found them before the splice.

**Links and the path.** Ten links both ways: *Building a Power BI Report*, for the AI visuals it lists and the
Q&amp;A visual's date; *Power BI Report Interactivity*, for the cross-filtering that reorders a tree; *Anomaly
Detection Maths*, for z-scores and the median absolute deviation under an outlier rule; *Forecasting Capacity*, for
the trend and seasonality behind a forecast; *Descriptive vs Inferential*, for what an explanation can claim; *ML
Learning Paradigms*, for clustering as learning without labels and regression as learning with them; *DAX*, for
`ALLSELECTED` and the iterators in the outlier measure; *Date Tables &amp; Time Intelligence*, for the time axis a
forecast and anomaly detection need; *Percentiles &amp; Latency*, for the median and percentile lines; and *Fabric
Workspaces &amp; Capacities*, for the F2 or P1 capacity Copilot needs. The PL-300 path grows from 31 steps to 32, the
topic after *Power BI Reports for Every Reader*, and its blurb says the first five gaps are filled.

**The queue.** PL-300's sixth gap, distribution: workspace apps, dashboards, subscriptions and data alerts, and the
choice between them. Read on Microsoft Learn first, with its census queries written before the draft and both screens
run before the splice.

## 189. What shipped — the hundred-and-eighty-fourth wave, distribution

Recorded below as *Session — the hundred-and-eighty-fourth wave, and the setting named in the reader's words*. §188's
queue: PL-300's sixth gap, as a new `cloud` topic placed after *Patterns &amp; Trends in Power BI* and before *Power
BI Development Lifecycle*: *Distributing Power BI Content — Workspace Apps, Org Apps, Dashboards, Subscriptions &amp;
Data Alerts*. Its seven cards follow the study guide's skills from *Configure and update an app* to *Configure
subscriptions and data alerts*, with the distribution method first and embedding last. Six of the path's seven gaps
are filled, and one remains.

| Card | What it says | Read on |
|---|---|---|
| Choosing a distribution method | Sharing against distribution, and the four places a reader meets content; the Share dialog's three kinds of link, Reshare and Build, and its limits; a workspace role for the people who build and an app for everyone else; the model every share hands over, and the license a free reader needs | *Power BI implementation planning: Content distribution and sharing*; *Share and collaborate on Power BI reports and dashboards* |
| Workspace apps | Create app's three tabs; up to 25 audiences, the two options that apply to all of them, and the app's reach; the workspace as staging and *Update app* as the release; who publishes and who may update; pushing an app to end users; what breaks underneath | *Publish a workspace app in Power BI*; *Roles in workspaces in Power BI* |
| Org apps | Many to a workspace, made from New; what they hold and what they can't; no versions and nothing to install; access that follows membership both ways, models in other workspaces included; who can change what an org app grants | *Get started with org apps* |
| Dashboards | One canvas of tiles from many reports, made in the service only; the pin and what a tile drops; *Pin live*; *Add a tile*; themes and the phone's layout; when tiles refresh | *Introduction to dashboards for Power BI designers*; *Create a Power BI dashboard from a report*; *Pin an entire report page to a Power BI dashboard as a live tile*; *Add images, videos, and more to your dashboard*; *Use dashboard themes in the Power BI service*; *Data refresh in Power BI*; two training units |
| Subscriptions | Who can subscribe, the limits and the schedule; *after data refresh*; the full-report attachment; subscribing others, guests and external recipients; the snapshot that shows the owner's data; *Include my changes* and *Run now*; dynamic per recipient | *Email subscriptions for reports and dashboards in the Power BI service*; *Dynamic per recipient subscriptions for reports* |
| Data alerts | A tile's alert: the tiles it works on, the refresh it waits for, the one person who sees it and its limits; a report's alert through Activator, *Set alert* and *Add alert*, its conditions and where it is kept | *Data alerts in the Power BI service*; *Create an alert in Power BI report*; *Configure data alerts*, a training unit |
| Embedding and Publish to web | The Teams tab and the SharePoint web part, which keep every permission and grant none; Publish to web, its tenant setting, its limits and its embed codes; embedding in an application and the SKUs it needs | *Collaborate with Power BI in Teams*; *Embed Power BI reports and workspace apps in SharePoint Online*; *Publish to web from Power BI*; the planning page |

**Twenty-six pages read, twenty-one cited.** Twenty-eight addresses were fetched before the census, and the two
training modules' overviews, *Create dashboards in Power BI* and *Manage workspaces in Power BI service*, came back
without their text. Of the 26 that read, 33 anchors cite 21, each by its ms.date: the workspace app page and the
subscriptions page four times each, org apps three times, the planning page, the sharing page, the dashboards
introduction and data alerts twice each, and thirteen pages once. Read and not cited: *Workspace apps in Power BI*,
which says from the reader's side what the publishing page says from the author's; the dashboard tiles introduction;
Fabric's own *Roles in workspaces*, which Power BI's page covers for apps; and two training units, the module's
introduction and Quick Insights, which the topic doesn't need. The planning page is the oldest source, dated December
2024, and the topic takes its definitions and its advice from it, with one requirement, the SKUs that embedding in an
application needs. Learn names one capacity three ways, *Premium capacity* on the subscription and alert pages,
*Premium or Fabric capacity* on the dynamic subscription page and *P SKUs and F64 or larger* on the sharing page; the
topic says *a P SKU* where a page says *Premium capacity* and adds *F64 or larger* only where the page does.

**What the two screens found.** `tools/screen_draft.py` flagged three older queries whose every word the draft held:
*port already in use*, at 60, through *already*; *date time group*, recorded as wide by two, through *time*; and *the
user changed their name*, at 59, through *changed*. The words came out, and a second run flagged only two broad
queries whose notes carry no counts, *which of these two alerts do i work first* and *nobody owns this service*. The
draft screen then answered 19 of the 20 and found a loss, three widenings and a miss. The loss was *activator rule*:
the draft's *the alert is an Activator rule* was an exact phrase, which the search answers before it relaxes anything,
so two cards came back and the one that answers the query, *Real-Time Intelligence*, was not among them. The sentence
now says a report's alerts *come from Activator*. Two widenings were the capacity names again, *azure firewall premium
idps* from 1 card to 10 through *Premium* and *fabric mirroring* from 5 to 8 through *Fabric*, and the
hundred-and-eighty-second wave's wording held them: *PPU*, *a P SKU*, *an F SKU* and *F64 or larger*. The miss was the
reader's word: *push apps to end users* found nothing new, because the draft said *pushing* and never *end users*,
while Learn heads the feature *Automatically install apps for end users* and says it can *push the apps to users*. A
second run answered all 20 and found three narrowings. *no experience but i want the job*, from 17 cards to 9, went
through *experience*, an incidental word, and the word went, as such words did in the hundred-and-eighty-third wave;
*sync* went too, from the alert sentence, which took the topic out of *sync slicers across pages* but not the
narrowing, because that came from *slicers*. A third run moved the twenty, 40 older queries that found the topic as
one more card, the one widening below, and two that narrowed and kept their answers through words the topic is about:
*sync slicers across pages* from 10 cards to 3, through the *slicers* a live page keeps and *Include my changes*
sends, and *alert policy email notifications* from 20 to 10, through *alert*.

**The widening that stays.** *bidirectional relationship power bi* goes from 2 cards to 7 and keeps the one that
answers it. Before the topic, the search held it to the cards with both *bidirectional* and *BI*; the topic is the
twenty-eighth card to hold *BI*, four times the seven that hold *bidirectional*, and at four times the search drops
the commoner word. Any Power BI topic would have done it, and the next one will be the seventh gap's, so it is
recorded here rather than written around.

**Links and the path.** Eleven links both ways: *Fabric Workspaces &amp; Capacities*, for the workspace roles and the
capacity a free reader needs; *Power BI Development Lifecycle*, for the workspace an app is staged in; *Building a
Power BI Report* and *Power BI Report Interactivity*, for the visuals a dashboard pins and the slicers a live page
keeps; *Power BI Reports for Every Reader*, for the phone layout a dashboard has its own version of; *Patterns &amp;
Trends in Power BI*, for the anomalies a report finds and an alert watches for; *Real-Time Intelligence*, for
Activator; *Sensitivity Labels &amp; DLP*, for the label an attachment carries and its email doesn't; *Database
Security*, for row-level security and the snapshot that ignores it; *External Collaboration*, for the B2B guests a
link can name and the external recipients a subscription reaches only from a paid capacity; and *Microsoft 365
Groups*, for the groups a subscription can't send to. The PL-300 path grows from 32 steps to 33, the topic after
*Fabric Workspaces &amp; Capacities* in the fourth skill area, where the study guide lists the app, dashboard,
distribution and subscription skills between the workspace and the gateway, and its blurb says the first six gaps are
filled.

**The queue.** PL-300's seventh gap: row-level security in a semantic model, its roles and their DAX filters, dynamic
rules through `USERPRINCIPALNAME`, group membership and testing a role, with sensitivity labels applied to Power BI
items. Read on Microsoft Learn first, with its census queries written before the draft and both screens run before the
splice.

## 190. What shipped — the hundred-and-eighty-fifth wave, the semantic model's security

Recorded below as *Session — the hundred-and-eighty-fifth wave, and the permission that switches the rules off*.
§189's queue: PL-300's seventh gap, as a new `cloud` topic placed after *Distributing Power BI Content* and before
*Power BI Development Lifecycle*: *Securing a Power BI Semantic Model — Model Permissions, Row-Level Security, Dynamic
Rules, Role Membership, Object-Level Security &amp; Sensitivity Labels*. Its eight cards follow the study guide's
skills under *Secure and govern Power BI items*, from *Configure access to semantic models* to *Apply sensitivity
labels*, with the permissions first, because they decide whether any rule applies, and the labels last, split in two.
All seven of the path's gaps are filled.

| Card | What it says | Read on |
|---|---|---|
| Semantic model permissions | Read, Build, Reshare and Write, and what only the owner configures; the permissions each workspace role carries; the Share dialog's three checkboxes; the Manage permissions page's three tabs and the app grants it can't remove; what taking Build away leaves; Build for a reader on a free license; Write, which no rule applies to | *Semantic model permissions*; *Share access to a semantic model*; *Manage semantic model access permissions*; *Build permission for shared semantic models*; *Power BI implementation planning: Report consumer security planning* |
| Row-level security roles | The workflow; Manage roles, the default editor and the DAX editor; TRUE, FALSE, a role with no rules and a model with no roles; commas in every locale; dimension tables, active relationships and LOOKUPVALUE; the security option that filters both ways; Import, DirectQuery, Direct Lake and a live connection | *Row-level security (RLS) with Power BI*; *Row-level security (RLS) guidance in Power BI Desktop*; *Semantic model permissions*; *Configure row-level security with the static method*, a training unit |
| Dynamic row-level security | A role per value against one role and a mapping table; USERPRINCIPALNAME, USERNAME in Desktop and in the service, and CUSTOMDATA; unexpected values and the rule that ends in FALSE(); the UPN a guest presents and the *Who Am I* measure; a renamed UPN | *Configure row-level security with the dynamic method* and *Apply good modeling practices*, two training units; the RLS page; the RLS guidance |
| Role membership | The Security page and who sees it; the members a role takes and the three it refuses; guests inside a security group; additive roles; the reader in no role | The RLS page; the RLS guidance |
| Testing a role | View as in Desktop; Test as role, *Now viewing as* and *Viewing*; what it can't test; the tester's own identity under a dynamic rule; the checklist for wrong rows | The RLS page; the static method unit; the RLS guidance |
| Object-level security | Tables, columns and their metadata; None and Read; TMDL view and Tabular Editor; Viewers only; measures, relationship chains, the field that can't be found and the features it turns off; mixing it with RLS; perspectives | *Object-level security (OLS)*; *Restrict access to Power BI model objects*, a training unit in each of two modules; the planning page |
| Sensitivity labels | What can be labeled; the tenant setting and the licenses; applying in the service and in Desktop, and removing only in Desktop; who can switch a protected label; a label that decides no access in the service, the export paths that carry its protection, *.csv* and a failed export; the encrypted *.pbix* | *Sensitivity labels in Power BI*; *How to apply sensitivity labels in Power BI*; *Enable sensitivity labels in Fabric and Power BI*; *Sensitivity label change enforcement* |
| Label inheritance and policies | Upon creation; from data sources and what that needs; downstream, by user consent or fully automated, and its 80 items; the default and mandatory label policies and what neither covers | *Sensitivity labels in Power BI*; *Sensitivity label inheritance from data sources*; *Sensitivity label downstream inheritance*; *Default label policy for Fabric and Power BI*; *Mandatory label policy for Fabric and Power BI* |

**Twenty-nine pages read, twenty-one cited.** Twenty-nine addresses were fetched before the census, and all came back
with their text. 32 anchors cite 21 of them, each by its ms.date: the RLS page five times, the RLS guidance four
times, the permissions page, the planning page, the static method unit and the labels overview twice each, and fifteen
pages once. Read and not cited: the DAX reference pages for `USERNAME` and `USERPRINCIPALNAME`, which say less than
the training unit about the difference that matters; *Bi-directional relationship guidance*, whose security option the
RLS page covers; *Sensitivity label inheritance upon update*; the module's introduction and summary; the single
sign-on unit, whose one fact the topic needs, that Test as role can't test such a model, the RLS page states; and the
older module's unit on restricting model data, which the newer pages cover. The oldest source is *Sensitivity label
change enforcement*, dated August 2022, cited once, for who can switch a protected label.

**Where Learn disagrees with itself.** Five places, and the topic says what each page says rather than choosing one
where the reader can't test it. *Who adds role members*: the RLS page, dated May 2026, says anyone with Contributor or
higher, and the RLS guidance, dated December 2024, says only model owners and workspace admins. *A reader in no role*:
the static method unit, dated June 2026, says RLS *will not apply* to someone with access who isn't in a role, while
the RLS page says such a user typically sees no data and the permissions page says a reader with only Read or Build
can't read the model's data unless a role takes them in; the topic follows the two pages, and the unit's sentence
holds only for a reader with Write. *OLS in Desktop*: the planning page says there is no interface and names Tabular
Editor, the newer training unit calls TMDL view a preview, and the OLS page describes TMDL view without calling it
one. *Mixing OLS with RLS*: the 2024 module says one role can't hold both and to make separate roles, and the 2026
module says rules from different roles can't be combined. *The downstream default*: the downstream page labels user
consent *(default)* and, further down, says the fully automated setting is on by default once labels are enabled. The
TMDL sample takes the OLS page's explicit `metadataPermission: none` with the training unit's role, table and column,
where the unit writes the shorthand `columnPermission Salary = none`.

**What the two screens found.** A scan for the words earlier waves had to take out found *already* twice, *sometimes*
and *two* twice before either screen ran, and they came out. `tools/screen_draft.py` then flagged two older queries
whose every word the draft held: *i cannot remember any of this*, at 56, through *remembering*, which went, and *the
user says the file is gone*, which it counted as staying at 0. The draft screen answered all 20 and found that one
stale: a recorded zero that returned 34 through the draft's *gone*, in two table cells. It found a loss too, *export
underlying data* from 4 cards to 2, because the draft held the exact phrase, which the search answers before it
relaxes anything; and three widenings, *intune provisioning client group owner* from 3 to 18 through *owner* and
*ownership*, *direct guest join* from 1 to 9 through the *join* of a table heading, and *dynamic per recipient
subscription* from 2 to 3 through *dynamic*. The phrase and the three words went, and a probe of the six put each back
where it began but the last. The census after the build answered all 20, put nothing over 60, and moved 65 older
queries that found the topic as one more card, two more than the draft screen counted before the fixes, which it was
not run again to see; five that narrowed and kept their answers, four DAX queries through *DAX*, which the topic's
rules are written in, and *paginated report vs power bi report* through *paginated*; and the one widening.

**The widening that stays.** *dynamic per recipient subscription* goes from 2 cards to 3 and keeps *Distributing Power
BI Content*, the card that answers it. Dynamic RLS is the topic's own word and one of its 20 queries, and the topic is
the card that took *dynamic* to four times the rarest of the query's other words, where the search drops the commoner
word. *bidirectional relationship power bi*, recorded in §189 as the widening the next Power BI topic would keep,
holds at 7: the topic says *both directions* and never *bidirectional*.

**Links and the path.** Twelve links both ways: *Distributing Power BI Content*, for the sharing that hands over the
model these rules protect; *Fabric Workspaces &amp; Capacities*, for the workspace roles that carry Write; *Power BI
Governance*, for the shared and certified model; *Semantic Model Relationships*, for the active relationships and the
cross-filter direction a rule travels along; *DAX — Row and Filter Context*, for the language the rules are written
in; *Optimizing a Semantic Model*, for Performance analyzer and what a rule costs; *Power BI Development Lifecycle*,
for TMDL view; *Database Security*, for row-level security as a database enforces it; *Fabric Data Warehouse*, for the
object-, column- and row-level security a warehouse enforces in SQL; *Sensitivity Labels &amp; DLP*, for the labels as
Purview creates and publishes them; *External Collaboration*, for the B2B guests whose identity a dynamic rule has to
match; and *Microsoft 365 Groups*, for the groups a role refuses. The PL-300 path grows from 33 steps to 34, the topic
before *Database Security* in the fourth skill area, where the study guide lists the semantic model's access, its
roles, their membership and the labels, and its blurb says all seven gaps are filled.

**The queue.** PL-300's list is closed. The next exam path from the guides fetched in the hundred-and-fifty-third wave
that still wait: AZ-120 and three AB exams, each study guide read again before any census. This file is 7,832 lines
after this record, 168 short of the line where the fifth risk reopens, and a wave's record runs to about 125, so the
archive comes within two waves.

## 191. What shipped — the hundred-and-eighty-sixth wave, an AZ-120 path and the SAP it found missing

Recorded below as *Session — the hundred-and-eighty-sixth wave, the landscape under SAP*. §190's queue.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Migrate SAP workloads to Azure | 25 to 30% | *Azure Migration*, *Azure — Getting Started &amp; Entra ID*, *Azure Hierarchy, RBAC Scopes &amp; Policy*, *Azure Workload Identity*, *OAuth 2.0, OIDC &amp; SAML*, *Landing Zones &amp; Multi-Account Structure* |
| Design and implement an infrastructure to support SAP workloads on Azure | 25 to 30% | *Azure Compute &amp; Storage*, *Azure Virtual Desktop Images* for its images, *Azure-Native IaC*, *Azure Networking*, *Azure Private Link &amp; Service Endpoints*, *Azure ExpressRoute*, *Storage Performance*, *Storage Management* for its stripe, *Azure Security* for its keys, *File Services* for Azure Files |
| Design and implement high availability and disaster recovery (HADR) | 20 to 25% | *Cloud Fundamentals*, *Azure Load Balancer*, *Failover Clustering*, *High Availability*, *SQL Server HA/DR on Azure*, *Region Failover &amp; Cloud DR*, *Azure Backup &amp; Site Recovery*, *Restore Testing &amp; DR Design* |
| Maintain SAP workloads on Azure | 20 to 25% | *Well-Architected*, *Cloud Cost Control*, *Commitment Discounts*, *Azure Monitor, Log Analytics &amp; KQL*, *Azure Troubleshooting Playbook* |

**The landscape under SAP.** PL-300 found its data and its model on the site and little of its report. AZ-120 finds
the Azure an SAP landscape stands on, its migration, identity, networks, storage, clusters, backups and costs, and
none of SAP. Seventy-two terms were taken from the guide's bullets, in the guide's words where it names a feature and
as the feature that does the job where it names only the job, and searched for in the site's visible text. Twenty-five
appear nowhere: eight of eighteen in *Migrate SAP workloads to Azure*, ten of twenty-five in the infrastructure, three
of seventeen in HADR and four of twelve in *Maintain SAP workloads on Azure*. Sixteen of the 25 are SAP's own or carry
its name, from SAPS and RISE with SAP to Azure Center for SAP solutions and LaMa. The other nine are general Azure and
Linux features: an Azure support plan, the M-series, Accelerated Networking, proximity placement groups, disk caching,
Write Accelerator, the Azure fence agent or an SBD device, VM insights, and the managed disk types, of which the site
names none, not Premium SSD, Premium SSD v2, Ultra Disk or Standard. SAP itself appears in six topics, five times as
the Special Access Program of a security clearance and once in a list of connections a Power BI feature does not
support. Several of the 47 that do appear are there in another setting: Pacemaker and STONITH in clusters off Azure,
the floating IP in keepalived, the stripe in RAID 0, and storage replication as a storage account's GRS. The path
reads those topics for the idea and lists SAP's version among the gaps. Seven gaps follow, and the blurb names them.

**Read from the study guide**, skills measured as of 17 April 2026 and last updated 22 February 2026, fetched again in
this wave. Its skills read word for word as in the copy the hundred-and-fifty-third wave fetched. Its change log lists
two skill areas, HADR and maintenance, as unchanged, and marks a minor change in one group of each: *Design and
implement a high availability solution for SAP on Azure virtual machines* and *Optimize performance and costs*.

**Each claim in the blurb was checked against its step**, 73 on 29 steps, by a script that looked for each claim's
sentence in the step's visible text. *Azure Migration* calls Azure Catalyst the new name of Azure Migrate and has its
assessments size the VMs and map the dependencies a migration wave must not leave behind. *Azure Hierarchy* nests
management groups up to six levels under the tenant root. *Storage Performance* puts a transactional database's limit
at latency, then IOPS, on the log device above all, and *Storage Management* has RAID 0's stripe, fast and lost with
any one disk. *Azure Load Balancer* gives the Standard SKU its 99.99% SLA and the HA ports rule; *SQL Server HA/DR on
Azure* says the listener on Azure needs several subnets, a load balancer or a distributed network name; *Azure Backup
&amp; Site Recovery* has the drill that leaves replication running; and *Azure Troubleshooting Playbook* reads
QuotaExceeded as the subscription's vCPU quota. One check failed on the first run, a pattern in lower case against a
heading in title case, and passed when the pattern ignored case. Four steps are read for the idea in another setting,
and the blurb names what each gives: *Azure Virtual Desktop Images* an image built from Marketplace or a custom image,
*Failover Clustering* and *High Availability* fencing and Pacemaker, and *File Services* Azure Files over SMB and NFS.
Two candidates were left off. *Snapshots Are Not Backups* describes a hypervisor's snapshot, a delta file the running
machine depends on, and the guide's snapshots are Azure's and SAP's, so they go with the sixth gap. Azure Hybrid
Benefit appears once, in *Azure Databases* for SQL Database's vCore model, a platform service the path does not read,
so licensing goes with the first.

**The queue.** AZ-120's first gap, planning SAP on Azure: sizing an SAP workload, the deployment scenarios Azure
supports, compute, storage and network requirements, subscription and quota limits, licensing, cost and support, and
the choice between lift and shift, lift-shift-migrate and lift-shift-migrate to HANA, read on Microsoft Learn first.
This file is 7,917 lines after this record, 83 short of the line where the fifth risk reopens, and a content wave's
record runs to about 125, so the next wave archives first.

## 192. What shipped — the hundred-and-eighty-seventh wave, planning the SAP landscape

Recorded below as *Session — the hundred-and-eighty-seventh wave, and the names Learn doesn't define*. §191's queue:
AZ-120's first gap, as a new `cloud` topic placed after *Azure Migration* and before *Azure Monitor &amp; KQL*: *SAP on
Azure Planning — SAPS Sizing, the SAP Notes That Gate Support, Supported Scenarios, vCPU Quotas, Licensing &amp;
Support, and the Migration Choice*. Its nine cards follow the nine skills under *Identify requirements for target
infrastructure*, from *Estimate target sizing for SAP workloads* to *Choose an appropriate SAP workload migration
strategy and tools*, with a card on what an SAP system is ahead of them, because the rule that a system's tiers stay on
one side decides half of what follows, and one card each for the migration methods and the order a landscape moves in.
Its badge, *Azure • SAP*, is new, and the six gaps still open will share it.

| Card | What it says | Read on |
|---|---|---|
| An SAP system on Azure | Component, environment, landscape and system; the database and application layers that can't straddle on-premises and Azure; x86-64 only, and the four operating systems a system on AIX, HP-UX, Solaris or a mainframe moves to; compliance and resource organization before any VM | *Plan and implement an SAP deployment on Azure*; *What SAP software is supported on Azure* |
| SAP Notes that gate support | The four elements of a certified configuration; SAP Note 1928533 and its second table; the Product Availability Matrix; the HANA Hardware Directory and SAP Note 2235581; Oracle under 2039619; 2015553's support prerequisites; 1380654's general ones; a configuration supported on-premises isn't thereby supported on Azure | *What SAP software is supported on Azure*; *Explore general prerequisites for SAP support in public cloud environments* and *Explore the project preparation and planning phase*, two training units; the supported-scenarios page |
| Sizing in SAPS | SAPS and SAP Note 1928533; memory and CPU, DBMS and application SAPS; benchmarks, SAP Quicksizer, EarlyWatch and DBMS reports; I/O throughput, IOPS and a proof of concept; the database VM before the rest; the summary; theoretical maxima, no over-provisioning, regions | The planning guide; *SAP workload planning and deployment checklist*; the planning-phase unit |
| Supported scenarios | 2-tier, with HANA nonproduction only; 3-tier, recommended for production; several DBMS or dialog instances per VM; Pacemaker and Windows Server Failover Clustering only; no shared-disk database clusters but MaxDB; the latency between tiers that ends support; Site Recovery and the DBMS layer; Azure VMware Solution; Active Directory against Entra ID | *SAP workload on Azure virtual machine supported scenarios*; the planning-phase unit |
| Deployment options | Azure VMs, SAP Cloud Appliance Library and RISE with SAP; HANA Large Instances in sunset; production HANA on Certified IaaS Platforms; deployment tools and automation; generation 2; images; a dedicated host; the Azure Extension for SAP | *Identify deployment options for SAP solutions on Azure*, a training unit; the planning guide; the planning-phase unit |
| Subscriptions and quotas | Total Regional vCPUs and family quotas, standard and spot; deallocated VMs still counting; where usage shows; My quotas and New Quota Request, the Contributor it needs and the regional rise that follows; non-adjustable quotas; quota against capacity and the capacity reservation; reserved instances holding quota; the checklist's core quotas | *Check vCPU quotas*; *Increase VM-family vCPU quotas*; the planning-phase unit |
| Licensing, cost and support | SAP Note 1380654's licenses; Azure's pricing models and regional prices; the Pricing and TCO calculators; SAP Note 2015553's support contract, Professional Direct and Premier Support; Linux distribution support; the BC-OP components; the TAM contact and the extension | *Explore licensing, pricing, and support of Azure for SAP workloads* and *Price Azure Virtual Machine-based solutions*, two training units; the planning guide; the planning-phase unit |
| Migration methods | The study guide's three names read as a homogeneous copy, a heterogeneous copy and DMO; classical migration with SWPM; DMO of SUM and its fallback; DMO with system move and its 2 transfer modes; the 2-step path; downtime-optimized DMO and near-zero downtime | Five units of *Explore migration options for SAP on Azure*; *Explore very large database migration*, a training unit |
| Migration order and the data path | Horizontal and vertical strategies; coupled systems; the production ERP system last; new infrastructure and database tools over VM replication; scaling up; the internet, ExpressRoute and TCP streams; azcopy; 20 TB and 2 TB an hour; DMO's week of uptime processing | *Analyze strategies for migrating SAP systems to Microsoft Azure* and *Analyze the SAP database migration option methodology*, two training units; the planning guide; the checklist; the VLDB unit |

**Twenty-three pages read, eighteen cited.** Eight documentation pages and fifteen training units were read before the
census, and all came back with their text. Four unit addresses built from the catalog's unit identifiers came back 404,
because a unit's address isn't its identifier; the module pages gave the real ones. 32 anchors cite 18 pages, each by its
ms.date: the planning-phase unit six times, the planning guide five times, five pages twice each and eleven once. Read
and not cited: *Use Azure to host and run SAP workload scenarios*, whose facts the planning guide states; *SAP
certifications and configurations on Microsoft Azure*, which lists the certified products and adds nothing a card
needs; the unit on migrating to S/4HANA from SAP Business Suite; the unit on VMs supported for SAP products, which the
supported-software page covers; and the unit on terms for SAP deployments on Azure. The oldest anchor date is the
supported-scenarios page's ms.date, January 2022, cited twice, on a page whose own footer says it was last updated in
June 2026; the anchors keep the ms.date, as every anchor before them did.

**The names Learn doesn't define.** The study guide asks for a choice between *lift and shift*, *lift-shift-migrate*
and *lift-shift-migrate to HANA*. None of the Learn pages read uses the last two names, Learn's search found no page
that does, and the training catalog's summaries don't either. The topic says so, and reads the three as the methods
the pages do describe, sorted by what changes on the way: a homogeneous copy, where the DBMS and the endian order stay
the same; a heterogeneous one, where the DBMS or the operating system changes; and DMO, which lands on SAP HANA. That
is the site's reading, said as one, and the table under it is headed *Study guide's name* for that reason.

**Where Learn disagrees with itself.** Three places. *Lift and shift*: the classical-migration unit calls the
heterogeneous classical migration a *two-step* or *lift and shift* migration, while the two-step unit's lift and shift
is a homogeneous copy that DMO follows; the topic says the training is loose with the label and tells the reader to read
what changes. *The network path*: the one-step DMO unit calls ExpressRoute highly recommended, while the planning guide
and the checklist call the internet the quickest path for many copies and warn that ExpressRoute or a VPN can
bottleneck, and the VLDB unit says azcopy over the internet is typically faster than ExpressRoute; the topic follows
the two newer pages. *Multi-SID central services*: the planning-phase unit says SAP Central Services multi-SID
clusters aren't supported on Linux, and the supported-scenarios page says a SUSE Pacemaker multi-SID cluster is; the
topic leaves multi-SID to the high availability gap, where it belongs, and *SID* would have been expanded as
*Security Identifier* in any case.

**What the two screens found.** A scan for the words earlier waves had to take out found *already*, *time* and
*downtimes*, which carries *times*, before either screen ran, and they came out. `tools/screen_draft.py` then flagged
*how long to keep logs*, at exactly 60 cards, which the draft would have pushed to 61: its *long* was matched through
*alongside*, which holds *longs*, the plural the search tries for a four-letter word it otherwise matches whole. Both
*alongside*s went. It also listed *how does a vpn actually work* at 54, through *frameworks*, which went, and three
queries already past 60, of which *the database is slow* lost the draft's *slow*. The draft screen answered all 26 and
found 54 older queries taking the draft as one card more, with nothing narrowed, widened, traded or pushed past 60.
After it, two sentences were corrected for accuracy, not for search: a 3-tier configuration *supported for every
combination*, which the page says of each DBMS on the operating systems it names, not of every pairing, and a
*because* linking Site Recovery's missing validation to database consistency, two sentences the planning guide keeps
apart. The rewording took *item pairing*, through *pairing*, off the topic, and the census after the build moved the
26 and 53 older queries that found the topic as one more card, and nothing else.

**What the checks added.** `check_volatility.py` counted the topic as a fourth vendor-console candidate, for naming
the Azure portal with no dated span. The portal's quota pages are the claim that will age, so two spans date the
*Usage + quotas* page and the *My quotas* path, and the candidates are back to the three recorded as false positives.

**Links and the path.** Twelve links both ways: *Azure Migration*, for the Cloud Adoption Framework's strategies and
Azure Catalyst; *Azure Compute &amp; Storage*, for the VM families; *Quotas &amp; Service Limits*, for quotas as an
outage that isn't a failure; *Landing Zones* and *Azure Hierarchy, RBAC Scopes &amp; Policy*, for the subscription and
management group design the planning starts with; *SQL Server HA/DR on Azure* and *Failover Clustering*, for the
database replication and the cluster frameworks support allows; *Azure ExpressRoute*, for the private circuit the data
path weighs against the internet; *Commitment Discounts* and *Cloud Cost Control*, for the reservation, savings plan
and budget behind the pricing models; *Storage Performance*, for IOPS against throughput; and *Cloud Fundamentals*,
for regions and the shared responsibility model SAP Note 1380654 names. The AZ-120 path grows from 29 steps to 30, the
topic first, ahead of *Azure Migration*, in the first skill area, and its blurb says the first gap is filled.

**The queue.** AZ-120's second gap: the Azure environment around SAP and RISE with SAP — authorization, access
control and Azure Policy for SAP, authentication and single sign-on for SAP and its SaaS applications, the management
hierarchy and landing zones for SAP, and networking, compute, storage, data archiving, identity and security that
connect a RISE landscape — read on Microsoft Learn first. This file is 3,354 lines after this record.

## 193. What shipped — the hundred-and-eighty-eighth wave, the Azure around SAP and RISE

Recorded below as *Session — the hundred-and-eighty-eighth wave, and the word the dictionary carried*. §192's queue:
AZ-120's second gap, as a new `cloud` topic placed after *SAP on Azure Planning* and before *Azure Monitor &amp; KQL*:
*SAP on Azure Identity &amp; RISE — Entra SSO for SAP and Its SaaS Apps, RBAC, Azure Policy &amp; Landing Zones, and
Connecting a RISE Landscape*, under the *Azure • SAP* badge the first gap's topic introduced. Its ten cards follow the
study guide's second group of skills in two halves. The first six are the Azure environment around any SAP landscape:
whose subscription the landscape runs in, the landing zone and policy it inherits, the roles that run it, and how users
sign in to SAP, to SAP GUI with MFA, and to SAP's cloud applications, with provisioning behind them. The last three are
RISE with SAP: the network into SAP's subscription, the on-premises path, DNS and the internet, and the data, archive
and security services the customer brings.

| Card | What it says | Read on |
|---|---|---|
| Your subscriptions or SAP's | SAP on the organization's own Azure VMs against RISE with SAP in SAP's subscription and tenant; what the customer's side holds; who takes an Azure support case; documenting every interface and its owner; Azure Center for SAP solutions and Azure Monitor for SAP solutions unsupported with RISE | *Integrate Azure with SAP RISE managed workloads*; *Azure identity and security services with SAP RISE* |
| Landing zones for SAP | Naming, subscriptions, management groups and Azure Policy before deployment planning; the checklist's foundation services; platform and workload landing zones; Platform, Corp, Online, Local, Sandboxes and Decommissioned; no org chart and no workload RBAC at a management group; a dated span on the Cloud Adoption Framework's SAP pages, which open general ones now | The planning guide; the checklist; *What is an Azure landing zone?*; *Management groups*; four Cloud Adoption Framework SAP addresses |
| Azure Policy and RBAC for SAP | Evaluation, compliance and remediation, inherited from a management group; initiatives and exclusions; a role assignment's principal, definition and scope; the 4 fundamental roles; the 3 built-in roles of Azure Center for SAP solutions and the 2 managed identity roles beside them; identity at every level; segregation of duties, read-only access to the Backup vault and a resource guard | *Explore Azure Policy*, *Explore management groups* and *Explore access management*, three training units; *Azure RBAC for Azure Workload Center for SAP*; *Explore Azure Virtual Machine authentication, authorization, and access control*, a unit; *Secure Azure infrastructure for SAP applications* |
| Signing in to SAP | SSO and MFA rather than passwords; SAML or OpenID Connect in a browser, SNC with X.509 or Kerberos for SAP GUI, native browsers since the Fiori app ended in 2022; NetWeaver's SAML, its version floor and one instance per tenant, transaction SAML2, the https:// provider name, the metadata, SHA-256 and identity federation; Kerberos SPNEGO's service account, SETSPN, CommonCryptoLib, keytab and SNC name; RISE's SSO table | *Identity management and authentication for SAP*; *Configure SAP NetWeaver for Single sign-on with Microsoft Entra ID*; *Integrate Active Directory with SAP single sign-on (Kerberos-SPNEGO)*, a unit; *Azure identity and security services with SAP RISE* |
| MFA for SAP GUI and directories | Entra Private Access with the Global Secure Access client, recommended, against SAP's Secure Login Service on BTP; domain controllers on Azure VMs, their sites, read-only controllers and global catalogs; Entra Domain Services and its limits; Linux against Active Directory 3 ways | *Azure identity services with SAP RISE*, *Explore primary scenarios using Active Directory Domain Services and Azure Virtual Machines*, *Discover Microsoft Entra Domain Services* and *Integrate Linux with Active Directory Domain Services*, four units |
| BTP and SAP's SaaS applications | Cloud Identity Services as the proxy and Entra ID as the leading identity provider; the trust on both sides; SAML started at either end, and OpenID Connect; Identity Federation off by default; who decides whether a token is issued and who decides roles; the 2021 guide's shadow users, assignment turned off and role collections by object ID; a subaccount per identity need; the production IAS tenant; 3 certificates, metadata by import only, and the expiry notice | *Configure SAP Cloud Identity Services for Single sign-on with Microsoft Entra ID*; *Scenario - Using Microsoft Entra ID to secure access to SAP platforms and applications* |
| Provisioning and SAP Identity Management | SuccessFactors inbound, preferred over its SSO; SAP HCM through Integration Suite; Entra to Cloud Identity Services to the applications; S/4HANA on-premises through Cloud Identity Directory and Cloud Connector; ECC and R/3 through BAPIs; IAG and separation-of-duties checks, in preview; SAP Identity Management's retirement by 2027 | *Manage access to your SAP applications*; *Identity management and authentication for SAP*; *Azure identity and security services with SAP RISE* |
| Connecting RISE: the network | Cross-tenant peering, preferred, approved by SAP; the same region, and local peering per geography; security groups on both sides; no private endpoints; Firewall as a Service, its tiers, its subnet peering and LogServ; VPN vnet-to-vnet; Virtual WAN | *Connectivity with SAP RISE* |
| On-premises, DNS and the internet | Remote gateway transit through the customer's hub; one gateway per network; SAP's own on-premises link reaching SAP's network only; phases without temporary VPNs; 2 DNS VMs, a delegated subdomain, zone transfer, and the DNS that can't take one; internet off by default; Cloud Connector on the customer's VMs; Private Link one way from BTP; remote function calls, HTTPS and JDBC or ODBC | *Connectivity with SAP RISE* |
| Data, archiving and security | The self-hosted integration runtime against the Azure one; the on-premises data gateway; API Management and principal propagation; licensing questions to SAP; SAP ILM Store on Blob Storage and its settings; Sentinel for SAP on the application layer, by agent or agentless; LogServ for the infrastructure and database layers; playbooks; RISE sign-in and its Windows servers outside the customer's domain | *Integrate Azure services with SAP RISE*; *SAP ILM with Microsoft Azure Blob Storage*; *Azure identity and security services with SAP RISE*; *Microsoft Sentinel with SAP RISE* and *Microsoft Sentinel Solution for SAP integration with SAP LogServ add-on*, two units |

**Forty-seven pages read, twenty-seven cited.** Eighteen documentation pages and twenty-nine units of five training
modules, found through Learn's catalog, were fetched before the census queries, and all came back with their text. 39
anchors cite 27 pages, each by its ms.date: *Connectivity with SAP RISE* six times, *Azure identity and security services
with SAP RISE* four, three pages twice each and twenty-two once, two of those the planning guide and the checklist the
hundred-and-eighty-seventh wave read; one more anchor records where four Cloud Adoption Framework addresses lead now.
Read and not cited: the five units of *Explore Azure networking for SAP RISE*, which say what *Connectivity with SAP
RISE* says, and the documentation page is the newer; seven units of *Explore identity services*, four of them exercises
that walk the tutorials the cards cite; the units on RBAC, organizing resources and security compliance; Azure Bastion
and just-in-time VM access; the unit on Azure Monitor with RISE; the Fiori tutorial; the page on preparing a network for
Azure Center for SAP solutions, which belongs to the compute gap; and the two general design-area pages the Cloud
Adoption Framework addresses open. The oldest anchor date is the BTP scenario guide's, August 2021, cited twice.

**Where Learn disagrees with itself, and what it renamed.** One disagreement: the 2021 scenario guide says to turn off
*User assignment required*, which SAML applications have on by default, and keep every authorization decision in IAS
and BTP, while the 2025 tutorial for Cloud Identity Services says assigning users to the enterprise application is what
decides whether Entra issues them a token. The topic gives both and calls it a choice: with assignment required, Entra
also decides who reaches SAP; without it, Entra only authenticates. One name: the RBAC page of Azure Center for SAP
solutions, updated in November 2026, calls the service *Azure Workload Center for SAP*, while the RISE pages and the
study guide keep the old name; the topic keeps it too and dates the new one in a span. And pages that moved: the
Cloud Adoption Framework's SAP landing zone addresses open the general design-area pages, or in one case the SAP
identity page, so the topic dates that in a second span and takes the SAP-specific design from the checklist's
foundation services.

**What the two screens found.** The hazard scan found *geography*, which holds *graph*, *belongs*, which holds
*longs*, and *SNC* in a card title ahead of the sentence that spells it out, before either screen ran. The word screen
listed six older queries holding every word: four past 60 before the draft, and two it takes from 54 and 56 to 55 and
57. The first draft screen answered 27 of 28, widened *technology infrastructure resilience* from 1 card to 3 through
*resilience*, and left *saml certificate rollover* at zero, because the topic said *renewal*; *resilience* went, the
certificate sentence says *rollover*, and the second draft screen answered all 28 with 104 older queries taking the
draft as one card more, 3 narrowed, 1 traded and none widened or past 60.

**What the census after the build found.** One query the screen didn't predict: *blast radius incident graph*, from
11 cards to 56. Its words were in 57 topics for *blast* and, after the build, 228 for *graph*, and the relaxation stage
drops a word held by at least four times as many topics as the rarest, so one more topic holding *graph* tipped it, as it did
in the hundred-and-eightieth wave. The topic doesn't hold the word. The acronym dictionary did: to keep *SAP ECC* from
being expanded as Elliptic Curve Cryptography in `cloud`, the wave had added *ERP Central Component* as a third meaning,
filed under *Enterprise*, and the acronym domain lists a whole entry, every meaning, under each of its areas, so
*Cryptography* arrived in *By Area — Enterprise*. The meaning came out; `byDomain` now sets *ECC* to `null` for `cloud`,
as eight other acronyms are in one domain or more; and the card spells out *ERP Central Component (ECC)*. The census after the
second build matched the second draft screen query for query: 1,900 of 1,922. The draft screen reads the draft, not
`acronyms.json`, so a dictionary change in the same wave is a move it can't see, and the census after the build is
where it shows.

**Links and the path.** Fifteen links both ways: *SAP on Azure Planning*, for RISE as a deployment option and the
planning that comes first; *Landing Zones &amp; Multi-Account Structure* and *Azure Hierarchy, RBAC Scopes &amp;
Policy*, for the management groups and policy the SAP subscriptions sit under; *Azure Workload Identity*, for the
managed identity Azure Center for SAP solutions acts through; *OAuth 2.0, OIDC &amp; SAML* and *Federation Attack
Surface*, for the protocols and the signing certificate the BTP chain depends on; *Kerberos in Operations*, for the
SPN and keytab SPNEGO needs; *Conditional Access &amp; Device Compliance*, for the policy that requires MFA for SAP
GUI; *Entra ID Governance*, for the access packages SAP business roles become; *Azure Networking*, *Azure VPN Gateway*
and *Azure ExpressRoute*, for the peering, the vnet-to-vnet option and the gateways RISE transits; *Windows DNS
Administration*, for the zone transfer RISE's names arrive by; *Azure Data Integration &amp; Analytics*, for Data
Factory's integration runtimes; and *Microsoft Sentinel*, for the solution for SAP and its connectors. The AZ-120 path
grows from 30 steps to 31, the topic after *Landing Zones*, at the end of the first skill area, and its blurb says the
first 2 gaps are filled.

**The queue.** AZ-120's third gap: SAP compute — choosing an SAP-certified virtual machine, the Azure VM extension for
SAP solutions, and deploying through the SAP Deployment Automation Framework and Azure Center for SAP solutions — read
on Microsoft Learn first. This file is 3,485 lines after this record.

## 194. What shipped — the hundred-and-eighty-ninth wave, SAP compute

Recorded below as *Session — the hundred-and-eighty-ninth wave, and the setting the search read as a word*. §193's
queue: AZ-120's third gap, as a new `cloud` topic placed after *SAP on Azure Identity &amp; RISE* and before *Azure
Monitor &amp; KQL*: *SAP on Azure Compute — Choosing a Certified VM, the VM Extension for SAP, Images, and Deployment by
Framework or Workload Center*, under the *Azure • SAP* badge. Its seven cards follow the study guide's compute skills
in order: the VM, what its size decides, the extension SAP requires, where the operating system comes from,
infrastructure as code, and the 2 automated deployments the study guide names.

| Card | What it says | Read on |
|---|---|---|
| Choosing the VM | SAP Note 1928533 for NetWeaver-based applications and every database but HANA; the Certified IaaS Platforms directory for HANA and the products on it; the M-series' Msv3 and Mdsv3 Medium and High Memory sizes; vCPUs as threads, Hyperthreading's 30 to 40% and a thread's 65 to 70%; the benchmark listing not for sizing; bandwidth by size; 65% average CPU, and 30% as oversized | *SAP certifications and configurations on Microsoft Azure*; the units *Explore Azure Virtual Machines* and *Examine Azure Virtual Machine compute considerations* |
| What the size decides | Bandwidth metered on egress only, and what doesn't move the limit; flows and the recommended connections by vCPU count, half for network virtual appliances; disk limits and fixed-size VHD uploads; constrained vCPU sizes and the license they cut; resizing, deallocation and availability sets; per-second billing; scaling up and out, AnyDB without sharding, HANA scale-out on M128s and the standby node on Azure NetApp Files | The units on network bandwidth, data flows, constrained vCPU sizes, scaling and scaling considerations |
| The extension SAP requires | Support through SAP; SAP Host Agent's notes; the 2 versions and when the new one is needed; uninstalling before switching; the managed identity, Reader, management.azure.com and SAP Host Agent 7.21 PL 47; `Set-AzVMAEMExtension` and `az vm aem set`; Owner privileges and the identity that removes the need; publisher and types for a template; restarting SAP Host Agent; the readiness and health checks; the standard version's 15 to 30 minutes and when to configure it again | *Implement the Azure VM extension for SAP solutions* and its new-version and standard-version pages |
| Where the OS comes from | The deployment guide's 3 scenarios: Marketplace with the VM Agent, a generalized image by sysprep or `waagent -deprovision` captured as a managed image, and a non-generalized VHD; SAP's Linux editions and their registration; the steps after each; custom images from Azure Compute Gallery in the Workload Center | *Azure Virtual Machines deployment for SAP NetWeaver*; *Prepare Azure Virtual Machines for a manual installation of SAP HANA* |
| Infrastructure as code | Resource Manager behind every tool; declarative, idempotent templates; the SAP NetWeaver Quickstart Templates and the Marketplace solution's downloadable template; Bicep beside ARM in the study guide, with its own topic; Terraform under a restricted service principal; Ansible's control machine, playbooks and modules | Six units on automating and deploying SAP on Azure |
| SAP Deployment Automation Framework | Terraform and Ansible, HANA and NetWeaver with AnyDB; standalone, distributed and highly available; green-field and brown-field; the control plane, workload zone and system, what each holds and where it lives; the default tier sizes and load balancers; managed identities or service principals; the 3 scripts in order; the software download into the SAP library | Six SDAF pages |
| Azure Workload Center for SAP | The rename, in a dated span; the Virtual Instance for SAP solutions and the Workload Virtual Instance; what the instance shows and does; the prerequisites, roles and minimum size; the supported S/4HANA releases and images; recommendations from SAPS and memory; the 4 deployment types; media in `sapbits` with the bill of materials; the install wizard, the fence agent's service principal, and detection | Five Workload Center pages |

**Forty pages fetched, thirty-one read and cited.** Twenty-five documentation pages and fifteen training units were
fetched before the census queries were written. 33 anchors cite 31 pages, each by its ms.date: *Explore Azure Virtual
Machines* and *Deploy S/4HANA infrastructure with Azure Workload Center for SAP* twice each and the other twenty-nine
once. Nine fetched pages weren't read for this topic: the extension's troubleshooting page and the SAP HANA operations
guide, which belong with the storage and operations gaps; four SDAF pages, on planning, getting started, new or
existing deployments and running Ansible; and three Workload Center pages, on registering an existing system, the
Workload Virtual Instance and the FAQ. The oldest anchor date is the extension overview's, June 2021.

**Where Learn disagrees with itself, and what it renamed.** The rename first: every Workload Center page, updated in
November 2026, says Azure Center for SAP solutions is now Azure Workload Center for SAP, the generally available service
continuing as the Virtual Instance for SAP solutions beside a Workload Virtual Instance in limited preview, while the
study guide and the training keep the old name. The topic uses the new name inside a dated span, and the path blurb
says *formerly*. Then 3 disagreements. The new version's page calls the CLI extension *Azure Enhanced Monitoring (AEM)*
and the standard version's page *Azure Event Management*; the topic takes the first, which matches the extension's
publisher, `Microsoft.AzureCAT.AzureEnhancedMonitoring`. The Workload Center's deployment page supports S/4HANA 1909,
2020, 2021 and 2022, each ISS 00, while its install page offers 1909 SPS03 and 2020 SPS 03 beside 2021 and 2022 ISS 00;
the topic follows the deployment page. And the control plane page recommends managed identities, while the workload
zone page says the framework deploys with service principals; the topic puts the recommendation on the control plane.
One more thing seen on the way: several pages carry a later *Last updated* in their footer than in their ms.date — the
extension overview 2023-04-25 against 2021-06-22, the supportability matrix 2026-11-09 against 2026-04-02 — and the
anchors cite the ms.date, as every anchor on the site does.

**What the two screens found.** The hazard scan found *times*, *works*, *first*, *ownership*, which holds *owner*, and
*networking*, which holds *working*, with *SID* and *NSGs*, before either screen ran; all came out but the feature
name *accelerated networking* and the role name *Owner*. The word screen listed six older queries holding every word:
three past 60 before the draft and three at 50, 50 and 51. The first draft screen answered 27 of 28 and left 1 unmoved, and
of the older queries it lost 1 and widened 1. *sap hana certified iaas platforms*, the hundred-and-eighty-seventh wave's, lost its card because
the draft held the directory's name as an exact phrase, and the strict phrase answered with the new topic alone;
reworded, the query finds both. *m-series sap hana* didn't move because the draft said *M-family*. *entra verified id*
went from 8 cards to 13 because the relaxation stage drops a word held by at least four times as many topics as the
rarest, *id* sat just under four times *verified*, and the extension's `msi_res_id` setting, which the search folds to
*msi res id*, added one more topic holding *id*. The second draft screen, after those fixes and a guess that took the
word *ID* out of the prose, answered all 28 and still showed *entra verified id* widened, which is how the setting
was found; it left the visible text for the fact
anchor, and the draft injected by hand put the query back at 8 cards.

**What the census after the build found.** What the screens said: 1,928 of 1,950, 0 unexplained. 98 counts moved, 90
by exactly one, and the other 8 were 5 new queries and the 3 narrowings the screens predicted, each keeping its card.
No acronym entry changed, so there was nothing for the census to find that the draft screen couldn't see. The topic,
its links and its path step cost the page 44,332 bytes, about two thirds of the last wave's 65,231, from seven cards
instead of ten.

**Links and the path.** Fifteen links both ways: *SAP on Azure Planning* and *SAP on Azure Identity &amp; RISE*, the
gaps before it; *Azure Compute &amp; Storage*, for the VM families beyond SAP's list; *Azure Virtual Desktop Images*,
*Golden Images as Code* and *VM Lifecycle*, for custom images, generalizing and versioning; *Azure-Native IaC*,
*Infrastructure as Code* and *Configuration Management — Ansible &amp; the Alternatives*, for the tools the framework
is built from; *Azure Workload Identity*, for the managed identities the extension, the framework and the Workload
Center act through; *Azure Hierarchy, RBAC Scopes &amp; Policy*, for the roles they need; *Azure Networking*, for the
hub and spokes the framework deploys into; *High Availability*, for the clustered tiers; *Cloud Cost Control*, for
deallocation and rightsizing; and *Azure Troubleshooting Playbook*, for the quota a deployment fails on. The AZ-120
path grows from 31 steps to 32, the topic after *Azure-Native IaC* in the second skill area, and its blurb says the
first 3 gaps are filled.

**The queue.** AZ-120's fourth gap: SAP networking and storage — Accelerated Networking, proximity placement groups
and the latency an SAP workload needs, the storage types for SAP, disk striping against simple volumes, disk caching
and Write Accelerator, and volumes on Azure NetApp Files and Azure Files — read on Microsoft Learn first. This file is
3,604 lines after this record.

## 195. What shipped — the hundred-and-ninetieth wave, SAP networking and storage

Recorded below as *Session — the hundred-and-ninetieth wave, and the slash the search folds away*. §194's queue:
AZ-120's fourth gap, as a new `cloud` topic placed after *SAP on Azure Compute* and before *Azure Monitor &amp; KQL*:
*SAP on Azure Networking &amp; Storage — No Appliance Between the Tiers, Accelerated Networking, Proximity Placement
Groups, Disk Caching, Write Accelerator and NFS Volumes*, under the *Azure • SAP* badge. Its seven cards follow the
study guide's network and storage skills in order: the path between the tiers, the latency on it, proximity placement
groups, which storage for which volume, caching and Write Accelerator, striping, and the NFS and SMB volumes.

| Card | What it says | Read on |
|---|---|---|
| The path between the tiers | No network virtual appliance between the SAP application layer and the DBMS layer, nor between Pacemaker nodes and their SBD devices or VMs and a Scale-Out File Server; security group rules that keep the path direct; 1 virtual network with a subnet per tier; a tier in its own virtual network, unsupported unpeered and charged peered; no split between on-premises and Azure; static IP addresses set on the NIC, DHCP inside the guest OS for Azure Backup, and HANA's static addresses; secondary IP addresses for virtual host names; NICs that share the VM's bandwidth, and HANA scale-out's second vNIC; the Standard load balancer, never Basic | The study guide; *Considerations for Azure virtual machines DBMS deployment for SAP workload*; *Plan and implement an SAP deployment on Azure*; *SAP HANA infrastructure configurations and operations on Azure*; the unit *Examine networking support of Azure for SAP workloads* |
| Latency | Thousands to tens of thousands of queries a second, often answered in 500 microseconds; SAP Note 1100926 and ABAPMeter, the report /SSA/CAT; Accelerated Networking's SR-IOV, switched on only on a stopped and deallocated VM, at both ends, without raising the bandwidth limit; 2 or more vCPUs, or 4 with hyperthreading; Payroll and IS-Utilities billing jobs; the Mellanox and MANA drivers the platform doesn't update | *Configuration options to minimize network latency with SAP applications*; *Azure Accelerated Networking overview*; the planning guide; the unit *Examine Azure Virtual Machine networking considerations* |
| Proximity placement groups | The network spine a group binds to and the allocation errors it can cause; the intent option; resource groups; when to use one at all; November 2021's zonal guidance, a group per zone scoped by the VM for ASCS or SCS with the database VMs outside it; the anchor VM and the availability set that references the group; availability sets alone, scoped by the database VM; the flexible scale set with FD=1 that avoids groups, and re-creating VMs to move to it; the group Azure NetApp Files application volume groups still need | *Configuration options to minimize network latency with SAP applications*; the planning guide |
| Which storage for which volume | 3 copies on 3 storage nodes, and LRS as the only resiliency for database files; database replication on the same storage on every node; managed disks; the 4 storage types certified for HANA; SAP's minimum throughputs for /hana/log and /hana/data, and SAP Note 2972496's file systems; Standard HDD and Standard SSD; Premium SSD v2 and Ultra Disk off the OS disk and out of availability sets; no Premium SSD under /hana/log on Esv3 and Edsv4; no DBMS files on Azure Files; colocated and appliance storage; the single-VM SLA; NFS traffic counted against the VM's network bandwidth | *Azure Storage types for SAP workload*; *SAP HANA Azure virtual machine storage configurations*; the DBMS guide |
| Caching and Write Accelerator | Read caching for data, None for the log, never Read/Write; HANA's settings and the M(b)v3 caveat; Write Accelerator on M-series VMs with Premium SSD managed disks, mandatory on /hana/log there; None or ReadOnly caching and the 64 KiB accelerated path; the per-size caps, M416ms_v2 to M8ms; stopping the database or the VM to switch it on; `-WriteAccelerator` and `az vm update --write-accelerator`; bursting on disks of 512 GiB or less, and Performance Plus, which Site Recovery doesn't carry to the replica | The DBMS guide; *SAP HANA Azure virtual machine Premium SSD storage configurations*; *Enable Write Accelerator* |
| Striping or a simple volume | Learn's 2×P15 and 4×P10 examples against a P40 and a P60; RAID-0 only, with disks of 1 size; Storage Spaces on Windows, only LVM and MDADM on Linux; 256-kilobyte and 64-kilobyte stripes for /hana/data and /hana/log in separate volume groups; shares that can't be striped; Ultra Disk's ranges and Premium SSD v2's included baseline, 4 adjustments a day and ceiling; the starting sizes by memory; HANA data volume partitioning since HANA 2.0 SPS03, with SAP Notes 2400005 and 2700123; data throughput kept under the VM's limit | *Azure Storage types for SAP workload*; the DBMS guide; *SAP HANA Azure virtual machine storage configurations*; the Premium SSD v2 and Ultra Disk pages |
| NFS and SMB volumes | Azure NetApp Files' accounts, capacity pools in 1 TiB steps and 3 service levels; automatic QoS against a manual QoS capacity pool, with Learn's 40 TiB example; NFS 4.1 for /hana/data and /hana/log, NFSv3 only for /hana/shared; the delegated /25 and the latency under 1 millisecond; zonal volume placement and Extension 1, each in a dated span; application volume groups with a proximity placement group; a session's 1.2 to 1.4 GB/s and nconnect; the sidadm user's UID and the sapsys group's GID; online resizing, the 99.99% SLA, AzAcSnap and the standby node; Azure Files SSD over SMB 3.0 and NFS 4.1 for sapmnt, the transport directory, /hana/shared and interfaces, with its private endpoint, ZRS, a sapmnt share per system, 5 systems per storage account, no cross-region replication, metadata latency, SWPM's releases and the elevated contributor role | *Azure Storage types for SAP workload*; *NFS v4.1 volumes on Azure NetApp Files for SAP HANA*; the unit *Deploy the first application volume group for SAP HANA*; *Using Azure Files SSD NFS and SMB for SAP workload* |

**Twenty-three pages fetched, seventeen cited.** Thirteen documentation pages and ten training units were fetched, and
the study guide was read again from the copy the path wave fetched. 26 anchors cite 17 pages, each by its ms.date: the
DBMS guide 4 times, the planning guide and *Azure Storage types for SAP workload* 3 times each, the latency page and the
HANA storage page twice each, and the other twelve once. Seven units were read and not cited, each on ground a cited
documentation page covers: Accelerated Networking, caching for data disks, Write Accelerator, disk best practices, NFS
and SMB storage for VMs, and NFS v4.1 volumes on Azure NetApp Files. The oldest anchor date is the planning guide's, May
2023.

**Where Learn disagrees with itself, and what moved.** The training unit *Explore Write Accelerator*, dated December
2024, says I/Os of 512 KiB or less take the accelerated path; the Write Accelerator page, updated September 2026, says
64 KiB or less, and the topic follows the page. The planning guide, the oldest page cited, calls any split of an SAP
system's tiers across virtual networks unsupported, where the DBMS guide and the training rule out only virtual networks
that aren't peered and warn that peered ones charge for every byte between the tiers; the topic gives both, the stricter
as the planning guide's. And the latency page records that its zonal guidance changed in November 2021, from groups that
held the database to a group per zone scoped by the VM for ASCS or SCS, with the database VMs left out so they can be
resized freely. 2 claims sit in dated spans: zonal volume placement on Azure NetApp Files, in public preview, and
Extension 1 of application volume groups, in preview.

**What the two screens found.** The hazard scan found *networking*, which holds *working*, *networks*, which holds
*works*, *times*, *time*, *long*, *belongs*, which holds *longs*, *already*, *changed* and *first* before either screen
ran; all came out but the feature name *Accelerated Networking*. *Premium*, which earlier waves wrote around, stayed:
here it is the name of the disk types the topic is about. The word screen listed four older queries holding every word,
one past 60 before the draft and three at 50, 51 and 52, which the draft would each have taken one card higher;
*reboots*, *many*, *open*, *opens* and *improve* were reworded, and only *what is a load balancer* was left. The first
draft screen answered 27 of 28. *anchor vm ascs proximity placement group* found nothing, because the draft wrote
*ASCS/SCS* and the search folds a separator between 2 letters away, so the page held the one word *ascsscs*, which
*ascs*, 4 letters and matched as a whole word, can't find; the draft says *ASCS or SCS* now. Both screens widened *azure
firewall premium idps*, the hundred-and-seventeenth wave's, from 1 card to 10: *premium* is now in 40 topics, exactly
four times *idps*'s 10, so the relaxation stage drops it, and the query finds its card among the 10 that hold *idps*.
That is kept as a trade, and the query stays at 10 until another topic names IDPS. The second draft screen answered all
28, with the same 2 narrowings and the same widening.

**What the census after the build found.** What the screens said: 1,956 of 1,978, 0 unexplained. 87 counts moved, 56 by
exactly one, and the other 31 were the 28 new queries, the 2 narrowings the screens predicted, *expressroute route
filter* 10 to 6 and *expressroute global reach* 10 to 7, each keeping its card, and the widening. The topic, its links
and its path step cost the page 47,047 bytes, a little more than the last wave's 44,332, from seven cards again.

**Links and the path.** Sixteen links both ways: *SAP on Azure Planning*, *SAP on Azure Identity &amp; RISE* and *SAP on
Azure Compute*, the gaps before it; *Azure Networking*, for virtual networks, subnets and security groups; *Azure Load
Balancer*, for the Standard SKU the clustered tiers need; *Azure Firewall*, for the appliance kept off the path between
the tiers; *Azure Private Link &amp; Service Endpoints*, for the private endpoint Azure Files wants; *Azure
ExpressRoute*, for the on-premises connection; *Azure Compute &amp; Storage*, for the disk types; *Storage Performance*,
for IOPS, throughput and latency; *Storage Management*, *LVM &amp; Storage* and *RAID Levels Reference*, for the
stripes; *SMB &amp; NFS at Scale* and *NFS &amp; Samba*, for the shares, sessions and UID and GID mapping; and *Cloud
Fundamentals*, for availability zones. The AZ-120 path grows from 32 steps to 33, the topic after *File Services* at the
end of the second skill area, and its blurb says the first 4 gaps are filled.

**The queue.** AZ-120's fifth gap: SAP high availability — clustering HANA and SAP Central Services, Pacemaker with an
Azure fence agent or an SBD device, the load balancing in front of such a cluster, storage-level replication, and
restarting SAP systems, instances and HANA databases — read on Microsoft Learn first. This file is 3,718 lines after
this record.

## 196. What shipped — the hundred-and-ninety-first wave, SAP high availability

Recorded below as *Session — the hundred-and-ninety-first wave, and the word that crossed the narrow line*. §195's
queue: AZ-120's fifth gap, as a new `cloud` topic placed after *SAP on Azure Networking &amp; Storage* and before *Azure
Monitor &amp; KQL*: *SAP on Azure High Availability — Composite SLAs, Zones, Pacemaker Fencing With SBD or the Azure
Fence Agent, Clustered ASCS and HANA, the Load Balancer in Front and Restarts*, under the *Azure • SAP* badge. Its seven
cards follow the study guide's high availability skills in order, leaving clustering for SQL Server to the topic that
already holds it: SLAs and placement, fencing, the cluster settings, central services, HANA, the load balancer in front,
and storage-level replication with restarts.

| Card | What it says | Read on |
|---|---|---|
| SLAs and placement | The study guide's nine skills; a composite SLA as the product of its parts, Learn's 99.95% × 99.9% × 99.9% = 99.75% over 30 days of 43,200 minutes; 99.9% for 1 VM with Premium SSD, 99.95% for an availability set, 99.99% across zones; fault and update domains; the database, central services and the sapmnt shares as the single points of failure, and application servers that multiply instead; zones as Learn's recommended architecture, with the Standard load balancer, managed disks, 1 stretched virtual network and latency measured per subscription; synchronous replication under 1.5 milliseconds; active/active, preferred, with logon and server groups, against active/passive with its failback by hand and dormant VMs; the third zone for the SBD device | The study guide; *Azure VMs High-availability architecture and scenarios for SAP NetWeaver*; *SAP workload configurations with Azure Availability Zones*; the units *Examine high availability capabilities of Azure infrastructure* and *Explore the Active/Passive deployment scenario* |
| Fencing | WSFC and Pacemaker as the only frameworks, on SLES 12 and RHEL 7 or later, and Red Hat's guide for 8.6, 9 and 10; STONITH and why 2 nodes can't both write; SBD spelled STONITH Block Device by the exam and storage-based death by Red Hat, with the softdog watchdog; an Azure shared disk, LRS or Premium_ZRS, P1 or P2, maxShares and 1 disk per cluster; 3 iSCSI target servers, Standard_E2s or Standard_D2s, with no appliance in the path, because 2 with 1 down blocks fencing; the Azure fence agent with a system-assigned managed identity, the Linux Fence Agent custom role, outbound access to management.azure.com and login.microsoftonline.com, and skipShutdown against a failover of 10 to 15 minutes | *Set up Pacemaker on SUSE Linux Enterprise Server in Azure*; *Set up Pacemaker on Red Hat Enterprise Linux in Azure*; the unit *Examine failover clustering*; *Outbound connectivity for SAP VMs* |
| Cluster settings | The Corosync token at 30000 milliseconds on both distributions; pacemaker.timer's delayed start, OnBootSec=216 on SUSE and 186 on Red Hat; SBD's 60 and 120 seconds, stonith-timeout 210, pcmk_delay_max 15 and SBD_DELAY_START=no; the fence agent's msi=true, power_timeout=240, pcmk_reboot_timeout=900, hourly monitor and stonith-timeout 900; priority-fencing-delay=30 and which node wins a split; azure-events-az, Scheduled Events and the -1000000 health attribute; Red Hat's optional fence_kdump | The two Pacemaker pages; *High availability for SAP HANA on Azure VMs on SUSE Linux Enterprise Server* |
| Central services | ASCS for ABAP and SCS for Java, and the lock table ERS copies; ENSA1's location rule and lost lock against ENSA2's surviving one, its priority-fencing-delay and its spare third node; SAPInstance, IPaddr2 and azure-lb resources; simple mount for new SUSE 15 systems, with sapstartsrv-resource-agents 0.9.1, beside the classic layout; NFS from Azure Files or Azure NetApp Files rather than NFS clusters; migration-threshold=1, failure-timeout=60 and resource-stickiness=5000; up to 5 systems per Linux cluster; Windows with a file share on Scale-Out File Server, Azure Files SMB or NetApp Files SMB and kernel 7.22, or a shared disk on an Azure shared disk or SIOS DataKeeper; ERS1 local and ERS2 clustered; the Cloud Witness; Autostart out of the profiles and SAP Note 3115048's systemd services disabled | *High availability for SAP NetWeaver on Azure VMs on SUSE Linux Enterprise Server for SAP applications*; *High-availability SAP NetWeaver with simple mount and NFS on SLES for SAP Virtual Machines*; the unit *Explore high availability of SAP ASCS-SCS instances*; the two Windows cluster pages |
| HANA | HANA System Replication as the only supported HA function for a scale-up system on Azure VMs; RPO 0 with synchronous replication, and 64 GB for a secondary without preload; standby nodes for scale-out on Azure NetApp Files; SAPHanaSR and SAPHanaSR-angi, HANA 2.0 SPS 05 and SLES 15 SP4, and SLES 16 without the classic package; the susHanaSR and susChkSrv hooks, action_on_lost and stop_timeout; PREFER_SITE_TAKEOVER, DUPLICATE_PRIMARY_TIMEOUT=7200, and AUTOMATED_REGISTER false during tests and true after; hdbnsutil -sr_register by hand otherwise; the probe port 625 and the instance number; a second virtual IP for an active/read-enabled secondary; SAPHanaFilesystem | The HANA page; the unit *Explore SAP HANA availability* |
| The load balancer in front | A Standard internal load balancer with a frontend per instance; probe ports 620, 621 and 625 with the instance number, answered by azure-lb; a 5-second interval and probeThreshold 2, which the portal can't set and numberOfProbes doesn't honor; HA ports, Floating IP, TCP reset off and a 30-minute idle timeout; net.ipv4.tcp_timestamps=0 and saptune 3.1.1; keepalive per SAP Note 1410736 and ENSA1's enqueue parameter; Windows' KeepAliveTime and KeepAliveInterval of 120000; the virtual host name on the load balancer's IP and static IPs set in Azure; no outbound access behind an internal load balancer, private subnets by default in virtual networks created after March 31, 2026, in a dated span, and the NAT gateway, outbound-only public load balancer, Azure Firewall or highly available proxy | The NetWeaver and simple mount pages; the units *Add registry entries on both cluster nodes of the SAP ASCS-SCS instance* and *Set the required DNS IP addresses*; *Outbound connectivity for SAP VMs* |
| Storage-level replication and restart | ZRS shared disks replicating synchronously across 3 zones with a transparent storage failover; zone-redundant Azure Files SSD shares under central services clusters; SIOS DataKeeper's mirror, synchronous for ASCS or SCS; the DRBD NFS cluster still documented; zonal Premium SSD v1 replication unsupported for SAP databases; database replication, and Data Guard's case against replicating disks; Azure's VM restart as higher availability with no SLA on the restart; Autostart = 1, SAP Knowledge Base Article 1909114, Software Update Manager and clustered instances; Pacemaker's own restarts | The Windows shared disk page and *Prepare the Azure infrastructure for SAP HA by using a Windows failover cluster and shared disk for SAP ASCS/SCS*; the zones page; the units *Explore the Active/Active deployment scenario* and *Explore Oracle high availability for SAP in Azure*; *High availability for NFS on Azure VMs on SUSE Linux Enterprise Server*; *Utilize Azure infrastructure VM restart to achieve higher availability of an SAP system* |

**Forty-three pages fetched, twenty-three cited.** Fifteen documentation pages and twenty-eight units of two training
modules were fetched, and the study guide was read again from the copy the path wave fetched. 32 anchors cite 23 pages,
each by its ms.date: the NetWeaver page on SUSE 3 times, seven others twice each, and the other fifteen once. Two
documentation pages were read and not cited: the HA guide's start page, an index of the others, and the SQL Server DBMS
guide, whose clustering the site's SQL Server HA/DR topic already holds. Nineteen units were read and not cited, each on
ground a cited page covers: the module overviews and deployment scenarios, SLAs, availability zones, principal
architectures, latency between zones, combined HA and DR, SQL Server's high availability, application servers, DBMS
instances, single-SID and multi-SID deployments, the Windows cluster and SIOS DataKeeper exercises, highly available NFS
and the two labs. The oldest anchor date is the VM restart page's, December 2022.

**Where Learn disagrees with itself, and what moved.** The VM restart page, the oldest cited, says Pacemaker is
supported only on SUSE 12 and later; the architecture page, updated March 2026, adds Red Hat 7 and later, and the topic
follows it. The study guide spells SBD *STONITH Block Device*, and Red Hat's Azure guide *storage-based death*; the
topic gives both. The NetWeaver page on SUSE puts ENSA1's enqueue keepalive parameter in the ASCS profile, and the newer
simple mount page in the ERS profile; the topic names the parameter and not the profile. The training unit on
active/active says Azure NetApp Files supports no replication across zones, which the networking and storage topic's
newer pages contradict, so it isn't repeated, and it calls the zone-redundant shares Azure Premium Files, now Azure
Files SSD. The unit on Azure's infrastructure gives an availability set 20 update domains and then puts the sixth VM
back in the first's update domain; the topic doesn't count them. 1 claim sits in a dated span: virtual networks created
after March 31, 2026 start with private subnets.

**What the two screens found.** The hazard scan found *frameworks* and *networks*, which hold *works*, *rejoins*, which
holds *joins*, *slow* and *work* before either screen ran; all came out. *Premium* stayed as the name of the disks, and
*timestamps*, which holds *times*, as the setting a census query asks for. The word screen listed five older queries
holding every word, at 50 to 52, which the draft takes one card higher each and none past 60. The draft screen answered
all 30 and widened *floating static route*, a CompTIA card's, from 1 card to 8: the draft held *Floating IP*, a *static*
address and *a route to the Azure API*, so the wide stage found 2 cards and the relaxation fell back to *floating*, 8
topics. *Route* became *path*, and a check of that query alone put it back at 1. The screen also predicted sixteen
narrowings, explained below.

**What the census after the build found.** What the screen said: 1,986 of 2,008, 0 unexplained. 113 counts moved, 67 by
exactly one, and the other 46 were the 30 new queries and the sixteen narrowings, each keeping its card. The topic, its
links and its path step cost the page 45,663 bytes, a little less than the last wave's 47,047, from seven cards again.

**Links and the path.** Sixteen links both ways: the four SAP topics before it; *High Availability* on Linux, for
Pacemaker and Corosync; *Failover Clustering*, for quorum; *SQL Server HA/DR on Azure*, for the clustering this topic
leaves out; *Replication &amp; High Availability*, for database replication; *Cloud Fundamentals*, for zones; *Azure
Load Balancer* and *Azure Networking*, for the Standard SKU and HA ports; *Load Balancers &amp; High Availability*, for
health probes; *Failure Detection &amp; FLP*, for why a silent node must be fenced; *Azure Workload Identity*, for the
fence agent's managed identity; *SMB &amp; NFS at Scale*, for the shares; and *Region Failover*, the disaster recovery
that comes next. The AZ-120 path grows from 33 steps to 34, the topic after *SQL Server HA/DR on Azure* and before
*Region Failover*, and its blurb says the first 5 gaps are filled.

**The queue.** AZ-120's sixth gap: SAP disaster recovery — a Site Recovery strategy for an SAP infrastructure, the
regional and network design of the recovery site, backup and snapshot policies for SAP's databases, and validating,
restoring and testing them — read on Microsoft Learn first. This file is 3,836 lines after this record.

## 197. What shipped — the hundred-and-ninety-second wave, SAP disaster recovery

Recorded below as *Session — the hundred-and-ninety-second wave, and the older card a newer page corrected*. §196's
queue: AZ-120's sixth gap, as a new `cloud` topic placed after *SAP on Azure High Availability* and before *Azure
Monitor &amp; KQL*: *SAP on Azure Disaster Recovery &amp; Backup — Site Recovery Replicates the VMs, the Database
Replicates Itself, Backint and Snapshot Backups, and a Tested Failover*, under the *Azure • SAP* badge. Its seven cards
follow the study guide's disaster recovery skills in order, leaving the vaults, soft delete and Cross Region Restore in
general to *Azure Backup &amp; Site Recovery*, which holds them: strategy and regions, the database, Site Recovery, the
cluster rebuilt in the recovery region, Backint backups, snapshots, and restore and test.

| Card | What it says | Read on |
|---|---|---|
| Strategy and regions | The study guide's eight disaster recovery skills; high availability inside a region against disaster recovery after a regional disaster; the RTO and RPO the business sets, an RPO per replication technique, added tier by tier; zones as a metro design that may fall short, a distance business or regulatory rules can set, and the latency a second region adds to an asynchronous RPO; region pairs, Brazil South the exception, not symmetrical, Azure NetApp Files or M-series possibly missing, geo-redundant storage for standard storage only, Azure Backup copying only to the pair; VM families, storage, zones and quota checked in the recovery region; 2 patterns, nonproduction in the recovery region or everything in the primary; Site Recovery for the Web Dispatcher, central services and application servers, or application servers built there and kept shut down; Active Directory and DNS running before SAP | The study guide; *Disaster recovery overview and infrastructure guidelines for SAP workload*; *Disaster recovery guidelines for SAP application*; the unit *Explore disaster recovery of SAP workloads* |
| The database | Site Recovery not recommended for databases, with no consistency guarantee and a churn limit; HANA System Replication, Data Guard with Far Sync, Db2 HADR, SQL Server Always On or log shipping, ASE HADR and MaxDB's standby database; backup and restore as the cheapest method at a higher RTO; a failover to the recovery region decided by hand; multi-tier and, since HANA 2.0 SPS3, multi-target system replication; one operation mode on every tier, logreplay for an RPO of 0 locally; a test system on the tertiary, no preload, delta_datashipping's smaller memory and logreplay's up to 50% of the primary's; a smaller VM resized at failover; Fast-Start Failover and its observer; the `ASR-SQL-FailoverAG` pre-action script | *Disaster recovery guidelines for SAP application*; the units *Explore disaster recovery of SAP workloads*, *Combine availability within one region and across regions*, *Explore simple availability between two Azure regions* and *Explore site recovery*; *Set up disaster recovery for a multi-tier SAP NetWeaver app deployment* |
| Site Recovery | NetWeaver protected between regions and from VMware, Hyper-V and physical servers; the vault anywhere but the source, in the target's region by Learn's recommendation; the cache storage account in the source region; crash-consistent points every 5 minutes, fixed; the default policy's 1 day of retention and no app-consistent snapshots, against the training's 4 hours; replication groups of up to 16 VMs on port 20004, opened by hand on Linux, at a CPU cost; the availability type fixed once replication runs; flexible scale sets with 1 fault domain through PowerShell; extensions, load balancers and the cloud witness not replicated; Write Accelerator off while protected and back on M-series with Premium SSD v1 after failover; crash-consistent points only for Storage Spaces Direct, Scale-Out File Server and SIOS DataKeeper's passive node; Ultra Disk and Premium SSD v2 with High Churn onto Premium SSD v1, accelerated networking, proximity placement groups and Performance Plus; 54 MB/s per VM, or 500 MB/s per VM and 250 MB/s per disk with High Churn; capacity reservation against reserved instances' 1 or 3 years; the outbound endpoints and no authenticating proxy; the 3 Site Recovery roles | *Set up disaster recovery for a multi-tier SAP NetWeaver app deployment*; *Azure to Azure disaster recovery architecture*; *Support matrix for Azure VM disaster recovery between Azure regions*; *Tutorial to set up Azure VM disaster recovery*; *Configure replication for Azure VMs*; the DR overview; *SAP HANA Azure virtual machine Premium SSD storage configurations*; the units *Set up disaster recovery for a multi-tier SAP NetWeaver app deployment (in Azure)*, *Explore disaster recovery of SAP workloads* and *Explore site recovery* |
| Rebuilt on the other side | An ExpressRoute circuit to each region with a site-to-site VPN behind them; a VNet, peering, firewall and Application Gateway of the DR region's own; DNS records, firewall rules, bindings and connections adapted by recovery plan scripts; static IPs in the network settings; an internal load balancer built ahead with an empty backend pool, and `ASR-AddSingleLoadBalancer`; Pacemaker's replicated files that won't run as they are; the same fencing in both regions, rebuilt per kind: iSCSI target servers replicated and the disk discovered again, the fence agent's managed identity and custom role, a new shared disk attached after failover; a cloud witness storage account in the DR region and the quorum given its name and key; `/sapmnt` and the shares by rsync, Robocopy or Azure NetApp Files cross-region replication, asynchronous, between supported pairs, billed per GiB and onto a cheaper level, beside its cross-zone replication; a 3-node geo-cluster or a multi-site failover cluster | The DR overview; *Disaster recovery guidelines for SAP application*; the multi-tier NetWeaver page; *Understand Azure NetApp Files replication*; the unit *Explore disaster recovery of SAP workloads* |
| Backint backups | SAP's Backint certification; Linux VMs, not Large Instances, up to 40 TB; log backups every 15 minutes as the RPO; the preregistration script, `AZUREWLBACKUPHANAUSER` and its hdbuserstore key, and UserErrorHanaScriptNotRun without them; Backint parameters at the database level, such as `catalog_backup_using_backint`, which host-level ones override; fulls and differentials by the plugin, logs by HANA and only after a full; daily or weekly fulls, differential or incremental at most daily and for 180 days, 7 days' minimum retention, a full kept while its dependents live, 14 more days of soft delete, retroactive policy edits, 1 scheduled full a day and 3 on demand, no daylight saving adjustment; multistreaming from 420 MBps to 1.5 GBps; ASE's own user and 15-minute logs; an HSR pair as one container, with the same user, key and unique name on both nodes, following a takeover; HSR with disaster recovery and asynchronous HSR unsupported, in a dated span, and the tertiary in its own region's vault; private endpoints, service tags, the AzureBackup firewall tag, no TLS inspection, a proxy for Entra traffic only, and Resource Manager for snapshots | *About SAP HANA database backup on Azure VMs*; *Back up SAP HANA databases in Azure VMs*; *Support matrix for backup of SAP HANA databases on Azure VMs*; *Back up SAP HANA System Replication databases on Azure VMs using Azure portal*; *About SAP ASE (Sybase) database backup on Azure VMs*; the unit *Run Azure Backup for SAP HANA on Azure VMs* |
| Snapshots | Prepare, `xfs_freeze`, snapshot, unfreeze and `BACKUP DATA CLOSE SNAPSHOT`; the freeze in every case, because blob snapshots aren't consistent across disks; an open snapshot blocking backups while copy-on-write grows the data area; instance snapshots from managed disk snapshots, full then incremental on Standard HDD, with HANA's snapshot commands and logs streaming over them; a weekly-full-and-logs Backint policy beforehand; daily at 10:30 PM UTC by default, 1 to 35 days of instant restore, ext3 or xfs; Disk Backup Reader and Disk Snapshot Contributor for the VM's identity, and Disk Snapshot Contributor for the Backup Management Service by hand; the Standard policy against the Enhanced policy in preview, in a dated span, with vault storage, immutability, soft delete and cross-region restore, and the only one for an HSR pair, without /hana/shared; streaming only for scale-out; AzAcSnap from cron on Azure NetApp Files, a 100 TiB database on 16 volumes in under 2 minutes, multiple tenants from 2.0 SPS 04, on both HSR nodes; a Linux VM backup's file consistency and `VMSnapshotScriptPluginConfig.json` | The units *Explore SAP HANA backup*, *Create SAP HANA snapshot-based backups*, *Options for Azure Backup for SAP workloads on Azure VMs* and *Examine application-consistent backup of Azure Linux virtual machines*; *Back up SAP HANA database instance snapshots on Azure VMs*; *About SAP HANA database backup on Azure VMs*; the HSR backup page; the HANA backup support matrix; *What is the Azure Application Consistent Snapshot tool?* |
| Restore and test | Restores to the second or to a full or differential, in the same region and vault, not between 2 instances on 1 VM; alternate and original location, the second not for HSR; restore as files to NFS, `hdbbackupdiag --generate`, and another subscription or region; the preregistration script again after a system database restore; Cross Region Restore at 12 hours plus the log frequency; a restored VM's new identifier, hardware key and SAP license, avoided by restoring data disks only; a test restore and SAP Note 1977584's table consistency check; drills that keep replication running, the 4 recovery points, an isolated VNet and Cleanup test failover; recovery plans of up to 100 instances, groups in order, scripts and pauses, and a test per app each quarter; a global catalog domain controller holding the operations master roles, failed over ahead of the plan, its safeguards delaying sign-in, and an extra domain controller for real failovers; SQL Server Always On's test failover from a restored VM | *Restore SAP HANA databases on Azure VMs using Azure portal*; the units *Create SAP HANA snapshot-based backups*, *Restore databases for SAP HANA running on Azure VMs*, *Set up disaster recovery for Active Directory and DNS* and *Set up disaster recovery for SQL Server*; *Tutorial: Run a disaster recovery drill for Azure VMs*; *About recovery plans* |

**Forty-two pages fetched, thirty-three cited.** Eighteen documentation pages and twenty-four units of three training
modules were fetched, and the study guide and the HANA Premium SSD storage page were read again from the copies earlier
waves fetched. 48 anchors cite 33 pages, each by its ms.date: the DR unit *Explore disaster recovery of SAP workloads* 4
times, three documentation pages 3 times each, six pages twice, and the other twenty-three once. Every documentation
page fetched is cited. Eleven units were read and not cited, each on ground a cited page covers or outside SAP: the DR
module's unit on Site Recovery in general and its unit on proximity placement groups, and the backup module's units on
Azure VM backup, application and database backup in general, HANA's backup schedule and file-level backups, and SQL
Server's and Oracle's backups. The oldest anchor date is the Azure Backup training module's, March 2024.

**Where Learn disagrees with itself, and what moved.** Site Recovery's support matrix, updated November 2026, supports
Ultra Disk and Premium SSD v2 with High Churn and carries accelerated networking, where the DR training module of 2024
says neither is supported; the topic follows the matrix and says the training lags. The same module's unit on proximity
placement groups says Site Recovery protects them through PowerShell, and the matrix says only *supported*, so the topic
says only that. The training gives the replication policy a default app-consistent frequency of 4 hours, and the
architecture page, updated September 2026, a default of none; the topic gives both. The Azure Backup module of March
2024 says snapshots never reach the vault, and the instance snapshot page, July 2026, offers the Enhanced policy in
preview, which stores them there; the topic gives both and dates the preview. The backup module's snapshot unit says a
HANA system with more than 1 tenant can't use storage snapshots, and AzAcSnap's page supports multiple tenants from HANA
2.0 SPS 04; the topic gives both. The DR overview, April 2025, says Azure NetApp Files isn't zone aware and replicates
only across region pairs, and the replication page, December 2025, offers cross-zone replication; the topic gives both.
The DR training's line that Azure has no native shared disk support is contradicted by the DR overview's Site Recovery
with Azure shared disks, and isn't repeated, nor is the ASE backup page's mention of hdbuserstore, a HANA tool. And the
HANA Premium SSD storage page, October 2025, says Site Recovery doesn't carry Performance Plus, which the networking and
storage topic of the hundred-and-ninetieth wave repeated; the matrix supports it with High Churn and keeps the setting
through replication and failover. That card now names both, with a second anchor. 2 claims sit in dated spans: HSR with
disaster recovery and asynchronous HSR unsupported by Azure Backup, and the Enhanced snapshot policy in preview.

**What the two screens found.** The hazard scan found *first*, *time* three times, *long*, *updated*, *join* twice,
*work* and *geography* twice, which holds *graph*, before either screen ran; all came out. *Recovery time objective*
became *RTO*, so its expansion carries *time* where search doesn't read it, and *accelerated networking* stayed as the
feature's name. The same scan read every census query's words against the draft and found four queries it could not have
answered: three need *DR*, which the draft spelled out as *recovery region*, and one *sapmnt*, which it never named. The
word screen listed eight older queries holding every word: three recorded as wide, and *job runs failed*, *what is a
default gateway*, *what is a load balancer*, *check disk space* and *what is our data retention policy* at 50 to 57.
*Job* was only in *the plan's job*, which became *for the plan to rebuild*; the other four go one card higher, the
retention query to 58, and none past 60. The draft screen answered all 30, widened nothing and narrowed two, *cross
region restore* from 20 cards to 2 and *write accelerator* from 8 to 2, each keeping its card.

**What the census after the build found.** What the screen said: 2,016 of 2,038, 0 unexplained. 137 counts moved, 131 by
exactly one, and the other 6 were the two narrowings, *backup data close snapshot* going from 5 cards to the 1 that
answers it, *sap license key restore* from none to 4, and *azure site recovery failover* and *azure sql failover group*
up by two, the second card being the networking and storage topic, whose corrected sentence now holds *failover*. Each
kept its card. The topic, its links, its path step and the corrected sentence cost the page 53,973 bytes, more than the
last wave's 45,624 from the same seven cards; it carries 48 anchors to that wave's 32.

**Links and the path.** Sixteen links both ways: the four SAP topics before it; *Region Failover &amp; Cloud DR* and
*Azure Backup &amp; Site Recovery*, for the general case; *Restore Testing &amp; DR Design* and *BCP / DR*, for drills,
RTO and RPO; *Backup Strategy*, *Backups &amp; Point-in-Time Recovery* and *Snapshots Are Not Backups*, for what backups
and snapshots are; *SQL Server HA/DR on Azure*, for Always On across regions; *Azure ExpressRoute*, for the second
circuit; *Domain Controller Recovery* and *FSMO Roles*, for the domain controller a drill fails over; and *Failover
Clustering*, for the witness. The AZ-120 path grows from 34 steps to 35, the topic after *Restore Testing &amp; DR
Design* and before *Well-Architected*, and its blurb says the first 6 gaps are filled.

**The queue.** AZ-120's seventh and last gap: operating SAP on Azure — Azure Monitor's VM insights and Azure Monitor for
SAP solutions, starting and stopping SAP systems and managing virtual instances in Azure Center for SAP solutions, the
SAP Landscape Management (LaMa) connector, and tuning SAP application servers, databases and archiving for performance
and cost — read on Microsoft Learn first. This file is 3,961 lines after this record.

## 198. What shipped — the hundred-and-ninety-third wave, operating SAP on Azure

Recorded below as *Session — the hundred-and-ninety-third wave, and one service that gives two ports*. §197's queue:
AZ-120's seventh and last gap, as a new `cloud` topic placed after *SAP on Azure Disaster Recovery &amp; Backup* and
before *Azure Monitor, Log Analytics &amp; KQL*: *SAP on Azure Operations — Azure Monitor for SAP Solutions, Starting
and Stopping Through the Workload Center, LaMa, and the Cost Levers*, under the *Azure • SAP* badge. Its eight cards
follow the study guide's last skill area, maintaining SAP workloads, leaving the Azure VM extension for SAP to *SAP on
Azure Compute*, which holds it, and Azure Monitor, Advisor and commitment discounts in general to the topics that hold
them: Azure Monitor for SAP solutions, its providers, alerts and Azure Monitor, start and stop, managing a virtual
instance, backups, cost and performance, and archiving and LaMa.

| Card | What it says | Read on |
|---|---|---|
| Azure Monitor for SAP solutions | The study guide's two halves of maintaining SAP workloads; native monitoring for SAP on Azure VMs and HANA Large Instances; providers for NetWeaver, HANA, SQL Server, Db2, Pacemaker clusters and Linux; custom logs in a Log Analytics workspace, read by workbooks and KQL, with no Azure Monitor metrics and no resource logs; the managed resource group of Azure Functions, a key vault, a storage account and a workspace, its name fixed, locked by default, and its deletion stopping monitoring; several SAP systems in one virtual network; no license fee, the components billed, no service level agreement; Contributor to deploy; Solution Manager kept for business process monitoring, and RISE landscapes unable to use it; a /25 subnet of its own delegated to `Microsoft.Web/serverFarms`, peering, and routes, network security groups and firewalls that let it through; 168.63.129.16 among custom DNS servers; outbound access settled before deployment, by Route All, fixed at creation, or by outbound rules on 5 service tags ahead of a deny on Internet; a table of 7 providers' ports, the SUSE cluster exporter's with two values | The study guide; *What is Azure Monitor for SAP solutions?*; the FAQ; the quickstart; *Set up a network for Azure Monitor for SAP solutions*; *Azure identity and security services with SAP RISE* |
| Providers | A provider per component, and nothing collected without one; NetWeaver through SAPControl, plus remote function calls on ABAP; the Web Dispatcher's or an application server's name, the SAP system identifier, the instance number and host file entries for every host; `service/protectedwebmethods` set in `RZ10` with 6 methods unprotected, and `sapcontrol -function RestartService` restarting sapstartsrv, not SAP; access control lists per SAP Note 1495075; the `Z_AMS_NETWEAVER_MONITORING` role through `PFCG` and SOAP services in `SICF`, and `/SDF/SMON` metrics needing `ST-PI` and gone from S/4HANA 2023 SP1; HANA over SQL against SYSTEMDB with a MONITORING or BACKUP CATALOG READ user, its password in Key Vault, and two statements on versions; SQL Server's port, mixed authentication and a scripted sign-in, 2012 SP4 and later, not Azure SQL Database; `ha_cluster_exporter` on SUSE at 9664 and Performance Co-Pilot's `pcp-pmda-hacluster` on RHEL at 44322, a provider per node and a prerequisite check in preview; the node exporter on 9100 as a systemd service; the custom log tables the providers fill | *What are providers in Azure Monitor for SAP solutions?*; the five provider pages for NetWeaver, HANA, SQL Server, the high-availability cluster and Linux; the FAQ; the network page; *Data reference for Azure Monitor for SAP solutions* |
| Alerts and Azure Monitor | Alert rules from a workbook's templates, with a threshold, a provider instance and an action group; a centralized alerts view in preview, with bulk enabling, CSV export and alert processing rules for maintenance; dashboard tiles refreshing at most every 30 minutes; insights in preview, on the current version only, correlating SAP with Azure metrics and health events, needing `GetEnvironment` unprotected and Reader roles; host metrics automatic and free; enhanced monitoring's Azure Monitor agent, OpenTelemetry metrics and recommended alert rules, and data collection rules at an ingestion charge; disk against VM Consumed Percentage metrics, naming which limit caps I/O; latency metrics in preview for SCSI disks only; Performance Diagnostics; `ST06` and `OS07` through the VM extension; high availability in 3 places; Network Watcher's connection troubleshoot, connection monitor, IP flow verify, effective security rules, next hop and flow logs; the 2024 training's HANA Studio alerts 1 and 5, SAP Note 1969700's mini checks, and Transparent Huge Pages off per SAP Note 2131662 | *Configure alerts in Azure Monitor for SAP solutions in the Azure portal*; *What is Azure Monitor for SAP solutions?*; *Enable Insights to troubleshoot SAP workload issues (preview)*; *Monitor virtual machines in Azure*; *Disk performance metrics*; *What is Azure Network Watcher?*; the quality checks page; the units *Explore Azure Virtual Machine monitoring considerations*, *Explore SAP HANA alerts* and *Examine diagnostic tools* |
| Start and stop | The Virtual Instance for SAP solutions as Azure's way to start and stop SAP, from the portal, PowerShell, CLI or REST, for the application tier, one instance or HANA; Windows, RHEL or SUSE, with Pacemaker or Windows Server Failover Clustering; the VMs untouched; a highly available system stopped in order without a central services failover; HANA stopped whole, every tenant with it; instances on one VM stopped one after another, and of parallel requests only one accepted; 300 seconds before an operation is ended; the administrator role, sapstartsrv on every VM, and `sap_vendor_cluster_connector` on a highly available system; cluster maintenance mode Disabled to stop clustered HANA and Enabled to start it; soft stop from PowerShell, CLI or REST, below 82,800 seconds, or 1,800 for HANA; `startVm` and `deallocateVm` from API version 2023-10-01-preview, in a dated span, with Virtual Machine Contributor for the instance's identity; the virtual instance stopped before HANA on a single server; no deallocation with several SAP system identifiers, Multiple Components in One System or several instances on a VM; the scheduled start and stop template | *Start and stop SAP systems, instances, and HANA database*; *Soft stop SAP instances and HANA database in Azure Center for SAP solutions*; *Start and stop SAP systems, instances, HANA database, and underlying virtual machines* |
| Managing a virtual instance | Health and status rolled up from the instances, 2 to 5 minutes after creation and about 30 seconds behind; the Monitoring tab's CPU and database disk IOPS charts; `Microsoft.Workloads.MonitoringExtension` writing to the managed group's storage account; what to check when health can't be fetched, and different SAP system identifiers behind an unavailable database; the Quality Insights workbook's more than 100 hourly checks, failures raised as Advisor recommendations, and 7 days without them after re-registering; the VM, disk, extension, Accelerated Networking, public IP, backup and load balancer checks; cost analysis over the `costanalysis-parent` tag, without the network, storage accounts, Azure NetApp Files, Key Vault, monitoring and backup, 8 to 24 hours late, nothing before registration, and Cost Management Reader to see it; deleting a virtual instance while the VMs stay | *Monitor an SAP system from the Azure portal*; *Manage a Virtual Instance for SAP solutions*; *View quality checks and insights for a Virtual Instance for SAP solutions*; *View cost analysis for SAP systems in Azure Workload Center for SAP* |
| Backups | Backup from the virtual instance, in preview and in a dated span: VM backup for central services and application servers, optionally the database VMs, and HANA backup with its own vault, policy and user store key, on both nodes of a replicated pair, plus SSL details; the preregistration script run by the service; Backup Contributor and Virtual Machine Contributor; the Backup tab's status and last 24 hours; on-demand fulls kept 45 days to 99 years, differentials for the log retention, no on-demand incrementals; the jobs the portal lists and the ones it doesn't; an alert per failure and email once; policy changes reaching every item and existing recovery points, and an inconsistent policy repaired in one action; stopping with the data deleted or retained, retained points billed indefinitely and needed to resume; instance snapshot protection stopped before its databases'; re-register's restart failing backups in progress | *Configure and monitor Azure Backup status for your SAP system through Virtual Instance for SAP solutions (preview)*; *Manage and monitor backed up SAP HANA databases using Azure portal* |
| Cost and performance | Advisor's shutdown after 7 idle days and its resizes over a 7- to 90-day lookback, to another family or a B-series size, checked against SAP Note 1928533; a running VM restarting on resize, deallocation for a size the cluster lacks and the dynamic IP addresses it releases, a failed resize showing the size it didn't reach, and the size moves Azure refuses; the standard VM extension's configuration run again after a resize; Premium SSD performance tiers raised without resizing, lowered once per 12 hours, P60 to P80 above 4,096 GiB; disk types converted twice a day with a VM restart, and Premium SSD v2's limits; an Azure NetApp Files volume moved to another pool in place, 24 hours before moving down, Flexible pools excluded, its metrics restarting and diagnostic settings orphaned; LaMa's switch to Standard storage; Learn's order of right-sizing, exchanges, reservations and savings plans; reservations against savings plans, compute only, hour by hour, size flexibility, exchanges and a refund limit in a dated span; reservations read onto the SAP VMs that never stop | *Optimize virtual machine (VM) or virtual machine scale set (VMSS) spend by resizing or shutting down underutilized instances*; *Change the size of a virtual machine*; *Standard version of Azure VM extension for SAP solutions*; *Performance tiers for Azure Premium SSD managed disks*; *Convert the disk type of an Azure managed disk*; *Dynamically change the service level of an Azure NetApp Files volume*; the LaMa connector page; *Decide between a savings plan and a reservation*; *What are Azure Reservations?*; *Virtual machine size flexibility with Reserved VM Instances* |
| Archiving and LaMa | Hot, warm and cold data; Native Storage Extension from HANA 2.0 SPS 04, its 10% buffer cache, reversible, HANA's disk unchanged; an extension node for BW and native HANA on scale-out, at no extra license, sharing nothing with the standard nodes; Dynamic Tiering; data aging through Native Storage Extension only for S/4HANA and Business Suite; cold data to SAP IQ, near-line storage with SAP IQ or Hadoop, or Data Intelligence into Data Lake Storage, read back through federation; LaMa Enterprise Edition's Azure connector from 3.0 SP05, deallocating and starting VMs and copying, relocating and deleting disks; a service principal or, on an Azure VM, the VM's managed identity, with Contributor on each resource group; the cloud adapter's URL, 300-second interval and test; SAP Host Agent and Adaptive Extensions, a subnet with static IP addresses, Automatic Mountpoint Creation, `CLOUD_NETCONFIG_MANAGE` off, matching user and group identifiers, virtual hostnames and an NFS server; no shell inside a mount point; backups before tenant copies; component `BC-VCM-LVM-HYPERV` and SAP Notes 2343511 and 2350235 | *Managing SAP HANA data footprint for balancing cost and performance*; *Set up the SAP LaMa connector for Azure* |

**Forty-nine pages fetched, forty-one cited.** Thirty-nine documentation pages and ten units of two training modules
were fetched, and the study guide and the RISE identity page were read again from the copies earlier waves fetched. 46
anchors cite 41 pages, each by its ms.date: five pages twice — *What is Azure Monitor for SAP solutions?*, its FAQ, its
network page, the quality checks page and the LaMa connector page — and the other thirty-six once. Thirty-six of the
thirty-nine documentation pages fetched are cited: the virtual instance's Advisor page is on ground the quality checks
page covers, and the VM extension's overview and new-version pages on ground *SAP on Azure Compute* holds, which the
standard version's page, cited, extends with the rule that a resize needs the extension's configuration run again. Seven
units were read and not cited: the Azure Enhanced Monitoring Extension module's two, for the same reason, and five of
the monitoring module's eight — its overview of monitoring requirements, and its units on monitoring, logging and
alerting services, on troubleshooting the enhanced monitoring extension, on Azure Monitor and Log Analytics, and on
operating system and workload updates — each on ground a cited page covers or on a tool since retired. The oldest anchor
date is the page on instance size flexibility for Reserved VM Instances, April 2021.

**Where Learn disagrees with itself, and what moved.** Azure Monitor for SAP solutions' network page, updated March
2026, lists port 9100 for a Pacemaker cluster on SUSE, the node exporter's port, and the high-availability cluster
provider page of the same month has `ha_cluster_exporter` serve on 9664; the topic's port table gives both. The HANA
provider page, March 2026, supports HANA 2.0 SP6 and later and rules out HANA 1.0, while the FAQ of the same month still
lists HANA 1.0 SPS 12 and HANA 2.0 SPS 03; the providers card gives both. The 2024 monitoring module describes tools
since retired or replaced — Update Management, the Log Analytics agent, classic metric and activity log alerts, Network
Performance Monitor, Blue Medora's integration and Azure Security Center — and none is repeated; the topic names the
Azure Monitor agent, data collection rules, connection monitor and alert processing rules from the 2026 pages instead.
Azure Center for SAP solutions is Azure Workload Center for SAP in the pages updated in November 2026 and keeps its old
name in those from April, and the topic gives both names once, as *SAP on Azure Identity &amp; RISE* already does in a
dated span. 4 claims sit in dated spans: the centralized alerts view and backup from a virtual instance, both in
preview; the API version `deallocateVm` needs; and a reservation's refund limit.

**What the two screens found.** The hazard scan found *time* twice, in *one at a time* and *response times*; *changed*,
and again inside *exchanged*; *works* twice; and *networking*, before either screen ran. All came out: *one after
another*, *response figures*, *is fixed from creation on*, *swapped for another reservation*, *is fine*, *is possible*
and *network charges*. *Workspace*, which holds *works*, stayed four times as the name of the Log Analytics resource,
and *Accelerated Networking* as the feature's. The same scan read every census query's words against the draft and found
two queries it could not have answered: *serverfarms subnet delegation* lacked *delegation*, and *reserved instances
sap* lacked *reserved*; a sentence was reworded for each. The word screen listed nine older queries holding every word:
four recorded as wide, and *what is a load balancer*, *i cannot remember any of this*, *what is a service principal*,
*check disk space* and *what is our data retention policy* at 50 to 58. *Remember* came out; the other four go one card
higher, the retention query to 59, and none past 60. The draft screen answered all 36, narrowed three and widened three,
and every one kept its card. The narrowings are *alert processing rule*, *subnet delegation* and *ip flow verify*, which
the draft holds as phrases, and two exact hits stop the search widening. *Floating static route* and *managed service
for prometheus* widened because the draft became the second card holding all their words, which sends the search to its
widened stage, and from there it relaxes to the rarest word: *floating*, 9 cards, and *prometheus*, 7. *Intune suite
included in e3* widened from 1 card to 2 because the draft's *included* lifted that word to four times the rarest word's
card count, so the search dropped it as filler and the licensing card that names E3 joined.

**What the census after the build found.** What the screen said: 2,052 of 2,074, 0 unexplained. 182 counts moved, 174 by
exactly one, and the other 8 were the three narrowings, the two wider widenings, and three of the new queries: *enable
sap insights* from none to 3, *sap system health degraded* from none to 2, and *sap landscape management* from 4 cards
without the topic to the 1 that answers it, a lone hit the search leaves alone because the topic's slug carries *sap*.
Each kept its card. The topic, its links and its path step cost the page 63,987 bytes, more than the last wave's 53,973,
from eight cards to its seven, with 46 anchors to its 48.

**Links and the path.** Sixteen links both ways: the six SAP topics before it; *Azure Monitor, Log Analytics &amp; KQL*,
for the workspace and the queries the providers' tables answer; *Monitoring a Database*, for what to watch; *Storage
Performance*, for which limit a Consumed Percentage metric names; *Azure Troubleshooting Playbook*, for Network
Watcher's checks; *Azure Backup &amp; Site Recovery*, for the vault; *Well-Architected &amp; the Architecture
Framework*, for cost optimization as a pillar; and *Cloud Cost Control*, *Commitment Discounts*, *FinOps* and *Tagging
&amp; Cost Allocation*, for rightsizing, reservations and savings plans, and the tag cost analysis reads. The AZ-120
path grows from 35 steps to 36, the topic after *Azure Troubleshooting Playbook* as its last step, and its blurb says
all 7 gaps are filled.

**The queue.** AZ-120's list is closed: all seven gaps the hundred-and-eighty-sixth wave named are filled. The next exam
paths from the guides fetched in the hundred-and-fifty-third wave that still wait are the three AB exams', each study
guide read again before any census. This file is 4,095 lines after this record.

## 199. What shipped — the hundred-and-ninety-fourth wave, an AB-900 path and the Copilot tasks it found missing

Recorded below as *Session — the hundred-and-ninety-fourth wave, Copilot's administrator in pieces*. §198's queue.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Identify the core features and objects of Microsoft 365 services | 30 to 35% | *Licensing Without Tears*, *M365 Tenant Anatomy*, *Mailbox Types &amp; Delegation*, *Microsoft 365 Groups*, *SharePoint Online Architecture*, *The Sharing &amp; Permissions Model*, *Teams Architecture*, *Teams Policies*, *Zero Trust*, *Multi-Factor Authentication*, *Defender Threat Intelligence*, *Defender XDR Incidents &amp; Advanced Hunting*, *Azure — Getting Started &amp; Entra ID*, *OAuth 2.0, OIDC &amp; SAML*, *Entra ID — Sign-In &amp; Conditional Access Troubleshooting*, *Entra ID Protection*, *Secure Score &amp; the Tenant Baseline*, *Admin Roles &amp; Least Privilege*, *App Registrations, Service Principals &amp; Consent* |
| Understand data protection and governance tasks for Microsoft 365 and Copilot | 35 to 40% | *Purview Overview*, *Sensitivity Labels &amp; DLP*, *Sensitive Information Types &amp; Endpoint DLP*, *Retention Policies vs Retention Labels*, *The Insider Threat Program*, *eDiscovery, Content Search &amp; the Audit Log*, *Deploying AI Assistants*, *AI Ethics &amp; Responsible AI*, *Data Governance for AI* |
| Perform basic administrative tasks for Copilot and agents | 25 to 30% | *Microsoft 365 Copilot Settings*, *Running Copilot*, *Reporting &amp; Usage Analytics*, *Agents in Microsoft 365* |

**Which three.** The record of the guides fetched while the hundred-and-fifty-second wave's gates ran lists AI-103's,
AI-102's, DP-600's, DP-700's, AZ-120's and PL-300's, and *three AB exams'* without naming them. Learn's study guides
list seven AB exams today: AB-100, *Agentic AI Business Solutions Architect*; AB-410, *Building Intelligent
Applications*; AB-620, *Designing and Building Integrated AI Solutions in Copilot Studio*; AB-650, which has its path;
AB-730, *AI Business Professional*; AB-731, *AI Transformation Leader*; and AB-900, *Microsoft 365 Copilot and Agent
Administration Fundamentals*. The six without a path were fetched in this wave. Three of them give skills measured from
a date still to come: AB-410's and AB-620's from 18 December 2026, and AB-731's from 11 January 2027. AB-900 goes first:
its skill areas are an administrator's, and 23 of the 32 topics its path reads are already on AB-650's.

**Copilot's administrator, found in pieces.** AZ-120 found the Azure under SAP and none of SAP. AB-900 finds most of
what it asks: Microsoft 365's services and objects, their identity and threat protection, and Purview's labels, DLP,
retention, insider risk and audit, and beside them Copilot's settings, its credits and its agents' registry.
Seventy-three terms were taken from the guide's bullets, in the guide's words where it names a feature and as the
feature that does the job where it names only the job, and searched for in the site's visible text. Nine appear nowhere:
one of thirty-two in the first skill area, the Microsoft 365 admin center's org settings; five of twenty-four in the
second, the semantic index, Compliance Manager, responding to DLP alerts, the data access governance report and
restricted access control; and three of seventeen in the third, Analyst, saved and scheduled prompts, and user access to
agents. Several of the 64 that appear are thin. Communication Compliance is a row in *Purview Overview*'s table and a
policy an adaptive scope can target; activity explorer appears in two topics in passing; Researcher once, in the table
of what Copilot's web search setting allows; the Power Platform admin center twice, neither time for agents; and agent
approval once, as the line-of-business agents an admin approves and publishes. Entra's Enterprise applications page is
named in four topics, always in passing, and *App Registrations* never says it is where the service principals it
describes are listed. The path reads what is there, and six gaps follow, which the blurb names.

**Read from the study guide**, skills measured as of 14 October 2026 and last updated 14 September 2026, fetched in this
wave. Its change log lists the audience profile and the first skill area as unchanged, and marks a minor change in one
group of that area, *Identify the core security features of Microsoft 365 services*.

**Each claim in the blurb was checked against its step**, 77 on 32 steps, by a script that looked for each claim's words
in the step's visible text. *M365 Tenant Anatomy* has the same Entra ID directory underneath every admin center and
three kinds of domain name; *Microsoft 365 Groups* sets the security group and the distribution list beside the
Microsoft 365 group; *Defender Threat Intelligence* has the standalone portal retired in August 2026; *Sensitivity
Labels &amp; DLP* calls Data Security Posture Management the newer form of DSPM for AI; *eDiscovery, Content Search
&amp; the Audit Log* keeps Audit (Standard) for 180 days and Audit (Premium) a year by default; and *Running Copilot*
has the cost dashboard four hours behind and the usage report two days. The first run stopped before any claim was
checked: a slug prefix matched both *Zero Trust* and its explained-simply companion, and the script now takes an exact
slug first. The path's *for* line first called AB-900 the fundamentals beneath AB-650, which the guide does not say, and
now says only that it is a fundamentals exam. Three candidates from AB-650's path were left off: *Alert Policies in
Defender for Office 365*, whose alerts are not DLP's; *Self-Service Password Reset &amp; Password Protection*, a task no
AB-900 bullet names; and *External Collaboration*, since no bullet names guests.

**The queue.** AB-900's first gap: the Microsoft 365 admin center's org settings, the organization's configuration
beside its domain names, and Entra's Enterprise applications as the list of a tenant's service principals, read on
Microsoft Learn first. This file is 4,184 lines after this record.

## 200. What shipped — the hundred-and-ninety-fifth wave, the tenant's own switches

Recorded below as *Session — the hundred-and-ninety-fifth wave, and a default the site had backwards*. §199's queue:
AB-900's first gap, as a new `m365` topic placed after *M365 Tenant Anatomy* and before *Licensing Without Tears*: *Org
Settings &amp; Enterprise Applications — Tenant-Wide Switches in the Microsoft 365 and Entra Admin Centers*, under the
*M365 • Foundations* badge. Its eight cards follow the gap's two pages, the Microsoft 365 admin center's Org settings
tab by tab and Entra's Enterprise applications, leaving the two objects behind an app and consent to *App Registrations,
Service Principals &amp; Consent*, which holds them, the release model to *Running Copilot*, and the reset itself to
*Self-Service Password Reset &amp; Password Protection*.

| Card | What it says | Read on |
|---|---|---|
| Three tabs | Settings ▸ Org settings, through Show all, in a dated span; the Services, Security &amp; privacy and Organization profile tabs; the option hidden from an admin without a suitable role; entries that are doorways to another console, self-service password reset among them; and the entries that reach every user with no scope, idle session timeout, the reports' privacy setting and the Copilot Chat footer | *Set the password expiration policy for your organization* |
| Services | Groups guest access on by default, its two switches, and SharePoint's and Teams' own guest settings; external calendar sharing before anonymous sharing through an email invitation, at three levels of detail, each user still choosing; new Cloud PCs on Windows 11 and Standard User, existing ones untouched; every usage report concealing user, group and site names until a Global Administrator clears it, Power BI and the Teams admin center following, and the change audited | *Manage guest access in Microsoft 365 groups*; *Share Microsoft 365 calendars with people outside your organization*; the organization information page; *Microsoft 365 admin center usage reports overview* |
| Security &amp; privacy | Passwords that never expire by default, the recommended choice, and Microsoft's guidance against expiry for cloud-only accounts; a User Administrator's 14 to 730 days; cloud-only accounts only, per managed domain, a domain added later keeping the default until the policy is re-enabled; no expiry notifications, and Outlook-only users caught days late; the last password refused by Entra, unmodifiably; idle session timeout for web apps only, organization-wide, per browser and across every tab, three roles to see it and a Global Administrator to activate it, Outlook on the web's and SharePoint's own settings overridden, the users it never signs out, Entra ID P1 or P2 and app enforced restrictions to spare managed devices, and third-party cookies; self-service password reset as a doorway to Entra's Password reset page, All or Selected, not on trials, and P1 or P2 for on-premises Active Directory | *Set the password expiration policy for your organization*; *Password policy recommendations for Microsoft 365 passwords*; *Idle session timeout for Microsoft 365*; *Let users reset their own passwords* |
| Customer Lockbox | The Customer Lockbox access approver role and Require approval for all data access requests, at a path in a dated span; a support engineer's request, a Microsoft support manager's approval, and the organization's approver at Support ▸ Customer Lockbox Requests or with Set-AccessToCustomerDataRequest; 12 hours before an unanswered request expires; access revoked when the requested duration ends; engineer actions in the audit log; emails that never carry sign-in links | *Microsoft Purview Customer Lockbox* |
| Baseline Security Mode | Settings once PowerShell-only, on every plan; 46 settings in four groups, Authentication 21, Applications 12, Files 6 and Room devices 7, in a dated span; workload administrators managing only their own; an impact report per setting, zero impact before switching on, and critical dependencies planned first; examples from each group, Exchange Web Services' build and hybrid prerequisites among them, and Publisher, which Learn says leaves Microsoft 365 from October 2026 | *Baseline security mode settings* |
| Organization profile | A default theme and four group themes, five Microsoft 365 groups each and no security or distribution groups, the default for a user in two; Global Administrators to edit and Global Readers to read; the General, Logos, Copilot Chat and Colors pages, logos over HTTPS with anonymous access or an upload under 10 kilobytes for the default theme, and a 4.5:1 contrast warning that doesn't block a save; the Copilot Chat footer, off by default, one logo for all users; custom tiles with a 60×60 image and 24 hours to appear; release preferences, commercial clouds unable to enroll anyone new in Targeted release since November 2026 and Targeted release retiring in January 2027, in a dated span; the organization's name, sold-to address and country/region under Billing ▸ Billing accounts, a form and support for the name, and no way to move the country/region | *Customize the Microsoft 365 theme for your organization*; *Add custom tiles to the app launcher*; *Set up the Standard or Targeted release options for Microsoft 365*; the organization information page |
| Enterprise applications | App registrations' application objects against Enterprise applications' service principals, with permissions, consent and sign-ins; Entra ID ▸ Enterprise apps ▸ All applications, in a dated span, for at least a Cloud Application Administrator or the principal's owner; the Application Type filter's five values, Agent ID (Preview) among them; the application, managed identity and legacy service principal; Object ID against Application ID; a deleted application object taking its home-tenant principal with it, and a restore that doesn't bring the principal back | *Application and service principal objects in Microsoft Entra ID*; *Quickstart: View enterprise applications*; *Properties of an enterprise application* |
| Three switches and Activation status | Enabled for users to sign in?, whose No stops tokens and application permissions alike; Assignment required?, the protocols it governs, every user and invited external users when it is No, and Global Administrators signing in regardless; Visible to users?, My Apps and the app launcher only; access without assignment by default, and two owners per app; Activation status reading Deactivated for three causes it doesn't tell apart, Microsoft's beyond the tenant's reach; user consent's default, and Microsoft's advice to narrow it to verified publishers | *Properties of an enterprise application*; *What is application management in Microsoft Entra ID?*; *Configure how users consent to applications* |

**Nineteen pages fetched, eighteen cited.** Nineteen documentation pages were fetched in this wave, and AB-900's study
guide was read again from the copy the last wave fetched. 21 anchors in the topic cite 18 pages, each by its ms.date:
three pages twice, the password expiration page, the organization information page and *Properties of an enterprise
application*, and the other fifteen once; a twenty-second anchor, in *Break-Glass Accounts*, cites the password
expiration page again. The page read and not cited is *Overview of the Microsoft 365 admin center*, whose one step on
this ground, Targeted release at Organization profile ▸ Release preferences, the release options page dates more
recently. The password recommendations page was cited after the draft screen, when the record's reading of it found it
held the reason for the card's verdict, and the census was run again: nothing moved. The oldest anchor date is
*Application and service principal objects in Microsoft Entra ID*, October 2024.

**What the site had wrong, and where Learn disagrees with itself.** *Break-Glass Accounts*' test table said many tenants
expire passwords by default. Learn's password expiration page, March 2026, says passwords never expire for an
organization by default and calls never the recommended setting; the row now says that, says a tenant that set an
expiration policy expires the account too, and carries an anchor. The admin center's overview page, February 2026, still
sends an admin to Organization profile ▸ Release preferences to turn on Targeted release; the release options page,
November 2026, says commercial clouds can no longer enroll anyone new in Targeted release from November 2026, that the
page is how government clouds manage it, and that Targeted release retires in January 2027, and the topic follows the
newer page in a dated span. Baseline Security Mode's page, updated in November 2026, still says Publisher won't be
included in Microsoft 365 starting in October 2026, so the topic gives that date as Learn's rather than in its own
tense. 5 claims sit in dated spans: the paths to Org settings, Customer Lockbox and Enterprise applications, Baseline
Security Mode's settings counts, and the Targeted release change.

**What the two screens found.** The hazard scan found *updates* twice, which holds *dates*; *unchanged*, which holds
*changed*; *owner* seven times; and *work* once, in the name of the Break-Glass topic the card links to. Both *updates*
became *which release track it follows*, *unchanged* became *stays as it was*, and *a second owner somewhere else*
became *finished in a second console*; the other owners stayed, as the Billing account owner role, group owners and a
service principal's owners, and so did the linked topic's name. The topic was written without *time*, *first*, *long*
and *works*: the calendar's detail levels are *free/busy only* and *free/busy with subject and location*, and a Global
Administrator activates idle session timeout *initially*. The scan found every query's words in the draft. The word
screen listed five queries holding every word: *what is a hash* and *nobody owns this service*, recorded as wide; *what
is a service principal* at 51, which the topic takes to 52; and two of this wave's own, *custom themes* at 181 and
*change organization name* at 97. The draft screen answered 34 of the 36, narrowed *create server audit to url* from 8
cards to 6, keeping its card, and widened nothing. The two it could not answer are a property of the search rather than
the card: each phrase sits in this topic alone, and a lone exact hit escalates unless the card's slug names the query,
so the all-words stage answers with 182 and 98 cards. Both are recorded in `query_probe.mjs` as wide and inherent, the
wanted card in each set, because the only fix is a second card saying the phrase, and writing one for that reason is the
keyword stuffing the census's kind 3 forbids.

**What the census after the build found.** 2,088 of 2,110, 0 unexplained, the 36 answered or recorded. 86 counts moved,
78 by exactly one. Three differed from the draft screen, all through the break-glass correction, which the screen never
saw: *passwords never expire by default* answered at 2 cards rather than 27, since the corrected row says the phrase and
two exact hits stop the widening, and *password expiration policy* and *group expiration auto renew* each rose by two,
the second card in each the Break-Glass topic, whose row now names an expiration policy. Each kept its card. The topic,
its links and its path step cost the page 37,921 bytes, a little under three fifths of the last content wave's 63,987,
for the same eight cards, with 21 anchors to its 46.

**Links and the path.** Nine links both ways: *M365 Tenant Anatomy*, for the consoles the tabs hand off to; *App
Registrations, Service Principals &amp; Consent*, for the two objects and consent; *Self-Service Password Reset &amp;
Password Protection*, for the reset itself; *External Collaboration*, for guests past the groups switch; *Reporting
&amp; Usage Analytics*, for the names the reports conceal; *Running Copilot*, for the release model; *Agents in
Microsoft 365*, for agent identities; *Entra ID — Sign-In &amp; Conditional Access Troubleshooting*, for the app that
refuses one person; and *Break-Glass Accounts*, for the password policy that expires one. The AB-900 path grows from 32
steps to 33, the topic after *M365 Tenant Anatomy* as its third step, and its blurb says the first of six gaps is
filled.

**The queue.** AB-900's second gap: how Copilot reaches data, grounding through Microsoft Graph and the semantic index,
and how controls in Microsoft 365, Purview and Defender each protect against what it could surface. The guide's bullets
are read again, then Learn, before any census query. This file is 4,312 lines after this record.

## 201. What shipped — the hundred-and-ninety-sixth wave, what Copilot can read

Recorded below as *Session — the hundred-and-ninety-sixth wave, and four claims a second reading took back*. §200's
queue: AB-900's second gap, as a new `m365` topic placed after *Entra ID Governance* and before *Microsoft 365 Copilot
Settings*: *Copilot Grounding — Microsoft Graph, the Semantic Index, Purview &amp; Defender: What Copilot Can Read and
What Stops It*, under the *M365 • Copilot* badge, which it is the fourth topic to carry. Its eight cards follow the
guide's two bullets, how Copilot accesses data and how permissions and the controls in Microsoft 365, Purview and
Defender protect against what it could surface. Licensing and data boundaries stay with *Deploying AI Assistants*,
oversharing and Restricted Content Discovery with *Data Governance for AI*, web search and where each setting lives with
*Microsoft 365 Copilot Settings*, and the labels and DLP policies themselves with *Sensitivity Labels &amp; DLP*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Five steps from prompt to answer in a table, the two that read the tenant being grounding and post-processing, both through Microsoft Graph and the semantic index as the signed-in user; Microsoft Graph's content and context; HTTPS in transit and encryption at rest; the model call routed to the nearest datacenters and, under load, to other regions, with EU users' traffic kept inside the EU Data Boundary; grounding as lookup and not training, and Copilot's opt-out from the abuse monitoring with human review that Azure OpenAI offers | *Deploying AI Assistants* |
| Which experience | Copilot Chat (Basic) and Microsoft 365 Copilot (Basic), in a dated span, grounded in the public web; Premium, the add-on, the only one that pulls organizational data in by itself, through Microsoft Graph and Work IQ; a Basic user's three routes to organizational data, an upload, content open in Outlook or Teams, or a pay-as-you-go agent; Enterprise Data Protection for all three with an Entra account; the experience deciding whether the exposure is a usage-policy question or an access-review question | *Microsoft 365 Copilot Settings* |
| The semantic index | Vectors that match meaning beside keyword search; built for paid Copilot licenses with no admin step, and impossible to disable; the user-level and tenant-level indexes in a table, shared, delegated and archived mailboxes unsupported, PDF, PPTX and DOCX files up to 512 MB; documents users create indexed almost at once, a new shared SharePoint file daily and an edit immediately; the index staying in the tenant; the one way out, a site setting in a dated span that takes the site out of search and the index together | *Data Governance for AI* |
| The access check | The security context of the user who typed the prompt and at least view permission; access given outside the organization counting the same, as through a Teams shared channel; an organization-wide link not feeding the tenant-level index; guests not licensed; five ways of reaching a file in a table; Copilot as the fastest permissions audit a tenant will have | *The Sharing &amp; Permissions Model* |
| Labels and encryption | VIEW and EXTRACT for encrypting labels and for Rights Management encryption without one; S/MIME never returned; a password-protected document read only while open; Customer Key and BYOK treated like any item; the tenant setting for labels on Office files in SharePoint; the highest-priority label on Copilot Chat's latest answer and the source's label on new drafts, which a user can replace, and remove unless labeling is mandatory | *Sensitivity Labels &amp; DLP* |
| What gets recorded | Audit (Standard) with nothing to configure; `CopilotInteraction` with AccessedResources, XPIADetected and JailbreakDetected; `AIAppInteraction` for third-party AI apps only once pay-as-you-go billing for it is on, kept 180 days; the prompt and answer text in a hidden mailbox folder, found by eDiscovery under Copilot activity; the user's own history, deletable from the My Account portal; retention's own location for Copilot, in a dated span, SubstrateHolds and the purge every one to seven days | *eDiscovery, Content Search &amp; the Audit Log* |
| Built-in defenses | Jailbreak and cross-prompt injection (XPIA) classifiers before the model runs, not in every scenario; content filters, protected material detection and, in some scenarios, workplace-harm filters; the Risky AI usage template, whose insights reach Defender XDR; Microsoft's controls against the admin's in a table, among them the DLP rule in preview that keeps external email out of grounding | *The Insider Threat Program* |
| Defender and Zero Trust | A stolen session turning Copilot into the attacker's search engine; Zero Trust's seven layers before licenses; E3's Defender for Office 365 Plan 1 and Defender for Endpoint Plan 1 against E5's Defender XDR; the Defender for Cloud Apps catalog's Generative AI category; Intune App Protection against pasting answers into personal apps; Defender with an Agent 365 license, in a dated span, discovering agents and checking their tool calls; the sign-in as the outermost control | *Entra ID Protection* |

**Twelve pages fetched, eleven read, ten cited.** Fourteen addresses on Microsoft Learn were requested and twelve pages
came back, and AB-900's study guide was read again from the copy the hundred-and-ninety-fourth wave fetched. Copilot's
overview and its architecture page now lead to one page, *Microsoft Copilot overview*; Defender for Cloud Apps' page on
discovering generative AI apps answered 404, so the card's sentence on the catalog's Generative AI category cites
Purview's page on generative AI apps instead; and the training module *Get Ready to Work with Microsoft Copilot* came
back as its title and nothing else to read. 22 anchors cite ten pages, each by its ms.date: *Data, Privacy, and Security
for Microsoft Copilot* and *Semantic indexing for Microsoft Copilot* five times each, Purview's page on Microsoft 365
Copilot three times, the Zero Trust page and Purview's page on generative AI apps twice each, and the other five once.
The page read and not cited is *Restrict discovery of SharePoint sites and content*, whose Restricted Content Discovery
the topic hands to *Data Governance for AI*, which covers it. The oldest anchor date is *Learn about retention for
Copilot &amp; AI apps*, September 2025, and the newest is the privacy page, updated on 9 December 2026, the day it was
read. 4 claims sit in dated spans: the three experiences' names and what each is grounded in, the site setting that
takes a site out of the index, retention's location for Copilot, and the Agent 365 license Defender's agent protection
needs.

**What a second reading of the sources caught.** After both screens had passed the draft, every sentence was read again
beside the page it cites, and four had drifted from what the pages say. The draft said new mail reaches the user-level
index almost at once; the semantic index page says that of documents users create. It said a user can override an
inherited label unless labeling is mandatory; Purview's page says the user can always replace one, and only removing it
depends on mandatory labeling. It said `AIAppInteraction` records are billed pay-as-you-go; the audit page says those
logs are on only once pay-as-you-go features are enabled. And it gave the workplace-harm filters without the privacy
page's condition, *certain Microsoft Copilot scenarios*. Each sentence now says what its page says. None of the four
could have been caught by a census query, which asks whether a card answers and not whether what it says is so.

**What the two screens found.** The hazard scan found *graph* eleven times and *work* three times, every one of them in
*Microsoft Graph* or *Work IQ*, the names the topic is about, and all of them stayed; its one acronym outside code was
*ID*, in the name of *Entra ID Protection*, which the last card links to. The same scan found six query words missing
from the draft, *accesses*, *exclude*, *stored*, *XPIA*, *training* and *EU*, and each went in where a card already said
the thing in other words: Copilot *accesses* Microsoft Graph in the steps table, the one way to *exclude* a site, the
prompts *stored* in a hidden folder, the *XPIA* classifiers, *training* the foundation models, and the *EU* Data
Boundary. The word screen listed five queries holding every word: four recorded as wide, the last wave's *custom themes*
and *change organization name* among them, and *what is our data retention policy* at 59. The first draft screen
answered all 36, narrowed five older queries, each keeping its card, and widened two. *onedrive is not syncing* went
from 2 cards to 6 because the draft's *OneDrive* put that word in four times as many topics as *syncing*, so the
search's relaxation dropped it and answered with *syncing* alone; the sentence was reworded to the tenant setting it is
about, and the second screen found that widening gone. *blast radius incident graph* went from 11 cards to 56 the same
way, through *graph*, as it did in the hundred-and-eightieth, hundred-and-eighty-first and hundred-and-eighty-eighth
waves. Each of those took out the word that tipped it; this one cannot, since Microsoft Graph is its subject, and the
query stays answered, its card among the 56.

**What the census after the build found.** 2,124 of 2,146, 0 unexplained, the 36 answered. 89 counts moved: the 36, 47
older queries by exactly one, one more than the second screen counted, the screen having run before the second reading's
edits; five narrowed, *intune suite included in e3* from 2 cards to 1, *restricted content discovery* from 6 to 2,
*classifier function* from 10 to 4, *custom classifier documents* from 10 to 6 and *no experience but i want the job*
from 17 to 9, each keeping its card; and *blast radius incident graph* widened to 56. Two older queries now sit at the
edge: *what is our data retention policy* at exactly 60, which the census still counts as answered, and *blast radius
incident graph* four cards below it. The topic, its links and its path step cost the page 35,417 bytes, a little less
than the last wave's 37,921 for the same eight cards, with 22 anchors to its 21.

**Links and the path.** Ten links both ways: *Deploying AI Assistants*, for licensing and data boundaries; *Data
Governance for AI*, for oversharing and Restricted Content Discovery; *Microsoft 365 Copilot Settings*, for where each
control lives and web search; *Sensitivity Labels &amp; DLP*, for the labels and policies themselves; *The Sharing &amp;
Permissions Model*, for the access the check relies on; *eDiscovery, Content Search &amp; the Audit Log*, for holds and
searches; *The Insider Threat Program*, for the Risky AI usage policy's home; *Entra ID Protection*, for the sign-in;
*Agents in Microsoft 365*, for the agents Defender watches; and *Zero Trust*, for the model behind the seven layers. The
AB-900 path grows from 33 steps to 34, the topic after *Deploying AI Assistants* as its twenty-eighth step. Its blurb
says the second of six gaps is filled, and now counts three topics that mention activity explorer in passing where it
counted two, since this topic's audit table is the third.

**The queue.** AB-900's third gap: Purview's risk tools, Compliance Manager's compliance risks and recommendations,
identifying and responding to the alerts DLP raises, the policy violations Communication Compliance flags, and the user
activities activity explorer reports. The guide's bullets are read again, then Learn, before any census query. This file
is 4,441 lines after this record.

## 202. What shipped — the hundred-and-ninety-seventh wave, Purview's risk tools

Recorded below as *Session — the hundred-and-ninety-seventh wave, and a tuning rule that emptied a queue*. §201's queue:
AB-900's third gap, as a new `m365` topic placed after *Sensitive Information Types &amp; Endpoint DLP* and before
*eDiscovery, Content Search &amp; the Audit Log*: *Purview Risk Tools — Compliance Manager, DLP Alerts, Communication
Compliance &amp; Activity Explorer*, under the *M365 • Purview* badge, which it is the second topic to carry. Its eight
cards follow the gap's four bullets: a concept card that sets the four tools side by side, two cards each on Compliance
Manager, the alerts DLP raises and Communication Compliance, and one on activity explorer. The labels and DLP policies
themselves stay with *Sensitivity Labels &amp; DLP*, Endpoint DLP's device rules with *Sensitive Information Types &amp;
Endpoint DLP*, insider risk with *The Insider Threat Program*, and holds, searches and the audit log with *eDiscovery,
Content Search &amp; the Audit Log*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Four tools for four questions: Compliance Manager for whether a regulation's controls are in place, a DLP alert for an action that matched a rule set to alert, Communication Compliance for a message that broke a conduct or regulatory policy, and activity explorer for what was done to labeled and sensitive content; a table of each one's data source, the delay Learn states and how far back it reaches; the tool chosen by the question | *Purview Overview* |
| Compliance Manager | Improvement actions behind controls that are Microsoft managed, yours or shared; an assessment for one regulation's controls across Microsoft 365, Azure, AWS and Google Cloud, with templates for over 360 regulations; the default Data Protection Baseline, drawn mainly from NIST CSF and ISO; four premium AI templates; points weighted 27, 9, 3 and 1 by mandatory or discretionary and preventative, detective or corrective; points per action per assessment and an overall score that is not their average; Complete and Incomplete; a full score as no compliance certificate | *Secure Score &amp; the Tenant Baseline* |
| Improvement actions | Automatic testing from Purview solutions, Secure Score, Defender for Cloud and connectors, on by default, about seven days to count and refreshed every 24 hours; your own evidence keeping it off; an assignee's five implementation statuses, Out of scope taking the action out of the score; the assessor's Passed and Failed; evidence deletable until a result; four Compliance Manager roles, one to a user, with the Entra roles Learn lists against each | *Admin Roles &amp; Least Privilege* |
| DLP alerts | An alert only where a rule says so; single-event alerts and their fixed window, one minute with E5 and fifteen with E3; user and rule based aggregation in preview; threshold alerts by count or volume over 60 to 999 minutes, and the licenses they need; up to 3 hours for a new or modified alert setting; one email per document; existing items scanned in SharePoint and OneDrive, only new mail in Exchange | *Sensitivity Labels &amp; DLP* |
| Responding to DLP alerts | The dashboard's roles, and Content Explorer Content Viewer for the matched content; Summarize with Copilot, true match or false positive, the User activity summary's 120 days, disposition, assignment and Resolved, and the Alert Triage Agent in preview; alert lifetime stated two ways; Purview's page recommending Defender beside Defender's own tuning rule, in dated spans, which since early October 2026 records DLP signals as behaviors in BehaviorInfo and BehaviorEntities and keeps them out of the incident queue; what Defender does with the rule disabled, and the licenses; administrative units | *Defender XDR Incidents &amp; Advanced Hunting* |
| Communication Compliance | Email, Teams, Viva Engage, Copilot's prompts and responses and third-party sources; privacy by design, with usernames pseudonymized and Global Administrators shut out by default; the role groups; scope, direction and review percentage; hourly scans, an hour for text and 24 for attachments; the storage limit of 100 GB or 1 million messages, and what deleting a deactivated policy does; the default alert policy; Filter email blasts; Report inappropriate content; seven templates in a table | *The Insider Threat Program* |
| Remediation | An alert as a bundle of policy matches; the Alerts page's 30 days, translation, the user's history and the Sentiment column; Copilot summaries, in a dated span, temporarily unavailable; cross-policy resolution in preview; copies, never originals, kept for the Policy Match Preservation period; Resolve, Tag as, Notify, Escalate, Escalate for investigation into eDiscovery (Premium) and Remove message in Teams in a table | *eDiscovery, Content Search &amp; the Audit Log* |
| Activity explorer | Up to 30 days of the unified audit log for labeled content and DLP matches, and Endpoint DLP's device actions; 60 to 90 minutes behind for Exchange, SharePoint, OneDrive and Teams; about 50 filters and the filter sets, with dropdowns drawn from the initial 500 records; the roles; GUIDs for legacy labels, no labeling events from Power BI or Defender for Cloud Apps, and Outlook's inherited labels logged as automatic; four questions and where to look | *Sensitive Information Types &amp; Endpoint DLP* |

**Fourteen pages read, fourteen cited.** AB-900's study guide was read again from the copy the hundred-and-ninety-fourth
wave fetched, for the gap's four bullets. Nineteen addresses on Microsoft Learn were requested before the census queries
were written, and fourteen pages came back: five on Compliance Manager, four on DLP and its alerts, Defender's page on
investigating DLP alerts among them, three on Communication Compliance and two on activity explorer. 20 anchors cite all
fourteen, each by its ms.date: *Learn about data loss prevention* three times, four pages twice each and the other nine
once. The oldest anchor date is *Get started with Compliance Manager*, November 2024, and the newest *Get started with
activity explorer*, July 2026. Five dated spans hold two claims: Defender's DLP alert tuning rule, in the prose, in two
cells of the table of where DLP alerts appear and in the verdict, and the Copilot summaries of flagged messages that
Communication Compliance calls temporarily unavailable.

**Where the pages disagree.** Five times, and the topic says which page it follows. Purview's page on DLP alerts,
updated in June 2026, recommends the Defender portal for investigating them, while Defender's own page says a built-in
tuning rule took effect in early October 2026 that records DLP signals as behaviors, which raise no alert and stay out
of the incident queue; the topic gives both, and tells a reader whose security team watches only that queue why it has
seen no DLP alert since. The DLP overview keeps alerts 30 days in Purview and six months in Defender, while the
dashboard's page ties their visibility to the audit log policies the organization configures; the topic gives both.
Communication Compliance's overview, updated in February 2025, says opening a case resolves the alert, and its page on
investigating alerts, updated in June 2026, says creating a case doesn't resolve or tag the message; the topic follows
the newer page. That page dates the Policy Match Preservation setting April 1, June 1 and September 1, so the topic
gives the setting and no date. And Compliance Manager's setup page lists the Compliance Administrator role against three
Compliance Manager roles, Contribution, Assessor and Administration, which the roles table repeats rather than resolves.
One claim was left out: the assessments page says a Copilot license provisions a baseline assessment in the Microsoft
365 admin center, and nothing else read says what that assessment is.

**What a second reading of the sources caught.** After both screens had passed the draft, every sentence was read again
beside the page it cites, and seven had drifted. The first card said none of the four tools is a live feed, each reading
records that arrive minutes to hours after the event; for DLP alerts the pages give no such delay, only the three hours
a new or modified alert setting can take to produce alerts, so the claim went, the table's row now says that, and the
card's title says only that each tool runs on its own delay. The draft let an assessment read Complete without a passed
control, and the assessments page needs at least one. Purview's recommendation of the Defender portal is now attributed
to its page and dated, beside the Defender page's tuning rule. Legacy Azure Information Protection labels *can* appear
as GUIDs, where the draft said activity explorer shows them that way; the page says *may*. And three more were brought
to the pages' own words: the threshold example's *more than 25 MB*, the solutions Defender correlates DLP alerts with,
which the page gives as examples, Defender for Endpoint first, and the licenses for Defender's handling of them. None of
the seven could have been caught by a census query, which asks whether a card answers and not whether what it says is
so.

**What the two screens found.** The hazard scan found *time* in *at a time* and *real time*, *long* in *how long*,
*dates* inside *validates*, and *changed*, and each was reworded. It found two queries' words missing from the draft,
*storage limit* and *delay*, and both went in where a card already said the thing: the storage limit of a policy, and
the delay each tool runs on. It still finds *long* missing, the one word of *how long are dlp alerts kept* the draft
cannot take, and the search's relaxation answers that query without it. The word screen listed *what is our data
retention policy*, at exactly 60 since the last wave, with all three of its words in the draft, so every visible
*retention* came out: alert lifetime is stated as the audit log policies the organization configures, and activity
explorer's gap in Exchange retention activities was dropped. On the final draft it lists six queries, three recorded as
wide and three answered at 51 to 53. The first draft screen answered all 36, narrowed three older queries, each keeping
its card, and widened three. *unified labeling client* went from 1 card to 5 through *client*, and the clause on the
Information Protection client and scanner came out. *onedrive is not syncing* went from 2 to 6 and *paginated report vs
power bi report* from 6 to 8, each because the draft put a common word, *OneDrive* or *BI*, in enough topics that the
search's relaxation dropped it and answered with the rarer word alone. Both words stayed, since OneDrive is among the
locations DLP scans and activity explorer reports and Power BI among the sources whose labeling events activity explorer
lacks, and both queries stay answered, their cards among the 6 and the 8. The three narrowed were *blast radius incident
graph*, back from 56 to 11, the count it had before the last wave widened it; *adaptive scope*, from 10 to 2, now that
the phrase stands in two cards and the search returns its exact matches; and *dynamic per recipient subscription*, from
3 to 2.

**What the census after the build found.** 2,160 of 2,182, 0 unexplained, the 36 answered. 138 counts moved, exactly as
the second screen counted: the 36, 97 older queries by exactly one, three narrowed and two widened. *what is our data
retention policy* stays at exactly 60, the edge the census still counts as answered. A note in the census file, on *how
do i prove it is not the network*, said the cards that answer it are all in the 83; the query found 103 before this wave
and 104 after it, and the note now says they are among its matches, with no number to go stale. The topic, its links and
its path step cost the page 39,330 bytes, against the last wave's 35,417 for the same eight cards, with 20 anchors to
its 22.

**Links and the path.** Ten links both ways: *Purview Overview*, for each solution mapped to what auditors ask; *Secure
Score &amp; the Tenant Baseline*, for the recommendations that test improvement actions; *Admin Roles &amp; Least
Privilege*, for the Entra roles behind Compliance Manager's; *Sensitivity Labels &amp; DLP*, for the rules alerts hang
from; *Defender XDR Incidents &amp; Advanced Hunting*, for the queue the tuning rule empties; *The Insider Threat
Program*, for the program around Communication Compliance; *eDiscovery, Content Search &amp; the Audit Log*, for the
case an escalation opens; *Sensitive Information Types &amp; Endpoint DLP*, for the device events activity explorer
shows; *Alert Policies in Defender for Office 365*, for the default alerts beside DLP's; and *Data Governance for AI*,
for the Copilot side of the same risks. The AB-900 path grows from 34 steps to 35, the topic after *eDiscovery, Content
Search &amp; the Audit Log* as its twenty-seventh step, closing the run of Purview topics before Copilot's. Its blurb
says the third of six gaps is filled, and drops its count of topics that mention activity explorer only in passing,
which a topic on it ends.

**The queue.** AB-900's fourth gap: oversharing in SharePoint, the tools that troubleshoot it, a data access governance
report, and SharePoint Advanced Management's restricted access control. The guide's bullets are read again, then Learn,
before any census query. This file is 4,591 lines after this record.

## 203. What shipped — the hundred-and-ninety-eighth wave, oversharing in SharePoint

Recorded below as *Session — the hundred-and-ninety-eighth wave, and an acronym that answered for every Sam*. §202's
queue: AB-900's fourth gap, as a new `m365` topic placed after *The Sharing &amp; Permissions Model* and before
*OneDrive — Known Folder Move, Files On-Demand &amp; Sync Triage*: *Oversharing in SharePoint — Data Access Governance
Reports, Site Access Reviews &amp; Restricted Access Control*, under the *SharePoint • Security* badge, which it is the
second topic to carry. Its eight cards follow the gap's three bullets, the tools that troubleshoot oversharing, running
a data access governance report, and SharePoint Advanced Management with restricted access control: a concept card that
pairs the questions an admin asks with the tool that answers each; a card on the add-on's licensing and roles; one each
on the data access governance reports, the site access reviews they start and restricted access control; a decision card
that sets restricted access control beside restricted content discovery, a DLP policy for Copilot and the review; one on
the lifecycle policies and the change history report; and one on Purview's data risk assessments. Why permissions sprawl
stays with *The Sharing &amp; Permissions Model*, restricted content discovery's place in a Copilot rollout with *Data
Governance for AI*, and the labels and DLP policies themselves with *Sensitivity Labels &amp; DLP*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Oversharing as access wider than the content needs: an Everyone except external users grant, a folder of Anyone links, inheritance broken out of sight; Copilot and agents respecting existing permissions, and so surfacing whatever a user can open; seven questions an admin asks in a table, each with the report or tool that answers it and where it sits, from the organization-wide permissions snapshot to DSPM and the SharePoint Admin Agent; find with the reports, then fix with a review, restricted access control or restricted content discovery | *The Sharing &amp; Permissions Model* |
| Licensing | The add-on's three aims and the features on its oversharing side; the base subscriptions and the routes to it, in dated spans: one assigned Copilot license, SharePoint K, P1 or P2 with the Plan 1 add-on, or Microsoft 365 E7, while E5 alone gets the activity reports, capped at 10,000 sites, and nothing else; none of the reports or reviews under 21Vianet; the SharePoint Advanced Management Administrator role beside SharePoint Administrator; the latest SharePoint Online Management Shell | *Admin Roles &amp; Least Privilege* |
| Data access governance | Snapshot reports for who can reach what now and activity reports for the last 28 days, run quarterly and monthly; the users-or-groups report's rules; six reports in a table; data collection without the add-on, in a dated span, and its pause after 3 months without a report; the known issue's setting for concealed names; Get AI insights on two of the reports | — |
| Site access review | The cleanup sent to site owners because compliance keeps admins from item-level detail; up to 100 sites from a report's web view, PowerShell beyond; the three reports reviews exist for, the organization-wide one under both its names and with its 1,000 reviews a month, SharePoint only; the owner's Manage Access and Complete review, the admin's My review requests; the owner's columns, with the 40, 10 and 20 that count as 80, read as a ranking | — |
| Restricted access control | Up to 10 Microsoft 365 or Entra security groups as a second key on group-connected, Teams-connected and non-group sites and OneDrive, holding even against a sharing link; search and Copilot catching up at a pace set by the site's size; channel sites as separate site collections, and a shared channel's external participants not evaluated; seven steps in the admin center and PowerShell; sharing outside the groups, the audit events, the two insight reports, and OneDrive's own restriction | *Microsoft 365 Groups* |
| The decision | Close, hide or fix, by who can still open the file: restricted access control, restricted content discovery as the temporary control Learn calls it, a DLP policy for Copilot by sensitivity label, and the site access review that is the lasting fix; Learn's three examples of high-risk sites | *Data Governance for AI* |
| Lifecycle | Inactive site, site ownership and site attestation policies, Microsoft 365 Archive, and the Content Management Assessment rerun every 30 days; the change history report's 180 days, covering the sharing policy and both access restrictions, with its audit logging prerequisite and Global Reader's download; ownership fixed before reviews are sent | — |
| Purview | DSPM's data risk assessments under *Prevent oversharing of sensitive data*: the weekly default on the 100 most-used SharePoint sites and the custom assessment's 48 hours and 30 days, in a dated span; the Identify, Protect and Monitor tabs; four item-level actions, link removal to be used sparingly; item-level scanning's registered application, 10 sites and 200,000 items; SharePoint's reports for broad access and DSPM for which of it matters | *Sensitivity Labels &amp; DLP*, *Purview Risk Tools* |

**Ten pages read, ten cited.** AB-900's study guide was read again from the copy the hundred-and-ninety-fourth wave
fetched, for the gap's three bullets. Thirteen addresses on Microsoft Learn were requested before the census queries
were written, and nine pages came back: four addresses guessed from page names were not found, and the address of the
Copilot oversharing blueprint now leads to *Secure and govern Microsoft Copilot: Foundational deployment guidance*, a
short page that still calls itself a deployment blueprint. The tenth, *Restrict discovery of SharePoint sites and
content*, was read from the copy an earlier wave fetched. 18 anchors cite all ten, each by its ms.date: *What is
SharePoint Advanced Management?*, *Get ready for Microsoft Copilot and agents with SharePoint Advanced Management* and
DSPM's *Prevent oversharing with data risk assessments* three times each, the pages on data access governance reports
and on restricting site access with groups twice each, and the other five once. The oldest anchor date is the DSPM
page's, May 2026, and the newest the deployment guidance's, November 2026. Six dated spans: four on licensing, the base
subscriptions, the Copilot license's route, E7's bundle and what E5 alone gets; one on data collection without the
add-on; and one on the DSPM assessments' timings.

**Where the pages disagree.** Three times, and the topic says which page it follows; and four pages carry two dates. The
deployment guidance says SharePoint Advanced Management is included with a Microsoft Copilot license, and the
prerequisites page says a Copilot license brings the capabilities that support a Copilot deployment while some features,
restricted site creation among them, need the Plan 1 add-on; the licensing table gives both, the first attributed to the
blueprint. The data access governance page lists one known issue in two sentences that point opposite ways: reports
might not work if the organization selects nonpseudonymized report data, and the fix it gives is to clear *Display
concealed user, group, and site names in all reports*, which selects it; the topic ties failing reports to that setting,
and to the Global Administrator who alone can change it, without saying which way to set it. And the organization-wide
snapshot goes by three names: *Site permissions across your organization* on the reports page, *the site permissions
baseline report* on the get-ready page, and *Oversharing baseline report using permissions* on the site access review
page, which also starts up to 1,000 reviews a month from *Site permissions across your organization*; the topic uses the
reports page's name, and gives the review page's beside it. The data access governance page, the get-ready page, the
deployment guidance and the prerequisites page each show a *Last updated* date later than their ms.date, by two days to
more than four months, and the anchors keep ms.date, as every anchor on the site does. One line was left out: the
get-ready page says Copilot isn't trained on archived content, a sentence that reads as though it were trained on the
rest, where *Copilot Grounding* says nothing read through Microsoft Graph trains the foundation models; the lifecycle
card says only that an archived site can't be opened until it is reactivated.

**What a second reading of the sources caught.** After both screens had passed the draft, every sentence was read again
beside the page it cites, and six had drifted. The sharing links report's middle link type is *People in the
organization*, as the reports page names it, where the draft had *your organization*. The draft said large groups carry
most of the exposure, and the review page says only that a large part of it often comes from groups, especially those
with many members. The owner's count of permissioned users can exceed the number the admin's report shows, where the
draft compared it with the people in the site. The switch in the sentence on sharing was named for what it does, sharing
outside the groups. Restricted content discovery became *easy to confuse* with restricted access control, where the
draft called it the control most often confused with it, which no page says. And the search allow list is being retired,
as *Data Governance for AI* says, where the draft had it retired. Writing this record, the restricted access control and
site access review cards were read against their pages once more, and two more sentences changed. With sharing outside
the groups switched off, people can share with a listed group, a security group nested in one, or a user in one, where
the topic still allowed groups only, though the page blocks sharing only with users outside the groups. And the review
card had given *the site permissions report* and *the oversharing baseline report using permissions* as though they were
two reports, where the review page's own limit, 1,000 reviews a month from *Site permissions across your organization*,
makes them one; the card now names the report once and gives both names. The first rewrite used only words its card
already held, the second only words the topic already held, and a census after each rebuild matched the last one line
for line. None of the eight could have been caught by a census query, which asks whether a card answers and not whether
what it says is so.

**What the two screens found.** The hazard scan found *long*, *works* and *time-bound*, and each was reworded, and a
cross-reference to *Copilot Grounding*, whose title names Microsoft Graph, gave way to one to *Data Governance for AI*.
It still finds *owner*, which a topic that hands the cleanup to site owners cannot do without, and *times* inside
*sometimes*, the prerequisites page's own word for the add-on's other name, which moved none of the three census queries
that hold it. It found three queries' words missing from the draft, *troubleshoot*, *surfacing* and *licensing*, and
each went in where a card already said the thing; *vs* is a word the search drops and *role* is found through *roles*.
The word screen listed *what is our data retention policy*, at exactly 60 since the last wave, with all three of its
words in the draft, so every visible *retention* came out: the DSPM card names a Data Lifecycle Management policy where
the draft named a retention policy. On the final draft it lists four queries, two recorded as wide and two answered at
50 and 52. The draft screen answered all 36, narrowed two older queries, each keeping its card, traded one card for
another in a third at the same count of 4, and widened none. *sharepoint advanced management* went from 7 cards to 2,
now that the phrase stands in the topic and the search returns its exact matches, and *copilot microsoft graph* from 22
to 5.

**What the census after the build found.** First, 19 cards for *sharepoint advanced management*, where the screen had
said 2. While the census before the draft ran, the registry had been given SharePoint meanings for *SAM* and *DAG*, so
that the annotator would stop expanding the topic's *SAM* as Security Account Manager and its *DAG* as Database
Availability Group, the meanings they carry elsewhere on the site. The search mapped a query that is exactly an
acronym's expansion to the acronym, and searched for it in every domain: fourteen of the 19 had nothing to do with
SharePoint, five on Windows' Security Account Manager in `sec`, `pentest` and `redteam`, seven beginner scripting topics
and an API security topic whose sample code names someone Sam, and a productivity topic's *Email Sam*; *data access
governance* alone found the Exchange topic on database availability groups. The draft screen could not have seen it,
because it injects a draft into the page as last built, and the page had not been built since the registry changed. The
two meanings came back out, the topic spelled each name out and gave its acronym once, in parentheses after it, where
the annotator leaves it alone, and the census after that rebuild agreed with the screen exactly, 88 counts moved. Then
`make check` failed. Its contradiction gate reads a hand-written *SharePoint Advanced Management (SAM)* against the
dictionary, and the dictionary's only SAM was Security Account Manager again. Taking the parentheses out would have
passed the gate by hiding what it found, so the meanings went back in, *SAM*'s with a domain map for `m365`, `sec`,
`pentest` and `redteam`, and the search changed instead. An acronym with one meaning still maps back from its expansion
everywhere; one with more maps back only in the domains whose map names that meaning, which `build.py` now sends as a
fifth field of the acronym payload; and the acronym itself still finds all its meanings everywhere. Taking the mapping
back away from every ambiguous acronym would have been simpler, and would have lost true matches, since the search index
leaves out the annotator's expansions and a topic that writes only the acronym is found by its expansion through the map
alone. The change reaches the 56 acronyms with more than one meaning that are not also ordinary words, and closed a leak
older than this wave: *security account manager* had been finding the seven scripting topics and the productivity topic
where Sam is a name, 16 cards, and finds 9, one of them still a Sam, in the API security topic's JSON, because `sec` is
a domain where SAM is Security Account Manager and the search folds case; *policy enforcement point* lost the two Python
topics where PEP is a Python Enhancement Proposal, 7 to 5, and *python enhancement proposal* lost the zero trust topic,
6 to 5. What it costs: in `m365`, where the domain map makes *DAG* a database availability group, *database availability
group* now also finds the oversharing topic's one *(DAG)*. The annotator's expansions in the topic are *AI*, *DoD*,
*URLs*, *GUIDs*, *DLP*, *CSV*, *JSON* and *TSV*, each right, the same with the meanings in and out. The final census:
2,196 of 2,218, 0 unexplained, the 36 answered. 90 counts moved over the wave: the 36; 50 older queries by exactly one;
*ai lifecycle* by two, 9 to 11, the topic and the dictionary's page for S, which the SharePoint meaning's note gave the
word *lifecycle*; and three narrowed, each keeping its card: *sharepoint advanced management* from 7 to 5, the topic,
*Data Governance for AI* and three pages of the dictionary, *copilot microsoft graph* from 22 to 5, and *policy
enforcement point*. The traded query kept its count. *too many open files* went from 52 to 53 and *the policy says one
thing* from 50 to 51. The topic, its links and its path step cost the page 37,147 bytes, against the last wave's 39,330
for the same eight cards, with 18 anchors to its 20; the two meanings and the payload's new field cost 4,466 more,
41,613 in all. The 0.33 MiB left holds about nine topics like this one, and the page budget's estimate fell from ~55 to
~49.

**Links and the path.** Ten links both ways: *The Sharing &amp; Permissions Model*, for why access sprawls in the first
place; *Data Governance for AI*, for the same problem from the AI side; *Copilot Grounding*, for the permissions Copilot
reads through; *Purview Risk Tools*, for Purview's other risk views; *Sensitivity Labels &amp; DLP*, for the labels DSPM
and the DLP policy for Copilot match on; *Microsoft 365 Groups*, for the groups restricted access control lists; *Admin
Roles &amp; Least Privilege*, for the SharePoint Advanced Management Administrator role; *SharePoint Online
Architecture*, for the sites and libraries the reports walk; *Teams Governance &amp; Sprawl*, for the team sites and
channel sites a policy reaches or misses; and *Entra ID Governance*, for the access reviews of groups beside a site's.
The AB-900 path grows from 35 steps to 36, the topic after *Data Governance for AI* as its thirty-second step. Its blurb
says the fourth of six gaps is filled, and its second skill area now names the data access governance reports, the site
access review and restricted access control among the topics it reads.

**The queue.** AB-900's fifth gap: Copilot itself, comparing its built-in capabilities with agents', the use cases for
Researcher, Analyst and custom agents, and managing prompts by saving, sharing, scheduling and deleting them. The
guide's bullets are read again, then Learn, before any census query. This file is 4,788 lines after this record.

## 204. What shipped — the hundred-and-ninety-ninth wave, Copilot or an agent

Recorded below as *Session — the hundred-and-ninety-ninth wave, and a link that came ahead of its target*. §203's queue:
AB-900's fifth gap, as a new `m365` topic placed after *Microsoft 365 Copilot Settings — Where Each Control Lives, Web
Search &amp; the AI Providers That See Your Data* and before *Agents in Microsoft 365 — The Agent Registry, Entra Agent
ID &amp; Who Answers for an Agent*: *Copilot or an Agent — Researcher, Analyst, Custom Agents &amp; the Prompts People
Save, Share, Schedule and Delete*, under the *M365 • Copilot* badge, which it is the fifth topic to carry. Its eight
cards follow the gap's three bullets, Copilot's built-in capabilities beside agents', the use cases for Researcher,
Analyst and custom agents, and prompts saved, shared, scheduled and deleted: a concept card that sets Copilot beside an
agent on Learn's five questions; a reference card on declarative and custom engine agents; one each on Researcher and
Analyst; a decision card that matches eleven requests to the tool each needs; one on Agent Builder beside Copilot
Studio; one on saved, team and organizational prompts; and one on scheduled tasks and the scheduled prompts they
replace. What Copilot can read stays with *Copilot Grounding*, the registry and who answers for an agent with *Agents in
Microsoft 365*, the switch for Anthropic's models with *Microsoft 365 Copilot Settings*, Copilot Credits with *Running
Copilot*, and how to write a prompt worth keeping with *Using AI Well*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Copilot as the assistant a person asks, in the apps and in Copilot Chat, working from what that person can open; an agent as Copilot narrowed by instructions, knowledge and actions; built-in agents such as Researcher and Analyst, prebuilt ones such as Writing Coach and Prompt Coach, and the custom ones an organization makes; Learn's five questions in a table, how each starts, whose data it uses, what it does, how it is customized and how it is watched; Copilot for the one-off request, an agent for a process that repeats, takes several steps or connects with systems outside Microsoft 365 | *Copilot Grounding*, *Agents in Microsoft 365* |
| Reference | Declarative agents on Copilot's orchestrator and models, inheriting Microsoft 365's security and compliance, and custom engine agents on their own, hosted and secured by whoever builds them; seven rows in a table, from the tools each is built with to whether it acts unasked; start declarative, and Learn's list of what calls for a custom engine; Researcher and Analyst as neither | — |
| Researcher | Multi-step research across the web and the user's files, mail, meetings and chats, returned as a cited report; three use cases; under five minutes for a simple query and 10 to 45 for a complex one, in a dated span; four requests in a table, each sent to standard chat or to Researcher; the FAQ's 25 queries a month, in a dated span, no images, no customizing, the web search toggle as the only say over what it reads, no eDiscovery by default and no turning it off; two pages that disagree on whether an admin can block it, and an FAQ that disagrees with itself on usage | — |
| Analyst | Reasoning and Python over tables and spreadsheets, the virtual data scientist of Learn's training; data analysis and narrative insight; best before the workbook, across files not yet in Excel; for licensed users, in a dated span; a table setting it beside Copilot in Excel, Python in Excel and Researcher; the Excel unit's progression from Analyst to Excel to Python | — |
| The decision | One question, whether a request is a one-off, a run of standard requests, one department's need or a process across systems; eleven requests in a table, each with the tool Learn points at, from Copilot Chat to a scheduled task; the Word, Excel and PowerPoint Agents, on Anthropic's models only and for paid Microsoft 365 Copilot users only | *Microsoft 365 Copilot Settings* |
| Agent Builder | Agent Builder in Copilot Chat and Teams, not on mobile: describe, configure or start from a template, add knowledge, test, share; Copilot Studio for the actions it can't author, and for custom engine agents; no Dataverse storage, no group chats, no customer-managed keys; five use cases by who builds them and with what; who pays by what the agent reads, in a dated span; no switch that turns Agent Builder off alone, and review only for the organization's catalog | *Running Copilot* |
| Prompts | Prompt Gallery's Suggested, Your prompts and team prompts; saving, and sharing to a team; saved, team and organizational prompts in a table, by who makes, sees and removes each; the CopilotLabDSR export cmdlets and their Global Administrator sign-in; organizational prompts' 1,000 and about 3 hours, in a dated span, four pinned, a CSV of up to 100 prompts and 5 MB, the field limits and the analytics; export before deleting; the prompt lab and Prompt Gallery as two names to look for | — |
| Scheduled tasks | Scheduled prompts renamed scheduled tasks and managed in Task Hub, in a dated span; Run now, Pause, Edit Schedule and Delete; 10 active and 50 in all, in a dated span; a table setting them beside the legacy prompts that run in a Power Platform environment and stop after December 31, 2026, in a dated span; that environment's fixed DLP policy and the scripts that list and delete; the inventory's end on January 1, 2027, in a dated span; where scheduling is offered, unsettled; recreate before the retirement; deleting, kind by kind | *Using AI Well* |

**Twenty-seven pages read, twenty-two cited.** AB-900's study guide was read again from the copy the
hundred-and-ninety-fourth wave fetched, for the gap's three bullets. Twenty-six addresses on Microsoft Learn and three
Microsoft Support articles were then fetched, before the census queries were written. Two of the Learn addresses, the
agent administration learning path and the index of the module *Uncover new data insights with AI*, gave no text, so
their units were fetched one by one, six from the path's modules and two from that module; the other sixteen addresses
were product pages on Copilot, agents, prompts and scheduled prompts. All sixteen product pages are cited, with four of
the training units and two of the support articles; three units of the path, the data insights module's first unit and a
support article on writing prompts were read and left uncited. 41 anchors cite the twenty-two, each by its ms.date:
*Explore real-world use cases for Copilot and agents* five times; Researcher's FAQ and *Compare declarative and custom
engine agents* four times each; *Agent Builder overview* and *Compare Microsoft 365 Copilot and agents* three times
each; *Understand Agents in Microsoft Copilot*, *Purchase and manage agents in Copilot Chat*, *Manage scheduled prompts
for Microsoft Copilot*, *What are agents?* and *Advanced analysis, visualization, and the Analyst agent* twice each; and
the other twelve once. The oldest anchor date is three training units', October 7, 2025, and the newest *Microsoft
Copilot overview*'s, December 10, 2026, the day it was read. Nine dated spans: two on Researcher, its run times and its
25 queries a month; one on Analyst's license; one on who pays for agents; one on organizational prompts' limit and
delay; and four on scheduled tasks, the rename, the 10 and 50, the legacy prompts that stop and the inventory's end.

**Where the pages disagree.** Five times, and the topic says so each time; and twelve pages carry two dates.
Researcher's FAQ says admins can block Researcher and Analyst; *Manage agents in the Microsoft 365 admin center* says
the pair are part of the core Copilot chat experience and fall under no agent-related setting; and *Agent settings in
Microsoft 365 admin center*, which both link to, names neither. The Researcher card gives all three and sends the reader
to the tenant's own admin center. The same FAQ says there is no reporting tool for Researcher and Analyst, and in
another answer that admins can see usage metrics. *Manage scheduled prompts for Microsoft Copilot* says scheduled
prompts run across Teams, Office.com chat and Outlook, and the support article *Updates to Scheduled Prompts in Copilot
Chat* says scheduling needs Copilot Chat or Microsoft Copilot on the web or desktop, with Teams, Outlook and mobile not
in the initial release. The inventory page's heading names `Remove-CopilotActions.ps1`, while its
`Clear-CopilotActions.ps1` pipes to `Remove-CopilotAction.ps1`, so the card says to save that script under the name its
caller expects. And the organizational-prompts page calls the place users browse its prompts the prompt lab, where
*Understand Prompt Gallery in Copilot* never mentions organizational prompts. A sixth difference is only where to look:
the user's page on Researcher lists it under Agents in Chat, and the admin pages under Tools; the card gives both. Three
sentences in the training units were left out because no product page bears them out: that agents reach what they need
through service accounts or managed identities instead of a user's permissions, where *Agent Builder overview* has an
agent return SharePoint content only to people allowed to read it; that agents are created in Copilot Studio, where
Agent Builder makes them in the chat; and that the Analyst agent can query Power BI datasets, which no page on Analyst
says. Twelve of the cited pages show a *Last updated* date later than their ms.date, by one day to more than a year, and
the anchors keep ms.date, as every anchor on the site does.

**What a second reading of the sources caught.** After both screens had passed the draft, every sentence was read again
beside the page it cites, and seven changed. The rule of thumb for an agent now ends, as the use-cases unit does, on
processes that connect with systems outside Microsoft 365. The reference card's reasons for a custom engine agent are
the page's own list. The sentence that keeps Researcher and Analyst in Copilot Chat when agents are turned off is the
FAQ's alone, where the draft gave it to both pages. The table of custom-agent use cases names Agent Builder or Copilot
Studio for the rows an everyday business user builds, SharePoint for the SharePoint agent, and Copilot Studio with Power
Automate connectors and custom APIs for the workflow across systems, as the training does. An organizational prompt's
required fields include the apps it appears in. The legacy environment's fixed DLP policy is the only one that applies
there, the tenant's own policies not reaching it. And the table's row on listing and deleting scheduled tasks says Learn
gives an admin no tool, each user's Task Hub being the only place. Writing this record, one more: the sentence that the
agent settings page names neither agent had no anchor of its own, and now has one, read against that page. None of the
eight could have been caught by a census query, which asks whether a card answers and not whether what it says is so.

**What the two screens found.** The hazard scan found *first* twice, *time* in *takes its time*, *long* in *long-form*
and *already*, and each was reworded; *belong* became *are part of* before it could matter. It still finds *graph* in
the cross-reference to *Copilot Grounding*, whose title names Microsoft Graph, which moved no census query past 60. It
found five queries' words missing from the draft, *capabilities*, *multiple*, *limit*, *pin* and *retirement*, and each
went in where a card already said the thing; *vs* is a word the search drops. The first draft screen answered 36 and
widened two older queries, *revoke encrypted email* and *dag reports sharepoint*. The first went from 3 cards to 8: one
more topic holding *email* tipped the search's relaxation ratio and the word was dropped, so the topic now says *sending
a message*, *files, mail, meetings* and *protected by encryption*. The query left unanswered, *how long does researcher
take*, found nothing until *How long it takes is by design* went in, after which the word screen listed *how long to
keep logs* at exactly 60, until the card that named the audit log named Purview's audit records instead. On the final
draft the word screen lists five queries, three recorded as wide and two answered at 53 and 51. The draft screen
answered all 37, found the topic as one card more for 79 older queries, traded one card and still widened *dag reports
sharepoint*, from 5 cards to 10: the topic's *SharePoint* brought that word to exactly four times *dag*'s count of
topics, the ratio at which the search drops the commoner word, so the query now relaxes to *dag* alone and lists Airflow
and Spark beside the oversharing topic it wants. Any new topic naming SharePoint would have done the same.

**What the census after the build found.** It agreed with the screen, 2,233 of 2,255 and 0 unexplained, but only eight
of the 37 had the topic as their first card. Three asked for its subjects by Learn's own names, *researcher agent*,
*analyst agent* and *built-in capabilities of copilot and agents*, and the topic now says *the Researcher agent*, *the
Analyst agent* and *the built-in capabilities of Copilot and agents*, phrases the search finds whole before it splits a
query into words; the three went from 3, 11 and 2 cards to the topic alone, and eleven of the 37 now lead with it. Read
for first cards, the census then showed one older query led by the new topic where it wants another: *entra agent id
sponsor* had found *Agents in Microsoft 365* alone, and now found this topic first, through the sentence that sends the
reader to that topic and named the sponsor who answers for each agent. The word came out, the sentence still says who
answers for each agent, and the query went back to its one card. A census after each rebuild matched the last but for
the lines each change meant to move. In all 116 counts moved: the 37, 78 older queries by exactly one and the one
widened; and *dlp for copilot prompts* kept its 5 cards while its wanted card, *Sensitivity Labels &amp; DLP*, came
first in place of the oversharing topic. The topic, its links and its path step cost the page 45,810 bytes, against the
last wave's 37,147 for the same eight cards, with 41 anchors to its 18, so the 0.29 MiB left holds about six and a half
topics like it, and the page budget's estimate fell from ~49 to ~42.

**Links and the path.** Ten links both ways: *Agents in Microsoft 365*, for the registry and who answers for an agent;
*Copilot Grounding*, for what Copilot can read; *Microsoft 365 Copilot Settings*, for the controls and the AI providers
the Word, Excel and PowerPoint Agents need; *Running Copilot*, for the Copilot Credits that metered agents spend; *Using
AI Well*, for prompts worth saving; *Deploying AI Assistants*, for the licenses; *Power Platform Governance*, for the
environment and DLP policy behind the legacy scheduled prompts; *Power Automate &amp; Logic Apps*, for the connectors a
Copilot Studio agent acts through; *Agent Safety &amp; Sandboxing*, for what an agent that acts should be allowed to do;
and *Reporting &amp; Usage Analytics*, for the usage report that watches Copilot. The AB-900 path grows from 36 steps to
37, the topic after *Microsoft 365 Copilot Settings* as its thirty-fourth step. Its blurb says the fifth of six gaps is
filled, and its skill-area sentence now names Copilot set beside an agent, Researcher's cited reports, Analyst's Python,
Agent Builder beside Copilot Studio, the three kinds of prompt and scheduled tasks among the topics it reads.

**The queue.** AB-900's sixth and last gap: administering agents, from configuring user access to them, creating one and
the approval process an agent passes, to monitoring their usage, operational insights and lifecycle in the Microsoft 365
admin center and the Power Platform admin center. The guide's bullets are read again, then Learn, before any census
query. This file is 4,964 lines after this record.

## 205. What shipped — the two-hundredth wave, administering agents

Recorded below as *Session — the two-hundredth wave, and a disagreement that was two controls*. §204's queue: AB-900's
sixth and last gap, as a new `m365` topic placed after *Agents in Microsoft 365 — The Agent Registry, Entra Agent ID
&amp; Who Answers for an Agent* and before *Running Copilot — Copilot Credits, Spending Policies, the Usage Report &amp;
When Features Arrive*: *Administering Agents — User Access, Sharing, Approval Requests, Activity Reports &amp; Block,
Delete or Reassign*, under the *M365 • Copilot* badge, which it is the sixth topic to carry. Its eight cards follow the
gap's four bullets, configuring user access to agents, creating an agent, the approval process, and monitoring usage,
operational insights and the agent lifecycle in the Microsoft 365 admin center and the Power Platform admin center: a
concept card on the two admin centers and the roles that act in each; one on user access and each agent's Users tab; one
on sharing in Agent Builder and in Copilot Studio; a reference card on creating an agent in Agent Builder or in a
SharePoint site, with Agent Builder's knowledge limits; one on the approval process; one on the Activity tab beside the
Agents usage report; one on the Power Platform admin center's monitoring and inventory; and a decision card on the
lifecycle, a block, a delete and a change of owner. The registry's layout and its ownerless count stay with *Agents in
Microsoft 365*, Copilot's license-level usage report with *Running Copilot*, environments and DLP policies with *Power
Platform Governance*, and what consent means anywhere in the tenant with *App Registrations, Service Principals &amp;
Consent*.

| Card | What it says | Read on |
|---|---|---|
| Concept | The Microsoft 365 admin center's registry of every agent in the tenant, drafts included, beside the Power Platform admin center, which sees only agents built in Copilot Studio or Agent Builder and arranges them by environment; the Entra roles that see insights and the registry, and the two, Global Administrator and AI Administrator, that install, approve and configure; a product's admin role stopping at its product's edge; Power Platform's inventory roles, AI Administrator and AI Reader seeing agents and their environments but not canvas apps or cloud flows; the AI Administrator for agent admins, Global Administrator kept for emergencies, and two pages that disagree on whether the AI Administrator can apply access packages | *Admin Roles &amp; Least Privilege* |
| User access | User access under Agents ▸ Settings, All users by default, outranking the registry; Agent and plugin access by who built an agent; each agent's Available to and Installed for, independent by design; installing for all users or for chosen users and groups, with admin consent; five settings in a table; a pin reaching users in up to six hours, in a dated span; Researcher and Analyst outside all of it; a license and an environment role decide who builds an agent, not who uses one, and a training unit that says both | *Power Platform Governance* |
| Sharing | Agent Builder's Can edit, which makes an equal owner, and Can chat, the only role a group can get; org-wide sharing and the Sharing setting that decides who may use it, for Agent Builder agents and new sharing only; Copilot Studio's chat sharing, never to a Microsoft 365 group that isn't security-enabled, and co-authoring for individuals with the Environment Maker role, up to 10 minutes late for someone new, in a dated span; access to the agent kept apart from access to its sources, except uploaded files, which become embedded knowledge; read the uploaded files before widening who can use it | *Oversharing in SharePoint* |
| Reference | Agent Builder's three starts, its Try it tab and Create, and its 30, 1,000 and 8,000 characters, in a dated span; edits seen only after Update; a SharePoint agent started in the site by anyone with Edit permission, with the whole site as its default source; Agent Builder's knowledge limits in a table, four URLs, 100 SharePoint files, one list, 50 OneDrive files, five chats and five meetings, 20 uploaded files; Restricted SharePoint Search shutting SharePoint out; the October 2025 training's "lite" Copilot Studio and 20 sources against the product pages | — |
| Approval | Requests under Agents ▸ All agents ▸ Requests, each with its full definition; Publish to store's wizard, from who can install to a policy template and admin consent; Reject submission, and a management rule that rejects old requests in bulk; four request states in a table, Pending review, Pending update, Pending activate and Allow user to install; no third-party agent requested or approved there; two naming slips; the permissions step as the decision | *App Registrations, Service Principals &amp; Consent* |
| Usage | The Activity tab's last 30 days, in a dated span, across every surface an agent is deployed to, with active users, sessions, exceptions and agent run-time; a third-party agent's figures needing a Microsoft E7 or Agent 365 license, in a dated span; the Agents usage report, Copilot Chat and Word, Excel and PowerPoint only, within an hour of use, in a dated span, over 7 or 30 days, grouped by four creator types in a table; names hidden until an admin shows them; SharePoint agents in Teams and Cowork left out; the two numbers not to be reconciled, and a report with two names | *Running Copilot* |
| Operational insights | Monitor's session success rate and recent sessions for Copilot Studio agents, aggregated daily, event logs kept seven days and metrics 28, in a dated span, with three prerequisites; the Analytics tab for makers; the inventory of every Copilot Studio and Agent Builder agent, a change shown within 15 minutes, in a dated span, with delete and block; the inventory and the registry compared in a table; ask which count is wanted | *Agents in Microsoft 365*, *Power Platform Governance* |
| The decision | Block, for the whole organization, and what it reaches by the kind of agent; delete kept 30 days, in a dated span, restorable or permanently deleted and audited, where an owner's delete in Agent Builder is final; Assign new owner, which takes everything from the previous owner, beside Add owner; seven actions in a table with their undo; agent management rules, previewed before they run; a second owner while the maker is still around, as a step in the leaver checklist | *Joiner, Mover, Leaver in M365 Terms* |

**Thirty pages read, twenty-four cited.** AB-900's study guide was read again from the copy the
hundred-and-ninety-fourth wave fetched, for the gap's four bullets. Learn's search and the tables of contents of the
Agent 365, Microsoft 365 admin and Power Platform admin documentation found the pages, and twenty-nine were fetched
before the census queries were written: the eight units of the training module on administrative tasks for Copilot
agents, a unit on creating an agent in SharePoint and the index of the module it belongs to, and nineteen product pages.
*Agent settings in Microsoft 365 admin center* was read again from the copy the last wave fetched. Twenty-three pages
are cited by the new topic, sixteen product pages and seven training units, and one more, *Agent installation in
Microsoft Copilot*, by the correction below; six were read and left uncited, *Microsoft Copilot reports for IT admins*,
*Agent overview in Microsoft 365 admin center*, *View agent activity in Microsoft Copilot*, the module's introduction
and its unit on testing and editing agents, and the other module's index. 50 anchors cite the twenty-three, each by its
ms.date: *Governance and lifecycle actions for agents available in Microsoft 365 admin center* and *Share and manage
agents built in Agent Builder* seven times each; *Agent settings in Microsoft 365 admin center* five times; *Understand
agent details in Microsoft 365 admin center* four times; *Manage agent requests in Microsoft 365 admin center* three
times; *Microsoft Copilot Agents usage report*, *Understand agent counts across admin surfaces*, *Power Platform
inventory*, *Build agents in Agent Builder*, *Manage agent registry in Microsoft 365 admin center* and the training unit
*Create an agent in SharePoint* twice each; and the other twelve once. The oldest anchor date is six training units',
October 9, 2025, and the newest the registry page's, December 9, 2026, the day before it was read. Nine dated spans: a
pin's six hours; a co-author's 10 minutes; Agent Builder's 30, 1,000 and 8,000 characters; the Activity tab's 30 days;
the license a third-party agent's figures need; the usage report's hour; Monitor's seven days and 28; the inventory's 15
minutes; and a deleted agent's 30 days.

**Where the pages disagree.** Six times, and the topic says so each time. *Policy templates* says an AI Administrator
can create and apply access packages, and *Governance and lifecycle actions* says an AI Administrator can't configure
access package policies; both say Conditional Access and custom security attribute policies need more privilege, and the
first card gives both and still makes the AI Administrator the role for agent admins. The training unit on user access,
revised in October 2025, gives two steps, a Copilot license and then an environment role such as Environment Maker, and
says both that people who use a published agent need neither a Copilot Studio license nor an environment role and that a
licensed user can't use an agent without the correct environment role; the product pages put use under User access and
the Users tab, and environment roles under building, and the card follows them. The same module's unit on creating a
Copilot Chat agent has users build in a "lite" experience of Copilot Studio with up to 20 knowledge sources, and its
unit on SharePoint agents finishes with Create, where the unit revised in September 2026 for another module says Agent
Builder and Save and close, and the Agent Builder pages set a separate limit for each kind of source. *Manage agent
requests* lists a state as Pending update and describes it as Update pending, in a Pending approval list. The approval
unit sends admins to Copilot ▸ Agents and its Requested agents and Agent inventory tabs, where the admin center now has
Agents ▸ All agents, with Requests and Registry. And the usage report's own page puts it under Microsoft Copilot, where
*Understand agent details* and the October 2025 training put it under Microsoft 365 Copilot. Two differences are by
design, and the topic says so: an admin's delete keeps an agent for 30 days, where an owner's delete in Agent Builder is
permanent; and the Power Platform inventory and the registry count agents differently, and *Understand agent counts
across admin surfaces* calls each number correct in its own context. One passage was left out: the Copilot Studio
monitoring page ties session outcomes assigned by AI, and metrics up to 48 hours late, to "agents that use GitHub
Copilot", which no page read explains, so the card gives the success rate's definition and leaves the mapping out.

**A correction to the last wave.** §204 recorded that Researcher's FAQ says admins can block Researcher and Analyst,
that *Manage agents in the Microsoft 365 admin center* says the pair fall under no agent-related setting, and that the
two disagree. Two pages read for this gap show two controls instead. *Governance and lifecycle actions* says the pair's
Edit users panel is disabled and their availability is managed by blocking them for the entire tenant with the Block
action, and *Agent installation in Microsoft Copilot* says they are the only agents Microsoft preinstalls or pre-pins
for all licensed users, which an admin can block in the tenant, so the controls that assign them to specific users and
groups are grayed out. The agent settings don't reach the pair and the block does. The fifth gap's Researcher card is
now titled *Researcher Trades Minutes for a Cited Report, and Only a Block on the Whole Tenant Stops It*; its verdict
says an admin can block the pair, but only for the whole tenant, cites the two pages in two new anchors, keeps the FAQ's
unsettled answer on usage, and sends the reader to the new topic. The AB-900 path's blurb says the same of the fifth
gap. Four of §204's five disagreements stand.

**What a second reading of the sources caught.** After both screens had passed the draft, every sentence was read again
beside the page it cites, and two changed: the Analytics tab gives Copilot Studio's makers a similar picture to
Monitor's, as *Monitor the health of your resources* says a similar experience, where the draft said the same picture;
and the table's Uninstall row names the two kinds of agent *Governance and lifecycle actions* says can be uninstalled,
Microsoft's and external ones, where the draft said only an installed agent. Neither could have been caught by a census
query, which asks whether a card answers and not whether what it says is so.

**What the two screens found.** The hazard scan found *belongs*, which became *make it a step in*. It still finds *time*
in *agent run-time*, the Activity tab's name for the metric, and the owner words a card on changing an agent's owner
can't do without, and none moved a census query past 60. It found one query's word missing from the draft, *between*,
which went into the verdict on agent counts; *vs* is a word the search drops. The first draft screen answered all 38 and
moved four older queries the wrong way. *ownerless agents* went from 6 cards to the new topic alone, without the card it
wants, because the draft held the query whole, in *block ownerless agents nobody uses*, and the search returns only the
topics that hold a query's whole phrase when any does; the rule now blocks *agents left ownerless that nobody uses*.
*custom security attributes* fell from 25 cards to 2 the same way, and the topic now says *custom security attribute
policies*. *revoke encrypted email* went from 3 cards to 8 because *emails* tipped the search's relaxation ratio for
*email*, as in the last wave, and the sentence on Copilot Studio's invitations lost the word. And *copilot training on
prompts* narrowed through a cross-reference to *Copilot or an Agent*, whose title says *Prompts*; it came out of the
sentence that says an agent which must act in other systems is copied to Copilot Studio. The word screen then listed
nine queries with every word in the draft: three recorded as wide, three of the new queries at 60, 61 and 54 cards, and
three older ones at 52, 54 and 52, which the census after put at 53, 55 and 53. The three new ones went into the topic
whole, as *so that no users can access agents*, *decides who can share agents* and *To block an agent*, and each went to
the topic alone. On the final draft the draft screen answered all 38, found the topic as one card more for 87 older
queries and narrowed two, each keeping its card; it widened, traded and lost none.

**What the census after the build found.** It agreed with the screen, 2,271 of 2,293 and 0 unexplained, and moved 124
counts: the 38, 79 older queries by exactly one, five by two and two narrowed. The five by two, *account keeps locking
out*, *ai lifecycle*, *delete copilot activity history*, *label activity report* and *sharing links activity report*,
gained the fifth gap's topic as well as this one, because its corrected card says *blocking*, which holds *locking*,
names *the page on lifecycle actions*, and points to the new topic by a title that says *Activity Reports*; each kept
its first card, and none came near 60. *copilot training on prompts* went from 17 cards to 5 and kept its card: with the
new topic counted, its words no longer meet the ratio at which the search drops one, so it finds the five topics that
hold all three. *dag reports sharepoint*, which the last wave widened from 5 cards to 10, came back to 6, with its
wanted card first and the new topic second. The search adds an acronym's expansion to a query, so the new topic answers
for *dag* through *Data Access Governance*, in the title of its cross-reference to the oversharing topic, and one more
topic for *dag* put *sharepoint*'s count back under four times *dag*'s. Read for first cards, the census found the topic
leading 7 of the 38 and answering the rest among other cards, four of them at 17 to 30 cards. Those four asked in the
study guide's own words, and the topic now says them where it already said the thing: the user-access card begins *so to
configure user access to agents*, its install steps begin *An admin can install an agent for all users*, the approval
card says *the agent approval process starts with a request*, and the lifecycle card opens on *the rest of the agent
lifecycle*. No other topic holds any of the four phrases. A second census took those four queries from 22, 17, 30 and 21
cards to the topic alone and moved no other line, and eleven of the 38 now lead with the topic. The topic, its links,
its path step and the correction cost the page 51,355 bytes, so the 0.24 MiB left holds about five topics like it, and
the page budget's estimate fell from ~42 to ~35.

**Links and the path.** Ten links both ways: *Agents in Microsoft 365*, for the registry and its ownerless count;
*Copilot or an Agent*, for what an agent is and Agent Builder beside Copilot Studio; *Running Copilot*, for Copilot's
license-level usage report; *Microsoft 365 Copilot Settings*, for the controls beside the agent settings; *Power
Platform Governance*, for environments, environment roles and DLP; *Admin Roles &amp; Least Privilege*, for the role
model behind the AI Administrator; *Oversharing in SharePoint*, for what an agent's knowledge can overshare; *App
Registrations, Service Principals &amp; Consent*, for what admin consent grants; *Joiner, Mover, Leaver in M365 Terms*,
for the leaver checklist a second owner goes in; and *Reporting &amp; Usage Analytics*, for the usage reports the agent
report sits among. The AB-900 path grows from 37 steps to 38, the topic after *Agents in Microsoft 365* as its last
step. Its blurb says the sixth and last gap is filled and names the topic's subjects, and its fifth-gap clause now names
a block on the whole tenant as the one control that stops Researcher and Analyst.

**The queue.** AB-900 is complete: six gaps, six topics and a path of 38 steps. The next wave builds another exam path
the way the hundred-and-ninety-fourth wave built this one, from AB-730's study guide, *AI Business Professional*, skills
measured as of October 20, 2026. Its four skill areas are a Copilot user's, generative AI fundamentals, prompts and
chats, business content and meetings, and prebuilt agents with Copilot Cowork, and the AB-900 waves' Copilot topics are
where it starts. The guide is read again, the site's topics are mapped onto its bullets, and the gaps are named before
any census query. AB-410's and AB-620's guides change on 18 December 2026 and AB-731's on 11 January 2027, so those
wait. This file is 5,157 lines after this record.

## 206. What shipped — the two-hundred-and-first wave, an AB-730 path and the user's Copilot it found missing

Recorded below as *Session — the two-hundred-and-first wave, a user's Copilot in an admin's topics*. §205's queue.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Understand generative AI fundamentals | 25 to 30% | *LLMs &amp; Generative AI*, *Copilot Grounding*, *Deploying AI Assistants*, *Hallucination*, *Prompt Injection*, *AI Ethics — The Human Side of Machine Intelligence*, *AI Ethics &amp; Responsible AI*, *AI Acceptable Use*, *Data Governance for AI*, *Sensitivity Labels &amp; DLP* |
| Manage prompts and chats by using Microsoft 365 Copilot | 20 to 25% | *Prompt Engineering*, *Using AI Well* |
| Manage business content and collaboration by using Microsoft 365 Copilot | 20 to 25% | *Microsoft 365 Copilot Settings*, *Teams Policies* |
| Drive business outcomes by using agents | 20 to 25% | *Copilot or an Agent*, *Agentic AI &amp; Orchestration*, *Agent Safety &amp; Sandboxing* |

**Why AB-730 next.** Of the six AB exams the hundred-and-ninety-fourth wave found without a path, AB-900 has one now,
and three still measure skills from a date to come: AB-410's and AB-620's from December 18, 2026, and AB-731's from
January 11, 2027. That leaves AB-730 and AB-100, *Agentic AI Business Solutions Architect*, whose skills are measured as
of November 16, 2026. AB-730 goes first because it is the user's side of what AB-900 administers, and the Copilot topics
AB-900's gaps added are where it starts: two of them, *Copilot Grounding* and *Copilot or an Agent*, are steps here, and
eight of the seventeen steps are on AB-900's path.

**A user's Copilot, found in an admin's topics.** The site's Copilot topics were written for the administrator AB-900
tests. AB-730's candidate uses Copilot, its agents and Cowork without building AI apps or writing code, in the guide's
words. Forty-nine terms were taken from the guide's forty-one bullets, in the guide's words where it names a feature and
as the feature that does the job where it names only the job, and searched for in the site's visible text. Eighteen
appear nowhere once each pattern's hits were read: none of fifteen in the first skill area; six of twelve in the second,
model selection, how Copilot uses memory and instructions, finding, deleting and renaming a chat, and Notebooks; five of
ten in the third, preparing for a meeting, the Facilitator agent, real-time catchup, Intelligent recap and Copilot
Pages; and seven of twelve in the fourth, filtering chats by agent and six of the eight terms on Cowork, how it carries
out multi-step tasks, its skills, the choice between prebuilt and custom skills, delegating work to it, reviewing its
plan, progress and results, and its known limitations. Several of the 31 that appear are thin. Work IQ appears once, in
*Copilot Grounding*, as the layer that lets Copilot and agents reason over an organization's content. Cowork appears in
five topics, and all but one sentence of it is an admin's: the spending policy that grants access, the plugins an admin
allows, a DLP location, an audit record, a usage report that leaves it out and the Copilot Credits it bills. The one
sentence a user could act on is that typing /cost shows a task's approximate credits so far, and the only sentence on
what Cowork does calls it Copilot's agentic system for carrying out work. Image generation is one row in *Microsoft 365
Copilot Settings*, a Copilot action an admin turns on or off. Word, Excel and PowerPoint appear as places to send a
task, in *Copilot or an Agent*'s table, which sends a draft inside an open document to Copilot in that app and a new
file to the Word, Excel and PowerPoint Agents. Copilot in meetings is *Teams Policies*' card on the organizer's three
settings, and a row in the settings topic that sends an admin to the Teams admin center. And *Copilot Grounding* says a
user can delete their own Copilot activity history from the My Account portal, which is all of it and not one chat. The
path reads what is there, and four gaps follow, which the blurb names.

**Read from the study guide**, skills measured as of October 20, 2026, last updated November 16, 2026, fetched in the
hundred-and-ninety-fourth wave and again in this one, word for word the same. Its change log marks the audience profile
as a major change, lowers the share of the first three skill areas, marks major changes to all four groups of the second
and third, removes the group on creating and managing Copilot agents, and adds the fourth area, prebuilt agents and
Copilot Cowork, as new.

**Each claim in the blurb was checked against its step**, 46 on 17 steps, three of them the fourth gap's claims about
where the site has Cowork: the spending policy in *Microsoft 365 Copilot Settings*, the DLP location in *Sensitivity
Labels &amp; DLP* and the audit record in *Copilot Grounding*. None failed. Twelve of the steps are in `ai` and five in
`m365`. Four candidates were left off: *Agents in Microsoft 365* and *Administering Agents*, the registry and an admin's
controls, which no AB-730 bullet names; *Running Copilot*, whose one sentence for a Cowork user is the cost command; and
*Multimodal Models*, which reads images rather than making them.

**The queue.** AB-730's first gap: Copilot's chats and what it remembers, that is, choosing a model, how Copilot uses
memory and instructions, finding, renaming and deleting a chat, filtering chats by agent, and organizing and sharing
information in Notebooks, read on Microsoft Learn first. This file is 5,255 lines after this record.

## 207. What shipped — the two-hundred-and-second wave, Copilot's chats and what it remembers

Recorded below as *Session — the two-hundred-and-second wave, and a second reading that came late*. §206's queue:
AB-730's first gap, as a new `m365` topic placed after *Copilot or an Agent — Researcher, Analyst, Custom Agents &amp;
the Prompts People Save, Share, Schedule and Delete* and before *Agents in Microsoft 365 — The Agent Registry, Entra
Agent ID &amp; Who Answers for an Agent*: *Copilot Memory &amp; Chat History — Response Modes, Custom Instructions,
Saved Memories, Notebooks &amp; Workspaces*, under the *M365 • Copilot* badge, which it is the seventh topic to carry.
Its eight cards follow the gap's seven bullets in the guide, an effective prompt's model selection, how Copilot uses
memory and instructions, finding, deleting and renaming a chat, organizing and sharing information by using Notebooks,
and filtering chats by agents: a concept card on the four things Copilot Chat brings to a reply besides the prompt; one
on custom instructions; one on saved memories, forgetting and the temporary chat; one on the admin's side of memory; one
on response modes beside Researcher's own model menu; a reference card on the conversation list and on clearing all of
Copilot's activity; one on notebooks; and a decision card on sharing a notebook and its rename to Copilot Workspaces.
Writing the prompt itself stays with *Prompt Engineering*, where prompts and responses are stored and kept with *Copilot
Grounding*, whether Anthropic's models are reachable at all with *Microsoft 365 Copilot Settings*, Researcher itself
with *Copilot or an Agent*, and what a share can open to the wrong people with *Oversharing in SharePoint*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Custom instructions, saved memories, chat history and work insights in a table, with where each comes from, its switch under Personalization, whose path is in a dated span, and how to remove it; saving memories on by default, and the Saved memories switch taking chat history and work insights with it; memory in Copilot in Word, Excel, PowerPoint, Outlook and Teams, in Edge, in Copilot Workspaces and in the Learning Agent, but not in Cowork, Code or Autopilot; asking *What do you know about me*; work insights making drafted mail sound like its sender | *Using AI Well* |
| Custom instructions | An effective prompt's goal, context, source and expectations, and the part of them that never changes moved into a standing brief; Edit instructions and Save instructions on the Custom instructions tile; the switch, and an admin's control, stopping Copilot applying them without deleting them; what goes in the instructions and what stays in the prompt, in a table; a notebook's own instructions, in the Copilot app and in OneNote, seen by everyone it is shared with | *Prompt Engineering* |
| Saved memories | *Remember that* in the chat and the Memory updated notice; Manage saved memories, Delete and Delete all memories; memories kept until deleted, through a deleted chat and a switch turned off; chat history's inferences deleted 30 days after its switch goes off and restored if it comes back on within them, and a detail's traces gone within seven days of the last chat that held it; six actions and what each does, in a table; the temporary chat, which reads and saves nothing personal and stays out of history but not out of the organization's retention or Purview; the two steps that make Copilot forget | *Retention, Litigation Hold &amp; Archiving* |
| The admin's side | Memory in preview, in a dated span, with or without a Microsoft Copilot license; the Enhanced personalization control, on by default and turned off for the tenant or a group of users through Microsoft Graph, leaving users' switches off and locked; memory, custom instructions included, in a hidden folder of the user's mailbox under the mailbox's protections; six questions in a table, eDiscovery finding saved memories and inferences as IPM.Contact items in the CopilotMemory folder but not yet custom instructions, Purview retention and labels not reaching memory, an admin deleting through Graph Explorer with Purview, no audit log entries, no control over what goes in, and temporary chats discoverable; a data subject request answered by eDiscovery, beside a three-month retention rule that leaves memories in place | *eDiscovery, Content Search &amp; the Audit Log* |
| Response modes | Auto's real-time router, Quick response's high-throughput model and Think deeper's reasoning model that plans and checks its work, in a table; none of them leaving Chat or replacing a check of the answer; the Work IQ switch beside them, and what still reaches Chat with it off; Researcher's own menu, Auto with Critique once Anthropic's models are allowed, Model Council's two reports and their summary, GPT alone and Claude alone, with the license, the admin's allowance and the Frontier program each needs, the last in a dated span | *Microsoft 365 Copilot Settings* |
| Chat history | The conversation list in the left pane, search, filters, a filter by agent, and clearing the filters when a chat doesn't show; ... More's Rename, Move to notebook and Delete; a combined history with Cowork tasks rolling out, in a dated span; five tasks in a table, one of them in the guide's words, *Filter chats by agent*; clearing all Copilot activity from My Account, its path in a dated span, a deletion request that takes time, clears eleven apps at once and leaves saved files alone; naming a chat once it matters and starting a new one for a new subject | *Copilot or an Agent* |
| Notebooks | A notebook's references, files, pages, meeting notes, chats and links, as the only ground for its answers; creating one in the Copilot app, opening it in OneNote, and the license and service plan it needs; up to 300 files, in a dated span, and up to 300 of a SharePoint folder's that best fit the prompt; the formats it takes, an audio overview in eight languages, no charts or images, and a delete that is final for now, in a dated span; five tasks in a table; finding notebooks in the app and in OneNote | *Copilot Grounding* |
| Sharing and Workspaces | Share and Invite, and the count beside the people icon; recipients invited to every linked file as far as the sharer may share it, a OneNote section needing its whole notebook shared, and a recipient's plan deciding which sources reach their Copilot; the rename to Copilot Workspaces, in phases from late October 2026, in a dated span, with content, sharing and links kept; a workspace for a team beside a project for one person; checking a notebook's references before sharing it | *Oversharing in SharePoint* |

**Twenty-nine pages read, nineteen cited.** AB-730's study guide was read again from the copy the last wave fetched, for
the gap's seven bullets. Learn's search, four queries, found admin and Copilot Studio pages rather than a user's; web
searches found Microsoft Support's articles, and AB-730's course page, *Transform business workflows with generative
AI*, with Learn's catalog, found three of the course's modules, on Copilot Chat and on prompting it. Twenty-nine pages
were fetched before the census queries were written: thirteen Support articles, on memory, custom instructions, chat
history, deleting activity history, Researcher's model choice, agents in the Copilot app and Notebooks; three Learn
product pages, on managing personalization and memory, the enhanced personalization control and what Microsoft Copilot
is; eleven units of the three modules; the course page; and the prompting module's index. Nineteen are cited by the new
topic, twelve Support articles, three product pages and four training units; ten were read and left uncited, *Get
started with agents in the Microsoft Copilot app*, the units *Understand Microsoft Copilot Chat*, *Access Microsoft
Copilot Chat*, *Keep your data safe while using Copilot Chat*, *Use Copilot Chat for Common Tasks*, *Create and
Collaborate with Copilot Pages*, *Review prompting best practices* and *Discover, share, and save prompts with Prompt
Lab*, the course page and the module's index. 34 anchors cite the nineteen, each by its ms.date: *Manage Copilot
personalization and memory* five times; *Personalize what Microsoft Copilot remembers* four times; *How Microsoft
Copilot Chat history works* and the training unit *Personalize Copilot with memory and custom instructions* three times
each; *Manage memory in Microsoft Copilot*, *Customize how Microsoft Copilot responds to you*, *Get started with
Microsoft Copilot Notebooks* and the unit *Navigate Microsoft Copilot Chat* twice each; and the other eleven once. The
oldest anchor date is the Graph page's on the enhanced personalization control, April 3, 2025, and the newest that of
*What is Microsoft Copilot?*, December 10, 2026, the day it was read. Eight dated spans: the path to Personalization;
memory in preview; the Frontier program Researcher's new features need; the combined history rolling out; the path to
Copilot activity history in My Account; a notebook's permanent delete; its 300 files; and the rename's phases from late
October 2026.

**Where the pages differ.** Four times, and never on what a control does. On saving memories, *Personalize what
Microsoft Copilot remembers*, updated November 18, says Copilot saves key information automatically while saved memories
are on, *Manage memory in Microsoft Copilot*, updated September 11, says it asks whether to save what seems important,
and the training unit says it may prompt; the concept card says Copilot keeps details it judges worth remembering,
sometimes asking first. On chat history's 30 days, *How Microsoft Copilot Chat history works* says the inferences are
deleted 30 days after the switch goes off and, in the same steps, that turning it back on within 30 days after the
deletion brings them back, and *Manage Copilot personalization and memory* gives the first; the card reads the two as
one window, deleted after 30 days and restored if the switch comes back on within them. On the license, *Manage Copilot
personalization and memory* and the Researcher page say a Microsoft Copilot license, where the training units, revised
October 13 and December 3, say a Microsoft 365 Copilot license; the topic uses the product pages' name. And on the
rename, *Copilot Notebooks Is Now Copilot Workspaces*, updated October 30, says notebooks become workspaces in phases
from late October, and the training units revised November 12 already list Workspaces in the navigation pane, but
*Provide custom instructions for your Microsoft Copilot Notebook* and *Find all your Microsoft Copilot Notebooks*,
updated November 3 and 5, say Notebooks throughout and never Workspaces, and *How Microsoft Copilot Chat history works*,
from before the rename, still sends a chat to Copilot Notebooks. The topic gives a notebook's steps under the names
those pages use and says the rename is rolling out, in a dated span.

**What a second reading of the sources caught.** It came after the splice, not before it. While this record was written,
nothing in the wave's notes showed the draft read sentence by sentence beside its sources once the screens had passed
it, so the spliced topic was read that way instead, every sentence beside the page it cites, and two things changed. Six
anchors dated two Learn pages by the *Last updated on* line at their foot, November 3 and September 15, 2026, where the
anchors of earlier waves give a page's ms.date; they now give September 2, 2026 and April 3, 2025. And the notebook card
said that from a SharePoint folder or site Copilot takes *the* 300 files the user can open that best fit the prompt,
where *How Microsoft Copilot Notebooks works* says it selects up to 300; it now says up to 300 of them. A census after
the rebuild matched the one before it line for line. Two readings were kept as they were: that a notebook's instructions
shape that notebook's answers only, which the page implies by setting them inside the notebook without saying it, and
that Chat reads the whole conversation as context for the next prompt, where the training unit says the preceding
conversation.

**What the screens found.** The census row tells it query by query. The hazard scan's list on the final draft is the
words a topic on Copilot's chats can't do without, *work* and *works* in work insights, Work IQ and Workspaces,
*updated* in the Memory updated notice, and *Graph*, and none moved a census query past 60; the draft gained *renamed*,
so that *copilot notebooks renamed workspaces* has every word, and the scan now finds only *vs* missing, a word the
search drops. The word screen first listed eight older queries with every word in the draft, and three were reworded
around: two at exactly 60 cards, one through *long* and then its plural inside *belongs* and *alongside*, the other
through *policy*, and a recorded zero through *says* and *gone*. On the final draft it listed five, three recorded as
wide and two at 56 and 58 cards, which the census after put at 57 and 59. The first draft screen cost *delete copilot
activity history* its card, through the dialog's name, and widened *revoke encrypted email* from 3 cards to 8 through
*email*, which this topic now spells *mail*. On the final draft it answered all 40, found the topic as one card more for
76 older queries and narrowed two, each keeping its card; it lost, widened, crossed and traded none.

**What the census after the build found.** It agreed with the screen, 2,311 of 2,333 and 0 unexplained, and moved 118
counts: the 40, 76 older queries by exactly one and the two the screen narrowed, *work iq* to the grounding topic and
this one, and *can windows home join a domain* to its one card, because with *Home* counted once more the search no
longer drops *windows*. Read for first cards, the census found the topic leading 8 of the 40, 7 of them alone, and
answering the rest among other cards, at most 19, for *filter chats by agent*, with a card on botnets first. That query
is the guide's own bullet, *Filter chats by agents*, and the chat-history table already said the thing, as *Filter the
conversation history by agent*. The cell now says *Filter chats by agent*, and a census after the rebuild took the query
from 19 cards to the topic alone and moved no other line, so 9 of the 40 now lead with the topic. The topic, its links
and its path step cost the page 41,729 bytes, so the 0.19 MiB left holds about five topics like it, and the page
budget's estimate fell from ~34 to ~28.

**Two registries.** `data/acronyms.json` gives GPT its meaning on the `m365` page, *Generative Pre-trained Transformer*:
no `m365` topic had used it, the linter fails on an ambiguous acronym with no decision for a page it renders in, and the
first build expanded it on the page as the *GUID Partition Table*. And `data/renames.json` records *Copilot Notebooks*
renamed *Copilot Workspaces* since October 2026, so `check_renames.py` asks any later mention of the old name to say it
is the old one; the topic's own does. One sentence elsewhere is left for a later wave: *Microsoft 365 Copilot Settings*
says Pages and Notebooks are Cloud Policy settings, which may want the new name once the policy's own page uses it.

**Links and the path.** Eight links both ways: *Copilot or an Agent*, for Researcher, Analyst and the agents a chat can
be filtered by; *Microsoft 365 Copilot Settings*, for the controls beside personalization and the AI providers setting;
*Copilot Grounding*, for where prompts and responses are stored and what Copilot can read; *Prompt Engineering*, for
writing the prompt the instructions leave to it; *Using AI Well*, for checking what comes back; *Oversharing in
SharePoint*, for what a shared notebook can open; *eDiscovery, Content Search &amp; the Audit Log*, for the search that
finds memory; and *Retention, Litigation Hold &amp; Archiving*, for the retention that keeps temporary chats and doesn't
reach memory. The AB-730 path grows from 17 steps to 18, the topic after *Using AI Well*. Its blurb says the first gap
is filled, as a topic, and names its subjects; the other three gaps stand as named.

**The queue.** AB-730's second gap: drafting and analyzing business content, that is, generating images, visuals and
charts, generating or analyzing content across Word, Excel and PowerPoint, and deriving insights from the business
context that Work IQ and connectors supply, read on Microsoft Learn and Microsoft Support first. The second reading goes
back where the procedure puts it, after the screens and before the splice. This file is 5,424 lines after this record.

## 208. What shipped — the two-hundred-and-third wave, drafting and analyzing business content

Recorded below as *Session — the two-hundred-and-third wave, and a second reading in its place*. §207's queue: AB-730's
second gap, as a new `m365` topic placed after *Copilot Memory &amp; Chat History — Response Modes, Custom Instructions,
Saved Memories, Notebooks &amp; Workspaces* and before *Agents in Microsoft 365 — The Agent Registry, Entra Agent ID
&amp; Who Answers for an Agent*: *Drafting &amp; Analyzing Business Content With Copilot — Work IQ, Connectors, Word,
Excel, PowerPoint, Outlook, Images, Charts &amp; Checking the Result*, under the *M365 • Copilot* badge, which it is the
eighth topic to carry. Its eight cards follow the gap's six bullets in the guide, connecting to sources beyond Microsoft
365 Copilot by using connectors, generating or analyzing content from business context, Work IQ and connectors included,
generating images, visuals and charts, working across Word, Excel and PowerPoint, deriving insights across Work IQ, and
interpreting and validating that AI-generated content meets business goals: a concept card on Work IQ; a reference card
on the / menu; one on federated connectors and the approval a write needs; one on starting in Chat or in the app; one on
how much each app may change; one on images; one on charts; and a checklist card on checking the result before it is
shared. Writing the prompt itself stays with *Prompt Engineering*, what Copilot can read with *Copilot Grounding*, the
admin's controls and synced connectors with *Microsoft 365 Copilot Settings*, Researcher and Analyst with *Copilot or an
Agent*, and why a model states things that aren't so with *Hallucination*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Work IQ as the layer that turns a user's Microsoft 365 and business-app information into context, and Learn's wider reading of it, Dynamics 365, Power Platform and connectors included, always within the user's permissions; the Work IQ button that replaced the Work and Web tabs, on by default for the add-on license, in a dated span; what Copilot answers from with it on and off, and what / offers, in a table; insights drawn across mail, files, chats, meetings and connected apps, for *What should I do next?*, and the training's warning that two things appearing together don't show that one caused the other | *Copilot Grounding* |
| References | A prompt that names no source leaving Copilot to choose; the / menu's tabs, how people, meetings, emails and files are ranked or matched, a SharePoint site's ten files or pages and a list's 20,000 items, in a dated span, and connectors under All and Other; five ways to bring a source in, in a table; Change data sources, which switches sources off; the file types with the license, and a local path that isn't supported; with Work IQ off, Support's *files only* against the newer training's *web sources only*, in an amber verdict | *Prompt Engineering* |
| Connectors | A Copilot connector making approved information from a business system available; a federated connector's last step, Settings ▸ Sources ▸ Connect and the user's own sign-in, with each answer fetched live through the Model Context Protocol; the experiences that can use one, Researcher read-only, in a dated span; the four answers to a write, Allow once, Allow for conversation, Always allow and Cancel, in a table, applied per tool, and the Needs approval default a changed tool returns to; a connection that grants nothing, the Word page that says Copilot in Word connects to no external tools beside the connector page that lists it, and synced connectors that index into Microsoft Graph instead | *Microsoft 365 Copilot Settings* |
| Where to start | Chat in the Copilot app for an idea still taking shape, with Office in Copilot opening the file beside the chat and storing it in OneDrive; the app itself for a file already open; the training's prompt that asks for a file and gives its audience, sources, structure and limits; Support's older page on the Word, Excel and PowerPoint agents, for licensed users only, in a dated span, and Anthropic's models; the three labels under a user's name, in a table; Outlook for every subscriber; Chat for steering each step beside Cowork for a whole job | *Copilot Memory &amp; Chat History* |
| Modes | Copilot in Word opening with editing on, Chat only for understanding a document, and a preview to approve in a shared one; Excel's Allow editing, Plan and Chat only, edit mode by default; PowerPoint's Allow editing and Chat only and an outline before the slides; the four apps in a table, Outlook's Draft with Copilot and Coaching by Copilot among them; the modes on a phone or tablet, in a dated span; the Idea Coach agent; Create presentation from file's 24 MB and five referenced files, in a dated span; Keep it, a draft's sensitivity, HTML before plain text, and coaching that doesn't verify facts | *Microsoft Office (Excel/Word)* |
| Images | Stock, brand or generated, decided by the request's wording; the licensed stock library, an Organization Asset Library, Templafy or a Brand Kit with the license, and Image Creator and DALL-E 3 or *advanced AI models*; a descriptive prompt, and an uploaded reference image analyzed in full with the rights and consent it needs; three requests in a table; stock images kept inside Microsoft 365 files, content credentials on the C2PA standard, the Copilot app's Create section and its sizes, in a dated span, and Visualize this slide; the image FAQ's *Copilot Pro only* against three later pages, in an amber verdict, and a figure that belongs in a chart, not an image | *Using AI Well* |
| Charts | Charts, PivotTables, summaries, trends and outliers from named columns; a chart from a description; formula columns, XLOOKUP and an inherited formula explained; themes and sentiment in a new column, and the superscript that shows the source data; Change data sources, Web cited and Work approved once per chat; five questions and what to ask Excel for, in a table; the training's checks on values, labels, scale, color, formulas, a change from zero and sentiment labels; Copilot in Excel for changing a workbook beside Analyst for investigating a question, and where they overlap | *Copilot or an Agent* |
| The Check | Citations as places to verify; the hover's options, the Sources button and its pane's Open in; PowerPoint's Summarize this presentation, Explain, Review this presentation and Prepare for Questions; a stale source and the prompt that asks for the publish date; the training's checks for a report or presentation, an analysis and a research finding, in a table; reading the passage around a claim, figures checked again after every rewrite and recalculated in Excel; an observation that isn't an explanation, and the file shared with its reviewers' access rather than a copy of the reply | *Hallucination* |

**Forty-one pages read, twenty-seven cited.** AB-730's study guide was read again from the copy fetched on December 9,
for the gap's six bullets. Learn's catalog and search found three training modules for the gap, *Draft and refine
business content using Microsoft Copilot*, *Analyze and visualize data using Microsoft Copilot* and *Build effective
presentations with AI*, and the links inside the pages already read found the rest. Forty-one pages were fetched before
the census queries were written: twenty-three Microsoft Support articles, on what Copilot uses to answer, references,
file formats, sources, Copilot in Word, Excel and PowerPoint, Outlook's drafting and coaching, images, licenses,
Researcher and Analyst; four Learn pages, on federated connectors, Work IQ, its API and Microsoft IQ; and fourteen pages
of the three modules, their units, introductions, exercises, summaries and one index. Twenty-seven are cited by the new
topic, nineteen Support articles, two Learn pages and six training units; fourteen were read and left uncited, the
Support pages on Researcher, on Analyst, on chatting about a Word document and on editing with Copilot in Office, which
is a consumer page, the Learn pages on Microsoft IQ and the Work IQ API, and eight training pages, the introductions,
exercises and summaries, the unit on speaker notes and the PowerPoint module's index. 54 anchors cite the twenty-seven,
each by its ms.date: the training unit *Draft your content using Microsoft Copilot* eight times; *What information does
Copilot use to answer my prompt?*, *Refer to specific files and more in Microsoft Copilot*, *Federated connectors
overview*, *Edit with Copilot in PowerPoint* and the units *Analyze data workflows in Excel with Copilot*, *Generate
insights using the Analyst Agent* and *Turn ideas into presentations with Copilot in PowerPoint* three times each; six
pages twice; and thirteen once. The oldest anchor date is that of *Get started with Word, Excel, and PowerPoint Agents
in Microsoft Copilot*, November 17, 2025, and the newest that of the data module's two units, December 4, 2026. Seven
dated spans: the Work IQ button's license and default; a SharePoint site's ten files and a list's 20,000 items; the
experiences a federated connector reaches; the Word, Excel and PowerPoint agents for licensed users only; Excel's modes
on a phone or tablet; Create presentation from file's 24 MB and five referenced files; and the Copilot app's image
sizes.

**Where the pages differ.** Seven times, and three of them on what a user can do. With Work IQ off, *Refer to specific
files and more in Microsoft Copilot*, updated July 8, says only files can be referenced, and the training unit *Draft
your content using Microsoft Copilot*, revised December 3, says the references menu is limited to web sources; the
references card gives both and the training's order, Work IQ on before typing /, under which the question doesn't arise.
*Welcome to Copilot in Word*, updated July 6, says Copilot in Word doesn't connect to external tools, and *Federated
connectors overview*, December 3, lists Copilot in Word among the experiences a federated connector supports; the
connectors card gives both with their dates. And *Copilot in PowerPoint image suggestions FAQ*, reviewed June 23, says
generated images are for Copilot Pro users only, not yet commercial users, while *How Copilot Chat works in Microsoft
365 apps* from April lists a prompt to generate an image for work accounts, *Edit with Copilot in PowerPoint* from
October describes image generation, and the December training tells a work user to ask for one; the images card sets
them side by side in an amber verdict and decides nothing. Four more are on names and places. The two July Support pages
put the Work IQ button at the top left and the top right of the chat page, so the topic gives no position. Support's
page from November 2025 makes files from Chat with the Word, Excel and PowerPoint agents, and the December training
calls the same thing Office in Copilot; the topic uses the training's name and gives the older one as the older page's.
The May and June image pages name DALL-E 3 and the October page *advanced AI models*; the topic gives both. And the
site's existing Analyst card, from another module, says Analyst does best when data spans several files, where this
module's unit says it works on one file or several; the two don't conflict, and the charts card uses the second.

**What a second reading of the sources caught.** It came where the procedure puts it this time, after the screens and
before the splice, every sentence beside the page its anchor cites, card by card. Every card changed. Most changes took
a sentence back to its page's own words where the draft had said a little more or less: Work IQ over *Microsoft 365 and
business apps*, reasoning across data *rather than over isolated pieces of content*, emails matched on *subject, sender,
keywords, attachments or recipients*, a connector that *makes approved information available*, write tools at *Needs
approval* by default, a face's features that *may* be analyzed, stock images sold inside a file *for commercial
customers*, a brand kit applied *where one is set up*. One claim came out, that PowerPoint's pane opens with editing on,
which its page doesn't plainly say. Anchors went in where a sentence had none, for the table of who can reference what,
for synced connectors and for Excel's Apply, and the charts card gained its verdict, a workbook changed by Copilot in
Excel beside a question investigated by Analyst, with the overlap the training allows. No census query could have found
any of it, and none of it cost a rebuild.

**What the screens found.** The census row tells it query by query. The hazard scan's list on the final draft is the
words a topic on Copilot's business content can't do without: *work* and *works* in Work IQ and work content, *first*,
*time*, *Graph*, and *updated*; none moved a census query past 60, and the scan finds no query word missing. The word
screen listed *port already in use* at exactly 60, through *ports* inside *supports* and *Support's*, and *do while
loop* at 59, and *already* and *while* came out; on the final draft it listed five, three recorded as wide. The draft
screen answered all 42 and widened two older queries: *fabric mirroring*, through *Fabricate* in a cross-reference's
title, now a See also link the search doesn't read, and *revoke encrypted email*, through *email*, which stays, because
the topic's own *reference an email in copilot* needs it. Three earlier waves wrote around that word. With this topic
counted, *email* is at least four times as common as the query's rarest word, so the search drops it, and the query
keeps its card among 8.

**What the census after the build found.** It agreed with the screen but for *fabric mirroring*, which the See also
link kept at 5 cards: 2,353 of 2,375 and 0 unexplained, and 155 counts moved, the 42, 109 older queries by exactly
one, three narrowed with their cards kept, and *revoke encrypted email* widened. Read for first cards, it found the topic leading 5 of the 42, each alone, and answering the rest among other
cards, at most 57, for *allow once or always allow*. Two asked in Support's words: *work iq button* and *turn off work
iq* found the topic among six cards with a Foundry card first, and the topic now says *the Work IQ button* and *turn off
Work IQ*, as the Support pages do. A census after the rebuild took both to the topic alone and moved no other line, so 7
of the 42 lead with it. The connectors card now holds *Allow once or Always allow* as a phrase too, the source's two
ends of the choice, but that query stays at 57: a lone phrase hit whose slug carries none of the query's words widens by
design. The topic, its links and its path step cost the page 57,145 bytes, so the 0.14 MiB left holds about two and a
half topics like it, and the page budget's estimate fell from ~28 to ~20.

**Two near misses at the linter.** A cross-reference to *Microsoft 365 Copilot Settings* had been copied from the built
page with an acronym's expansion inside the title, *the AI (Artificial Intelligence) Providers*, and the linter failed
it as naming no topic; it now quotes the title. And the acronym pass expanded *TXT* in a list of file types as *Text
Record*, the DNS sense, the only one `data/acronyms.json` gives it; the list now says *text files*, the Support page's
own words, and no registry changed. `check_renames.py` found no unexplained use of a renamed product.

**Links and the path.** Eight links both ways: *Copilot Memory &amp; Chat History*, for the chat these drafts happen in;
*Copilot Grounding*, for what Copilot can read; *Microsoft 365 Copilot Settings*, for the admin's side of sources and
connectors; *Copilot or an Agent*, for Researcher and Analyst; *Hallucination*, which the check card's verdict named
inline until the draft screen; *Using AI Well* and *Prompt Engineering*, for the prompt and the review; and *Microsoft
Office (Excel/Word)*, for the apps themselves. The AB-730 path grows from 18 steps to 19, the topic after *Microsoft 365
Copilot Settings*. Its blurb says the second gap is filled, as a topic, and names its subjects; the other two gaps stand
as named.

**The queue.** AB-730's third gap: Copilot in meetings, that is, preparing for a meeting, the Facilitator agent,
real-time catchup, Intelligent recap and collaborating in Copilot Pages, read in the module *Manage meetings and
collaboration using Microsoft Copilot* and on Microsoft Learn and Microsoft Support first, with the second reading
before the splice again. One constraint comes with it: at this wave's size the page budget holds the two remaining gaps
and little more. `tools/page_budget.py` already prices the next stop, 16.0 MB, and says raising it is a decision rather
than a re-derivation; the move to 12.0 MB was the owner's, and this one is too. This file is 5,593 lines after this
record.

## 209. What shipped — the two-hundred-and-fourth wave, Copilot in meetings

Recorded below as *Session — the two-hundred-and-fourth wave, and a source that sat in another topic*. §208's queue:
AB-730's third gap, as a new `m365` topic placed after *Drafting &amp; Analyzing Business Content With Copilot — Work
IQ, Connectors, Word, Excel, PowerPoint, Outlook, Images, Charts &amp; Checking the Result* and before *Agents in
Microsoft 365 — The Agent Registry, Entra Agent ID &amp; Who Answers for an Agent*: *Copilot in Meetings — Preparing,
the Facilitator Agent, Catching Up, Intelligent Recap &amp; Copilot Pages*, under the *M365 • Copilot* badge, which it
is the ninth topic to carry. Its nine cards follow the gap's five bullets in the guide, preparing for a meeting, using
the Facilitator agent, using real-time catchup, using Intelligent recap, and collaborating on business content by using
Copilot Pages: a concept card on who sees Copilot in a meeting and who sees Facilitator; one on preparing; two on
Facilitator, its agenda and what it leaves; one on catching up; three on the recap, intelligent recap itself, the
follow-up email drafted from it and a recap without a transcript; and one on Copilot Pages. The meeting policies stay
with *Teams Policies*, Teams Premium and the meetings and events themselves with *Teams Meetings &amp; Events*,
workspaces with *Copilot Memory &amp; Chat History*, how long what a meeting leaves is kept with *Retention, Litigation
Hold &amp; Archiving*, and the labels that stop an export with *Sensitivity Labels &amp; DLP*.

| Card | What it says | Read on |
|---|---|---|
| Concept | Copilot in a meeting as a private chat that summarizes the discussion, answers about it and suggests action items for one person, and Facilitator as the agent that takes notes everyone can edit, keeps the agenda and the clock, and answers @mentions where the whole meeting sees them; who sees each, who starts it, where it works and what it leaves, in a table; the one meeting option, Allow Copilot and Facilitator, and its three values; neither working in a meeting another organization hosts; and the verdict, ask Copilot what you wouldn't ask aloud and tell Facilitator what the room should know | *Teams Policies* |
| Preparing | *Prepare for this meeting* in the Outlook event, a summary built from what each attendee can open and so different for each, resting on a Meeting Insights setting an administrator configures; four places to prepare, in a table; the training's Outlook chat that summarizes one thread, drafts a 15-minute agenda and schedules the meeting; what Copilot Chat in Outlook does without the add-on license; an agenda added in Teams as meeting notes in the organizer's OneDrive; and a drafted agenda that is not an invitation | *Copilot Grounding* |
| Facilitator | Adding it while scheduling and turning it on in the meeting; notes from what the transcript has captured; the agenda read from the description or the meeting notes, or given in the chat, and run on a timer with checkmarks; four reasons it shows no agenda, in a table, the organizer's own copy and an encrypting label among them; its own timers, overruns and absent people; Take notes with Facilitator on a phone for a meeting in a room; warnings of verbal phishing, in a dated span | *Microsoft 365 Copilot Settings* |
| Facilitator's output | Notes in a Loop page any participant can edit, under Notes and then Recap ▸ Notes; follow-up tasks synced to Planner, or sent there straight from the chat; a requested Word document in the requester's OneDrive; the Loop files it stopped generating, in a dated span; where each output ends up, in a table; asking it after the meeting, which needs a transcript; and notes as a draft the meeting corrects while the people who own the actions are still there | *Retention, Litigation Hold &amp; Archiving* |
| Catching up | The offer to catch up made to anyone more than five minutes late, *What did I miss?*, Open in Word past 1,300 characters and Open in Excel for a table, and the label or setting that stops both; the training's prompts that keep decisions apart from proposals and missing owners visible; what Copilot reads before, during, after and between meetings, in a table; a recurring meeting's history; a chat, a channel thread and a shared file summarized; and Off, which stops Copilot in the meeting but not in its chat | *Sensitivity Labels &amp; DLP* |
| Intelligent recap | Recap, and the AI on top of it with Teams Premium or the Copilot license, for invited people inside the organization; six features and what each needs, in a table, name mentions seen only by their owner and audio recap kept 60 days; the Meet app, since renamed Events; Delete recap content, which takes everything at once; meeting memory, in a dated span; and a transcript deleted alone, which doesn't make a meeting unanswerable | *Teams Meetings &amp; Events* |
| Follow-up | The training's order, the AI summary to orient and the transcript as the evidence; three prompts, decisions, then actions with their recorded owners, then the email; picking the meeting with / in the Copilot app; three checks before sending, in a table; Share to email and when it isn't offered; and a draft read once more after the sources were checked | *Drafting &amp; Analyzing Business Content* |
| Without a transcript | The conditions on Learn's admin page; the organizer's toggle ahead of the meeting and Meeting AI in it; a recap with and without a transcript, in a table; a read-only Word file in the organizer's OneDrive under Purview eDiscovery and legal hold; a participant who starts a transcript anyway, and the meeting policy that forbids it; and, in an amber verdict, temporary data deleted after the meeting or within 24 hours, and a summary that still names who said what | *Retention, Litigation Hold &amp; Archiving* |
| Copilot Pages | Edit in Pages, the pencil, Draft page or code and *Create a page*; Copilot working on the page beside the user, and Support's warning that an update can remove earlier content; three ways to share and what each gives, in a table; no Copilot license needed, a .page file in the user's own SharePoint Embedded container, and a Copilot page vs a Loop page; the training's last checks before Copy link; and the page shared for the result, the workspace only with people who need the sources | *Copilot Memory &amp; Chat History* |

**Twenty-four pages read, eighteen cited.** AB-730's study guide was read again from the copy fetched on December 9, for
the gap's five bullets. Learn's catalog gave the gap's module, *Manage meetings and collaboration using Microsoft
Copilot*, and a second module, *Make your meetings more productive with AI*, gave two more units. Twenty-two pages were
fetched before the census queries were written: thirteen Microsoft Support articles, on Facilitator, catching up, recap,
intelligent recap without transcription, Copilot without transcribing or recording, meeting notes, live transcripts,
Copilot in Outlook, and five on Copilot Pages; two Learn admin pages, on AI in Teams and on intelligent recap without
saved transcripts; and seven training units, five of the first module and two of the second. Two more Learn pages were
fetched after the splice, for one sentence: *Meetings and events feature and capacity comparison*, which doesn't say it,
and *Plan for Teams events*, which does. Eighteen are cited by the new topic, twelve Support articles, two Learn pages
and four training units; six were read and left uncited, Support's page on live transcripts, Learn's overview of AI in
Teams and its comparison of meetings and events, and the first module's introduction, exercise and summary. 36 anchors
cite the eighteen, each by its ms.date: the unit *Streamline meeting preparation and follow-ups with Copilot* seven
times; *Facilitator in Microsoft Teams meetings* six; *Catch up on meetings with Microsoft Copilot in Teams*, *Recap in
Microsoft Teams* and the unit *Prepare and Collaborate with Copilot in Teams* three times each; *Use Copilot without
transcribing or recording a Teams meeting or call* twice; and twelve once. The oldest anchor date is that of *Catch up
on meetings with Microsoft Copilot in Teams*, December 23, 2025, and the newest that of the Facilitator page and of
Learn's page on recaps without saved transcripts, December 2, 2026. Three dated spans: warnings of verbal phishing, in
public preview; the Loop files Facilitator stopped generating on July 31, 2026; and meeting memory, in preview and only
for organizations in the Teams TAP program.

**Where the pages differ.** Three times, and twice on what a meeting leaves behind. On a recap without a transcript,
Support's *Intelligent Recap in Teams without Transcription*, updated October 22, says the live data is deleted
automatically after the meeting ends, and Learn's *Intelligent recap in Teams meetings without saving transcripts*,
December 2, says the temporary transcript is purged within 24 hours; the card gives both in an amber verdict and plans
on the longer. The training unit *Run Structured Meetings and Drive Outcomes with Copilot*, August 20, says that with
Only during the meeting the session data is discarded once the meeting ends; that holds for the transcript, while the
same Learn page keeps an AI summary as a read-only Word file under Purview eDiscovery and legal hold when intelligent
recap is on, so the card's table says what each kind of recap keeps rather than repeating *discarded*. And the same unit
sends a user to the Audio recaps tab of the Meet app, which Learn's *Plan for Teams events*, July 10, calls the Events
app, formerly the Meet app; the card names both.

**What a second reading of the sources caught.** It came where the procedure puts it, after the screens and before the
splice, every sentence beside the page its anchor cites, and six of the nine cards changed. Each change took a sentence
back to its page's own words where the draft had said a little more or less: a Meeting Insights setting *an
administrator must configure*; a timer that keeps time for each topic *when the agenda gives minutes*; an encrypting
label that stops Facilitator reading the agenda *there*; the Loop files Facilitator *stopped generating*, in a dated
span; a conversation that goes *once the transcript is no longer available*; *Delete recap content*, which removes *the
recording, the transcript, any memory and the rest of the recap*; and a shared component *whose edits reach the page as
they're made*. An anchor gained the FAQ's *pages stay available until you choose to delete them*. One sentence it
passed: the Meet app *since renamed Events* was true, and anchored, but in *Teams Meetings &amp; Events*, and this
topic's anchor for it cited a training unit that says only *Meet*. Writing this section found it. *Plan for Teams
events* was fetched again and read, and its anchor went in beside the sentence, for a rebuild and 311 bytes. An anchor
is a comment, so the census can't see it, and the plan check after the rebuild found the same six numbers.

**What the screens found.** The census row tells it query by query. The hazard scan's list on the final draft is the
words a topic on meetings can't do without: *first*, *time*, *belongs*, *updates*, *dates*, *works* and *work*, *join*
and *owner*; none moved a census query past 60, and the scan finds no query word missing, *prep*, *showing* and *vs*
having gone in where a card already said the thing. The word screen listed thirteen older queries on the first draft,
the recorded zero *the user says the file is gone* among them, and eight on the final, three recorded as wide. The draft
screen answered all 45 and moved three older queries the wrong way, *port already in use* and *what is our data
retention policy* from 60 cards to 61 and *direct guest join* from 1 to 9; three *already*, *a retention choice* and *a
licensed guest* came out, and the census after the build found all three where they were.

**What the census after the build found.** 2,398 of 2,420 and 0 unexplained, and 165 counts moved: the 45, 119 older
queries by exactly one, and *what does copilot remember about me* narrowed to the one card it wants. Read for first
cards, it found the topic leading 16 of the 45, 15 of them alone. Results come in page order, and `m365` comes after
every domain but `math`, `quotes` and `acronym`, so a query the topic shares leads with the other card: six recap
queries at two cards after a `career` card on how adults learn, the only other topic that says *recap*, in *Stop, recap,
do one exercise*; five Facilitator queries at five cards after an `ops` card on GameDays, and two at two after a
`career` card on facilitating retrospectives, the cards whose facilitators are people; and *edit in pages*, the widest,
at 39. *do while loop* stands at exactly 60, through six *while* and the Loop page, a product's name, and the next topic
that says both takes it past. The topic, its links and its path step cost the page 55,046 bytes, so the 92,203 bytes
left, 0.088 MiB, hold one topic like it and not two, and the page budget's estimate fell from ~20 to ~13.

**Links and the path.** Eight links both ways: *Teams Policies*, for the meeting policy behind every option the topic
names; *Teams Meetings &amp; Events*, for the meetings, events and Teams Premium themselves; *Drafting &amp; Analyzing
Business Content*, for Copilot in Outlook and checking a draft; *Copilot Memory &amp; Chat History*, for workspaces and
the chat a page comes from; *Copilot Grounding*, for what Copilot can read; *Microsoft 365 Copilot Settings*, for the
admin's side; *Retention, Litigation Hold &amp; Archiving*, for how long what a meeting leaves is kept; and *Sensitivity
Labels &amp; DLP*, for the labels that stop an export or Share to email. The AB-730 path grows from 19 steps to 20, the
topic after *Drafting &amp; Analyzing Business Content*. Its blurb says the third gap is filled, as a topic, and names
its subjects; the fourth stands as named.

**The queue.** AB-730's fourth and last gap: Copilot Cowork as its user sees it, how it carries out multi-step tasks,
its skills, the choice between prebuilt and custom skills, delegating work to it, reviewing its plan, progress and
results, and its known limitations, read in the module *Get more done with Copilot Cowork* and on Microsoft Learn and
Microsoft Support first, with the second reading before the splice again and every sentence's anchor in its own topic.
The page budget comes with it: the 92,203 bytes left hold one topic like this one and not two, so the fourth gap is
written to fit what is left. `tools/page_budget.py` prices the next stop, 16.0 MB, and says raising it is a decision
rather than a re-derivation; the move to 12.0 MB was the owner's, and this one is too. This file is 5,746 lines after
this record.

## 210. What shipped — the two-hundred-and-fifth wave, Copilot Cowork

Recorded below as *Session — the two-hundred-and-fifth wave, and a cross-reference that came out for one word*. §209's
queue: AB-730's fourth and last gap, as a new `m365` topic placed after *Copilot in Meetings — Preparing, the
Facilitator Agent, Catching Up, Intelligent Recap &amp; Copilot Pages* and before *Agents in Microsoft 365 — The Agent
Registry, Entra Agent ID &amp; Who Answers for an Agent*: *Copilot Cowork — Delegating Multi-Step Work, Skills,
Approvals, Reviewing Results, Scheduled Prompts &amp; Known Limitations*, under the *M365 • Copilot* badge, which it is
the tenth topic to carry. Its eleven cards follow the gap's seven bullets in the guide, how Cowork carries out
multi-step business tasks, how it uses skills, its security considerations and known limitations, choosing between
prebuilt and custom skills, delegating a piece of work, reviewing its plan, progress and results, and managing scheduled
tasks or prompts: a concept card on Chat, an agent and Cowork; one on how a task runs; one on writing the request; two
on skills, the built-in and plugin ones and the user's own; one on approvals; one on reviewing results; one on
automations; one on guardrails and known limitations; one on browser tasks; and one on credits and models, which the
guide doesn't name and the module's unit on consumption-based usage does. The admin's side stays where it was: who may
use Cowork with *Microsoft 365 Copilot Settings*, credits and spending policies with *Running Copilot*, the DLP location
with *Sensitivity Labels &amp; DLP*, and what Copilot can read with *Copilot Grounding*. The topic names model providers
and no model versions.

| Card | What it says | Read on |
|---|---|---|
| Concept | Cowork as the part of Microsoft Copilot that carries out work instead of describing it; Chat steered each turn, an agent built for one area or workflow, and Cowork given a goal of several tasks to run in the background, in a table; the FAQ's difference in time, seconds to minutes against minutes to hours; generally available for work accounts and in preview for personal ones, in a dated span, with a work account's three prerequisites; the toggle next to Chat, and the two web addresses Learn and Support give; and the verdict, a prompt that reads like a list of steps is a sign the work belongs in Cowork | *Copilot or an Agent* |
| How a task runs | What the conversation shows as Cowork works, and the background operations that show no steps; Work IQ under it; a queued message, a question with choices and *Needs your input*, Skip, Reconnecting, and Failed with Retry; soft and hard pause, Resume and Cancel, in a table; and the verdict, soft pause to look and cancel to change direction | *Agent Safety &amp; Sandboxing* |
| Writing the request | The training's three ways to delegate the same meeting prep and the request it recommends, quoted; the people, the timeframe, the audience and the files; a scope neither too broad nor a single action; 250,000 characters, three sources of attachments, and the / picker for earlier chats and tasks; custom instructions on the Plugins page, up to 20 KB; and the verdict, standing preferences in custom instructions and this task's specifics in the request | *Copilot Memory &amp; Chat History* |
| Skills | Skills loaded and announced as Cowork works, shown as chips and activated from the request without being invoked; eight built-in skills, in a table, the App skill needing the Frontier program; plugins from the Microsoft 365 App Store, admin-deployed ones that start turned off and can't be removed, a connector's one-time sign-in, and a removed plugin that lasts out the conversation in progress | *Drafting &amp; Analyzing Business Content* |
| Custom skills | A SKILL.md file in its own subfolder of /Documents/Cowork/skills/ in OneDrive, made three ways or imported, and shared with Publish; the limits, in a dated span, and no custom skills on mobile; the Skill Report's four dimensions of 25 points and its four bands, and separate gates, the trust and safety one independent of the score; three of the common issues it lists, all in the description; and the verdict, the prebuilt skill unless the task is a procedure of your own, a custom skill being instructions to the AI that Microsoft doesn't validate | *Prompt Injection* |
| Approvals | The dialog before a sensitive action, its previews, risk indicator and Show parameters; four choices, in a table, the one that skips similar prompts for the rest of the conversation scoped to a recipient, a domain or the action; the Permissions section, to review or revoke; edit access to an existing Office file, with its version history behind it; a OneNote edit that changes the notebook itself; and, in an amber verdict, the overview's opening, which has the user approve each action, against its own section on approvals, Use Cowork and the training, and its note for GCC, where every action is approved | *Agent Safety &amp; Sandboxing* |
| Reviewing results | The side panel's six sections, in a table; files saved to a Cowork folder in OneDrive, previewed in a split view, and Download All, up to 50 files and 500 MB; My tasks and its filters, with the FAQ's Failed; and the verdict, the result reviewed against the deliverables the request named | *Drafting &amp; Analyzing Business Content* |
| Automations | A schedule set up in plain words, Activate and run now against Activate, the Automations page's Runs and Manage schedules tabs, and 25 scheduled prompts, in a dated span; a schedule that approves nothing in advance; an event-driven task on an email or a Teams message, its *Set up trigger?* card and its states; and the verdict, an event-driven task acts unasked for exactly the actions allowed when it was set up | *Copilot or an Agent* |
| Guardrails | Cowork acting as the user and reaching only what their account can; labels shown and carried into what it creates; the three DLP gaps the training names; no training on organizational data, which is not the same as no processing outside Microsoft 365, with the subprocessors and the independent processor named; five known limitations and what to do about each, in a table; the work it isn't meant for, and Support's two warnings; and the verdict, the user's reach and never more | *Sensitivity Labels &amp; DLP* |
| Browser tasks | A hidden Edge tab on the user's device, with their sign-on, cookies and sessions; an admin's switch, Cowork on the web in Edge, and the Edge version, in a dated span; the consent notice, stored in Edge; a hand-back for a CAPTCHA, a password or a locked account, and an approval card for a consequential action; the admin's restrictions, which the tab inherits; and the unified audit log | *Copilot Grounding* |
| Credits and models | Billing by use in Copilot Credits and what makes a task cost more; /cost, which reports a task's credits so far and uses none, and nothing that estimates in advance; the Usage view, a reset at 00:00 UTC and a group limit; the model picker's Auto and a model chosen by hand; providers named without model versions; reasoning effort from Light to Max; and the verdict, the model on Auto and a kind of task priced by /cost after its first run | *Running Copilot* |

**Twenty-three pages read, seventeen cited.** AB-730's study guide was read again from the copy fetched on December 9,
for the gap's seven bullets. Learn's catalog gave the gap's module, *Get more done with Copilot Cowork*, and twenty-two
pages were fetched before the census queries were written: twelve Learn pages, ten on Cowork itself, its overview,
getting started, using it, customizing it, its plugins, its models, the local browser, mobile, its responsible AI FAQ
and its common questions, and one each on Copilot Credit usage and on Purview DLP for Copilot and Cowork; one Microsoft
Support article, on Cowork for personal accounts; and nine of the module's units. A twenty-third, Support's *Personalize
what Microsoft Copilot remembers*, was read again from an earlier wave's copy. Seventeen are cited by the new topic,
eleven Learn pages, the Support article and five units; six were read and left uncited, Learn's page on Cowork on
mobile, the module's introduction, its demonstration unit, its exercise and its summary, and Support's page on what
Copilot remembers. 63 anchors cite the seventeen, each by its ms.date: the module eighteen times, sixteen by the date
its units on usage, how Cowork works, writing requests and guardrails share and twice by the date of its unit on
choosing the right tool; *Use Copilot Cowork* fourteen; *Copilot Cowork common questions* eight; the overview five; the
responsible AI FAQ four; *Customize Copilot Cowork* three; the pages on plugins, models and the local browser and the
Support article twice each; and the pages on getting started, Copilot Credit usage and Purview DLP once each. The oldest
anchor date is that of the unit on choosing the right tool, August 21, 2026, and the newest that of the Purview DLP
page, December 9, 2026. Four dated spans: Cowork for personal accounts, in preview; the custom skills' limits; 25
scheduled prompts; and Edge 152.0.4191.53 or later.

**Where the pages differ.** Four times, and once inside one page. On how much Cowork asks, Learn's *Copilot Cowork
overview*, updated November 17, says two things: its opening, that the user approves each action before it happens, and
its own section on approvals, that Cowork asks before sensitive actions, with an option to skip future prompts for
similar ones. *Use Copilot Cowork*, November 25, and the training's unit on how Cowork works, November 11, say that
option, Always allow, lasts for the rest of the conversation, and *Use Copilot Cowork* adds that an event-driven task
runs the actions the user allowed automatically each time it fires. For GCC, the overview says to review the plan and
approve every action, file creation included. The card gives all of it in an amber verdict and works by approval per
sensitive action outside GCC, where every Always allow widens what happens without a prompt. Learn gives the web address
as copilot.cloud.microsoft and Support's article for personal accounts, December 3, as m365.cloud.microsoft; the concept
card names both. *Use Copilot Cowork* lists five filters for My tasks and the common questions add Failed; the card
names the sixth as the FAQ's. And on memory, the common questions, November 16, say Cowork memory is available in GCC
and Chat to Cowork memory is not, which implies both exist, while Support's *Personalize what Microsoft Copilot
remembers*, November 18, lists where saved memories, chat history and insights from work content apply and says of each
that it doesn't apply to Cowork. With nothing to say which a user sees, the topic says nothing of memory in Cowork.

**What a second reading of the sources caught.** It came where the procedure puts it, after the screens and before the
splice, every sentence beside the page its anchor cites, and seven of the eleven cards changed. The concept card's table
had the user *pick* an agent, where the training has them use one built for the purpose, and its verdict had made a sign
into a rule; the overview's anchor gained its *rather than describing*, and the sentence on spending policies got an
anchor from the common questions, so that its source sits in this topic and not only in *Microsoft 365 Copilot
Settings*. The Contoso request went back to the training's exact words. The skills card had said the user doesn't choose
skills, where Use Cowork says Cowork activates them automatically, and its title changed with it. The Skill Report's
*commonest faults* became *three of the common issues it lists*, since the page ranks none, and the verdict's *built-in
or Microsoft plugin skill* that *asks nothing* became a built-in skill that *needs no setup*. The approvals verdict
credits the event-driven task to Use Cowork alone, which is the only page that says it. The reviewing card gained the
sentence before its table that says results arrive as Cowork works, its progress bar counts *tasks* rather than steps,
and *many* file types preview, not most. And two workarounds in the limitations table that no page gives were replaced,
one with an instruction and one with a row that later came out. One verdict it passed: the amber one on approvals set
the overview against Use Cowork and the training, and the overview's own section on approvals says what they say; only
its opening has the user approve each action. Writing this section found it. The verdict now says the overview says two
things and names its note for GCC, with an anchor for that section, for a rebuild and 603 bytes, and the census after it
moved nothing.

**What the screens found.** The census row tells it query by query. The hazard scan's list on the final draft is the
words a topic on delegated work can't do without: *first*, *time*, *belongs*, *updated* and *updates*, *works* and
*work*; none moved a census query past 60, and the scan finds no query word missing, *vs* and *existing* having gone in
where a card already said the thing. Two words came out before the screens: *changed*, from two sentences that said a
choice *persists until changed*, which would have put *the user changed their name* at 60, and *Microsoft Graph*, in the
title of a cross-reference to *Copilot Grounding* in the browser card, which the first draft screen showed widening
*blast radius incident graph* from 11 cards to 56. The cross-reference came out and the two topics are linked by related
links instead, which carry no visible title into the topic. The same screen widened *entra verified id*, *prebuilt
layout* and *extract usage right*, and the words behind them, *Microsoft Entra ID sign-in*, *layouts* and the EXTRACT
row, came out too; *waf anomaly score* went from 1 card to 2 through *score*, which stays, because *cowork skill report
score* needs it. The word screen listed eight older queries holding every word, three recorded as wide, none at 60.

**What the census after the build found.** 2,444 of 2,466 and 0 unexplained, and 211 counts moved: the 46, 162 older
queries by exactly one, *waf anomaly score* among them, and three narrowed, each keeping its card, the same 211 the
second draft screen found. *allow once or always allow* stands at 59 and *too many open files* at 58, and *do while
loop*, *port already in use* and *what is our data retention policy* stay at exactly 60. Read for first cards, it found
the topic leading 5 of the 46, alone each time. Results come in page order, and `m365` comes after every domain but
`math`, `quotes` and `acronym`, so a query the topic shares leads with another card: thirty relax to *cowork*, the
rarest word in each, and return ten cards, where the topic is eighth, after a `sec` card and a `career` card that say
*coworker*, which *cowork* matches inside, and five older `m365` topics that mention Cowork from the admin's side; four
that keep *copilot* beside *cowork* return eight, the topic sixth; and *prebuilt or custom skill* relaxes to *prebuilt*
and finds it tenth of ten. The topic, its links and its path step cost the page 54,503 bytes, so 37,700 bytes are left,
0.036 MiB, and the page budget's estimate fell from ~13 topics to ~5.

**Links and the path.** Ten links both ways: *Copilot or an Agent*, for Chat beside agents and the prompts people
schedule in Chat; *Microsoft 365 Copilot Settings*, for the controls behind Cowork and the AI providers its models come
from; *Running Copilot*, for credits and spending policies from the admin's side; *Drafting &amp; Analyzing Business
Content*, for Work IQ and the apps the built-in skills work in; *Copilot Memory &amp; Chat History*, for custom
instructions and the chats a task can reference; *Copilot in Meetings*, for the meeting prep the training's example
request delegates; *Sensitivity Labels &amp; DLP*, for the labels and the DLP location; *Copilot Grounding*, for what
Copilot can read and what stops it; *Agent Safety &amp; Sandboxing*, for approvals and the reach of an agent that acts;
and *Prompt Injection*, for the hidden instructions Support warns of and a custom skill that runs as instructions to the
AI. The AB-730 path grows from 20 steps to 21, the topic after *Copilot or an Agent* and before *Agentic AI &amp;
Orchestration*. Its blurb says the fourth gap is filled, as a topic, names its subjects, and says no gap the path named
remains.

**The queue.** AB-730 is complete: four gaps, four topics and a path of 21 steps. Of the AB exams the
hundred-and-ninety-fourth wave found without a path, one is left whose guide measures skills as of a date already past:
AB-100, *Agentic AI Business Solutions Architect*, as of November 16, 2026, and the next wave builds its path the way
the hundred-and-ninety-fourth and two-hundred-and-first built theirs, the guide read again, the site's topics mapped
onto its bullets and the gaps named before any census query. AB-410's and AB-620's guides change on December 18, 2026
and AB-731's on January 11, 2027, so those wait. A path fits what is left, since AB-730's cost the page 5,276 bytes and
37,700 are left; a topic like the last four doesn't. Filling any gap AB-100 names waits on the page budget:
`tools/page_budget.py` prices the next stop, 16.0 MB, and says raising it is a decision rather than a re-derivation; the
move to 12.0 MB was the owner's, and this one is too. This file is 5,919 lines after this record.

## 211. What shipped — the two-hundred-and-sixth wave, an AB-100 path and the platforms it found missing

Recorded below as *Session — the two-hundred-and-sixth wave, an architect's exam on a site without its platforms*.
§210's queue.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Plan AI-powered business solutions | 35 to 40% | *Agentic AI &amp; Orchestration*, *Multi-Agent Systems*, *Copilot or an Agent*, *Fine-Tuning vs. Prompting vs. RAG*, *Prompt Engineering*, *Total Cost of Ownership*, *Cost &amp; Latency Optimization* |
| Design AI-powered business solutions | 30 to 35% | *Microsoft Foundry*, *Foundry Agent Service*, *Model Context Protocol (MCP)*, *Content Understanding &amp; Document Intelligence*, *Foundry IQ (Azure AI Search)*, *Agents in Microsoft 365*, *Administering Agents* |
| Deploy AI-powered business solutions | 20 to 25% | *Observability for AI*, *Foundry Evaluations, Tracing &amp; Red Teaming*, *LLM Evaluation, Guardrails &amp; Diffusion Models*, *MLOps*, *Securing AI Workloads in Azure*, *Agent Safety &amp; Sandboxing*, *AI Security*, *Prompt Injection*, *AI Ethics &amp; Responsible AI (NIST AI RMF)*, *AI Governance &amp; Frameworks*, *Data Governance for AI*, *Copilot Grounding*, *Data Residency &amp; Sovereignty* |

**Why AB-100 now, and from which version.** §210's queue named it as the one AB exam left without a path whose guide
measured skills from a date already past, November 16, 2026. Fetched again in this wave, the guide measures them as of
January 11, 2027, last updated December 11, 2026. Its change log marks the audience profile and all three skill areas
*No change* and four groups *Minor*, and a word-for-word comparison with the copy the hundred-and-ninety-fourth wave
fetched finds five bullets reworded and none added or removed. Four say Microsoft Copilot where they said Microsoft 365
Copilot, one of them naming the Sales agent and Service agent in Microsoft Copilot where it named Microsoft 365 Copilot
for Sales and for Service, and agents and agent flows in Copilot Studio became agents and workflows. The Sales and
Service products appear on the site under neither name, and agent flows only in a list of what an admin role sees, so
the path names the same gaps from either version, and it is built from the one that holds after January 11.

**An architect's exam, on a site without its platforms.** AB-100's candidate is a solution architect who designs
AI-driven business solutions, with comprehensive knowledge of core Dynamics 365 products, Power Platform, Copilot
Studio, Foundry Tools and Foundry Models, in the guide's words. Seventy-one terms were taken from the guide's
seventy-four bullets, in the guide's words where it names a feature and as the feature that does the job where it names
only the job, and searched for in the site's visible text, the acronym pages left out. Thirty appear nowhere once each
pattern's hits were read: nine of twenty in the first skill area, when an agent fits task automation, data analytics or
decision-making, organizing business data for other AI systems, the Cloud Adoption Framework's AI adoption process, a
strategy for building AI and agents, small language models, the Microsoft AI Center of Excellence, AI solutions across
Dynamics 365 apps, an ROI analysis and the choice to build, buy or extend; seventeen of twenty-eight in the second, the
seven on Dynamics 365 and its Sales and Service agents, task agents and prompt-and-response agents, Copilot Studio's
topics and fallback, its prompt actions, MCP in it and Computer Use, generative pages and the agent feed, AI components
in a canvas app, AI hub and the Power Platform Well-Architected Framework; and four of twenty-three in the third, user
feedback on agents, end-to-end tests across Dynamics 365 apps, and the ALM of Copilot Studio agents and of AI in
Dynamics 365. Several of the 41 that appear are thin. Grounding data's timeliness is *Hallucination*'s advice to
retrieve with dates in the source; Copilot Studio's knowledge sources are Restricted SharePoint Search in *Administering
Agents*; generative orchestration is one clause in *Securing AI Workloads in Azure*, which calls the real-time
protection only for agents that use it; agent flows are one item in a list of what an admin role sees; autonomous agents
are a success rate and an agent built to act by itself; custom models in Foundry are a deployment type that exists only
to evaluate fine-tuned models; the model router is model tiering; voice mode is a voice agent built in Copilot Studio
and published to Teams Phone; test cases written with Copilot are a line saying AI can write unit tests; and the ALM of
the Foundry Agent Service is a saved agent version. Dynamics 365 appears twice, as data Work IQ takes in through Copilot
connectors and as an administrator role, and Copilot Studio in seven topics, as a tool to build agents with, an admin
center's inventory and success rate, a use billed in Copilot Credits and the home of a real-time protection, never as a
place to design one. The path reads what is there, and four gaps follow, which the blurb names: an AI strategy and its
business case, Copilot Studio as a place to design agents, Power Platform's AI, and Dynamics 365's Copilot and agents.

**Each claim in the blurb was checked against its step**, 47 on 27 steps, and nine of the gaps' claims against the
topics they name, the seven that name Copilot Studio and the two that name Dynamics 365. None failed. Fifteen of the
steps are in `ai`, seven in `cloud`, four in `m365` and one in `eng`. Nine candidates were left off: *Embeddings &amp;
RAG* and *Function Calling &amp; Tools*, whose ground *Foundry IQ* and *Foundry Agent Service* cover in Microsoft's
terms; *Hallucination*, whose one sentence for the guide is retrieval with dates; *Power Platform Governance* and *Power
Automate &amp; Logic Apps*, neither of which names Copilot or an agent; *Azure Migration*, which has the Cloud Adoption
Framework but not its AI adoption process; *Evaluating a Vendor &amp; Designing the PoC*, which no bullet names; *Teams
Voice Applications*, whose one sentence on Copilot Studio is the voice agent; and *AI Tools for IT Work*, whose one line
for the guide is the unit tests.

**The queue.** AB-100's four gaps wait on the page budget. The path cost the page 6,677 bytes and 31,023 are left, room
for about four topics at the average, and a topic like Cowork's cost 54,503 bytes with its links and path step, so none
of the four gaps fits. `tools/page_budget.py` prices the next stop, 16.0 MB, and says raising it is a decision rather
than a re-derivation; the move to 12.0 MB was the owner's, and this one is too. Until it is made, the next wave that
fits is a path: AB-410's and AB-620's guides change on December 18, 2026 and AB-731's on January 11, 2027, and the next
wave reads AB-410's and AB-620's again, compares each with the hundred-and-ninety-fourth wave's copy, and builds a path
from whichever version holds after the date, the way this one did, if a path fits what is left. This file is 6,032 lines
after this record.

## 212. What shipped — the two-hundred-and-seventh wave, an AB-410 path and a platform the site governs but never builds on

Recorded below as *Session — the two-hundred-and-seventh wave, a maker's exam on a site that only governs the platform*.
§211's queue.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Create a foundation for intelligent applications | 25 to 30% | *Power Platform Governance*, *Administering Agents*, *Copilot or an Agent*, *Designing a Schema From Requirements* |
| Create intelligent applications | 25 to 30% | *Web Accessibility (a11y)* |
| Build business application logic and automation | 40 to 45% | *Power Automate &amp; Logic Apps*, *The Relational Model*, *Prompt Engineering*, *Fine-Tuning vs. Prompting vs. RAG* |

**Why AB-410 now, and from which version.** §211's queue named AB-410 and AB-620, whose guides change on December 18,
2026, and asked for each to be read again and compared with the copy the hundred-and-ninety-fourth wave fetched. Fetched
again in this wave, both are word for word those copies: AB-410's measures skills as of December 18, 2026, last updated
November 19, 2026, and AB-620's as of the same date, last updated November 25, 2026. AB-410's page shows that version
alone, and its change log marks the audience profile and the first group, *Design Microsoft Power Platform solutions by
using AI-enabled tools*, *Minor*, and the first skill area *No % change*. The path is built from it, the version that
holds from December 18, six days after this wave, and AB-620 waits for the next one.

**A maker's exam, on a site that only governs the platform.** AB-410's candidate builds AI-powered solutions in Power
Platform with Copilot, agents, natural language prompts and low-code tools, in the guide's words, developing Dataverse
data models, model-driven apps and canvas apps, integrating agents and Copilot into them and into Power Pages sites, and
creating cloud flows and business logic. Forty-eight terms were taken from the guide's forty-eight bullets, the way the
last wave took AB-100's, and searched for in the site's visible text, the acronym pages left out. Thirty-five appear
nowhere once each pattern's hits were read: nine of fifteen in the first skill area, Dataverse's tables in the data
workspace, standard tables, table properties, columns, relationships, prompt columns, row summaries, public views and
main forms; all fifteen in the second, every bullet on model-driven and canvas apps; and eleven of eighteen in the
third, all eight on AI Hub's prompts and models, business rules, business process flows, and calculated, rollup and
formula columns. Of the thirteen that appear, all but one are thin. Requirements mapped to an option are *Power Automate
&amp; Logic Apps*' choice between a flow and a script; built-in agents are Copilot's own, Researcher and Analyst, and
the prebuilt Writing Coach and Prompt Coach; extensibility is an agent's Power Automate connectors and custom APIs;
environment types are a default environment nobody builds production in, per-team ones on request, a managed environment
for the admin center's recommendations, and separate development and production environments; ALM is a clear story for
how a change reaches production, named as what low-code lacks; security is the Environment Maker role and a security
role a legacy feature's environment carries; a trigger, per-action pricing, real branching and loops, and testing before
a run are rows of the flow-or-script table; an approval flow is one owned by someone who left; and business logic is
that table's advice to write code when the logic is the hard part. Connectors alone are more than a name: *Power
Automate &amp; Logic Apps* calls them the product, and *Power Platform Governance* sorts them into DLP's groups and
meters the premium ones per user. Dataverse appears twice, in one topic, canvas apps once, as resources an AI
Administrator doesn't see, and model-driven only as YANG's APIs. The path reads what is there, and seven gaps follow,
one for each of the guide's groups, which the blurb names: designing a Power Platform solution, Dataverse's data model,
model-driven apps, canvas apps, cloud flows as they are built, prompts and models in AI Hub, and business and process
logic.

**Each claim in the blurb was checked against its step**, 37 on 9 steps, and ten of the gaps' claims against the topics
they name. None failed. The counts the gaps quote were taken over every topic, the acronym pages included and left out
alike: Dataverse twice in one topic, canvas apps once, model-driven apps, AI Hub, AI Builder, Power Fx, generative pages
and business process flows nowhere, and the four passages where a prompt comes within 200 characters of Power Platform,
Power Automate or Power Apps all tying it to Copilot's legacy scheduled prompts. Three of the steps are in `m365`, two
in `data`, two in `ai`, and one each in `script.05-platform` and `script.06-admin-automation`. Five of the nine are
general, the schema, the relational model's constraints, the web's accessibility, prompting and retrieval, and the blurb
names each as the site's general case, not Power Platform's. Seven candidates were left off: *Semantic Model
Relationships*, whose cardinality and filter direction are Power BI's; *Web Accessibility (a11y) — WCAG &amp; ARIA*, the
shorter of the two web topics; *Section 508*, which reads accessibility as US federal law; *Power BI Reports for Every
Reader*, whose accessibility is a report's; *Automation Risk &amp; Discipline*, whose approval gate is a person
confirming an automation, not a business approval; *Testing Automation*, whose tests are PowerShell's, Pester and dry
runs; and *Securing AI Workloads in Azure*, whose one Power Platform sentence is a threat-detection endpoint that no
AB-410 bullet names.

**The queue.** AB-410's seven gaps wait on the page budget with AB-100's four. The path cost the page 6,172 bytes and
24,851 are left, room for about three topics at the average, and a topic like Cowork's cost 54,503 bytes with its links
and path step, so none of the gaps fits. `tools/page_budget.py` prices the next stop, 16.0 MB, and says raising it is a
decision rather than a re-derivation; the move to 12.0 MB was the owner's, and this one is too. Until it is made, the
next wave that fits is a path: AB-620's guide holds from December 18, 2026 and AB-731's from January 11, 2027, and the
next wave builds AB-620's path from the copy this wave fetched, which is word for word the hundred-and-ninety-fourth
wave's, if a path fits what is left. Two more paths the size of this one would leave room for about one topic. This file
is 6,150 lines after this record.

## 213. What shipped — the two-hundred-and-eighth wave, an AB-620 path and a builder's exam the site sees from the admin center

Recorded below as *Session — the two-hundred-and-eighth wave, a builder's exam on a site that only administers the
agents*. §212's queue.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Plan and configure agent solutions | 50 to 55% | *Copilot or an Agent*, *Agents in Microsoft 365*, *Administering Agents*, *AI Ethics &amp; Responsible AI (NIST AI RMF)*, *Securing AI Workloads in Azure*, *Power Platform Governance*, *Power Automate &amp; Logic Apps*, *Agent Safety &amp; Sandboxing*, *Function Calling &amp; Tools*, *Copilot Cowork*, *Foundry Agent Service*, *Copilot Memory &amp; Chat History*, *Cost &amp; Latency Optimization*, *Microsoft 365 Copilot Settings* |
| Integrate and extend agents in Copilot Studio | 20 to 25% | *Microsoft 365 Copilot Settings* again, *Drafting &amp; Analyzing Business Content With Copilot*, *Model Context Protocol (MCP)*, *Foundry IQ (Azure AI Search)*, *Multi-Agent Systems* |
| Test and manage agents | 25 to 30% | *LLM Evaluation, Guardrails &amp; Diffusion Models*, *Foundry Evaluations, Tracing &amp; Red Teaming* |

**Why AB-620 now, and from which version.** §212's queue named AB-620's path as the next wave that fits, built from the
copy the last wave fetched, which is word for word the hundred-and-ninety-fourth wave's. That copy measures skills as of
December 18, 2026, six days after this wave, and was last updated November 25, 2026. Its change log marks the audience
profile *Major*; *Create and monitor agent flows in Copilot Studio* became *Create and configure workflows*, *Major*;
*Configure topics*, *Connect to enterprise knowledge sources* and *Integrate agents with Azure* were removed; *Create
and manage skills* and *Configure agent identity, instructions, and behavior* were added; *Add tools to agents* became
*Extend agents by using tools and enterprise data*, *Major*; multi-agent collaboration is *Major*; and evaluation and
ALM are *Minor*. The first and third skill areas grew and the second shrank. The path is built from the version that
holds from December 18, as AB-410's was.

**A builder's exam, on a site that only administers the agents.** AB-620's candidate is, in the guide's words, a
professional developer or advanced builder who builds, extends and integrates custom agents for enterprise-grade
solutions, familiar with Power Fx, Dataverse, Power Platform environments, Microsoft 365 Copilot, Foundry and adaptive
cards. Thirty-six terms were taken from the guide's thirty-six bullets, the way the last wave took AB-410's, and
searched for in the site's visible text, the acronym pages left out. The first count found six absent; reading the hits
changed twenty-seven patterns, seventeen narrowed, four widened and six both, and the second count found 8 of 36 absent:
three of twenty in the first skill area, an agent designed for internal or external audiences, error handling in a
workflow, and tools and connected agents referenced from a skill's instructions; one of eight in the second, Fabric IQ;
and four of eight in the third, every bullet on ALM, a solution, existing agents added to it, environment variables and
Pipelines in Power Platform. Widening moved two terms the other way, workflows as tools and model candidates, and
narrowing moved four, the audiences, error handling, environment variables and Pipelines. Of the twenty-eight that
appear, eleven have a hit within 250 characters of Copilot Studio's name, in five topics, and none of those passages
builds anything in it: they choose it, administer what it made, secure it or publish a voice agent to a channel. The
rest are Microsoft 365 Copilot's, Foundry's or the general case. A workflow is Foundry's, retiring, its workflow agents
in tracing's preview, a custom engine agent that starts one by itself, and agent flows in a list of what an AI
Administrator sees; a human in the loop is one kept for sensitive actions, an approval gate and approval required for
tools that write; runs monitored are Cowork's run history and an alert on run failures; parameters are a tool's JSON
Schema; skills are Cowork's custom skills, a general definition, Foundry's Copilot harness and an admin's Tools list and
User access; memory is Copilot's own and its meetings', Foundry's memory tool and memory poisoning; a model is tiering,
the providers' models an admin turns on, and a custom engine agent's own; and multi-agent and agent-to-agent are the
general topic, Foundry's retiring workflows, A2A as an attack surface and in the AI gateway, and a custom engine agent
that hands tasks to other agents. Copilot Studio appears 36 times in seven topics, and no topic in it, connected agent,
child agent, Power Platform solution or Power Fx appears at all. The wrong hits were these: *enterprise systems* found
SAP's fence agents and SAP's own systems; *identity* found a fence agent's and SQL Server Agent's managed identities;
*channels* found an exfiltration channel, audio channels, an MDM channel and social engineering's known channel and
published number; *security and governance* found security agents on endpoints, a pull agent and an SSE agent, and once
held near an AI agent, Copilot or an LLM, Security Copilot, GitHub Copilot, security groups, security compute units,
security work, security policies as documents RAG reads, a table's security angle and the verb *govern*; *reusable
components* found reused contracts, Helm charts, tickets and access; *audiences* found external agents, public keys,
external publishers, a site shared with everyone except external users, and public websites as knowledge; *a workflow*
found workflows in general; *a human in the loop* found CI/CD approvals, certificate templates, SOAR and pipeline
approval gates; *actions and connectors* found reinforcement learning's actions, a guardrail's, an admin's lifecycle
actions, Sentinel's AMA connector and Entra's provisioning connector; *runs* found Fabric's and GitHub's run histories;
*parameters* found a guardrail's input and output; *error handling* found a user story's; *a skill* found the exam's
skills measured, Azure AI Search's skillsets and its custom skills, the last after a lookahead that backtracked had let
*custom skill* through; *agent instructions* found the instructions an attacker overrides; *safety* found content
moderation in general; *memory* found memory forensics, a container's process memory and a link's title; *multi-agent*
found a C2 framework's; *a test set* found a test setup and classical ML's held-out sets; *an evaluation method* found
MECM's evaluator logs and a usability evaluator; *test results* found penetration, detection and compliance tests';
*environment variables* found an operating system's and a container's; *Pipelines* found Fabric's and Power BI's
deployment pipelines; and *connectors as tools* found Exposure Management's ServiceNow connectors. The widened ones
found the site's own words: the providers' models and the custom engine agent's, the workflows an agent is copied to
Copilot Studio for, an internal set worth more than any leaderboard and evaluation of models as well as agents, an agent
that hands tasks to other agents, the toolbox, a tool's JSON Schema, an agent's User access, Power Automate's
connectors, a language model as the judge, wherever it is named, and an evaluation's runs and dashboard. Eight gaps
follow, one for each of the guide's groups, which the blurb names: an agent planned for its audience, Copilot Studio's
workflows as they are built, its skills, an agent's own settings, tools and enterprise data in Copilot Studio with
Fabric IQ, its multi-agent solutions, its own evaluation, and ALM for agents.

**Each claim in the blurb was checked against its step**, 50 on 20 steps, and eighteen of the gaps' claims against the
topics they name. None failed. The counts the gaps quote were taken over every topic, the acronym pages included and
left out alike: Copilot Studio 36 times in seven topics, agent flows, a session success rate and the Analytics tab once
each, all in *Administering Agents*, Fabric IQ, connected and child agents, a Power Platform solution, Pipelines in
Power Platform, a topic in Copilot Studio and Power Fx nowhere, and error handling nine times in six topics, none of
them a workflow's. Eight of the steps are in `m365`, seven in `ai`, four in `cloud` and one in
`script.06-admin-automation`, and all twenty were on other paths already. Two sentences were corrected before the build:
the audience gap now says the site never weighs an *agent's* internal audience against an external one, since the
accessibility procurement topic weighs accessibility's customer-facing side against its internal one, and the skills gap
names both places an admin meets skills, the Tools list and User access. Eight candidates were left off: *Teams Voice
Applications*, whose one Copilot Studio sentence, a voice agent on the Teams Phone channel, the first gap quotes;
*Agentic AI &amp; Orchestration*, whose skills are one line of a glossary; *AI Security*, whose memory poisoning and
human in the loop *Agent Safety* takes up for agents; *AI Governance &amp; Frameworks*, whose frameworks, NIST's,
OWASP's, MITRE's, ISO's and the EU's, are an organization's, not one agent's; *Observability for AI*, whose golden set
is scored with *LLM Evaluation*'s evaluators; *Running Copilot*, whose Copilot Studio sentence is billing in Copilot
Credits, which no bullet names; *Microsoft Foundry*, whose Foundry IQ is a connected resource that *Foundry IQ* itself
covers; and *Copilot Grounding*, whose Copilot connector data is one row of a table of what is indexed.

**The queue.** AB-620's eight gaps wait on the page budget with AB-410's seven and AB-100's four. The path cost the page
7,890 bytes and 16,961 are left, room for about two topics at the average, so none of the gaps fits, and a third path
the size of this one would leave room for none. `tools/page_budget.py` prices the next stop, 16.0 MB, and raising it is
the owner's decision, as the move to 12.0 MB was. One step's claim has gone stale in this wave's own reading: *Foundry
Agent Service* says Microsoft *is retiring* Foundry's workflows on 1 December 2026, a date eleven days past, in a span
checked in November. The next wave reads Learn's page on it again and either changes the tense, if the retirement
happened, or the date, if it moved; it costs a few bytes and fits. After it, the next path is AB-731's, whose guide
holds from January 11, 2027, if a path still fits what is left. This file is 6,284 lines after this record.

## 214. What shipped — the two-hundred-and-ninth wave, two retirements that came while the site still said they were coming

Recorded below as *Session — the two-hundred-and-ninth wave, two dates that passed while the site still said they were
coming*. §213's queue.

| Where | Said | Says now | Learn, read again in December 2026 |
|---|---|---|---|
| *Foundry Agent Service* | Microsoft *is retiring* Foundry's workflows on 1 December 2026 | Microsoft *set* 1 December 2026 for retiring them; since then the workflow designer and in-portal runs are out of support, a workflow's YAML definition still runs as a hosted agent, and Azure Logic Apps is the way to keep a visual designer | *Build a workflow in Microsoft Foundry (Preview)*, dated July 31, 2026, which still says *is retiring*, and its migration guide |
| *Cert Roadmaps — Choosing a Path* | AB-650 *replaces* MS-102, *retiring* on 30 November 2026 | AB-650 *replaced* MS-102, *retired* on 30 November 2026 | MS-102's exam and certification pages: retired on November 30, 2026, at 11:59 PM Central Standard Time |
| *Preparing Active Directory for Sync*, twice, and *Defender Threat Intelligence* | MS-102's outline, for an exam *retiring* on 30 November 2026 | for an exam *that retired* on 30 November 2026 | MS-102's study guide, in the same words |
| MS-102's path, its blurb | Microsoft *retires* MS-102 and its certification | Microsoft *retired* them | the certification page |
| MS-102's path, its audience | Anyone revising for MS-102 | Anyone administering Microsoft 365 the way MS-102 measured it, since the exam retired; AB-650's path reuses most of this one | AB-650's path holds 23 of its 35 steps |
| AB-650's path, its blurb | in place of MS-102, which *retires* on 30 November 2026 | which *retired* | the exam page |

**Why now, and what Learn says.** §213's queue found *Foundry Agent Service* saying that Microsoft *is retiring*
Foundry's workflows on 1 December 2026, a date then eleven days past, in a span checked in November. Learn's page on
building a workflow, dated July 31, 2026, still says Microsoft Foundry *is retiring* workflows on December 1, 2026, so
the source trails its own date too, and its migration guide says what the date changed: after December 1, 2026 the
visual designer and in-portal workflow execution aren't supported, Foundry continues to run YAML-based workflow
definitions when they are deployed as a hosted agent, and the ways out are Microsoft Agent Framework, recommended, Azure
Logic Apps for a fully visual, low-code designer, and agent-to-agent (A2A) for lightweight hand-offs. The date held, so
only the tense had to change, and the sentence now says what has been true since: the designer and in-portal runs are
out of support, a workflow's YAML definition still runs as a hosted agent, and Logic Apps is the visual alternative to
Agent Framework. Its span and its fact anchor are checked December 2026.

**The same slip elsewhere.** Every topic's visible text was scanned for a date on or before 12 December 2026 within
reach of a word that puts it in the future, and the path blurbs the same way. The first scan found 14 sentences, a
second with more markers 27, and a third, which added bare verbs such as *retiring*, *retires*, *ending* and *from*, 71.
Each was read. One more date had passed under a future tense: MS-102 was retired on November 30, 2026, at 11:59 PM
Central Standard Time, in the words of its exam page, its study guide and the certification page, and the site said it
*retires* or was *retiring* in six places. A seventh sentence had no tense to fix: the MS-102 path's audience line said
*Anyone revising for MS-102*, which nobody can do now, and it says instead who the path still serves, and that AB-650's
path, which holds 23 of its 35 steps, reuses most of it. Learn's exam page still shows *Retirement date: none* beneath
the banner that says the exam was retired, the second page this wave found trailing its own event. The rename registry
has held MS-102 → AB-650 since November, and `check_renames.py` counts 0 unexplained uses. The other sentences held,
because their dates come with a past tense, or with *from* or *since* and a present verb, which reads true after the
date: the Load Balancer's inbound NAT pools, which can no longer be created from 15 November 2026; database watcher, of
which since 9 November 2026 none can be created or edited; Targeted release, whose membership commercial tenants cannot
change from November 2026; and the baseline security mode's Publisher block, which Learn says leaves Microsoft 365 from
October 2026.

**What the census caught.** The first rewrite of the Foundry sentence dropped the word *retiring*, and `foundry
workflows retiring`, which this topic answers, found nothing, since the search matches the letters as written and
*retired* does not hold *retiring*. The sentence was rewritten to keep the word: *Microsoft set 1 December 2026 for
retiring Foundry's workflows*. The second rewrite called the designer *unsupported*, and `copilot supported file types`
gained this topic as an eleventh card, listed ahead of the one it wants, because the search matches inside words and
*unsupported* holds *supported*; nothing in the topic had held *support* before. *Out of support* says what Learn says
without that substring, and the four other queries that hold *support* were tested against the topic before the build:
none has all its words in it. The census then matched the last wave's line for line. The new sentence's YAML is the
topic's first, and the build gave it an expansion, one more content element, which the README's count now says: 175,889.

**The queue.** Learn's search for this wave also turned up Microsoft Entra's FAQ on the retirement of Microsoft-provided
SMS and voice authentication, dated December 9, 2026. Since September 1, 2026, users enabled for SMS or voice have been
enabled for passkeys automatically, and registration campaigns were changed once to Microsoft managed, to target
passkeys; from February 1, 2027 users can no longer use Microsoft-provided SMS or voice for MFA, Global Administrators
and external users from July 1, 2027, and the retirement applies across Entra, SSPR included; a tenant that needs SMS or
voice contracts a telephony provider through Microsoft Security Store. *Multi-Factor Authentication — Layers of Proof*
still says that a Microsoft-managed campaign targets people using text messages or voice calls with Authenticator, and
*Self-Service Password Reset &amp; Password Protection* lists text messages and voice calls among SSPR's methods;
neither mentions the retirement. The next wave reads Learn's main article on it and its page on the registration
campaign, and corrects both topics; it costs a few hundred bytes and fits. After it, the next path is AB-731's, whose
guide holds from January 11, 2027. These corrections cost the page 879 bytes and 16,082 are left, still room for about
two topics, and AB-620's eight gaps, AB-410's seven and AB-100's four still wait on the owner's decision on the page
budget. This file is 6,383 lines after this record.

## 215. What shipped — the two-hundred-and-tenth wave, Entra's retirement of SMS and voice in the two topics that taught them

Recorded below as *Session — the two-hundred-and-tenth wave, a retirement two topics had not heard of*. §214's queue.

| Where | Said | Says now | Learn, read in December 2026 |
|---|---|---|---|
| *Multi-Factor Authentication — Layers of Proof*, the registration campaign | Left Microsoft managed, Microsoft picks the method, and its Authenticator campaign targets people still using text messages or voice calls | Left Microsoft managed, it targets a passkey for users enabled for passkeys, prompted after any MFA, and otherwise Authenticator, prompted only after a text message or voice call | *Run a Registration Campaign to Set Up a Passkey or Microsoft Authenticator*, updated December 9, 2026 |
| The same card, a new span | nothing on a retirement | Passkeys have been the default since 1 September 2026, users enabled for SMS or voice were enabled for passkeys and a tenant's campaign was set once to Microsoft managed; Microsoft-provided SMS and voice are retired on 1 February 2027, and on 1 July 2027 for Global Administrators and external users, after which a user with nothing else must register a passkey; a telephony provider through Microsoft Security Store keeps them, though not SMS sign-in | *Passkeys by default and retirement of Microsoft-provided SMS and voice authentication*, updated December 3, 2026, and its FAQ, updated December 9 |
| *Self-Service Password Reset &amp; Password Protection*, a new span | text messages and voice calls among SSPR's methods, with no retirement | the same methods, and a retirement that covers SSPR as well as sign-in, on the same two dates, with the same way to keep them | the FAQ, and *Self-service password reset deep dive*, updated December 8, which still lists both without one |

**Why now, and what Learn says.** §214's queue named Entra's FAQ on the retirement of Microsoft-provided SMS and voice,
which the last wave's search turned up, and two topics that described both without it. Learn's main article, updated
December 3, 2026, says Microsoft Entra ID is making passkeys the default sign-in experience and that SMS and voice will
no longer be provided natively. Its timeline has four dates: from September 1, 2026 users enabled for SMS or voice are
enabled for passkeys and nudged to register one when they complete MFA; on February 1, 2027 Microsoft-provided SMS and
voice are retired for all users but Global Administrators and external users, internal guests included; after it a user
whose only MFA method is SMS or voice must register a passkey during sign-in, a blocking prompt with no opt-out; and on
July 1, 2027 the same comes for Global Administrators and external users. A tenant that still needs SMS or voice
configures a telephony provider through Microsoft Security Store, Soprano and Telesign in the private preview, and no
provider carries SMS-based single-factor sign-in, an SMS code in place of a password. The FAQ, updated December 9, adds
that the retirement applies across Entra, SSPR included, that a provider costs money, and that a Global Administrator
eligible in PIM but not active follows February 1. The registration campaign's page, updated December 9, says that in
the Microsoft managed state Microsoft targets a passkey when the included users are enabled for passkeys, prompting
after any MFA method, and Authenticator when they are not but are enabled for it, prompting only after a text message or
voice call; that the automatic enablement and the campaign's one-time change to Microsoft managed are part of the
retirement; and that a temporary opt-out of them exempts nobody from the date.

**What was wrong, and what changed.** *Multi-Factor Authentication* said a Microsoft-managed campaign was an
Authenticator campaign aimed at people on text messages or voice calls. That is still the Authenticator case, but no
longer the whole of it: since September every user it described has been enabled for passkeys and targeted for one,
unless the tenant opted out for now. The sentence now gives both cases, and a new span after it gives the retirement:
the default, the automatic enablement and the campaign's one-time change, the two dates, the blocking passkey
registration after them, and the telephony provider that keeps SMS or voice for a tenant that needs it, without SMS
sign-in. *Self-Service Password Reset* listed text messages and voice calls among SSPR's methods and named no
retirement; Learn's own SSPR deep dive, updated December 8, still lists both without one, and the FAQ is the page that
says the retirement covers SSPR. A span there says so, with the two dates and the way to keep the methods. Both spans
are checked December 2026 and each has its anchor. The campaign's anchor, from the page's September copy, was read
against the December copy, every fact in it held, and it now says how Microsoft managed chooses its method. The
temporary opt-out is in the new anchor, not the visible text, for a reason the census gave.

**What the census caught.** Four queries were added before the fixes, the way the thirty-first wave added the EU AI
Act's dates, and they opened at 0 of 4 and closed at 4 of 4: *sms and voice retired* and *sspr text message retirement*
find their topic alone, and *telephony provider security store* and *passkeys by default* lead with it, the search
relaxing each to its rarest word, *telephony* in six topics and *passkeys* in seven. `tools/screen_draft.py` read the
two topics old and new before the build and caught one older query: *for a time* and *dates* would have put *date time
group*, recorded as wide at 66, at 67, and the opt-out clause said *for now* instead. The censuses after the builds
found four more, each one card wider. *front door classic retirement* has no topic holding all its words, and the search
relaxes it to *door* and *retirement*; an older sentence's *data center door* and the new *The retirement comes* added
the MFA topic, listed ahead of the Front Door topic it wants, so the span says *are retired* and the query meant for it
became *sms and voice retired*. *how do i push back on a deadline* gained the topic through *not out of the deadline*,
and the opt-out went to the anchor. *always allow security admin rule*, 14 cards to 15, and *publish agent to the agent
store*, 11 to 12, gained the SSPR topic through *Microsoft Security Store*, the service's own name, and both keep their
first card. The census stands at 2,448 of 2,470.

**The queue.** These corrections cost the page 2,955 bytes and 13,127 are left, still room for about two topics at the
average, and AB-620's eight gaps, AB-410's seven and AB-100's four still wait on the owner's decision on the page
budget. The site names SMS in six more topics, four in `sec`, *Phishing*, *Social Engineering*, *Phishing Beyond Email*
and *Passkeys &amp; WebAuthn*, and two in `military`, each about SMS as a channel or a method in general and none about
Entra's delivery of it, and Azure Monitor's action groups send text messages and voice calls of their own, which this
retirement does not touch; none changed. The next wave is AB-731's path, whose guide holds from January 11, 2027, if a
path still fits: one the size of AB-620's would cost about 7,900 of the 13,127 bytes left. This file is 6,481 lines
after this record.

## 216. What shipped — the two-hundred-and-eleventh wave, an AB-731 path and a leader's exam the site mostly holds

Recorded below as *Session — the two-hundred-and-eleventh wave, a leader's exam on a site written for the people who
build*. One path, *Microsoft AB-731 (AI Transformation Leader)*, over 28 existing topics, eighteen in `ai`, five in
`m365` and five in `cloud`, in the order of the guide's three skill areas, with four gaps named. No topic was written
and none changed.

| Skill area | Weight | Where the path reads it |
|---|---|---|
| Identify the business value of generative AI solutions | 35 to 40% | *Machine Learning Fundamentals*, *LLMs &amp; Generative AI*, *Training Pipeline*, *Fine-Tuning vs. Prompting vs. RAG*, *Tokens &amp; Context Windows*, *Cost &amp; Latency Optimization*, *Hallucination*, *Bias in AI Models*, *Prompt Engineering*, *Retrieval-Augmented Generation (RAG) Explained Simply*, *Machine Learning Pipeline*, *AI Security*, *Data Governance for AI* |
| Identify benefits, capabilities, and opportunities for Microsoft's AI apps and services | 35 to 40% | *Copilot or an Agent*, *Copilot Grounding*, *Drafting &amp; Analyzing Business Content With Copilot*, *Deploying AI Assistants*, *Microsoft Foundry*, *Foundry IQ (Azure AI Search)*, *Content Understanding &amp; Document Intelligence*, *Azure Speech &amp; Translator*, *Securing AI Workloads in Azure* |
| Identify an implementation and adoption strategy for Microsoft's AI apps and services | 20 to 25% | *AI Ethics &amp; Responsible AI (NIST AI RMF)*, *AI Governance &amp; Frameworks*, *AI Acceptable Use*, *Shadow AI*, *Reporting &amp; Usage Analytics*, *Running Copilot* |

**Why AB-731 now, and from which version.** §215's queue named it as the next wave if a path still fit. Fetched again in
this wave, the guide measures skills as of January 11, 2027, was last updated November 17, 2026, and is word for word
the copy the hundred-and-ninety-fourth wave fetched. Its change log marks the audience profile and three groups *Minor*,
among them the Copilot group, retitled from *Microsoft 365 Copilot and Microsoft Copilot* to *Microsoft Copilot*. With
it, all seven AB exams the plan names have a path: AB-100, AB-410, AB-620, AB-650, AB-730, AB-731 and AB-900.

**A leader's exam, on a site written for the people who build.** AB-731's candidate is a business decision-maker who
guides AI transformation, is familiar with Microsoft 365 services, Microsoft Foundry and general AI capabilities, and is
not expected to write any code, in the guide's words. The site's AI topics are written for practitioners, but most of
what such a candidate is asked to recognize is in them: what generative AI is beside other AI, what it costs, where it
fails and how grounding helps, and the Microsoft products it arrives in. The path reads them in the guide's order and
leaves the engineering to the steps.

**The count, and what reading the hits changed.** Fifty-eight terms were taken from the guide's thirty-nine bullets, in
the guide's words where it names a feature and as the feature that does the job where it names a task, and the first
count found 16 absent. Each pattern's hits were read before the count stood, and thirty-seven patterns changed: fifteen
narrowed, thirteen widened and nine both. The narrowed ones had found the wrong sense of a common word. *An AI council*
found works councils, EC-Council, the ITI Council, the American Council on Education, Copilot's own Model Council and a
Scrum steering group, and none of them is an AI council. *Researcher or Analyst* found security researchers and SOC
analysts. *Pay-as-you-go for agents* found SQL Server's, virtual machines', Microsoft 365 Backup's, Teams Phone's and
FinOps' pay-as-you-go. *Tokens as a cost driver* found honeytokens, a token bucket and hardware-bound credentials. The
widened ones had missed the site's own words. *Generative AI and other types of AI* missed the site's nesting, AI ⊃ ML ⊃
Deep Learning ⊃ LLMs, each a circle inside the larger one. *An integrated solution's risk mitigation* missed Enterprise
Data Protection, which the site capitalizes as Microsoft does, and the first probe for it did not. *Scenarios when
machine learning adds value* missed the tasks the site gives each kind of learning, from spam and fraud detection to
customer segmentation. And one pattern needed a second correction: *data type*, widened to structured and unstructured
data, then found a Fabric lakehouse that mixes the two, a store's data rather than a model's, and was narrowed back to
the ML pipeline's and Content Understanding's. The second count found 8 of 58 absent: an AI investment's return in the
first skill area, none in the second, where Azure Vision is named once, and seven in the third: an AI council,
reliability and safety as a principle, inclusiveness, an adoption team, barriers to adoption, an AI champions program
and commitment tiers. A script compared the two counts' patterns and found every changed one marked and no unchanged one
marked.

**The four gaps.** The first is the return on a generative AI investment: the site prices tokens, seats and Copilot
Credits, and has a one-page business case and total cost of ownership for IT in general, neither of which names AI, and
no topic weighs an AI investment's return. The second is Foundry Tools beyond speech, search and documents: Azure Vision
is named only among the services that share a Foundry resource, and the commitment tiers Foundry Tools are sold in
appear nowhere, beside the pay-per-token and provisioned deployments the site has for models. The third is Microsoft's
own responsible AI principles: the site's six goals are one common grouping, with sustainability among them, so
inclusiveness, and reliability and safety as one principle, are never named, and neither is an AI council to guide
strategy and oversight. And the fourth is an adoption program: an adoption team, the common barriers to adoption and an
AI champions program; the site's nearest are a pilot group, shadow AI's sanctioned path, usage reports that count
activity, which is not adoption, and a security champions program.

**Each claim in the blurb was checked against its step**, 42 on 28 steps, every step carrying at least one, and four of
the gaps' claims against the topics they name. One phrase was corrected on reading its step, before the check ran:
*versions of Microsoft Copilot that can automate business processes* is, in *Copilot or an Agent*, how Microsoft
describes agents, not Copilot, and the blurb says so.

**A name in transition.** The certification page carries a note that the guide does not: Microsoft has renamed Microsoft
365 Copilot to Microsoft Copilot, exam questions may still use the old name, and the old name remains the license's. The
site uses *Microsoft 365 Copilot* 24 times in 11 topics, all in `m365`, and *Microsoft Copilot* 38 times in 12, and
`data/renames.json` has no entry for it. The rename cannot be a blind replacement, since a sentence that names the
license must keep the old name, so it is a wave of its own: Learn's announcement read first, each of the 24 uses sorted
into the product or the license, the product's renamed and the license's kept, and an entry in the registry with the
license's uses allowed.

**The queue.** AB-731's four gaps wait on the page budget with AB-620's eight, AB-410's seven and AB-100's four. The
path cost the page 5,531 bytes and 7,596 are left, room for about one topic at the average, and `tools/page_budget.py`
prices the next stop, 16.0 MB; raising it is the owner's decision, as the move to 12.0 MB was. The next wave is the
Microsoft Copilot rename, which costs nothing and should save a few bytes, since each renamed use is four characters
shorter.

## 217. What shipped — the two-hundred-and-twelfth wave, Microsoft Copilot's new name where the site meant the product

Recorded below as *Session — the two-hundred-and-twelfth wave, a rename that stops at the license*. Eleven of the site's
24 uses of *Microsoft 365 Copilot* now say *Microsoft Copilot*, the thirteen that name the license, a feature or the
past keep the old name, one sentence says why, and `data/renames.json` holds the rename with seven allowed phrases, so
the renames gate can tell the two apart from now on.

| Kind | Uses | Where |
|---|---|---|
| The product, renamed | 11 | The settings topic's title, now *Microsoft Copilot Settings — Where Each Control Lives, Web Search &amp; the AI Providers That See Your Data*, and its six cross-references, in *Copilot Grounding*, *Copilot or an Agent*, *Copilot Memory*, *Drafting &amp; Analyzing Business Content With Copilot*, *Copilot Cowork* and *Running Copilot*; Purview DLP's location for Copilot, Copilot Chat and Cowork; Communication Compliance's coverage of Copilot and Copilot Chat prompts and responses; a user's interaction with Copilot as an audit record; and Agent Builder's *New agent* in Copilot |
| The license, kept | 10 | Personal voicemail's license in *Teams Phone Calling Features*; Analyst's licensed users and the paid users of the Word, Excel and PowerPoint agents in *Copilot or an Agent*; Support's older page on making files from Chat in *Drafting &amp; Analyzing*; Cowork's license; and the *(Basic)* and *(Premium)* experiences, four times in *Copilot Grounding* and once in *Copilot or an Agent* |
| A feature's own name, kept | 2 | Communication Compliance's template *Detect Microsoft 365 Copilot and Copilot Chat interactions*, Purview's name for it, and *Microsoft 365 Copilot connectors*, the connectors' |
| History, kept | 1 | *Administering Agents*, where an older page and the October 2025 training file a report under the old name |

**What Learn says, and where it has not caught up.** Three Microsoft pages state the rename, all fetched and read in
this wave. *Deploy the unified Microsoft Copilot application*, updated November 27, 2026, says the Microsoft 365 Copilot
app is now called Microsoft Copilot, with an updated name and icon and the same experience. The AI Transformation Leader
certification page, read in the last wave, says Microsoft has updated the product name and that the old name remains
applicable to the license. And *Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers*, updated
December 9, shows the split in one sentence: a tenant with at least one Microsoft 365 Copilot license gets Microsoft
Copilot adoption insights. Copilot's own documentation has moved: *Data, Privacy, and Security for Microsoft Copilot*,
updated December 9, says *Microsoft Copilot* 68 times and the old name never. Three other sets have not. Purview's page
on AI protections is still titled for Microsoft 365 Copilot, and *Learn about data loss prevention* lists the location
as *Microsoft 365 Copilot and Copilot chat (preview)*; *Federated connectors overview*, updated December 3, says
*Microsoft 365 Copilot* 19 times and the new name never; and AB-900's study guide is still titled *Microsoft 365 Copilot
and Agent Administration Fundamentals*, which is why that path's name keeps it. The certification page warns of the same
transition: exam questions may still use the old name for the product. So the site renames the product wherever a
sentence names the product, and keeps the old name where a sentence gives it as the name of a license, a template, a set
of connectors or an exam. A DLP location and a compliance policy's coverage are sentences about the product they cover,
so both changed, though Learn's DLP page still prints the location's old label; a template and a connector set are
things a reader looks up by the name Microsoft prints, so both kept it. The sort was read twice: the first pass renamed
DLP's location and kept Communication Compliance's coverage, the second saw the two sentences say the same kind of thing
and moved the second to match.

**The sentence that says why.** *Copilot Grounding*, where the three licensed experiences are named, now adds that
Microsoft has renamed the product, and the app with it, but that the old name stays on the license, and so on two of the
three experiences, *Microsoft 365 Copilot (Basic)* and *(Premium)*, as Learn's *Microsoft Copilot overview* still calls
them. It is a dated span with its anchor, the only words this wave added.

**The slug moved, and the links followed it.** The retitled topic's slug changed with its title, from
`microsoft-365-copilot-settings-where-each-control-lives-web-` to
`microsoft-copilot-settings-where-each-control-lives-web-sear`. `tools/fix_topic_names.py --aliases-only` recorded the
move in `data/slug-aliases.json`, 166 aliases now, so a shared link and the progress stored under the old id follow it,
and its six path steps, its sixteen entries in `data/related.json` and its five census expectations moved with it.

**What the gates caught.** With the entry in the registry, the renames gate flagged two uses the sort had kept. The
voicemail license's allowed phrase did not match because the source broke the line between *Copilot* and *license*, and
the gate reads the text as written, so the line was rewrapped. And the history in *Administering Agents* sat a few
characters outside the gate's 90-character window of the new name, so it now says the October 2025 training put the
report under *the old name, Microsoft 365 Copilot*, which the gate reads as history and a reader reads as the reason for
the old name. The registry's `since` is November 2026, the month of the earliest dated Learn page found that states the
rename, not the date of an announcement, which this wave did not find.

**What the census caught.** Two queries were added before the edit and opened at **0 of 2**, both finding other cards;
both close answered. *microsoft copilot settings*, which found 29 topics before the title moved, now finds the seven
that carry the title as a phrase, the topic and the six that cite it. *microsoft 365 copilot renamed*, which no topic
answers whole, relaxes to *365*, *copilot* and *renamed* and finds the grounding topic among five. A third, *microsoft
365 copilot new name*, was written and dropped before the edit, since it already found the grounding topic among 23
through a *new* and a *name* elsewhere in it. The census after the build found one query one card wider, *rename a
copilot chat*, 4 to 5, through *renamed* in the new sentence, keeping its first card, and nothing else moved but the
renamed slug in four rows.

**The queue.** The wave cost the page 1,047 bytes, the new sentence and its anchor and the alias outweighing the four
characters each renamed use saves, and 6,549 are left, room for about one topic. The gaps of AB-731, AB-620, AB-410 and
AB-100 still wait on the page budget. The next wave is two dated sentences the expiry scan reads as still coming.
*Building a Power BI Report* says the Q&amp;A visual is scheduled to be deprecated in December 2026, which is now, from
the visualizations overview, while *Patterns &amp; Trends in Power BI*, written from Q&amp;A's own pages, says every
Q&amp;A feature goes away in February 2027, so the site disagrees with itself. And *Running Copilot* says commercial
tenants cannot change Targeted release's membership from November 2026, a month past, with retirement in January 2027.
Learn is read again for each, and the tense or the date changes.

## 218. What shipped — the two-hundred-and-thirteenth wave, a Q&amp;A date the site gave twice and a pilot that keeps its shape

Recorded below as *Session — the two-hundred-and-thirteenth wave, two dates read again and a verdict that was wrong*.
Four topics were corrected in place, and no topic was added. Two Power BI topics gave two dates for the end of Q&amp;A,
December 2026 from the visualizations overview and February 2027 from Q&amp;A's own pages; both now give February 2027,
and the one that quoted the overview says where the other date comes from. Two `m365` topics are brought up to Targeted
release's present: its enrollment frozen since November 2026, its retirement in January 2027, and the Standard or
Deferred choice moving to the Organization profile tab. And *Running Copilot*'s verdict, which said a Targeted release
pilot had no successor of the same shape, now gives Microsoft's own mapping, which keeps it.

| Topic | Was | Now | Learn |
|---|---|---|---|
| *Building a Power BI Report* | The Q&amp;A visual, which *drew* a chart, *scheduled to be deprecated in December 2026* | It goes away with the rest of Q&amp;A in February 2027, by Q&amp;A's own pages, which recommend Copilot instead, though the visualizations overview still has it scheduled to be deprecated in December 2026 | *Create a Q&amp;A Visual in a Report*, updated August 31, 2026; *Overview of visualizations in Power BI*, November 19 |
| *Power BI Report Interactivity* | The Q&amp;A button's row, with no date | *Q&amp;A is going away in February 2027* | *Q&amp;A for Power BI business users*, updated July 23 |
| *Org Settings &amp; Enterprise Applications* | Release preferences sets Standard release, Targeted release for everyone or Targeted release for selected users | Frontier, Standard or Deferred release, with user and group exceptions, and in government clouds Standard or Targeted release; rolling out since mid-November 2026, with Targeted release's users shown and frozen | *Set up the Standard or Targeted release options for Microsoft 365 services* and *Configure new Standard and Deferred release options for Microsoft 365*, both updated November 17 |
| *Running Copilot* | Commercial tenants *cannot change its membership from November 2026*; *Copilot's own general-availability updates* follow the Standard or Deferred choice, *set on the Copilot settings page* | Since November 2026 no one can be added, removed or changed, it will be retired in January 2027, its users fall back to the Standard or Deferred choice, and that choice is moving from the Copilot settings page to Release preferences on the Organization profile tab, beside Frontier | *Configure new Standard and Deferred release options*; *Plan for the retirement of Targeted release in Microsoft 365*, updated October 7 |
| *Running Copilot*'s verdict | *Move any Targeted release pilot before January 2027*, since it *has no successor of the same shape* | *Rebuild any Targeted release pilot before its retirement in January 2027*: Targeted release for selected users has a successor of the same shape, the organization on Deferred release and the pilot users on Standard release | *Plan for the retirement of Targeted release* |

**What Learn says about Q&amp;A, and what could not be read.** Seven en-us pages on Q&amp;A itself, the Q&amp;A visual,
the introduction, *Q&amp;A for Power BI business users*, the tutorial, best practices, limitations and the tooling
introduction, and the en-au and en-gb copies of three of them, all say Q&amp;A experiences are going away in February
2027 and recommend Copilot for Power BI. Only the visualizations overview says the Q&amp;A visual is scheduled for
deprecation in December 2026, and it is the most recently updated of them, on November 19, while the Q&amp;A pages were
last updated between May 22 and September 10. The post the Q&amp;A pages link for details, on the Fabric community site,
answered an automated fetch with a JavaScript challenge, and so did the older Power BI blog address; its own address
calls it a February 2027 timeline update, and that is all of it this wave read. So the dates are not settled by which
page changed last: the Q&amp;A pages are the ones about Q&amp;A, they agree with each other in three locales, and the
post they cite is named as the update. The site gives February 2027 and names the overview's date beside it, so a reader
who meets the other date knows where it comes from. The buttons page, updated December 1, 2025, describes the Q&amp;A
button with no notice, but *Q&amp;A for Power BI business users* names the Q&amp;A button as one of the two ways Q&amp;A
reaches a report, under the same notice, and it is the buttons topic's source. *See What's New in the November 2026
Power BI Update*, updated November 17, adds two more retirements, standalone Copilot by the end of January 2027 and
app-scoped Copilot in January 2027; the site describes neither, so nothing changed for them.

**What Learn says about Targeted release.** *Plan for the retirement of Targeted release in Microsoft 365* gives three
dates: now, review the Standard and Deferred preferences; November 2026, administrators can no longer add users to,
remove users from or modify Targeted release; January 2027, it retires and its users get features through their Standard
or Deferred preference. Its table maps each old setting to a new one: Targeted release for everyone to Standard release,
or Deferred if more time is needed; Targeted release for select users to Deferred release with the validation, support
or pilot users assigned to Standard release, *to preserve using an early production validation group*; and Standard
release to no change. That row is what the old verdict missed. *Configure new Standard and Deferred release options*
says the unified release preferences experience is rolling out gradually from mid-November 2026 and may not have reached
a tenant, that the old place for the choice, Copilot ▸ Settings ▸ View all ▸ Copilot Release Preferences: General
Availability, retires for commercial clouds when the new one arrives, and that the choice covers new Outlook, Outlook on
the web, OneDrive, SharePoint, Office for the web, Teams and the admin center, not Microsoft 365 Apps. It does not say
Copilot's own updates follow the choice, which is what the site had read into the setting's name, so the sentence now
says where the choice is set and no more. Both release pages also call the Microsoft 365 Roadmap the Microsoft Copilot
Roadmap, formerly the Microsoft 365 Roadmap and AI at Work Roadmap; the site names neither.

**What the census caught.** Three queries were added before the edit and opened at **0 of 3**, two zeros and a miss; all
three close answered, 2,453 of 2,475 in all. The census after the first build caught three older queries the draft had
moved. *targeted release retired* and *q&amp;a visual deprecated* went to zero when *retired* and *deprecated* left
their cards, and both words went back. *the log says success and the data is wrong* went from 20 to 53: the old
verdict's *successor* had gone, so *success* was in one card fewer, *says* crossed the relaxation's ratio of four to the
rarest word and was dropped, and the conjunction lost a word. Putting *successor* back was not a trick on the search,
because the new verdict answers the old one, so it now says in so many words that the pilot *has a successor of the same
shape*, and the query went back to 20. A first fix for it, rewording *says* out of the Building topic, did nothing and
was kept only because *scheduled* went back with it, which returned four *schedule* queries to their old counts. What
moved for good: *deferred release*, *organization profile tab* and *release preferences* narrow from 8, 11 and 4 to the
two topics that now hold each phrase, and three queries gained one card each, *Running Copilot* through *mapping* and
the org-settings topic twice through *exceptions*.

**The queue.** The wave cost the page 2,107 bytes, most of it in fact anchors, which ship in the page, and 4,442 are
left: `page_budget.py` still says room for about one topic at the average, and the next correction waves should keep
their anchors to the claims the prose makes. The gaps of AB-731, AB-620, AB-410 and AB-100 still wait on the page
budget. The next wave is *Azure Application Gateway &amp; Front Door*, which says the v1 SKUs reached retirement on 28
April 2026 and that Microsoft *will delete the v1 gateways nobody migrates once it has given notice*: Learn is read for
whether that notice has been given, and the tense or the date changes.

## 219. What shipped — the two-hundred-and-fourteenth wave, a deletion the site still had in the future

Recorded below as *Session — the two-hundred-and-fourteenth wave, one FAQ answer read and one clause brought up to it*.
One topic was corrected in place, and no topic was added. *Azure Application Gateway &amp; Front Door* said the v1 SKUs
had reached retirement and that Microsoft *will delete the v1 gateways nobody migrates once it has given notice*.
Learn's FAQ, updated December 2, 2026, says decommissioning of the remaining v1 gateways has begun, and the clause now
says so, with the migration page's account of what decommissioning does to a gateway that is still running.

| Topic | Was | Now | Learn |
|---|---|---|---|
| *Azure Application Gateway &amp; Front Door* | The v1 SKUs reached retirement on 28 April 2026, *without support or an SLA since*, and Microsoft *will delete the v1 gateways nobody migrates once it has given notice* | They are *no longer supported or covered by an SLA*, and decommissioning of the remaining v1 gateways has begun: they can see traffic disruptions as Microsoft blocks their data path, and Microsoft deletes those nobody migrates once it has told their owners when | *Frequently asked questions about Application Gateway*, updated December 2, 2026; *Migrate from Application Gateway V1 to V2*, August 27 |

**What Learn says.** Five pages, read for what they say about v1. The FAQ answers *Is Application Gateway v1 SKU
supported?* with no: the v1 SKU was retired on April 28, 2026, is no longer supported, and its owners should move to v2
as soon as possible, *because decommissioning of the remaining v1 gateways has begun*; v1 behavior described elsewhere
in the FAQ applies only to gateways not yet migrated. *Migrate from Application Gateway V1 to V2*, the page the topic's
second anchor cites, says what it said in November: remaining v1 deployments can see traffic disruptions as Microsoft
blocks the data path and deletes the resources, Microsoft will tell each customer the timeline for deleting their v1
deployments, and after that notice it deletes those not migrated. Its metadata still carries August 26 and its footer
says August 27, and the anchor now cites the footer, as the site's anchors do. *What is Azure Application Gateway?*,
updated September 10, still says the v1 SKUs *retire on April 28, 2026, and are no longer supported*, and that gateways
not migrated *might experience traffic disruption as the underlying hardware is decommissioned*; the topic's first
anchor quotes it as it stands, so it was left alone. *What is Azure Application Gateway v2?*, the same date, says V1
*retired on April 28, 2026*, and *Frequently asked questions about Application Gateway V1 retirement*, updated May 1,
says what the migration page says, that workloads on v1 face service disruption as Microsoft blocks the data path and
deletes the resources. No page says when a given gateway will be deleted or how far decommissioning has gone, so the
clause says only that it has begun, and keeps the order the migration page gives: notice to the owner, then deletion. No
other topic makes a claim about v1; the WAF topic's two mentions of WAF_v2 are about where a policy attaches, and they
stand.

**What the census caught.** Three queries were added before the edit and opened at **0 of 3**, two zeros and a miss; all
three close answered, 2,456 of 2,478 in all. *is application gateway v1 still supported* had found three SAP topics
through *supported*, a word the topic did not have, since it said *without support*; it now finds the topic beside them,
because the topic says *no longer supported*, as the FAQ and the overviews do. The census after the first build caught
two things the draft did. *application gateway v1 traffic disruption* stayed at zero, because the draft said *can be
disrupted*, and *disrupted* does not hold *disruption*; the clause took the migration page's own *traffic disruptions*.
And *custom themes*, recorded as wide at 191, went to 192: the search's `-es` rule offers both *theme* and *them* as
singulars of *themes*, and the draft's *traffic through them* put a four-letter *them* in the card that has *custom
probes*. The clause says *they* instead, and the second census moved nothing but the three new queries.

**The queue.** The wave cost the page 368 bytes and 4,074 are left: `page_budget.py` still says room for about one topic
at the average. The gaps of AB-731, AB-620, AB-410 and AB-100 still wait on the page budget. Every fact anchor on the
site was checked in November or December 2026, so the next corrections are not found by age. They are found by the
pages: the next wave takes the topics whose `volatile` spans were last checked in November, finds each Learn page their
anchors cite, and re-reads the ones Learn has updated since the date the anchor gives.

## 220. What shipped — the two-hundred-and-fifteenth wave, twelve pages Learn changed in December, read again

Recorded below as *Session — the two-hundred-and-fifteenth wave, the pages found by their dates and four claims they no
longer make*. Four topics were corrected in place, ten anchors whose claims still hold were dated to the pages' December
versions, and no topic was added. §219's queue named the method, and this is the first wave to use it: start from the
133 cards that carry a `volatile` span last checked in November 2026, take the Learn pages their anchors cite, 174
distinct titles, and read again only the pages Learn has changed since.

**How the pages were found.** Learn's search API, asked for each cited title in quotes, matched 91 of the 174 to a page
and gave each a date. 82 of those dates were later than the date the anchor cites. The API's date is not the page's own:
it dates *Zero Trust adoption framework overview* March 26, 2026, and the page still says May 5, 2025 at its foot, which
is what the site cites. So each of the 82 pages was fetched and its own *Last updated on* read. 50 are newer than the
date their anchors give; 12 of them were updated in December 2026, after every November check, and this wave read each
of those twelve against every claim beside it.

| Page | Updated | Cited | What the site does now |
|---|---|---|---|
| *Microsoft Cybersecurity Reference Architectures (MCRA)* | December 12 | November 10 | Corrected: the latest release is December 2026's |
| *Guardrails and controls overview in Microsoft Foundry* | December 11 | November 2 | Corrected: the override rule is for prompt agents; its preview span and second anchor hold |
| *Manage agent registry in Microsoft 365 admin center* | December 10 | November 6 | Holds; the anchor takes the page's new heading |
| *Setup - Auto Attendant* | December 10 | November 30 | Corrected: the page no longer carries its daylight-saving warning |
| *Planning - Overview of voice applications* | December 8 | November 30 | Holds, both anchors |
| *Configure Azure AI Gateway in your Foundry resources* | December 7 | November 9 | Holds |
| *Configure call forwarding and delegation settings* | December 7 | March 16 | Holds |
| *Virtual network flow logs* | December 7 | February 10 | Holds |
| *Native execution engine for Fabric Data Engineering* | December 5 | October 1, 2025 | Corrected: the benchmark is gone and JSON is added |
| *What is Azure Document Intelligence in Foundry Tools?* | December 3 | September 8 | Holds |
| *Manage Copilot Cowork for your organization* | December 2 | November 17 | Holds |
| *Enable external threat detection and protection for Copilot Studio custom agents (preview)* | December 1 | June 1 | Holds, and its span with it |

**The four corrections.** *Microsoft's Security Frameworks* said the latest MCRA, *published in June 2026, added
Microsoft Agent 365 and Microsoft Foundry*. The page now offers a December 2026 release, whose key changes start with a
Security Rapid Modernization Plan, the top ten security priorities as AI increases the speed and scale of attacks, and
add AI applications and agents as an attack surface in the attack-chain diagrams; the span says that, and the list of
diagrams gains AI security and data security, which the page now lists. The site's other RaMP, the Zero Trust one whose
address now opens SAF's technologies page, is a different plan, and its sentence stands. *Securing AI Workloads in
Azure* said an agent's guardrail *fully overrides its model's*. The page now gives that rule for prompt agents that
don't use the Microsoft Copilot harness, and says a hosted agent uses a guardrail at its boundary only when its
definition includes `rai_config`, while its model calls still use the model deployment's guardrail; the sentence now
gives both. *Teams Voice Applications* said *Microsoft's setup page warns* that Alberta, British Columbia and Manitoba
kept daylight saving time after 1 November 2026, so auto attendants serving them needed their time zone changed by hand.
The setup page, updated December 10, no longer says so, and no Learn page this wave found says what an auto attendant
should do now; *Canadian time zone changes: guidance for Fabric schedules*, updated October 30, still says the regions
remain on permanent daylight saving time. So the clause keeps the fact, cites the Fabric page for it, and says only what
follows from the setup page's own rule that the time zone sets the business hours: at the old offset they run an hour
out. *Fabric Lakehouses &amp; Spark* said that *in Microsoft's TPC-DS benchmark at scale factor 1000* the native
execution engine *ran up to six times faster than open-source Spark*. The page no longer gives a figure; it says actual
results vary by workload and that the gain is most notable for computationally intensive queries that don't trigger the
fallback, and it now lists JSON beside Parquet, Delta and CSV. The sentence says what the page says.

**The eight that hold.** Each was read against every claim its anchors make, and each of their nine anchors now cites
the page's current date and says it was checked in December, as does the guardrails topic's second anchor, on Azure AI
Content Safety's classifiers, and its span on what is still in preview. *Manage agent registry* changed its heading from
the title the anchor cited, and the anchor follows it. The Copilot Studio card's span, that threat detection is set
*under Security, Threat detection, while the feature is in preview*, was read again on the same page and is dated
December with it.

**What the census caught.** Four queries were added before the edits and opened at **1 of 4**, three zeros; all four
close answered, 2,460 of 2,482 in all. The census after the first build caught one older query one card wider: *how long
do we keep backups*, 29 to 30, because the draft's auto attendant *keeps its hours*, and *keeps* holds *keep*; the
clause says the attendant *needs a time zone at the new offset* instead, and the second census moved nothing else of
that kind. Eight older queries narrow by one card each, and each lost card had matched only through a word the
corrections removed: the MCRA topic's *Microsoft Foundry*, the voice topic's *setup page* and *changed by hand*, and the
lakehouse topic's *open-source Spark*. Three gain the guardrails topic, *prompt agent* and *hosted agent* from 2 to 3
and *copilot harness* from 1 to 2, because the topic now says how each kind of agent is judged.

**The queue.** The wave cost the page 707 bytes and 3,367 are left, most of the cost in the two anchors that now carry
the December pages' rules. The gaps of AB-731, AB-620, AB-410 and AB-100 still wait on the page budget. The method has
three remainders, each a wave. 38 pages have a footer newer than their anchor's date but not later than November; most
of those dates predate the November checks, so the anchor probably cited the page's metadata and not its footer, and
each needs reading to say which. 83 titles were not matched by the search, most because the site cites a page's heading
and the search returns its title, as with *Migrate from Application Gateway V1 to V2*, whose title is *Application
Gateway V1 retirement and migration to V2*; they need matching by address. And 48 of the 133 cards cite no Learn page at
all, so their pages, at CompTIA, NIST and the vendors, need another way to find what changed. The next wave takes the
38.

## 221. What shipped — the two-hundred-and-sixteenth wave, the ten pages Learn changed in November, read again

Recorded below as *Session — the two-hundred-and-sixteenth wave, ten November pages and two claims made exact*. Two
topics were corrected in place, nine anchors whose claims still hold were dated to their pages' current versions, and no
topic was added. §220's queue left 38 pages whose footer is newer than the date their anchor cites but not later than
November. This wave reads the ten of them that Learn updated in November 2026, the month every one of their anchors was
checked, because a page that changed after its check would show there first; and one more, *How requests get matched to
a route configuration*, which sits on the same card as two of them. The pages were the copies §220's wave fetched on
December 12 for their footers.

| Page | Updated | Cited | What the site does now |
|---|---|---|---|
| *Overview of Microsoft 365 Backup* | November 21 | November 20 | Holds, and its span on the admin center with it |
| *Set up Cloud Voicemail* | November 18 | March 15 | Holds, and its span on voicemail triage with it |
| *Azure Front Door (classic) retirement FAQ* | November 17 | May 4 | Corrected: the span gives the two cutoff dates apart |
| *Built-in evaluators reference* | November 17 | September 9 | Holds, and its preview span with it |
| *Monitor agents with the Agent Monitoring Dashboard* | November 17 | November 11 | Holds |
| *What is Azure Managed Redis?* | November 17 | November 9 | Holds |
| *Plan Direct Routing* | November 12 | September 10 | Corrected: the signaling ranges gain the IPv6 one |
| *Managing AI experiences enabled by usage-based billing* | November 11 | October 30 | Holds, and its span on the admin center path with it |
| *Secure your origin with Private Link in Azure Front Door Premium* | November 11 | September 24, 2025 | Holds |
| *What is Azure Speech?* | November 2 | October 2 | Holds |
| *How requests get matched to a route configuration* | May 1 | April 30 | Holds |

**The two corrections.** *Teams Direct Routing* said the SBC's firewall should admit *Microsoft's whole Teams signaling
ranges, 52.112.0.0/14 and 52.120.0.0/14*. *Plan Direct Routing* now gives IPv6 names for the three connection points,
sip.ipv6.pstnhub.microsoft.com and its secondary and tertiary counterparts, and says they resolve to 2603:1063:400::/40,
so a firewall built from the sentence would admit only the IPv4 part of what it calls the whole. The sentence now names
the IPv6 range, and its anchor says where the range comes from. *Azure Application Gateway &amp; Front Door* said Front
Door (classic) *has accepted no new profiles or domains since 15 August 2025*. That date is the comparison page's note,
which says both stopped then. The same page's own retirement table gives 31 March 2025 as the cutoff for creating new
Front Door (classic) resources, and the retirement FAQ says none can be created starting 1 April 2025. The span now
gives the two dates apart, no new profiles since 1 April 2025 and no new domains since 15 August 2025, and the FAQ's
anchor carries the April date.

**The nine that hold.** Each was read against every claim its anchor makes, and each anchor now cites the page's current
date and says it was checked in December. Four spans were read on the same pages and are dated December with them: the
Backup card's *Microsoft 365 admin center*, the voicemail card's sentence on triage, the evaluators card's list of what
is in preview, and the billing card's *Copilot ▸ Cost Management*. The Speech card's span was left at November: its
batch timings and MAI-Transcribe-2 come from pages this wave did not read. Five pages now say more than the site does,
and none of it was added, for the page budget's sake: Backup's scale limits, a million items and a hundred policies per
workload; triage of shared voicemail, which needs usage-based billing and no Copilot license; four agent evaluators in
preview that the site does not name, Customer Satisfaction and three that combine several evaluators into one, with
audio and rubric evaluators beside them; a spending policy's minimum of 2,000 credits per user per month, and model
templates for Cowork; and Speech's MAI-Transcribe APIs and MAI-Voice models.

**What the census caught.** Three queries were added before the edits and opened at **1 of 3**: *direct routing ipv6*
and *teams sbc ipv6 range* found eleven cards and three, none of them the Direct Routing topic, and *front door classic
new profiles*, added to guard the Front Door topic through its correction, already found it among two. All three close
answered, 2,463 of 2,485 in all. *direct routing ipv6* relaxes to *routing* and *ipv6* and now finds the Direct Routing
topic among twelve, and *teams sbc ipv6 range* relaxes to *sbc* and *ipv6* and finds it among four. No other query
moved: the corrections add *IPv6*, *2603:1063:400::/40* and *1 April 2025*, and no older query reaches a card through
them. The build expanded IPv6 at its first use in the card, as it does every acronym, so the README's element count
moved by one, to 175,897.

**The queue.** The wave cost the page 236 bytes and 3,131 are left. Of §220's 38 pages, 27 remain, each with a footer
between 2021 and October 2026 that is newer than the date its anchor cites; route matching, read here, suggests why: its
anchor cites April 30 and its footer says May 1, a date before the November check, so the anchor's date was not read
from the footer then. The 83 titles the search did not match and the 48 cards with no Learn source wait behind them. The
next wave takes the 27.

## 222. What shipped — the two-hundred-and-seventeenth wave, the last 27 pages with newer footers, and where their dates came from

Recorded below as *Session — the two-hundred-and-seventeenth wave, 27 pages that hold and the metadata date their
anchors cited*. No topic was corrected and none was added: every claim beside the 27 pages still holds, and 30 anchors
now cite their pages' current headings and footer dates. §221's queue named the 27, the rest of §220's 38 pages whose
footer is newer than the date their anchor cites, with footers from 2021 to October 2026. Each was read against every
claim beside it, from the copy §220's wave fetched on December 12, and one more page was fetched for the second source
of an anchor that cites two.

**Where the dates came from.** Every Learn page carries two dates: the `ms.date` in its metadata, which its authors set
when they review it, and the *Last updated on* footer, which moves whenever the page is published. The site's rule is to
cite the footer. Of the 82 anchors §220 compared, 73 cite exactly their page's `ms.date`; the nine that don't are
December pages whose `ms.date` moved with the change §220's wave read. So all 38 pages with newer footers were pages
whose anchors cite the metadata date, and a newer footer said only that the page had been published again, changed or
not: two of the 38 carried a change the site had to follow, §221's Direct Routing and Front Door corrections, and this
wave's 27 carried none. *Automate threat response in Microsoft Sentinel with automation rules*, fetched here, shows the
gap at its widest: `ms.date` October 16, 2024, footer May 11, 2026.

| Pages | Anchors | What changed |
|---|---|---|
| 23 pages whose heading is the title the site cites | 24 | The footer date and a December check |
| *Microsoft Sentinel out-of-the-box content overview*, cited as *Microsoft Sentinel Content and Solutions Overview* | 2 | The new heading, the footer date, and the notice's second page dated too |
| *Manage and use different device management features on Windows Holographic and HoloLens devices with Intune*, cited as *Use Windows Holographic devices with Microsoft Intune* | 1 | The new heading and the footer date |
| *Manage servers in Windows Admin Center*, cited as *Manage Servers with Windows Admin Center* | 1 | The new heading and the footer date |
| *MDM registration error values*, cited as *MDM registration error values (MDMRegistration.h)* | 2 | The footer date only |

The MDM page keeps the title the site cites, its HTML title with the header file in it, because the error-code lookup
names it that way, as it names every Win32 reference page, *System Error Codes (0-499) (WinError.h)* among them. Twelve
spans whose claims rest only on these pages were read on them and dated December: the emergency dial string without a
plus, Machine Configuration's Linux upgrade from November 2026, Fabric's interval-based schedules and the warehouse's
bulk copy API in preview, the P SKUs' retirement, warehouse source control in preview, Permissions Management's
deprecation, the 2026-06-06 text translation API, the inbound NAT pools' dates, Sentinel's move to the Defender portal,
resource governor in SQL Server 2025's Standard edition, and BitLocker's key rotation under *Devices, All devices*. The
spans on the same cards that rest on other pages, such as Shared Calling's excluded countries and SIP Gateway's DoD
status, keep their November dates.

**What the census caught.** Nothing moved, and no query was added: the wave changed anchors, which are comments, and
`data-checked` attributes, neither of which the search reads. The census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 54 bytes and 3,077 are left. The finding changes what a footer comparison means.
Most of the site's other Learn anchors probably cite `ms.date` as these did, and against those a newer footer flags
every page published since its review, changed or not. The 55 anchors these three waves re-dated now cite footers, so
for them a newer footer will mean the page was published after the check. The other anchors take their footers as they
are next read, and until then a comparison has to check `ms.date` first. The 83 titles the search did not match and the
48 cards with no Learn source still wait.

## 223. What shipped — the two-hundred-and-eighteenth wave, the 83 titles matched by their headings, and the seven pages whose metadata date moved

Recorded below as *Session — the two-hundred-and-eighteenth wave, 83 titles matched and seven changed pages that hold*.
No topic was corrected and none was added: §220's 83 unmatched titles now each have their page, the seven of those pages
whose metadata date moved after their anchors were written still hold, and nine anchors and four spans are dated to
them.

**How the 83 were matched.** §220 searched Learn for each title in quotes and kept a result only when the result's own
title matched, and most of the 83 failed because the site cites a page's heading, which the search does not return. This
wave matched by the heading itself: a page counted only when its H1 was the cited title. 31 came from searching Learn
without quotes and fetching the first few results in turn. 49 came from fetching the address the page would have, which
Learn redirects when a page moves; *Use the Troubleshooting Dashboard to Help Users at Your Company* answered at
Intune's old address. Three needed more. *Configure an Always On VPN device tunnel* is Azure VPN Gateway's page, not the
Windows Server page at the guessed address, whose heading is *Configure VPN device tunnels in Windows client*. *Manage
emergency calling* was found through the links on the Teams emergency pages. *Usage-Based Billing and Cost Management
for Copilot Credits* is the HTML title of a page headed *Understand usage-based billing and cost management for Copilot
Credits*, found through the setup page's links; the anchor now cites the heading.

**What the dates said.** The 83 bear out §222's finding. For 76 of them the anchors cite exactly the page's `ms.date`,
and for the other seven a date that `ms.date` has since passed; where the footer and `ms.date` differ, no anchor cites
the footer. 34 of the 83 pages have not been published since the date their anchors cite, so they wait for nothing. 49
have a newer footer: the seven whose `ms.date` moved, read here, and 42 published again with their `ms.date` unchanged,
which the next wave reads.

| Page | Metadata date cited and now | What the page covers beyond the site's claims | The site's claims |
|---|---|---|---|
| *Overview of the Managed Instance link* | November 20, December 7 | Link modes and their editions, engine versions for each direction | Hold |
| *Role-based access control for Microsoft Foundry* | November 18, December 6 | Foundry Owner, the Azure portal's scope for Foundry Agent Consumer | Hold |
| *What is Mirroring in Fabric?* | August 28, November 19 | The source list | Hold |
| *Azure Content Understanding in Foundry Tools service quotas and limits* | September 11, December 3 | A fourth nested field type, the fixed table | Hold |
| *Connect to Foundry IQ (Azure AI Search) using roles* | November 25, December 4 | Caller permissions for custom skills from API version 2026-10-01 | Hold |
| *Document-level access control in Foundry IQ (Azure AI Search)* | November 23, December 8 | Push ingestion generally available, OneLake permissions in preview, enforcement from March 8, 2027 | Hold |
| *Understand usage-based billing and cost management for Copilot Credits* | October 30, December 10 | The list of services, reader roles, the Cost Management API | Hold |

**Where the claims stand.** Each page was read against every claim beside it, and each claim holds. The nearest to a
correction is the Managed Instance link: the page says that two-way replication, failback included, needs matching
engine versions, set on the managed instance by its update policy, so a managed instance on the SQL Server 2022 policy
replicates to SQL Server 2025 one way only. The site's *From SQL Server 2022 it is disaster recovery in both directions*
is still what the page says of SQL Server 2022 and 2025, and the condition is left for a wave with bytes to spend. *What
is Dataflow Gen2?* was read again because its claim shares a span with mirroring's; its footer has not moved and the
claim holds. Four spans whose claims rest only on these pages are dated December: the link's replication in each
direction, Foundry's role rename, Dataflow Gen2's CI/CD default with BigQuery mirroring, and the source permissions that
are generally available.

**What the census caught.** Nothing moved, and no query was added: the wave changed anchors and `data-checked`
attributes, neither of which the search reads. The census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 11 bytes, the billing page's longer heading, and 3,066 are left. The 42 pages
published again since their anchors' dates come next, then the 48 cards with no Learn source.

## 224. What shipped — the two-hundred-and-nineteenth wave, the 42 pages published again since their anchors' dates, all holding

Recorded below as *Session — the two-hundred-and-nineteenth wave, 42 republished pages that hold*. No topic was
corrected and none was added: every claim beside the 42 pages still holds, their 50 anchors now cite the pages' footer
dates with a December check, and the 17 spans whose claims rest only on them are dated December. §223's queue named the
42: of the 83 titles matched there, the pages published again since the date their anchors cite, with their `ms.date`
still on that date. The cited dates run from July 2020 to November 2026 and the footers from November 2024 to December
2026. *Use Azure Network Adapter to connect a server to an Azure Virtual Network* has the widest gap, `ms.date` July 14,
2020 and footer November 1, 2024.

**How they were read.** From the copies §223's wave fetched on December 13, in three passes. Each anchor's fact was
split at its semicolons into 193 clauses, and the content words of each were looked for on its page; the 11 clauses with
fewer than 85 percent of their words there were read in full. The names and numbers each anchor uses were looked for the
same way, and the eight anchors missing one were read. And every clause that gives a preview, an availability, a
retirement or a date, in 16 anchors, was read beside the lines of its page that give the same. Every miss was wording: a
hyphen, an acronym the page spells out, as with the cloud security benchmark, or another phrase for the same limit, as
with Front Door's cache expiration, which the page says *can't be greater than 366 days* where the anchor says *can't
exceed*. Each of the 17 spans was read on its page.

| The site's page | Learn pages | Anchors | Spans dated December |
|---|---|---|---|
| `cloud.html` | 29 | 30 | 10 |
| `endpoint.html` | 5 | 7 | 2 |
| `m365.html` | 4 | 9 | 3 |
| `sec.html` | 4 | 4 | 2 |

**Three that needed more than the saved text.** The tool that saves a page's text leaves out whatever the page hides
behind a tab, so the Redis retirement FAQ's section on the Enterprise tiers, which gives their retirement on March 31,
2027, was read in the page's HTML. The address of the Zero Trust Rapid Modernization Plan was fetched again and still
opens *Technologies*, the Security Adoption Framework's page, as the site says. FSLogix's prerequisites page still calls
the Kerberos change in the April 2026 Windows Server update upcoming; the site ties the change to that update and says
the storage moves first, which still holds.

**The spans that keep November.** Fourteen spans on the same cards rest at least partly on pages this wave did not read,
and keep their November dates: the deployment plan's preview, which the workflow page does not state; Azure LLM Speech,
which neither the batch transcription page nor the speech to text page names; serverless billing's start, Voice Live's
models, Git integration's permission change in February 2027, Runtime 2.0, and the knowledge sources for remote
SharePoint and MCP servers; the point-to-site extension and VPN client dates; Zebra's over-the-air path and Direct
Stream's RDP labels; the SBC's media ports; and SC-100's skills date, MCSB v2 and Exposure Management's clouds.

**What the census caught.** Nothing moved, and no query was added: the wave changed anchors and `data-checked`
attributes, neither of which the search reads. The census stays at 2,463 of 2,485.

**The queue.** The wave cost the page nothing, since every date it changed kept its length, and 3,066 bytes are left. It
closes what §220's anchor pattern could see: all 174 titles it found on the 133 cards have their pages, the pages
published since their anchors' dates have been read, and the rest have not been published since. 139 of the site's 250
spans and 1,161 of its 2,055 anchors now carry a December check. The 48 cards §220 counted as citing no Learn page come
next, and most of them do cite Learn: 33 name its pages in older anchor forms the pattern missed, with the date in
parentheses or in words, or with no date or no title at all. Ten cite other sources, from MongoDB's limits to the PCI
Security Standards Council's library, and five carry no anchor beside their spans, each of them a portal's name.

## 225. What shipped — the two-hundred-and-twentieth wave, the 42 Learn titles cited in older anchor forms, and one clause a page stopped making

Recorded below as *Session — the two-hundred-and-twentieth wave, the older anchor forms and the pages published since*.
No topic was corrected and none was added. §224's queue named the work: 33 of the 48 cards §220 counted as citing no
Learn page cite it in older anchor forms, quoting 42 titles. Each title now has its page. The seven pages published
again after the date their anchors give, and the one whose anchor gives no date and whose footer is November's, were
read with the four pages cited beside them. Every claim the cards' anchors make from them holds but one clause, which a
page no longer makes and which has been dropped. Twelve anchors now take the standard form, with their pages' footer
dates and a December check, and nine spans are dated December.

**How the 42 were matched.** As in §223, a page counted only when its heading matched. Learn's search found ten, the
addresses the titles suggest found 19, and 13 needed more: *Threat intelligence in Microsoft Defender* turned up under
Defender XDR, and its links gave *Use Intel explorer in Microsoft Defender* and *Transition to the new Threat
intelligence experience in Microsoft Defender*; the expiration policy for Microsoft 365 groups is an Entra page. One
match first went to the wrong page: *Alert policies in the Microsoft Defender portal* heads a Defender XDR page and a
Defender for Office 365 page, and the anchor names the second. Nine titles are not their pages' headings, among them
*About shared mailboxes*, now *About shared mailboxes in Microsoft 365*, and *Troubleshoot outbound sending limits in
Exchange Online*, now *Troubleshoot outbound sending limits and blocked users in Exchange Online*. All nine footers give
the dates their anchors give, so the pages have not changed since; the anchors take the headings when the pages are next
read.

**What the dates said.** The older forms date their pages the other way from the standard ones, which §222 found citing
`ms.date`. Of the 38 that give a date, 31 give exactly the page's footer, and on 17 of those the page's `ms.date` is
older: *Outbound spam protection for cloud mailboxes* has `ms.date` September 3, 2025, and the anchor gives its footer,
May 21, 2026. One gives `ms.date`, the What If tool's March 24, which the footer has since passed, and six give a date
both have since passed, because the page was published again. Four give no date, and three of those pages were last
published in 2023 and 2025. So 31 pages have not been published since the dates their anchors give, and those three not
since 2025.

| Page | The date its anchor gave | Its footer now | The site's claims |
|---|---|---|---|
| *Troubleshoot Conditional Access Policies with the What If Tool* | March 24 | August 27 | Hold |
| *Overview of the Microsoft 365 Apps admin center* | October 5 | December 1 | Hold |
| *Microsoft Copilot in Intune* | May 28 | November 16 | Hold on its card |
| *Use access policies to require multi admin approval* | July 31 | November 16 | Hold, but one clause, dropped |
| *How it works: Microsoft Entra self-service password reset* | November 10 | December 8 | Hold |
| *Restore a deleted Microsoft 365 group* | March 11 | July 30 | Hold |
| *Incidents and alerts in the Microsoft Defender portal* | September 23 | November 26 | Hold, with the legacy page |
| *Windows Admin Center overview* | None | November 19 | Hold |

**The clause dropped.** The anchor on the card about multi admin approval's approver group said that the Change Review
Agent could add suggestions for Windows PowerShell script requests. The page published on November 16 no longer names
the agent, which left the Intune admin center on August 31, as the site's card on Intune's agents already says from the
agent's own page. The card's text never mentioned it, so only the anchor changed. Its other claims, from the approver
group's rules to the 50 applications a policy can exclude, hold.

**One page that changed its wording.** The incidents overview no longer names Defender for Endpoint, Office 365,
Identity and Cloud Apps as the sources of alerts; it says they come from the many services that are part of Microsoft
Defender and from others. The legacy incidents page, which the same anchor cites, still names all four, so the claim
holds across its two pages.

**The anchors and spans.** The twelve anchors are on twelve cards: eight of the 48, and four others that cite the same
pages, two more cards on multi admin approval, one on the methods a user must register before password reset works, and
one on the behaviors of Microsoft 365 groups. Nine spans rest only on pages read here and are dated December: the What
If tool's place in the Entra admin center, the Microsoft 365 Apps admin center, the Copilot button in the Intune admin
center's banner, multi admin approval's place under tenant administration, writeback's switch in the Entra admin center,
the groups' lifetime and their 30 days of recovery, and Windows Admin Center twice. The Defender portal's address,
security.microsoft.com, keeps its November date, because neither incidents page gives it. Eight cards leave §220's 48,
all with standard anchors now; seven have no November span left, and the incidents card keeps that one.

**What the census caught.** Nothing moved, and no query was added: the wave changed anchors and `data-checked`
attributes, neither of which the search reads. The census stays at 2,463 of 2,485.

**The queue.** The wave saved the page 19 bytes, the dropped clause's 86 being more than the standard forms add, and
3,085 are left. 148 of the site's 250 spans and 1,173 of its 2,055 anchors now carry a December check. Reading
*Microsoft Copilot in Intune* turned up a claim outside the 48 that no longer holds: the card on Intune's agents says
the page, *last updated in May*, still lists all four agents, and the page published on November 16 lists only the
Vulnerability Remediation Agent. That card has no span, so no queue since §220 reached it, and none has reached the
other anchors on cards without one; 882 anchors still carry November's check. The next wave corrects the card and looks
for every other anchor that cites a page these waves found published again, in any form. Then come the 25 cards of the
48 that cite Learn and are left, for the sources the pattern can't read by title, from the Intune walkthrough's link to
the three service descriptions behind the two cards on holds; then the ten cards with other sources, and the five
whose spans have no anchor.

## 226. What shipped — the two-hundred-and-twenty-first wave, the Intune agents Microsoft's overviews no longer list, and two cards whose pages were published again

Recorded below as *Session — the two-hundred-and-twenty-first wave, one agent left on the overviews and two older
dates*. Two topics were corrected in place, *Security Copilot in Intune* and *Sensitivity Labels & DLP*, and none was
added. §225's queue named the work: the card on Intune's agents, whose claim about *Microsoft Copilot in Intune* no
longer holds, and every other anchor that cites a page these waves found published again.

**How the anchors were found.** Of the 882 anchors still checked in November, 13 quote a title that an anchor checked in
December also quotes. Eleven give the same date as the December anchor, so their pages have not changed since. Two give
an older date: *Automate threat response in Microsoft Sentinel with automation rules*, dated October 16, 2024, its
`ms.date`, where the page's footer is May 11, 2026, and *Microsoft Purview DLP for Microsoft 365 Copilot and Cowork*,
dated November 9, 2026, where the page was published again on December 9. The agents card names its sources in prose,
*both overviews*, so no title could find it; the reading in §225 did. Earlier waves recorded footers for 64 of the
titles these anchors quote, and none of those pages was published after the date its anchor gives, or, where the anchor
gives none, after September.

**The agents card.** It said that Microsoft's overview of Copilot in Intune, *last updated in May*, still listed all
four agents. The overview published on November 16 lists only the Vulnerability Remediation Agent, and so does *Security
Copilot agents in Intune overview*, published on December 1, whose anchor gave April 1. The card now says the remaining
agent is the only one the two overviews list. It had also said Microsoft's *own pages now retire* the other three, and
their pages can no longer be found: Learn's search returns none of them, and the addresses beside the remaining agent's,
under `intune/copilot/agents/`, open the overview. So the card says Microsoft retired three of them in 2026, and the
anchor that gives their retirement dates keeps its November check, since its pages can't be read again. *Vulnerability
Remediation Agent in Microsoft Intune* has not changed since May 28 and still calls the agent a public preview. The
MD-102 study guide, headed *Study guide for Exam MD-102: Managing and Securing Microsoft 365 Endpoints by using Intune*,
still lists the three agent skills in its skills measured as of October 27, 2026, so the card's last sentence holds.

**The DLP card.** It listed four controls for the Microsoft Copilot, Copilot Chat and Cowork location and called one of
them a preview, keeping external email out of Copilot's grounding. The page also calls a second one a preview: refusing
to answer a prompt that holds a sensitive information type. The version the anchor cited already said so. The card now
names both as previews. Its anchor, and the December anchor on another card that cites the same page, quoted the page's
title bar; both now quote its heading, *Learn about using Microsoft Purview Data Loss Prevention to protect interactions
with Microsoft 365 Copilot, Copilot Chat, and Cowork*.

**The Sentinel card.** Its anchor gave the page's `ms.date`; the footer says the page was published again on May 11,
2026, the version §221's wave read for the card beside it. Every claim this card makes, from the three triggers to
calling a playbook, holds on that version, and the anchor now gives its footer.

| Card | Its anchor's date, and the page's footer | What changed |
|---|---|---|
| *Of the Four Intune Agents Microsoft Documented, Three Retired in 2026* | May 28 and April 1; November 16 and December 1 | Its text and anchor |
| *DLP Can Stop Copilot From Reading a Prompt, a Labeled File or the Web, and DSPM Shows Where to Start* | November 9; December 9 | Its text and anchor |
| *Automation Rules Triage Incidents Without a Playbook, and Call One When They Must* | October 16, 2024; May 11, 2026 | Its anchor's date |

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485, with the two
cards' new text in the index.

**The queue.** The wave cost the page 273 bytes, nearly all of it in anchors, two of which now quote the DLP page's long
heading, and 2,812 are left. 148 of the site's 250 spans and 1,176 of its 2,055 anchors now carry a December check; none
of the three cards has a span. The 879 anchors still checked in November are the larger part of what no queue since §220
has reached. 607 of them cite Learn, quoting 568 distinct titles, though 26 quote none; 272 cite other sources. Earlier
waves have footers for 64 of the 568 titles, and this one looked up four more, the agents' pages; matching the other 500
to their pages by heading, as §223 did for 83, and reading those published since their anchors' dates, comes next. Then
the 25 cards of §220's 48 that cite Learn and are left, for their sources the pattern can't read by title; then the ten
cards with other sources, and the five whose spans have no anchor.

## 227. What shipped — the two-hundred-and-twenty-second wave, the 500 November titles matched to their pages, and the fifteen whose metadata date moved

Recorded below as *Session — the two-hundred-and-twenty-second wave, 453 pages found and fifteen read*. Three topics
were corrected in place, *Landing Zones & Multi-Account Structure*, *Foundry Agent Service — Prompt, Voice and Hosted
Agents, Conversations, Toolboxes, Memory & Agent Identity* and *Defender Threat Intelligence — Threat Analytics, Intel
Explorer & What a Reputation Score Means*, and none was added. §226's queue named the work: matching the 500 titles that
anchors checked in November quote, and that no earlier wave had found, to their pages, and reading the ones published
since the dates their anchors give.

**How the 500 were matched.** Each title was searched on Learn in quotes, and again without them when no result's own
title matched. A page counted when its heading was the cited title, or when its title bar was, less Learn's suffix and
the product after the last dash. 453 were matched, 406 by heading and 47 by title bar, and 47 found no page. Of the 453,
242 have not been published since the date their anchors give, so they wait for nothing; 183 were published again with
their `ms.date` unchanged; 15 have an `ms.date` later than the date their anchors give, and this wave read them; 10 are
quoted with no date, and 3 pages show no footer.

**What the fifteen said.** Nine hold as the site states them, and their anchors now give their footers. Six did not, or
not as cited.

**The Cloud Adoption Framework.** *What is the Cloud Adoption Framework?*, published again on December 1, lays out an
Azure foundation in six phases, Strategy, Planning, Architecture (Ready), Governance, Security and Management, which
eight adoption scenarios, among them migration, modernization and AI, build on. There is no Adopt phase. The card's
title said the landing zone was one phase of seven, and its text named the seven; both now give the six.

**Threat analytics.** *Threat analytics in Microsoft Defender*, published again on December 6, no longer lists the
dashboard's latest, high-impact and highest-exposure threats. It describes a dashboard card of the top threats by known
impact and by exposure, and defines a report's exposure level by the severity of the vulnerabilities and
misconfigurations the threat exploits and the number of devices that have them. The card now says that, and its table
adds cloud resources to the assets a report lists. The card above it names the same three lists from its own page,
*Threat intelligence in Microsoft Defender*, which §225's wave found unchanged since September 23.

**Foundry's agents.** *Agents in Microsoft Foundry*, published again on December 8, calls one of the hosted-agent
frameworks the Claude Agent SDK, which the card called the Anthropic Agent SDK. The page also no longer lists memory or
OpenAPI among the tools, or the step that promotes a tested toolbox version to default, so the toolbox card's anchor now
cites the overview for the tools it does name, *What is Toolbox in Foundry?* for OpenAPI, and *Memory in Microsoft
Foundry Agent Service (preview)*, unchanged since June 2, for the memory search tool. *Agent identity concepts in
Microsoft Foundry*, published again on December 9, says an agent identity acting on behalf of a user is in preview, and
the card's delegated access now says so.

**Two anchors that cited the wrong heading.** *Microsoft 365 Copilot connectors overview*, the developer page, published
again on November 16, no longer has the table of tenant, self-serve and federated configuration that the anchor quotes.
The admin page headed *Copilot connectors overview* has it, last published on October 6, the date the anchor gave, so
the anchor now cites that page, and the card holds. *Learn about the Microsoft Purview Information Protection scanner*
is now only the title bar of a page headed *Learn about the information protection scanner*, published again on November
30; its claims hold, and the anchor quotes the heading.

| Page | Date its anchor gave, and its footer | The site's claims |
|---|---|---|
| *What is the Cloud Adoption Framework?* | August 26; December 1 | Corrected: six phases |
| *Threat analytics in Microsoft Defender* | November 8; December 6 | Corrected: a dashboard card, not three lists |
| *Agents in Microsoft Foundry* | October 26; December 8 | Corrected: the SDK's name, and the tool list's sources |
| *Agent identity concepts in Microsoft Foundry* | October 28; December 9 | Corrected: delegated access is a preview |
| *Microsoft 365 Copilot connectors overview* | October 6; November 16 | Hold, on the admin page |
| *Learn about the information protection scanner* | March 26; November 30 | Hold, under the new heading |
| *How to choose the right Azure key management solution* | November 9; December 7 | Hold |
| *How to configure network isolation for Microsoft Foundry* | September 29; December 11 | Hold |
| *Use function calling with Microsoft Foundry agents* | October 15; December 5 | Hold |
| *What is Toolbox in Foundry?* | October 26; December 8 | Hold, with OpenAPI added |
| *Connect agents to Model Context Protocol servers* | November 17; December 10 | Hold |
| *Relevance in Foundry IQ (Azure AI Search)* | November 9; December 11 | Hold |
| *Firewall rules and network access control for Azure Blob, Data Lake, Queue, and Table Storage* | October 23; November 29 | Hold |
| *Statistics*, SQL Server's | September 30; December 7 | Hold |
| *Restricted management administrative units in Microsoft Entra ID* | March 4; December 7 | Hold |

**Beside the fifteen.** Two pages are headed *Statistics*: SQL Server's, which the match found, and Fabric Data
Warehouse's, which the warehouse card cites. The second was read too; its claims hold, and its footer is a day after the
`ms.date` its anchor gave. *Manage Microsoft Copilot Search*, on the connectors card, was published again on November 3
and holds. Because the Cloud Adoption Framework card was being corrected, its other pages were read as well, and all
hold: *What is an Azure landing zone?*, published again on October 1, for this card and for the two other anchors that
cite it; *Platform landing zone implementation options*, also published again on October 1; and *Azure landing zone
design areas and conceptual architecture*, published again on December 19, 2025. *Subscription considerations and
recommendations* has not been published since its anchor's date. The Zero Trust card that says Microsoft's Zero Trust
adoption framework reuses the Cloud Adoption Framework's lifecycle, from strategy to manage, describes its own page,
unchanged since May 5, 2025, and stays as it is.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485, with the four
cards' new text in the index.

**The queue.** The wave cost the page 528 bytes, nearly all of it in anchors, and 2,284 are left. 148 of the site's 250
spans and 1,198 of its 2,055 anchors now carry a December check; none of the cards read has a span. The 857 anchors
still checked in November are the larger part of what remains: 585 cite Learn and 272 cite other sources. The 180 pages
published again with their `ms.date` unchanged come next, read as §224's wave read 42; then the 46 titles no page was
found for, the 10 quoted with no date and the 3 pages with no footer; then the 26 Learn anchors that quote no title, the
25 cards of §220's 48 that are left, the ten cards with other sources and the five whose spans have no anchor. One
addition waits for bytes: *Federated connectors overview*, published again on December 3, says Copilot can create,
update or delete data through a federated connector that offers the tools, with the user's approval, where the
connectors card says only that such connectors fetch.

## 228. What shipped — the two-hundred-and-twenty-third wave, the 180 pages published again with their metadata date unchanged, and a federated connector that can write

Recorded below as *Session — the two-hundred-and-twenty-third wave, 180 pages read again and one card corrected*. One
topic was corrected in place, *Microsoft Copilot Settings — Where Each Control Lives, Web Search & the AI Providers That
See Your Data*, and none was added. §227's queue named the work: the 180 pages that have been published again since the
dates their anchors give, with their `ms.date` unchanged, read as §224's wave read 42.

**How they were read.** Four passes ran over the December copies §227's wave saved. First, every clause of the 188
anchors that cite the 180 was scored against its page; 45 of the 761 screened, in 35 titles, fell below the line, and
each was read beside the page. All hold, most of them paraphrase. One saved copy was the wrong page: the copy of
*Microsoft Defender SmartScreen* had a file name, cut to ninety characters, that its settings page shared, and the
settings page had overwritten it. The overview was fetched again into a folder of its own, none of the other 179 copies
was another page, and the card holds. Second, every number and capitalized name in those anchors was looked for on the
pages they cite. Sixteen anchors had one missing, and each was the page's own term abbreviated, pluralized or spelled
another way, a date the anchor gives for another page, or a term from the second page the anchor cites, which says it.
Third, the seventeen anchors with a preview, availability, retirement or date clause were read beside their pages; each
of their 22 markers is still there and still names the same feature. Fourth, the 133 cards that hold the anchors: the
numbers and acronyms in their visible text were looked for on every page each card cites, and none of those missing
rests on the 180; each is an acronym the page spells out, the site's own arithmetic, an example, or another source's.
None of the 133 cards has a span checked in November.

**What the footers said about the risk.** 136 of the 180 were last published before November, so the November reading
already saw the version Learn serves now; only the date their anchors gave was older. The other 44 were published again
in November or December, in the month of the check or after it, and their cards were read in full against the December
copies. All hold. Some of them added things the cards do not need: *Defender for Servers* now describes Defender Experts
for Servers; *Management groups* lists a Security group under Platform, where the card names the platform group without
its children; *How to create and configure resource accounts for Teams Rooms and panels* now says a room's user
principal name must match its email address.

**What changed in the anchors.** Each of the 188 now gives its page's heading and its footer. 187 are checked in
December. One keeps November, the anchor on *Understanding AI functionality and models in Microsoft Online Services*,
because its other source is "the Copilot settings page", which names no page to check. Sixteen of the pages had been
quoted by their title bar rather than their heading: *Partition and share GPUs with virtual machines on Hyper-V* is
headed *GPU partitioning*, *Apply mitigations to help prevent attacks through vulnerabilities* is *Protect devices from
exploits*, *Overview of Defender for Servers in Defender for Cloud* is *Defender for Servers*, *Use automated
investigations to investigate and remediate threats* is *Overview of automated investigations*, and *Microsoft Entra CBA
Overview* is *What is Microsoft Entra certificate-based authentication?*. Six more differed from their headings only in
capitals. On one anchor that was being rewritten, *Get started with content explorer* is now quoted by its heading, *Get
started with Content Explorer (classic)*, with its date kept. Five anchors in older forms were rewritten whole: *Get
started with Storage Explorer*, which gave its `ms.date` with a note, *Conditional Access: Conditions*, whose date was
in words and whose second page, *What is Microsoft Entra ID Protection?*, had none, the three-page Purview anchor on the
trainable classifiers card, the anchor on the automated investigation card in the Defender XDR incidents topic, and the
AI providers anchor.

| Site page | Pages read | Anchors given their footers | Checked in December | Of them, pages published in November or December |
|---|---|---|---|---|
| `cloud` | 95 | 98 | 98 | 24 |
| `infra` | 23 | 23 | 23 | 4 |
| `m365` | 21 | 20 | 19 | 9 |
| `endpoint` | 17 | 21 | 21 | 4 |
| `sec` | 12 | 13 | 13 | 3 |
| `data` | 11 | 11 | 11 | 0 |
| `blueteam` | 2 | 2 | 2 | 0 |

*Automation levels in automated investigation and remediation capabilities* is cited from both `endpoint` and `m365`, so
the pages column adds to 181.

**The correction.** The connectors card on the Copilot settings topic said federated connectors fetch data live through
the Model Context Protocol and index nothing. *Federated connectors overview*, published again on December 3, says that
where a connector provides the tools, Copilot can also create, update or delete data in the connected system, with the
user's approval, and that admins can audit the activity in Microsoft Purview. The card now says so, from a new anchor.
The *Drafting & Analyzing Business Content With Copilot* topic already taught the approval prompts from the same page.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485, with the
corrected sentence in the index.

**The queue.** The wave cost the page 379 bytes: the corrected sentence and its anchor added 464, and the anchors' new
headings and dates saved 85. 1,905 are left. 148 of the site's 250 spans and 1,386 of its 2,056 anchors now carry a
December check. The 670 still checked in November are what remains: 398 cite Learn, most of them pages §227 found not
published since their dates, and 272 cite other sources. Next come the 46 titles no page was found for, the 10 quoted
with no date and the 3 pages with no footer; then the 26 Learn anchors that quote no title, the 25 cards of §220's 48
that are left, the ten cards with other sources and the five whose spans have no anchor. One addition waits for bytes:
*Data-tier applications (DAC) overview*, published again on December 10, now warns that a .bacpac or .dacpac holds its
data compressed but not encrypted, so the file needs protecting, where the BACPAC card says only that it is not a
backup.

# Error codes and packaging — three items from the owner

## 1. The request

Added as written:

```
* Add to system tray an error checker search which will be Error code | system type | use of it
* Compare error code from Intune and MECM that are common involing packaging and deploying of software
* MSI, Intunewin, Exe explain in how they work
```

The page has no system tray, so the first item is read as the nearest thing it has: the row of
icon buttons at the right of the header — theme, expand all, random topic and acronym
expansions — which sits where a tray sits and does what one does. The lookup becomes a fifth
button there.

## 2. What exists, measured

| Item | What the site has | What is missing |
|---|---|---|
| 1. An error-code search in the tray | Site search, which finds a code only when some card's prose contains it, and then returns the card rather than the code's meaning | A lookup that takes a code and returns one row: the code, the system it comes from, and what it means and what to do about it |
| 2. Intune and MECM codes, compared | Two cards of codes *you will see weekly*: five in *Application Troubleshooting — Reading the IME Log* and nine in *MECM Deployment &amp; Content Troubleshooting*. Three are in both: 0x87D00324, 1603 and 1618. No card puts the two systems side by side, and 1641 appears nowhere | One table that sorts the codes by what raised them — the installer, the management agent or the platform — so the same code reads the same way in either console |
| 3. MSI, .intunewin and EXE | *Win32 App Packaging — .intunewin End to End*: one card, 3,436 characters, on the seven steps of the workflow. Nothing says what is inside an MSI, why an EXE has no standard switches, or that a .intunewin file wraps an installer rather than being one | A topic on the three by what actually installs, what Windows records afterward, and what a deployment tool can detect |

## 3. The order to do them in

1. **The readers first.** A batch in *a service desk engineer*, which already asks about
   BitLocker and Autopilot, with each want named before its topic exists.
2. **Items 3 and 2 as `endpoint` topics, 3 first.** The comparison rests on what each format
   reports when it fails, so the formats come first.
3. **Item 1 last, because it is code and its rows come from item 2.** A header button, a dialog
   with one search box, and a table of *Error code · System type · What it means*. The rows
   ship inside the page, so it works offline, and the smoke test covers it. It never says more
   than a sourced topic says: every row is a code item 2 verified.
4. **Every code is read in Microsoft's own reference before it is written** — the Windows
   Installer error list, Intune's app installation error reference and Configuration Manager's
   — and anything that cannot be confirmed there is left out rather than guessed.

## 4. The owner's reference — MSI against EXE in MECM

Added as written, as the reference items 2 and 3 are measured against. It is the owner's account
of how the Application Model treats the two formats, and it is the shape the `endpoint` topics
should have: the comparison table, the client's log trail, the pitfalls and a checklist. Its
specific claims, the error codes above all, are checked against Microsoft's documentation
before a card repeats them, and the record of the wave that writes the topics says which were
confirmed and which were not.

```markdown
# MECM Application Model: MSI vs. EXE Deployment Guide

## Overview

In Microsoft Endpoint Configuration Manager (MECM), **MSI (Windows Installer)** files integrate natively with the Application Model by automatically populating install/uninstall strings, detection methods, and return codes. **EXE (Script Installer)** files are opaque wrappers that require administrators to manually research and configure silent switches, detection logic, and return codes in the console.

> [!IMPORTANT]
> **Recommended Action:** Always prioritize vendor **MSI** installers for standard enterprise deployments. If a vendor only provides an **EXE** or requires complex pre/post-install tasks (such as closing active processes or copying configuration files), wrap the deployment using a standardized PowerShell script via the **Script Installer** deployment type.

---

## Architectural Comparison: MSI vs. EXE in MECM

When creating a Deployment Type under `Software Library > Overview > Application Management > Applications`, the MECM engine handles MSI and EXE files through two distinct workflows:

| Feature / Mechanism | MSI (`Windows Installer (*.msi file)`) | EXE (`Script Installer`) |
| --- | --- | --- |
| **Metadata Parsing** | **Automatic:** MECM reads the MSI database tables directly to extract Product Name, Version, Publisher, and Product Code GUID. | **Manual:** MECM cannot see inside the EXE wrapper. All metadata must be typed manually into the wizard. |
| **Install / Uninstall Strings** | **Auto-Generated:** Automatically populates `msiexec /i "app.msi" /q` and `msiexec /x {Product-GUID} /q`. | **Manual Research Required:** You must discover the vendor's underlying packager (InstallShield, Inno Setup, NSIS, WiX) and supply exact silent flags (e.g., `/S`, `/silent`, `/verysilent`, `/qn`). |
| **Detection Method** | **Auto-Created:** Automatically configures detection using the **MSI Product Code GUID** and optionally the `ProductVersion` property. | **Manual Configuration Required:** You must manually build a Detection Clause using **Registry Keys** (`HKLM\...\Uninstall`), **File System** (file path and version), or a custom detection script. |
| **Customization** | **Standardized:** Handled natively via Windows Installer Properties (`PROPERTY=VALUE`) or Transform files (`TRANSFORMS="custom.mst"`). | **Vendor-Specific:** Requires passing command-line arguments, answer files (`.iss`, `.ini`, `.xml`), or wrapping the EXE in a script. |
| **Return Codes** | **Standardized:** Adheres strictly to `msiexec` standards (`0` = Success, `3010` = Soft Reboot, `1641` = Hard Reboot, `1603` = Fatal Error). | **Non-Standard:** Varies wildly by vendor. Custom return codes must be manually mapped in the **Return Codes** tab of the Deployment Type properties. |

---

## Client Enforcement & Evaluation Lifecycle

Regardless of whether you deploy an MSI or an EXE, the MECM client agent processes them through the exact same local state machine, tracked in `C:\Windows\CCM\Logs`:

| Execution Phase | Client Log File | How MSI Works vs. How EXE Works |
| --- | --- | --- |
| **1. Pre-Install Discovery** | `AppDiscovery.log` | **MSI:** Queries the local Windows Installer database for the `{GUID}`. <br>**EXE:** Checks the specific File Path or Registry Key manually defined. If detected, installation is skipped. |
| **2. Content Download** | `CAS.log` & `DataTransferService.log` | Identical for both. The client downloads all files in the content source folder from the Distribution Point to `C:\Windows\ccmcache`. |
| **3. Enforcement** | `AppEnforce.log` | Executes the command line under the `NT AUTHORITY\SYSTEM` context (if set to *Install for system*). Logs the exact command string, Process ID (PID), and waits for the process to exit. |
| **4. Post-Install Verification** | `AppEnforce.log` | Immediately after the installer exits with a success code (`0` or `3010`), MECM re-runs the **Detection Method**. If a manual EXE detection rule is misconfigured, MECM throws error `0x87D00324` (*The application was not detected after installation completed*). |

---

## Common Pitfalls & Remediation

> [!WARNING]
> Always test EXE silent switches under the `NT AUTHORITY\SYSTEM` context prior to deploying to production collections to avoid hidden modal dialog prompts hanging the MECM client enforcement thread.

| Pitfall | Root Cause | Remediation |
| --- | --- | --- |
| **Error `0x87D00324` on EXE Installs** | The EXE installed successfully, but the manual Detection Method checked the wrong registry hive (e.g., 32-bit vs. 64-bit `WOW6432Node`) or wrong file version. | Verify the exact registry path in `regedit` on a test machine after installing, or select **"This registry key is associated with a 32-bit application on 64-bit systems"** in the Detection Rule window. |
| **Installation hangs for 120 minutes (`0x87D00664`)** | The EXE silent switch was omitted or incorrect, causing a hidden UI dialog box to prompt for user input under the non-interactive `SYSTEM` account. | Test the exact command line locally using `psexec.exe -i -s cmd.exe` to simulate the MECM `SYSTEM` context and verify zero UI popups appear before deploying. |
| **EXE spawns child process and exits early** | Bootstrapper EXEs often extract an underlying MSI, launch it, and immediately close the main EXE process. MECM sees the main PID close, runs Detection too early, and fails. | Extract the underlying MSI from `%TEMP%` while the EXE is open, or use a PowerShell wrapper script that waits for child processes to finish before exiting. |

---

## Pre-Deployment Verification Checklist

- [ ] Verify whether an official vendor `.msi` exists or can be extracted from the `.exe` bootstrapper.
- [ ] Test silent install and uninstall command strings locally under the `SYSTEM` account (`psexec.exe -i -s cmd.exe`).
- [ ] Validate that the Detection Method accurately reflects the installed state (Registry `Uninstall` key or primary executable `File Version`).
- [ ] Confirm custom vendor exit codes are mapped in the Deployment Type **Return Codes** tab.
- [ ] Distribute content to target Distribution Point Groups and validate `AppDiscovery.log` and `AppEnforce.log` on a pilot client.
```

## 5. What shipped — the twelfth and thirteenth waves

Recorded below as two sessions. The twelfth wrote items 3 and 2 as topics, readers first: 8
queries opened at **0 of 8** and closed at **8 of 8**. The thirteenth built item 1.

| Item | Where it went |
|---|---|
| 3. MSI, .intunewin and EXE | `endpoint` *MSI, EXE &amp; .intunewin — What Each Package Is, and How It Installs*: what runs and what Windows records for each, what a deployment tool can read from an MSI and must be told about an EXE, and testing as SYSTEM with the guide's three pitfalls |
| 2. Intune and MECM codes | `endpoint` *App Deployment Error Codes — Intune and MECM Side by Side, by What Raised Them*: three layers that raise codes, how 0x80070643 is 1603, twelve common codes with their pairs, and the two tools' return-code types and time limits side by side |
| 1. The lookup in the tray | A 🧾 ERRORS button in the header, and the `c` key, open a search over 156 codes in whichever form a console printed them, with columns *Error code · System type · Use of it*. Every row is copied from a Microsoft reference that was read, and the rows ship inside the page |
| The guide in §4 | Checked against Microsoft's pages. Confirmed: the auto-filled MSI detection, the 32-bit detection option's wording, MECM's 120-minute default run time, the return-code types, the log trail and the PsExec test, which Microsoft's own reference gives. **Not confirmed: 0x87D00664**, which appears in none of Microsoft's references, so the cards describe the timeout without a code |

**What is left.** Intune's default return codes are confirmed only by packaging vendors'
documentation, because Microsoft's page says defaults exist without listing them; the topic's
anchor says so. And the lookup knows what Microsoft's three references list and nothing else,
which is the point: a code it cannot find is one nobody here has a source for.

## 6. A code the owner found missing — 0x80070001

The owner reported *"You are missing error 0x80070001 from intune"*. The lookup did decode it, to
Windows error 1, and then found no row, because none of the three references lists error 1, and
Intune's does not print 0x80070001 at all. No other Intune page does either: 48 of Microsoft's
pages on Intune, Autopilot and Windows Update were fetched and searched, the reference and 39
Intune troubleshooting articles among them, and the code is in none. A web search found it in
Microsoft Q&A threads, which are not references and some of whose answers are machine-written, and
in pages about other products. What Microsoft does print is the two halves: *System Error Codes
(0-499)* gives error 1 as ERROR_INVALID_FUNCTION, *Incorrect function.*, and [MS-ERREF] 2.1.2 gives
the 0x8007XXXX wrapping the lookup already applies.

| What | Where it went |
|---|---|
| The row | Error 1 · *Windows* · ERROR_INVALID_FUNCTION · *Incorrect function.*, from a fourth source, `win32`, *System Error Codes (0-499) (WinError.h)*. Its first check is to find what returned the 1, which for an Intune Win32 app is the `lpExitCode` line in the IME logs, and it links to the error-codes topic. 157 codes |
| The error-codes topic | 0x80070001 added to its decoding block, with both pages as anchors |
| The IME log topic | Its table sent app installs, detection and exit codes to IntuneManagementExtension.log, and Microsoft's *Troubleshoot Win32 Apps in Microsoft Intune* now lists app installs in AppWorkload.log and the detection and applicability checks in AppActionProcessor.log. Both added, the tail command follows AppWorkload.log, and the `lpExitCode` step is from Microsoft's support tip on the Win32 app flow. Four anchors in all |
| The guard | A smoke check: 0x80070001, -2147024895, 80070001 and *incorrect function* all land on error 1. Smoke 167 → 168 |

The census did not move: 1,684 of 1,706, with one query a card wider and still answered, *the
policy says one thing and we do another*, 44 → 45, from the IME topic's *policies*.

**Left as found.** The IME topic's own code card lists 0x87D00324 and 0x87D00325, which Microsoft's
references give as Configuration Manager's, beside a *0x87D300* that is not a whole code. Intune's
not-detected code is 0x87D1041C, which the error-codes topic already pairs with MECM's. That card is
the next to correct, and its download-failure row needs a source before it can be. §7 corrects it.

## 7. The codes the pages named — fourteen without a row, four of them wrong

After 0x80070001 the question was whether it was the only one. The pages were scanned for every code the lookup
could not answer: `0x` and eight hex digits in visible text, at 0x80000000 and above, and the same digits bare inside
`<code>`, which is how one card wrote 80070774. Fourteen had no row. Microsoft's page for each was read before any row
was written, and each page's own claim was checked against it. Four were wrong, two gave a meaning no Microsoft
reference gives, and eight were right.

| Code | The page said | Microsoft says | What changed |
|---|---|---|---|
| 0x87D00269 | No content available at any distribution point | *Required management point not found*: the machine can't communicate with the MP (*Troubleshoot the Install Application task sequence step*) | *MECM Deployment & Content Troubleshooting* gives Microsoft's meaning, and content not found has its own row under its own code, 0x87D00607, from Configuration Manager's *Application installation error codes reference* |
| 0x801C03EA | Device cap / TPM | TPM attestation failed, so the join to Microsoft Entra ID with a device token failed (*Windows Autopilot known issues*). Intune's enrollment troubleshooter adds a TPM that supports 2.0 and was never upgraded to it. The device cap is 0x80180013, MENROLL_E_DEVICECAPREACHED | *Troubleshooting Toolkit & Log Reference* names both now |
| 80070774 | Name resolution | Windows error 1908, *Could not find the domain controller for this domain.* In a hybrid Autopilot join the domain controller can't be found or reached, most often because the profile sets Assign user (*Troubleshooting Windows device enrollment problems in Intune*) | The same card |
| 0x87D00227 | A ccmsetup exit code: the client could not download from the MP | Not among the return codes *Client installation parameters and properties* lists, which are six: 0, 6, 7, 8, 9 and 10. 1603, listed beside it, is not among them either | *MECM Client Health* lists the six |
| 0x80220014 | Bad or missing task sequence variable | No reference page has the code. Two Microsoft Q&A threads name it, one beside an OEM image and one beside WinPE's network start, and neither says anything about a variable | Its row in *The Usual Suspects* went |
| 0x87D00267 | No task sequence deployment for this machine | One reference page, as an SMSTS.log line from the Install Application step, which only runs inside a deployed task sequence, with no meaning. The Q&A threads' titles put it in the same step | Its row went too |

The other eight were right, and have rows now: Windows errors 2, 5, 112, 12002 and 12007, which the pages show as
0x80070002, 0x80070005, 0x80070070, 0x80072EE2 and 0x80072EE7, from *System Error Codes (0-499)* and WinINet's *Error
Messages*; 0x80244010 from *Windows Update error code list by component*; 0x80180018, MENROLL_E_USERLICENSE, from *MDM
registration error values*; and 0x800F0954, CBS_E_NO_OPTIONAL_CONTENT_FOUND_ON_UPDATE_SERVERS, from *Can't install
OpenSSH Features*, with the RSAT case and its policy from Configuration Manager's 2403 client fix.

| What | Where it went |
|---|---|
| Rows | Twelve: 2, 5, 112, 1908, 12002, 12007, 0x87D00269, 0x800F0954, 0x80180013, 0x80180018, 0x801C03EA and 0x80244010, from seven more sources. Each links to the topic that names it, so the empty lookup lists *the codes the site's topics explain*, 31, where its label named one topic. 169 codes from 11 sources |
| Topics | Seven: in `endpoint`, the Autopilot topic, the troubleshooting toolkit, MECM client health, deployment and content, OSD triage and the IME log topic; in `infra`, RSAT's. 18 anchors from 15 pages, every topic stamped 2026-12 |
| The IME card §6 left | Its not-detected row named MECM's 0x87D00324 and names Intune's 0x87D1041C now, from Intune's reference. 0x87D00325, MECM's still-detected code, went: Intune's reference has no such code. The partial *0x87D300* is a symptom row, a download that fails or stalls, and its checks are from *Network endpoints for Microsoft Intune*: the tenant region's CDN endpoints, HTTP partial responses allowed, and no SSL inspection of `*.manage.microsoft.com` |
| The guard | `check_error_codes.py`, in `make check` and in CI: every code a page names, the lookup answers, read the way the lookup reads it. 13 fixtures. Gates 45 → 47. A smoke check holds four answers to Microsoft's words and to their topics, and the empty view to its new label. Smoke 168 → 169 |

The census did not move: 1,700 of 1,722. Four queries moved by one card and kept their answers. *0x87d1041c* finds the
IME topic beside the error-codes topic. *What is a hash* and *the log says success and the data is wrong* found the
ccmsetup block's new words, *hash* and *says*. *Permission denied but i am root* found the MP row's default.htm in its
root.

**What the gate cannot see.** Decimal codes in prose, because 1603 cannot be told from other numbers, and a bare code
outside `<code>`. Both limits are in the script's docstring, and the second is why a code in prose is written with its
`0x`.


# Domain shape — the connectivity measurement, and what it says

Phases 7–10 treat the site as a set of cards. This treats it as a **graph**, which is what a
reader actually moves through. Two numbers per domain: cross-domain cross-references out and
in, and steps in a learning path.

```
domain        xref-out xref-in  self  path        domain        xref-out xref-in  self  path
sec                 15      27    19     3        cs                 15       1     6     0
ops                  9      20    12     8        m365               21       1    10     1
script               4      14     3     1        web                 4       0     8     0
grc                  1      10     9     0        hw                  9       0     4     2
blueteam             2       9     7     3        philosophy          3       0     0     0
devops               0       8     0     2        math                0       0     0     0
career               4       8    12     7        quotes              0       0     0     0
net                  3       5    10    25        shortcut            0       0     0     1
```

## 1. Three shapes, and what each means

| Shape | Domains | Reading |
|---|---|---|
| **Hub** — high in, moderate out | `sec` 27 in · `ops` 20 in · `script` 14 in | The site's centers of gravity. Other domains reach for them, which is correct: they are the shared vocabulary |
| **Broadcaster** — high out, near-zero in | `m365` 21 out / 1 in · `cs` 15 out / 1 in · `hw` 9 out / 0 in | These reference the rest of the site and nothing references them back. Not wrong, but it means a reader arriving anywhere else never learns they exist |
| **Island** — near-zero both ways | `math`, `quotes`, `philosophy`, `productivity`, `web` (0 in) | Reachable only by clicking the chip. `web` at **8 self-references and 0 inbound** is the surprising one: a large technical domain nothing else points at |

## 2. The finding worth acting on

`cs` sends fifteen cross-references outward and receives **one**. It is the domain that
explains *why* things work — hash collisions, percentiles, consensus, memory hierarchy — and
almost nothing in the operational domains says "the reason is in `cs`".

That is a one-line fix per card and it is the highest-value linking work available:
**an inbound reference from an operational card to the theory card underneath it** teaches
something the operational card cannot. Phase 7's W1 (Little's Law) was chosen partly for
this reason — `ops`, `data` and `cs` all need it and none of them currently connects.

**Acted on this session (See-also layer).** Rather than edit prose in fifty cards, the inbound
edge was added to `related.json`, bidirectionally, in two batches covering **fourteen `cs`
theory cards** and the operational cards that rest on them:

- queue / capacity / backpressure → *Little's Law & Queueing*
- latency / observability / load-testing → *Percentiles & Latency*
- sharding / blast-radius / load-balancers → *Consistent Hashing*
- detection quality → *Bayes' Theorem & Base Rates*; C / Rust → *Undefined Behaviour & Memory Safety*
- rounding gotchas → *Number Representation*; failover quorum → *Consensus*; saga & streaming ordering → *Time in Distributed Systems*; Redis → *Caches & the Memory Hierarchy*
- embeddings/RAG → *Vectors & Embeddings*; ML fundamentals → *Derivatives & Gradient Descent*; ER modelling → *Sets & Relations*; data-structure choice & back-of-envelope → *Big-O in Practice*; hash-table choice → *Hash Tables & the DoS*

`cs` went from **one inbound reference to a See-also connection on fourteen of its centers of
gravity**, and because the edges are bidirectional, each operational card now surfaces the
theory beneath it. Hand-curated, not term-overlap (§3), so the strip carries them without
filling with noise. (The batch-2 pass also re-caught the acro-span title-truncation trap: three
targets whose titles carry a *mid-title* acronym slugged short until resolved through build's
own `topic_label` — the same trap the SOC-metrics duplicate sprang, and the reason ids must
come from the stamper, never a naive `topic-name` match.)

The mirror finding: `m365` at 21 out and 1 in is the most self-sufficient domain on the site,
and the least discoverable from anywhere else.

### The two mirror findings, worked

The graph's §1 named two under-connected shapes to fix, and both took a wave this session, by
the same bidirectional See-also method as `cs`:

- **`web`, the island (0 inbound).** A large technical domain nothing pointed at. Thirteen
  high-confidence pairs now link its security, auth, storage, edge, performance and testing
  cards inbound from the operational and security domains that rest on them — Frontend Security
  from the injection/WAF/pentest cards, Frontend Auth from OAuth and sessions, Web Storage from
  the cookie-consent card, edge rendering from caching and cloud networking, Core Web Vitals
  from load testing.
- **`m365`, the broadcaster (21 out / 1 in).** The most self-sufficient, least discoverable
  domain. Eleven pairs now point at it from the compliance and identity cards that share its
  subjects — DLP labels ↔ data classification, retention ↔ deletion, eDiscovery ↔ subject-access
  requests, PIM ↔ privileged access management, EOP/Defender ↔ BEC and email authentication,
  M365 joiner-mover-leaver ↔ offboarding, Multi-Geo ↔ the new cloud data-residency card, Power
  BI governance ↔ the data semantic-layer card, Teams call quality ↔ QoS, M365 backup ↔ the
  3-2-1-1-0 backup strategy.

A final pass took the **near-duplicate census** (the third `make census` report) and read it
the way it is meant to be read — not as a merge queue but as a list of *pairs that should at
least point at each other*. Ten cross-domain twins that were similar and unlinked are now
cross-linked, non-destructively: `pentest`/`redteam` **sqlmap**, `net`/`blueteam` **packet
analysis / Wireshark**, `threat`/`blueteam` **email authentication**, `devops`/`linux`
**container security / Docker**, `pentest`/`redteam` **vulnerability scanning**, `grc`/`ops`
**risk vs vulnerability lifecycle**, the two `data` **schema-design** cards, the two `ai`
**machine-learning** cards, `devops`/`eng` **event-driven architecture**, and `script`/`eng`
**clean code**. This is the Phase-9 duplication finding resolved the safe way: a 0.5–0.6
similarity means *distinct-but-related*, so a link beats a merge and keeps every permalink.

`related.json` finished the session at **1,216 links across 690 topics, still 0 one-way**, and
the orphan census fell from **898 to the mid-800s** — the See-also layer now carries the
writer's own cross-references, the graph's two structural gaps, and the near-duplicate twins,
without the term-overlap default ever shipping.

## 3. The See-also layer, filled from the writer's own cross-references

The graph above counts cross-references authored in prose. Those same `<span class="xref">`
edges are also the highest-quality seed for the *related-topics* strip — a writer saying
"these two belong together", already proven to resolve by the linter — and
`suggest_related.py --xrefs` exists precisely to emit them, both directions, in
`related.json`'s own format.

This session ran that mode and merged its output into `related.json` as a **union**: every
existing curated link kept, **+122 writer-authored links added (976 → 1,098), all
bidirectional (`--check`: 0 one-way), nothing removed.** The orphan census moved **898 → 866**
topics with no inbound link and **151 → 148** deep dead-ends. The point of the wave was the 46
new Phase 7 cards, which arrived carrying outbound xrefs and no inbound links: they are now
reachable from every card they reference. The term-overlap *default* stays unshipped, exactly
as the tool's docstring insists — only the deliberate edges were promoted, so the strip does
not fill with the same four cards on every page.

Two further passes after the named-broadcaster work: the **near-duplicate twins** the
`near_duplicates` census flags (0.5–0.6 pairs — distinct-but-related, not merge candidates)
were read as a link list and cross-linked both ways, and a **deep-orphan** pass connected the
highest-confidence dead-ends the `orphan_report` still named — container internals ↔ container
hardening, the two malware-analysis cards, privilege escalation ↔ its scanners, load balancers
↔ sharding, AD 101 ↔ AD structure, MCP ↔ function calling. `related.json` reached **1,238
links** (from 976 at the session's start), all bidirectional. The remaining deep orphans are
scattered singles with no obvious high-confidence home; forcing links there would be the
term-overlap noise the tool refuses, so the pass stops where confidence does.

## 3. Learning paths are one domain's story

**`net` held 25 of the 75 path steps.** `cs`, `eng`, `grc`, `web`, `ai`, `data`,
`philosophy`, `mind` and `productivity` held **none**.

Six paths existed and they were, in effect, network-and-operations paths. That was a
legitimate first cut and it became the constraint: a reader whose interest is data or study
skills had no path at all. **Acted on this session:** two of the three paths §3 named were
added — **`data-from-first-principles`** (18 steps: how a database works → the relational
model → SQL from joins to window functions → the performance layer → the NoSQL/analytics
landscape) and **`study-that-sticks`** (15 steps drawing on `productivity` and `mind`:
retrieval and spacing → memory and attention → study systems → the mindset that sustains
them). The defender path §3 also named already exists as `soc-analyst-starter`, so it was not
duplicated. Paths went **6 → 8, 75 → 108 steps**, and `data` (18) and `productivity` (13) now
have the entry point they lacked. `check_paths.py` green: 108 distinct topics, every step
resolves.

A second paths pass extended the same §3 logic to the other large zero-path domains:
**`frontend-from-the-browser-up`** (19 steps: render pipeline and DOM → grid/flexbox layout →
the JavaScript that trips people up → a component framework → data, auth, security,
performance, accessibility, testing and deploy) and **`cs-for-working-engineers`** (18 steps:
complexity → the data structures and algorithms worth knowing cold → scheduling, concurrency
and memory → the distributed-systems and latency facts that decide real designs), then a third
adding **`llms-from-prompt-to-production`** (15 steps: what a model is → tokens and prompting →
RAG → tools and structured output → the production concerns) and **`grc-end-to-end`** (15
steps: risk from first principles → frameworks and the controls universe → classification and
audit → the major regimes → the governance machinery). Paths went **6 → 12, 75 → 175 steps**;
`web`, `data`, `cs`, `ai`, `grc` and the `productivity`/`mind` learning-science pair all gained
the entry point they lacked. The remaining zero-path domains are either small enough that the
chip is entry enough or are the islands §4 says want prose, not a forced sequence — so the
paths programme, like the connectivity one, stops where a genuine reader-sequence does.

### And the ordering is a narrative, which is now measured rather than assumed

This section's title has always said a path is *one domain's story*, and meant it
about **coverage** — which domains had a path at all. It turns out to be true of
**ordering** too, and the number is the evidence.

95 of the 1,497 topics on a path are on more than one, so two paths can disagree
about which of a pair comes first. `check_paths.py --ordering` counts it: **56
pairs are ordered by two or more paths, and 17 of them — 30% — are ordered in
opposite directions.** They cluster: eight between `ai-at-work` and
`ai-safety-and-governance`, four between `ransomware-end-to-end` and
`threat-landscape`.

Read one at a time, every one is two legitimate stories.
`cryptography-end-to-end` puts encryption basics before password hashing because
the track builds from primitives; `security-for-everyone` puts hashing first
because it is the concrete thing a reader has already met. **Neither is wrong and
no third path can arbitrate**, which is exactly what it means for these to be
narratives rather than prerequisites.

So the 30% is the finding and not a defect, and it has one consequence worth
writing down before somebody spends a wave on it: **a global ordering cannot be
derived from `paths.json`.** A generated curriculum, or a "what should I read
first" feature, would be building on a relation this data does not carry, and
would contradict itself on a third of the pairs it found. The report exists so
the next session reads the number instead of re-deriving it.

## 4. What this does not mean

Connectivity is not quality. `philosophy`, `mind` and `productivity` are among the
best-written domains and are the least connected, because their subjects genuinely sit apart
from the technical graph. The action for them is a **path**, not forced cross-references —
manufacturing a link from a Kubernetes card to Stoicism would be worse than the island.

## 5. New content after the structural sweep — one card from a two-round probe

With connectivity and paths at their floor, a fresh new-content audit ran the Phase-7 method:
probe durable subjects across all 30 domains, then **verify every apparent gap against the
real content** rather than the title. Two rounds, ~130 probe terms. The verification did what
the file always predicts it will — it killed most candidates as phrasing misses or
already-covered:

| Apparent gap | Verdict on reading the content |
|---|---|
| DDoS / SYN flood / amplification | Covered — the `threat` DoS card already tables SYN flood, Smurf, Slowloris and DNS/NTP amplification with defences |
| The air gap | Covered — `sec`'s OT card already makes the erosion argument (*"USB is how air-gapped plants still get hit"*, data diodes), and the backup cards carry the offline/air-gapped copy |
| break-glass, saga, canary, confidential computing | All present under a different phrasing than the probe used |
| dead-letter queue, SPIFFE, TOCTOU, RED method | Real but narrow — sub-points of existing cards, not their own |

**One genuine, foundational gap survived: `cs` had hashing and consistent hashing but no
Merkle tree** — the structure under git, blockchains, Certificate Transparency, backup
dedup and anti-entropy. Written to the rubric (*prove two copies of a terabyte match by
comparing 32 bytes; when they differ, find where in log n*), and linked to consistent hashing,
hash tables and git. Site **1,512 → 1,513**. The audit's real output is the table above: the
site is saturated at the level a broad probe reaches, and the honest yield of a careful pass
is a card or two, not a wave — which is exactly the closing note below.

A second-round probe on advanced distributed-systems topics found the neighbouring gap:
`cs` had ordering (clocks, causality) and consensus (Raft/Paxos) but not **CRDTs** — the
conflict-free replicated data types that let offline replicas merge without coordination
(collaborative editors, offline-first apps). It is genuinely distinct from both neighbours —
convergence, not ordering; eventual consistency, not consensus — and the card is built around
that boundary (a CRDT cannot enforce a global invariant like &ldquo;no double-booking&rdquo;;
for that you still need coordination). Site **1,513 → 1,514**.

A third round refined the finding. Probing *advanced* topics — not fundamentals — turned up two
more genuine gaps, this time outside `cs`: `net` taught the TCP handshake but not **congestion
control** (why a fast link can still be slow — the congestion window, the sawtooth, bufferbloat,
the bandwidth-delay product), and `data` taught **B-tree** indexes but not the **LSM tree** that
is their write-optimised opposite (append-only storage, read/write/space amplification, the
engine under Cassandra and RocksDB). Both are foundational, both were absent, both link cleanly
into the existing graph (TCP congestion to Little's Law and percentiles; LSM to B-tree indexes
and wide-column stores). Site **1,514 → 1,516**.

So the sharpened conclusion: the site is saturated at the level of *fundamentals* — a broad
probe of common subjects finds only phrasing misses — but the *depth* frontier of a mature
technical domain still holds real gaps, and they surface only when the probe targets the
advanced layer and every hit is verified against the content. A fourth round added **Amdahl's
Law** — `cs` had Little's Law for latency but not the parallelism ceiling (why more cores stop
helping; the serial fraction sets the limit; Gustafson as the counterpoint). A fifth round added **Byzantine Fault Tolerance** — `cs` had crash-fault consensus (Raft/Paxos)
but not the Byzantine fault model (agreement when nodes lie; the Byzantine generals problem and
its one-third bound; 3f+1 vs 2f+1; why blockchains need it and a trusted data center does not),
linked to Consensus and FLP. **Six cards from five careful rounds** (Merkle, CRDT, TCP
congestion, LSM, Amdahl, BFT), each a foundational structure a neighbour merely gestured at —
and five of the six clustered in `cs` and its neighbours, because the theory domain is where a
mature site's remaining depth-gaps concentrate. That is the durable shape of new content on a
site this size: not waves, but a handful of real gaps per deliberate audit, thinning as the vein
is worked — which is exactly the loop the scheduled Routine runs. Site **1,512 → 1,518** over the six.

A seventh round probed the *less-mined* domains — engineering, architecture, ops, security — and
**came back empty**, which is the finding that stops the pass. Every strong candidate verified as
already covered: SOLID has its own `eng` card (Dependency Inversion included), dependency injection
is `script`'s *Inject Dependencies* card, and strangler-fig, hexagonal, bounded-context,
domain-driven, graceful-degradation, golden-signals and secure-by-default are all present. What
was left absent — anti-corruption layer, dark launch, YAGNI, game day, key rotation — are narrow
sub-topics of existing cards, not standalone gaps. So the honest stop: **the foundational level is
saturated across every domain, and the depth-gaps that remain concentrate in the theory domain and
are now largely worked.** Six genuine cards, then a round that finds none, is the signal to hand
the increasingly-niche long tail to the scheduled Routine's periodic fresh-context audits rather
than manufacture borderline cards — the counter-discipline this file has stated since Phase 8:
*a rising count is not automatically progress.*

**An eighth round, run later with fresh context — the same loop the scheduled Routine runs —**
probed the distributed-systems depth frontier once more and returned a single survivor. `cs`
taught consensus (Raft/Paxos), logical clocks, CRDTs, Merkle trees / anti-entropy and FLP
failure detection, but never the **gossip / epidemic dissemination** primitive all five lean on:
the propagation-and-membership mechanism under Cassandra, Consul, Serf and DynamoDB, where each
node tells a few random peers and a fact reaches the whole cluster in O(log n) rounds — no
coordinator, no critical path, eventual and probabilistic with no completion signal. A content
grep confirmed the gap was real, not phrasing: **zero hits for `gossip` anywhere on the site**,
while the round's other candidates verified as already covered — rate limiting is `sec`'s *API
Abuse & Rate Limiting* (token and leaky bucket both), distributed transactions are `eng`'s *Saga
& Outbox* (2PC named), and Lamport/vector clocks live inside the `cs` *Time in Distributed
Systems* card. The one card was written to the rubric — the inversion (spread like a rumour, not
a broadcast), the fingerprint (O(log n), unkillable, but no receipt), the scope line (gossip
disseminates and detects; it does not agree or order) — and linked bidirectionally to its five
neighbours (consensus, FLP, Merkle, CRDTs, consistent hashing). This does **not** reopen the
pass. One genuine card from a careful, fully-verified round, on the exact vein the previous six
worked, *is* the predicted yield — the durable shape is a handful per audit, thinning — not a new
wave. Site **1,518 → 1,519**. Check PASS · smoke **142/142** · axe **6/6** · visual **2/2** ·
related **1,266 links, 0 one-way**.

And then the confirming sweep, so the next audit does not re-probe this slice. Immediately after
gossip, two more verification passes were run and **both stopped clean**. The database-concurrency
frontier is covered — `data`'s isolation card already carries MVCC, read-committed / repeatable-read,
and dirty / phantom reads — and the classic-structures frontier yields only the niche tail: skip
lists, two-phase locking, snapshot isolation, write skew, bitmap indexes and the Chandy-Lamport
snapshot are each either a sub-point of an existing card or genuinely advanced, none the
five-cards-leaned-on-it gap gossip was. A final broad cross-domain sweep of ~21 durable
&ldquo;a reference must have this&rdquo; subjects — QUIC, BGP, NAT, ARP, MTU, CDC, columnar/OLAP,
STRIDE, zero-trust, eBPF, cgroups, namespaces, CDN, idempotency — returned **coverage on every one**;
the sole 0-hit was `io_uring`, advanced Linux async I/O, which is niche tail by any honest reading.
So gossip stands as the last *foundational* gap the site had, and the frontier is now worked out at
that level. The remaining niche tail is the scheduled Routine's job, on its periodic fresh-context
cadence — not this session's to manufacture.

---

## Session — the hundred-and-eightieth wave, and two answers the screen could not see

§184's queue, PL-300's third gap. *Content ideas* §185 is the table.

### Read first

Twenty-three pages were read before the census queries were run, from Power BI's documentation on visuals, the
Format pane, custom visuals, report themes, conditional formatting, expression-based titles, filters and their
types, slicers, the relative time slicer, page size, report settings, paginated reports, Copilot's report pages and
narrative visual, and preparing a model for Copilot. Twenty-two are cited. One more address, for the paginated
report visual's own page, returned Microsoft's 404 page, and the visualizations overview carries that claim.

### The order, kept

The sixteen queries were written before the draft and measured a site without the topic, 0 of 16. The draft was
screened by `tools/screen_draft.py` before the splice: it flagged four queries through four words, the words came
out, and a second run flagged none.

### What the gates found

The linter found `>` in five fact comments, menu paths such as *File > Options*, now `&gt;`. A helper that wrapped
the draft's long lines split two acronym expansions, and the build's annotator wrote both back whole, beside their
acronyms. `check_volatility.py` counted a fourth console candidate, the *Microsoft 365 admin center*, now a span.

The first build answered all 16 and put nothing over 60, and moved two older queries the screen does not look at:
*blast radius incident graph* from 11 cards to 56 and *azure firewall premium idps* from 1 to 10, through the
search's relaxation rather than through the draft's words. Three rewordings put the first back in the second build,
and *PPU* the second in the third; §185 explains both and names the rule the screen needs next. Four queries narrowed
through `NARROW` and kept their answers. `make check` passed its 48 gates on the first full run, and every browser
suite passed.

```
2 commits · 1 topic, 7 cards · 25 anchors, 2 spans · PL-300 path 28 -> 29 steps · topics 1,695 -> 1,696
16 census queries, 0 of 16 -> 16 of 16 · census 1,748 of 1,770, 0 unexplained · dated claims 1,434 -> 1,461
2 older queries moved by the relaxation, found by the census and not the screen, and put back
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-first wave, and the moves found before the splice

§185's queue, in its order: the screen's next rule, then the first half of PL-300's fourth gap. *Content ideas* §186
is the table.

### Read first

Fifteen pages were read before the census queries were run, from Power BI's documentation on bookmarks, buttons and
their customization, page and bookmark navigators, report page tooltips, the tooltips overview and visual tooltips,
visual interactions, filters and highlighting, multiselect, grouping, drillthrough, sorting, the slicers overview and
the Apply all and Clear all slicers buttons. Fourteen are cited. Nine more were fetched for the gap's second half.

### The order, kept

The screen's next rule came first, as `query_probe.mjs --draft`, and was checked against the hundred-and-eightieth
wave, from a worktree at its parent commit, before anything relied on it: both of that wave's drafts, and both
censuses, query for query. The eighteen queries were written before the draft and measured a site without the topic,
0 of 18. The draft was screened twice before the splice. `screen_draft.py` flagged five, the words came out and a
second run flagged none; the draft screen found two widenings and a narrowing the word screen cannot see, they came
out, and a second run moved nothing but the eighteen and the queries that found one card more.

### What the gates found

The linter passed the splice on its first run, and the annotator added two expansions, *BI* in the title and *URL*
after *Web URL*. `make check` failed first on the social card, which the loop re-renders after the census and which
was re-rendered then, and second on the plan's measured-state rows, which this record and §186 bring up to date. The
census after the build answered all 18, put nothing over 60, and agreed with the draft screen's prediction on every
one of the 18, *bookmark navigator* included, whose single card changed to the right one at the same count. The
topic and its links and path step cost the page 44,851 bytes, so the 1.0 MB left holds about 23 topics like it.

```
3 commits · 1 tool, 1 topic, 7 cards · 17 anchors, 1 span · PL-300 path 29 -> 30 steps · topics 1,696 -> 1,697
18 census queries, 0 of 18 -> 18 of 18 · census 1,766 of 1,788, 0 unexplained · dated claims 1,461 -> 1,479
draft screen: wave 180's 79 and 76 moves reproduced; 3 found on this draft and fixed before the splice
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-second wave, and the capacity names that moved the search

§186's queue: the second half of PL-300's fourth gap. *Content ideas* §187 is the table.

### Read first

Nine pages were read again before the census queries were run, the nine fetched in the hundred-and-eighty-first wave:
three on mobile-optimized reports, the overview, mobile layout view and Microsoft's best practices; export data from a
visualization; personalized visuals; three on accessibility, the overview, designing reports and the tools for
authors who use them; and automatic page refresh. The study guide's five skills for the gap's second half were checked
against them first, and *Configure export settings* is the export page's section on admin and designer controls. All
nine are cited.

### The order, kept

The twenty queries were written before the draft and measured a site without the topic, 0 of 20. The draft was
screened before the splice, twice by each screen. `screen_draft.py` flagged four, the words came out and a second run
flagged none; the draft screen found three widenings and two trades, all through capacity names and incidental words,
they came out, and a second run moved the twenty, the queries that found one card more, and eight that narrowed and
kept their answers.

### What the gates found

The linter passed the splice on its first run, and the annotator added five expansions, *BI* in the title, *KPI*,
*WCAG*, *PDF* and *SKU*. The social card and the plan's measured-state rows were brought up to date after the census,
before `make check` ran, and it passed. The census after the build answered all 20, put nothing over 60, and agreed
with the draft screen's second run on every one of the 84 queries that moved. The topic and its links and path step
cost the page 43,457 bytes, so the 1.0 MB left holds about 23 topics like it.

```
2 commits · 1 topic, 7 cards · 23 anchors, 1 span · PL-300 path 30 -> 31 steps · topics 1,697 -> 1,698
20 census queries, 0 of 20 -> 20 of 20 · census 1,786 of 1,808, 0 unexplained · dated claims 1,479 -> 1,503
draft screen: 5 moves found on the first draft and fixed before the splice; 84 predicted, 84 measured
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-third wave, and the word the draft never said

§187's queue: PL-300's fifth gap. *Content ideas* §188 is the table.

### Read first

Twenty-four addresses on Microsoft Learn, fetched before the census queries were written: the Analyze feature's two
pages, grouping and binning, key influencers, the decomposition tree, the Analytics pane, anomaly detection, Insights,
the scatter and line charts, smart narratives, the Q&amp;A introduction and visual, six Copilot pages, three pieces
of the PL-300 training module *Perform advanced analytics in Power BI*, and the documentation's old addresses for
clustering and error bars. The study guide's six skills for
*Identify patterns and trends* were read again from the copy the hundred-and-seventy-seventh wave fetched, and the
seven cards follow them. Two pages returned a 404 and the module's overview came back without its text; seventeen of
the twenty-one that read are cited.

### The order, kept

The twenty queries were written before the draft, taken from the study guide's words, and measured a site without the
topic, 0 of 20. The draft was screened before the splice, twice by the word screen and three times by the draft screen.
The word screen flagged three and a second run flagged none; the draft screen found one trade and two misses, the
misses because the draft lacked the reader's word, and a third run moved the twenty, the queries that found one card
more, and four that narrowed and kept their answers.

### What the gates found

The linter passed the splice on its first run, and the annotator added five expansions, *BI* in the title, *AI*,
*SQL*, *KPI* and *SKU*. The social card and the plan's measured-state rows were brought
up to date after the census, before `make check` ran, and it passed. The census after the build answered all 20, put
nothing over 60, and agreed with the draft screen's third run on every one of the 56 queries that moved. The topic and
its links and path step cost the page 47,634 bytes, so the 0.93 MB left holds about 20 topics like it.

This record takes plan.md past 8,000 lines, the fifth risk's reopen condition, and option 1 ran for the eighth time:
the oldest 12 session records, from the hundred-and-sixty-ninth wave, *two spellings*, to the hundred-and-seventy-ninth,
*and the screen written down*, moved to the end of `plan-archive.md` in their order, taking plan.md from
8,065 lines to 7,592. Every line of the records moved, and the two files' total is unchanged. The counts in
the *Session records* row, the fifth risk's register row and the README moved with them. It is the first firing that
could not move 45: the records left were sixteen, and twelve is all but the four newest. The file's bulk is now
*Content ideas*, whose *What shipped* sections grow by about sixty lines a wave, so the next firing, about four waves
away, will find four records to move. The closed *What shipped* sections are the move that will hold then, and it is
a change to a living section, so it is named here rather than made.

```
2 commits · 1 topic, 7 cards · 32 anchors, 1 span · PL-300 path 31 -> 32 steps · topics 1,698 -> 1,699
20 census queries, 0 of 20 -> 20 of 20 · census 1,806 of 1,828, 0 unexplained · dated claims 1,503 -> 1,536 · 12 records archived
draft screen: 1 trade and 2 misses found on the first draft and fixed before the splice; 56 predicted, 56 measured
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-fourth wave, and the setting named in the reader's words

§188's queue: PL-300's sixth gap. *Content ideas* §189 is the table.

### Read first

Twenty-eight addresses on Microsoft Learn, fetched before the census queries were written: the workspace app's
publishing page and its reader's page, the sharing page and the implementation planning page on distribution, org
apps, the workspace roles in Power BI and in Fabric, six on dashboards (the introduction, creating one from a report,
a live page, tiles, *Add a tile* and themes), email subscriptions and dynamic per recipient ones, data alerts and
Activator's alerts on a report, data refresh, Teams, SharePoint Online and Publish to web, and seven pieces of two
training modules, *Create dashboards in Power BI* and *Manage workspaces in Power BI service*. The study guide's skills
for *Create and manage workspaces and assets* were read again from the copy the hundred-and-seventy-seventh wave
fetched, and the seven cards follow them. The modules' two overviews came back without their text; twenty-one of the
twenty-six that read are cited.

### The order, kept

The twenty queries were written before the draft, from the study guide's words and Learn's, and measured a site
without the topic, 0 of 20. The draft was screened before the splice, twice by the word screen and three times by the
draft screen. The word screen flagged three and a second run flagged only two broad queries whose notes carry no
counts; the draft screen found a loss, three widenings and a miss on the first run and two incidental narrowings on the
second, and a third run moved the twenty, the queries that found one card more, two that narrowed and kept their
answers, and the one widening any Power BI topic would now cause.

### What the gates found

The linter passed the splice on its first run, and the annotator added eleven expansions, *BI* in the title, *B2B*,
*CSV*, *UTC*, *JSON*, *KPI*, *PDF*, *SVG*, *SKU*, *URL* and *XML*. The social card and the plan's measured-state rows
were brought up to date after the census, before `make check` ran, and it passed. The census after the build answered
all 20, put nothing over 60, and agreed with the draft screen's third run on every one of the 63 queries that moved.
The topic and its links and path step cost the page 40,746 bytes, so the 0.89 MB left holds about 22 topics like it.

```
2 commits · 1 topic, 7 cards · 33 anchors · PL-300 path 32 -> 33 steps · topics 1,699 -> 1,700
20 census queries, 0 of 20 -> 20 of 20 · census 1,826 of 1,848, 0 unexplained · dated claims 1,536 -> 1,569
draft screen: 1 loss, 2 widenings and 1 miss found on the first draft and fixed before the splice, 1 widening kept; 63 predicted, 63 measured
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-fifth wave, and the permission that switches the rules off

§189's queue: PL-300's seventh gap. *Content ideas* §190 is the table.

### Read first

Twenty-nine addresses on Microsoft Learn, fetched before the census queries were written: the RLS page and Microsoft's
RLS guidance, object-level security, the DAX reference for `USERNAME` and `USERPRINCIPALNAME`, four pages on a
semantic model's permissions (the permissions, sharing a model, managing its access and Build), the report consumer
planning page, *Bi-directional relationship guidance*, nine on sensitivity labels (the overview, applying, enabling,
change enforcement, inheritance from data sources, downstream and upon update, and the default and mandatory label
policies), and nine units of two training modules, *Secure Data Access in Power BI* and *Enforce Power BI model
security*. The study guide's six skills under *Secure and govern Power BI items* were read again from the copy the
hundred-and-seventy-seventh wave fetched; the four that were the gap, from *Configure access to semantic models* to
*Apply sensitivity labels*, are the eight cards, and the two before them, workspace roles and item-level access, were
already *Fabric Workspaces &amp; Capacities*. All twenty-nine came back with their text; twenty-one are cited.

### The order, kept

The twenty queries were written before the draft, from the study guide's words and Learn's, and measured a site
without the topic, 0 of 20. The draft was scanned for the words earlier waves had to take out, screened once by the
word screen and once by the draft screen, and the six queries the screens flagged were probed again after the fixes.
The word screen flagged two, one through an incidental word; the draft screen found a stale zero, a loss and three
widenings, and the probe put back all but the widening through the topic's own *dynamic*.

### What the gates found

The linter passed the splice on its first run, and the annotator added six expansions, *BI* in the title, *SKU*,
*REST*, *API*, *SQL* and *PDF*. The census after the build answered all 20, put nothing over 60, and moved 65 older
queries that found the topic as one more card, five that narrowed and kept their answers, and the one widening. A
thirty-second anchor, for the training unit that tells authors to prefer `USERPRINCIPALNAME`, was added after the
census and before the rows were checked. The social card and the plan's measured-state rows were brought up to date
before `make check` ran, and it passed. The topic and its links and path step cost the page 45,295 bytes, so the 0.85
MB left holds about 19 topics like it.

```
2 commits · 1 topic, 8 cards · 32 anchors · PL-300 path 33 -> 34 steps, all seven gaps filled · topics 1,700 -> 1,701
20 census queries, 0 of 20 -> 20 of 20 · census 1,846 of 1,868, 0 unexplained · dated claims 1,569 -> 1,601
draft screen: 1 stale zero, 1 loss and 2 widenings found and fixed before the splice, 1 widening kept; 63 predicted before the fixes, 65 measured
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-sixth wave, the landscape under SAP

§190's queue. *Content ideas* §191 is the table.

### Read first

AZ-120's study guide, fetched again: skills measured as of 17 April 2026, last updated 22 February 2026, its skills
word for word as in the hundred-and-fifty-third wave's copy. The path maps its four skill areas onto 29 existing
topics, twenty-one of them in `cloud`, four in `infra`, two in `linux` and one each in `sec` and `endpoint`, and names
seven gaps.

### What the gates found

A path wave adds no census queries, and the census stayed at 1,846 of 1,868. The paths gate counted 137 paths and
2,948 steps, and every hand-written topic is still on one. Before the blurb named a gap, the site's visible text was
searched for 72 of the guide's terms. The first count found 25 absent, and four of its answers were wrong, two each
way: *SAP* matched six topics, five of them the Special Access Program and none about SAP workloads, and *system
replication* matched two, both Distributed File System Replication, while *lift and shift* and *floating IP*, written
in lower case, missed *Lift-and-shift* and *Floating IPs*. Two more were right on the wrong evidence: *quota* matched
28 topics, and one of them is Azure's vCPU quota; *access tiers* matched three, none of them Azure's, and missed the
one that is. With each pattern narrowed to the guide's sense or made to ignore case, 25 are absent, a different 25.
Each claim the blurb makes about a step was checked against that step, 73 on 29 steps. The plan's *Content ideas* row
had named its sections up to §184 since the hundred-and-seventy-ninth wave, and it now names §191. The page budget's
estimate fell by one topic, to ~128, from the path alone.

```
2 commits · 1 path, 29 steps · 7 gaps named · paths 136 -> 137, steps 2,919 -> 2,948 · topics 1,701
census 1,846 of 1,868, 0 unexplained
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-seventh wave, and the names Learn doesn't define

§191's queue: AZ-120's first gap. *Content ideas* §192 is the table.

### The archive, before the wave

§191 left this file at 7,917 lines, 83 short of the fifth risk's 8,000, with seven records left to move, so the wave
began with the move the register's eighth firing had named: the *What shipped* sections §9 to §184, every one of them
closed, went whole to the end of `plan-archive.md`, under *Content ideas, continued*, in their own commit. The file fell
to 3,221 lines, and at about 125 lines a content wave the next archive is some thirty-eight waves away.

### Read first

Twenty-three pages on Microsoft Learn, fetched before the census queries were written: eight documentation pages, the
SAP planning guide, its supported-scenarios page, the planning and deployment checklist, the supported-software page,
the certifications page, *Use Azure to host and run SAP workload scenarios*, and the two pages on checking and
raising vCPU quotas; and fifteen units of six training modules from AZ-120's learning paths, found through Learn's
catalog: seven of *Explore migration options for SAP on Azure*, two on licensing, pricing and support, three on
SAP-certified configurations, and one each on the checklist's planning phase, SAP terms and very large database
migration. The study guide's nine skills under *Identify requirements for target infrastructure* were read again from
the hundred-and-eighty-sixth wave's copy, and they are the cards. All twenty-three came back with their text; eighteen
are cited.

### The order, kept

The twenty-six queries were written before the draft, from the study guide's words and the pages', and measured a site
without the topic, 0 of 26: twenty-one zeros and five that found other cards. The draft was scanned for the words
earlier waves had to take out, screened by the word screen, fixed, screened again by the draft screen, and corrected
twice for accuracy before the splice.

### What the gates found

The linter passed the splice on its first run, and the annotator added fourteen expansions, among them *RDBMS*, *TCO*
and *SKU*; the topic was written without *PAM*, *CAL*, *SID* and *ECC*, which the dictionary would have expanded as
Privileged Access Management, Client Access License, Security Identifier and Elliptic Curve Cryptography, and *SAP*
itself is annotated only in `military`. The census after the build answered all 26, put nothing over 60, and moved 53
older queries that found the topic as one more card, and nothing else. `check_volatility.py` counted the topic as a
fourth console candidate, and two dated spans on the portal's quota pages put it back to three. The social card and the
plan's measured-state rows were brought up to date before `make check` ran, and it passed. The topic and its links and
path step cost the page 51,164 bytes, so the 0.79 MB left holds about 16 topics like it, and the page budget's estimate
fell from ~128 to ~120.

```
3 commits · 1 archive move, 3,221 lines · 1 topic, 9 cards · 32 anchors, 2 spans · AZ-120 path 29 -> 30 steps, 1 of 7 gaps filled
26 census queries, 0 of 26 -> 26 of 26 · census 1,872 of 1,894, 0 unexplained · dated claims 1,601 -> 1,635 · topics 1,701 -> 1,702
word screen: 1 query at 60 kept from 61, 3 incidental words out; draft screen: 54 predicted, 53 measured after 2 accuracy fixes
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-eighth wave, and the word the dictionary carried

§192's queue: AZ-120's second gap. *Content ideas* §193 is the table.

### Read first

Forty-seven pages on Microsoft Learn, fetched before the census queries were written: eighteen documentation pages,
the six RISE integration and SAP security pages among them, the Entra tutorials for SAP NetWeaver, SAP Cloud Identity
Services and SAP Fiori, the 2021 BTP scenario guide, the SAP access governance page, the RBAC and network pages of Azure
Center for SAP solutions, the ILM page and four Cloud Adoption Framework pages; and twenty-nine units of five training
modules, on identity services for SAP, Azure governance, remote management, SAP security with RISE and networking with
RISE. Four Cloud Adoption Framework addresses for the SAP scenario turned out to open general pages, and the topic
says so in a dated span. All forty-seven came back with their text; twenty-five are cited, and two more the
hundred-and-eighty-seventh wave read, the planning guide and the checklist.

### The order, kept

The twenty-eight queries were written before the draft, from the study guide's words and the pages', and measured a
site without the topic, 0 of 28: nineteen zeros and nine that found other cards. The draft was scanned for the words
earlier waves had to take out, screened by the word screen and the draft screen, fixed twice, and screened again before
the splice.

### What the gates found

The linter passed the splice on its first run, and the annotator added twenty-five expansions, among them *SSO*,
*RBAC*, *NTLM* and *SKU*; the topic was written without *RFC*, *CIS*, *ECS*, *IR*, *PAM* and *SID*, which the
dictionary would have expanded as Request for Comments, Center for Internet Security, Elastic Container Service,
Incident Response, Privileged Access Management and Security Identifier, each the wrong sense here, and it spells out *SNC*,
*BTP*, *IAS*, *ILM* and *IAG* where they first appear. The one acronym it needed was *ECC*, and the fix the wave first
reached for, a third meaning in the dictionary, is the finding of the wave: the census after the build put *blast radius
incident graph* at 56 cards, from 11, through the acronym domain's *By Area — Enterprise* topic, which the new meaning
had given the word *Cryptography*. The meaning came out, *ECC* is unannotated in `cloud`, the card spells it out, and the
census after the second build matched the draft screen. `check_volatility.py` counted no new console candidate, and
the count stays at the three recorded as false positives. The social card
and the plan's measured-state rows were brought up to date before `make check` ran, and it passed. The topic and its
links and path step cost the page 65,231 bytes, so the 0.73 MB left holds about 11 topics like it, and the page
budget's estimate fell from ~120 to ~110.

```
2 commits · 1 topic, 10 cards · 39 anchors, 2 spans · AZ-120 path 30 -> 31 steps, 2 of 7 gaps filled
28 census queries, 0 of 28 -> 28 of 28 · census 1,900 of 1,922, 0 unexplained · dated claims 1,635 -> 1,676 · topics 1,702 -> 1,703
word screen: 6 listed, none moved to the line; draft screen: 1 widened and 1 zero fixed, then 104 predicted, 104 measured
acronym dictionary: a third ECC meaning widened 1 query 11 -> 56 through the acronym domain, taken out, ECC unannotated in cloud
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-eighty-ninth wave, and the setting the search read as a word

§193's queue: AZ-120's third gap. *Content ideas* §194 is the table.

### Read first

Forty pages on Microsoft Learn, fetched before the census queries were written: twenty-five documentation pages — the
SAP certifications page and the NetWeaver deployment guide, the extension's overview, new-version, standard-version and
troubleshooting pages, the SAP HANA operations guide, ten SDAF pages and eight Workload Center pages — and fifteen units
of three training modules, on Azure compute for SAP, automating SAP deployments, and deploying 2-tier and 3-tier
systems. Thirty-one were read and are cited; the nine fetched and not read are named in §194.

### The order, kept

The twenty-eight queries were written before the draft, from the study guide's words and the pages', and measured a
site without the topic, 0 of 28: eighteen zeros and ten that found other cards. The draft was scanned for the words
earlier waves had to take out, screened by the word screen and the draft screen, fixed, screened again, fixed once
more for the query the second screen still widened, checked by injecting the draft for the six queries that had
moved, and only then spliced.

### What the gates found

The linter passed the splice on its first run, and the annotator added twenty-two expansions, among them *ARM* as
Azure Resource Manager, *I/O*, *LVM* and *YAML*. The topic was written without *SPN*, *BOM*, *NSG*, *NVA*, *VIS* and
*ACSS*: the dictionary reads the first 2 as Service Principal Name and Byte Order Mark, the wrong senses here, and the
rest are spelled out, as is the security identifier sysprep strips, because *SID* in an SAP topic means a system. The
finding of the wave is a code token: `msi_res_id`, which the search folds to *msi res id* and so counts as the word
*id*, was enough to tip the relaxation ratio for *entra verified id*, a query on a different subject in a different
domain. Code in a card is searchable text, and its separators are word breaks. The second draft screen caught it before
the splice, so the census after the build had nothing new to say. `check_volatility.py` counted no new console
candidate, and the count stays at the three recorded as false positives. The social card and the plan's measured-state
rows were brought up to date before `make check` ran, and it passed. The topic and its links and path step cost the page
44,332 bytes, so the 0.69 MB left holds about 16 topics like it, and the page budget's estimate fell from ~110 to ~104.

```
2 commits · 1 topic, 7 cards · 33 anchors, 1 span · AZ-120 path 31 -> 32 steps, 3 of 7 gaps filled
28 census queries, 0 of 28 -> 28 of 28 · census 1,928 of 1,950, 0 unexplained · dated claims 1,676 -> 1,710 · topics 1,703 -> 1,704
word screen: 6 listed, none moved to the line; draft screen: 1 lost, 1 unmoved, 1 widened, fixed; census: 98 moved, 90 by one, 8 as screened
search text: msi_res_id read as the word id, tipping entra verified id 8 -> 13; taken out of the visible text
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninetieth wave, and the slash the search folds away

§194's queue: AZ-120's fourth gap. *Content ideas* §195 is the table.

### Read first

Twenty-three pages on Microsoft Learn, fetched and read before the census queries were written: thirteen documentation
pages — the planning guide and its pages on storage types and on Azure Files, the DBMS guide, the page on latency and
proximity placement groups, the SAP HANA operations guide and its storage, Premium SSD, Premium SSD v2, Ultra Disk and
NFS v4.1 pages, the Accelerated Networking overview and the Write Accelerator page — and ten units of three training
modules, on Azure networking and Azure storage for SAP and on application volume groups. The study guide was read again
from the path wave's copy. Seventeen pages are cited; the seven units read and not cited are named in §195.

### The order, kept

The twenty-eight queries were written before the draft, from the study guide's words and the pages', and measured a site
without the topic, 0 of 28: sixteen zeros and twelve that found other cards. The draft was scanned for the words earlier
waves had to take out, screened by the word screen and the draft screen, fixed, screened again by both, and only then
spliced.

### What the gates found

The linter passed the splice on its first run, and the annotator added twenty-five expansions, among them *NFS* in the
topic's own name, *LUN*, *QoS*, *UID*, *GID* and *ZRS*. The topic was written without *NSG*, *ASG*, *NVA* and *KB* in
its visible text: the dictionary reads *KB* as Knowledge Base, the wrong sense here, and holds 2 meanings for *ASG*, and
the rest are spelled out, as the last waves did. The finding of the wave is a slash. *ASCS/SCS* is one word to the
search, *ascsscs*, because a hyphen, dot, apostrophe, ampersand or slash between 2 letters or digits is folded away so
that *Wi-Fi* and *wifi* match; a query for *ascs*, short enough to be matched only as a whole word, can't find it. The
hundred-and-eighty-ninth wave's `msi_res_id` was the other half: an underscore isn't folded, so it stays a word break
and *id* stood alone. A separator inside a name decides whether the name's parts are words, and the draft screen is what
shows which. `check_volatility.py` counted no new console candidate, and the count stays at the three recorded as false
positives. The social card and the plan's measured-state rows were brought up to date before `make check` ran, and it
passed. The topic and its links and path step cost the page 47,047 bytes, so the 0.64 MiB left holds about 14 topics
like it, and the page budget's estimate fell from ~104 to ~96.

```
2 commits · 1 topic, 7 cards · 26 anchors, 2 spans · AZ-120 path 32 -> 33 steps, 4 of 7 gaps filled
28 census queries, 0 of 28 -> 28 of 28 · census 1,956 of 1,978, 0 unexplained · dated claims 1,710 -> 1,738 · topics 1,704 -> 1,705
word screen: 4 listed, 3 reworded out, none moved to the line; draft screen: 1 missed, fixed; 1 widened, kept as a trade; census: 87 moved, 56 by one, 31 as screened
search text: ASCS/SCS folded to the one word ascsscs, so ascs missed it; written as ASCS or SCS
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-first wave, and the word that crossed the narrow line

§195's queue: AZ-120's fifth gap. *Content ideas* §196 is the table.

### Read first

Forty-three pages on Microsoft Learn, fetched and read before the census queries were written: fifteen documentation
pages — the HA guide's start page, the architecture and scenarios page, the zones page, the Pacemaker pages for SUSE and
Red Hat, the NetWeaver pages on SUSE classic and with simple mount, the HANA page, the NFS cluster page, the three
Windows cluster pages, the outbound connectivity page, the VM restart page and the SQL Server DBMS guide — and
twenty-eight units of two training modules, on high availability for SAP workloads and on NetWeaver with AnyDB. The
study guide was read again from the path wave's copy. Twenty-three pages are cited; the pages read and not cited are
named in §196.

### The order, kept

The thirty queries were written before the draft, from the study guide's words and the pages', and measured a site
without the topic, 0 of 30: twenty-two zeros and eight that found other cards. The draft was scanned for the words
earlier waves had to take out, screened by the word screen and the draft screen, fixed, and the one query the fix was
for checked again before the splice.

### What the gates found

The linter passed the splice on its first run, and the annotator added twenty expansions, among them *SLAs* in the
topic's own name, *iSCSI*, *UNC*, *RPO*, *RTO* and *NAT*. The topic was written without *SID*, *MSI*, *RFC*, *KB*,
*NVA*, *NSG* and *ASG* in its visible text: the dictionary reads *SID* as Security Identifier, *MSI* as Microsoft
Installer and *RFC* as Request for Comments, the wrong senses here, so the topic says *SAP systems*, *managed identity*
and *server groups for remote function calls*, and *msi=true* stays lowercase, which the case-sensitive annotator leaves
alone. The finding of the wave is a word's count crossing a line. The relaxation stage lets a two-word query fall back
to its rarer word only when that word alone returns 10 cards or fewer, `NARROW`. *Sap* was in exactly 10 topics before
this one: the four SAP topics, a Power BI topic, three pages of the acronym dictionary, and two cards that use it for a
Special Access Program. So every SAP query whose other words were common fell back to *sap* and listed all 10, the two
military cards among them. This topic made it 11, the fallback is refused, and sixteen SAP queries keep their second
word and land on 1 to 7 cards, each still holding its card, with both Special Access Program cards gone from 14 of them.
The next SAP topics will only take *sap* further past the line. `check_volatility.py` counted no new console candidate,
and the count stays at the three recorded as false positives. The social card and the plan's measured-state rows were
brought up to date before `make check` ran, and it passed. The browser suite failed one check on its first run: the
markdown export escapes a tag-like run only inside table cells, so `/usr/sap/<system>` in a card's prose would have
reached the exported file as an HTML tag and vanished from it. The three NFS paths went into code, which exports between
backticks, and the gates and every suite ran again on the rebuilt page. The topic and its links and path step cost the
page 45,663 bytes, so the 0.60 MiB left holds about 13 topics like it, and the page budget's estimate fell from ~96 to
~90.

```
2 commits · 1 topic, 7 cards · 32 anchors, 1 span · AZ-120 path 33 -> 34 steps, 5 of 7 gaps filled
30 census queries, 0 of 30 -> 30 of 30 · census 1,986 of 2,008, 0 unexplained · dated claims 1,738 -> 1,771 · topics 1,705 -> 1,706
word screen: 5 listed, none moved to the line; draft screen: 30 answered, 1 widened, fixed; census: 113 moved, 67 by one, 46 as screened
search relaxation: sap reached 11 topics, past NARROW's 10, so 16 SAP queries no longer fall back to sap alone
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-second wave, and the older card a newer page corrected

§196's queue: AZ-120's sixth gap. *Content ideas* §197 is the table.

### Read first

Forty-two pages on Microsoft Learn, fetched and read before the census queries were written: eighteen documentation
pages — the SAP disaster recovery overview and its application guide, the multi-tier NetWeaver page, Site Recovery's
support matrix, architecture page, tutorial, replication settings, drill tutorial and recovery plans page, the six Azure
Backup pages on HANA and ASE, AzAcSnap's page and Azure NetApp Files' replication page — and twenty-four units of three
training modules, on disaster recovery for SAP workloads, on backups and restores, and on Azure Backup for SAP
workloads. The study guide and the HANA Premium SSD storage page were read again from earlier waves' copies.
Thirty-three pages are cited; the units read and not cited are named in §197.

### The order, kept

The thirty queries were written before the draft, from the study guide's words and the pages', and measured a site
without the topic, 0 of 30: sixteen zeros and fourteen that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen, fixed,
and spliced.

### What the gates found

The linter passed the splice on its first run, and the annotator added twenty-one expansions, among them *VMs* in the
topic's own name, *RTO*, *RPO*, *iSCSI*, *CIFS* and *rsync*. The topic was written without *ID*, *ASR*, *FSMO* and *USN*
in its visible text: *Microsoft Entra* stands without *ID*, *ASR* appears only inside the code name of a sample script,
*operations master roles* stand for *FSMO*, and the safeguards a replicated domain controller trips are named without
the rollback they guard against. *DR* is in the dictionary marked never to annotate, so the three queries that need it
read it bare. The finding of the wave is a correction of an older card. The hundred-and-ninetieth wave's networking and
storage topic said Site Recovery doesn't carry Performance Plus to a replica's disks, citing the HANA Premium SSD page
of October 2025, faithfully; Site Recovery's own support matrix, updated November 2026, supports it with High Churn and
keeps the setting through replication, test failover and failover. A census can't see that: both sentences answer their
queries. Only reading the newer page for the next topic found it, so the card now names both pages, with an anchor for
each, and the 2024 training modules' four other claims the 2026 pages overturn are recorded in §197 rather than
repeated. `check_volatility.py` counted no new console candidate, and the count stays at the three recorded as false
positives. The social card and the plan's measured-state rows were brought up to date before `make check` ran, and it
passed. The topic, its links, its path step and the corrected sentence cost the page 53,973 bytes, so the 0.55 MiB left
holds about 10 topics like it, and the page budget's estimate fell from ~90 to ~82.

```
2 commits · 1 topic, 7 cards · 48 anchors, 2 spans · AZ-120 path 34 -> 35 steps, 6 of 7 gaps filled
30 census queries, 0 of 30 -> 30 of 30 · census 2,016 of 2,038, 0 unexplained · dated claims 1,771 -> 1,822 · topics 1,706 -> 1,707
word screen: 8 listed, 1 reworded, none to the line; draft screen: 30 answered, 2 narrowed, 0 widened; census: 137 moved, 131 by one, 6 explained
wave 190's Performance Plus sentence corrected against Site Recovery's support matrix, with a second anchor
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-third wave, and one service that gives two ports

§197's queue: AZ-120's seventh gap. *Content ideas* §198 is the table.

### Read first

Forty-nine pages on Microsoft Learn, fetched and read before the census queries were written: thirty-nine documentation
pages — thirteen on Azure Monitor for SAP solutions, from its overview, quickstart and network page through its six
provider pages, alerts, insights, data reference and FAQ; nine on Azure Center for SAP solutions' virtual instances, on
managing one, starting and stopping, soft stop, stopping the VMs, monitoring, quality checks, Advisor, cost analysis and
backup; the LaMa connector and HANA data tiering pages; the three pages on the Azure VM extension for SAP; and Azure
Monitor's VM monitoring, disk metrics, performance tiers, disk type conversion, VM resizing, Azure NetApp Files service
levels, HANA backup management, Network Watcher, Advisor's cost recommendations, reservations, instance size flexibility
and the savings plan comparison — and ten units of two training modules, on the monitoring requirements of Azure for SAP
workloads and on the Azure Enhanced Monitoring Extension for SAP. The study guide and the RISE identity page were read
again from earlier waves' copies. Forty-one pages are cited; the pages and units read and not cited are named in §198.

### The order, kept

The thirty-six queries were written before the draft, from the study guide's words and the pages', and measured a site
without the topic, 0 of 36: nineteen zeros and seventeen that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen, fixed,
and spliced.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings, and the annotator added twenty-seven expansions,
among them *KQL*, *RHEL*, *NVMe*, *SCSI*, *LDAP* and *SKU*. The topic was written without *SID*, *RFC*, *NSG*, *VIS*,
*ACSS*, *AMS*, *NSE*, *MCOS*, *PCP* and *ID* in its visible text: *SAP system identifier* stands for *SID*, which the
annotator reads as a security identifier, *remote function calls* for *RFC*, which it reads as a request for comments,
and the services, layouts and tools go by their names; `Z_AMS_NETWEAVER_MONITORING` sits in code with the SAP
transactions. The finding of the wave is a service whose own pages disagree on its ports and versions. Azure Monitor for
SAP solutions' network page gives the SUSE cluster exporter port 9100, the port it gives the OS exporter, and the
cluster provider page has the exporter serve on 9664; the HANA provider page rules out HANA 1.0, and the FAQ still lists
it. A census can't see that, since each sentence answers its query; only reading both pages for the same card found it,
so the port table names both ports and the providers card gives both version statements. The 2024 monitoring module's
retired tools were read and not repeated. `check_volatility.py` counted no new console candidate, and the count stays at
the three recorded as false positives. The social card and the plan's measured-state rows were brought up to date before
`make check` ran. The topic, its links and its path step cost the page 63,987 bytes, so the 0.49 MiB left holds about 8
topics like it, and the page budget's estimate fell from ~82 to ~72.

```
2 commits · 1 topic, 8 cards · 46 anchors, 4 spans · AZ-120 path 35 -> 36 steps, 7 of 7 gaps filled
36 census queries, 0 of 36 -> 36 of 36 · census 2,052 of 2,074, 0 unexplained · dated claims 1,822 -> 1,872 · topics 1,707 -> 1,708
word screen: 9 listed, 1 reworded, none to the line; draft screen: 36 answered, 3 narrowed, 3 widened; census: 182 moved, 174 by one, 8 explained
two of Learn's pages on Azure Monitor for SAP solutions give the SUSE cluster exporter different ports; the topic names both
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-fourth wave, Copilot's administrator in pieces

§198's queue. *Content ideas* §199 is the table.

### Read first

AB-900's study guide, fetched in this wave with the five other AB guides that have no path: skills measured as of 14
October 2026, last updated 14 September 2026. The path maps its three skill areas onto 32 existing topics, twenty-two of
them in `m365`, four in `sec`, and three each in `cloud` and `ai`, and names six gaps.

### What the gates found

A path wave adds no census queries, and the census stayed at 2,052 of 2,074, no count moving. The paths gate counted 138
paths and 2,987 steps, and every hand-written topic is still on one. Before the blurb named a gap, the site's visible
text was searched for 73 of the guide's terms, and each pattern's hits were read before the count stood. Seven patterns
changed, four narrowed and three widened. *Compliance Manager*'s one hit without regard to case is a careers table where
it is a job title, so it is matched as the product is written and finds nothing; *Analyst* found SOC analysts and now
looks for the agent; *custom agents* found a passing mention of MCP and now looks for declarative and line-of-business
agents and those built in Copilot Studio; and the pattern for DLP alerts found one, the high-severity DLP alert an
Insider Risk Management data leaks policy can start from, and now needs an alert queue or an alert being triaged or
resolved. *Exchange admin center* missed the console's address in *M365 Tenant Anatomy*; agent approval missed *approved
and published by an admin*; and *Data Lifecycle Management*, written as the guide writes it, found nothing, while
*Purview Overview* and *Sensitivity Labels &amp; DLP* write it in lower case, as the SAP operations topic does for SAP's
own. *Data explorer* still counts two topics, one of them for Azure Data Explorer, and the one that is Purview's is
*Sensitive Information Types &amp; Endpoint DLP*. Each claim the blurb makes about a step was checked against that step,
77 on 32 steps. The social card did not change, since it counts topics and domains, and the page budget's estimate fell
by one topic, to ~71, from the path alone.

```
2 commits · 1 path, 32 steps · 6 gaps named · paths 137 -> 138, steps 2,955 -> 2,987 · topics 1,708
census 2,052 of 2,074, 0 unexplained
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-fifth wave, and a default the site had backwards

§199's queue: AB-900's first gap. *Content ideas* §200 is the table.

### Read first

Nineteen pages on Microsoft Learn, fetched and read before the census queries were written: twelve on the Microsoft 365
admin center, its overview, the password expiration policy and Microsoft's password recommendations, idle session
timeout, self-service password reset, guest access in groups, external calendar sharing, usage reports, custom themes,
custom tiles, release options, and the organization information page that also holds the Cloud PC defaults; Baseline
Security Mode's settings; Purview's Customer Lockbox; and five on Entra, application and service principal objects,
application management, viewing enterprise applications, an enterprise application's properties, and user consent.
AB-900's study guide was read again from the last wave's copy. Eighteen pages are cited, and the one read and not cited
is named in §200.

### The order, kept

The thirty-six queries were written before the draft, from the study guide's words and the pages', and measured a site
without the topic, 0 of 36: nine zeros and twenty-seven that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen, fixed,
and spliced. One anchor came after the screens, and the census ran again on the page that held it.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings, and the annotator added nine expansions, among
them *SSO*, *SAML*, *OAuth* and *REST*. The topic was written without *CA*, which `m365` reads as a Certificate
Authority, so Conditional Access is spelled out; without *KB*, the default theme's upload limit being *10 kilobytes*;
and without *OS*, *EWS* and *RPS*: the operating system and Exchange Web Services go by their names, and Baseline
Security Mode's setting on the legacy Relying Party Suite protocol isn't named. The finding of the wave is in another
topic. *Break-Glass Accounts* told its reader that many tenants expire passwords by default, and Learn's page says the
default is the opposite; only reading that page for this topic's card found it, because no census query asks what a
default is. The row was corrected with an anchor. Its anchor as first written said *admin center*, which
`check_volatility.py` counted as a fourth console candidate in a topic with no dated span, and the reworded anchor took
the count back to the three recorded as false positives. `check_renames.py` then stopped `make check` on *Office 365* in
the Calendar row, which paraphrased the setting's own label, and the row now says Microsoft 365, as the renames registry
asks. Two of the 36 queries are recorded as wide rather than answered: a lone exact phrase in one card escalates to all
the words, and only another card saying the phrase would stop it. The social card and the plan's measured-state rows
were brought up to date before `make check` ran. The topic, its links and its path step cost the page 37,921 bytes, so
the 0.44 MiB left holds about 12 topics like it, and the page budget's estimate fell from ~71 to ~66.

```
2 commits · 1 topic, 8 cards · 21 anchors, 5 spans, 1 anchor in sec · AB-900 path 32 -> 33 steps, 1 of 6 gaps filled
36 census queries, 0 of 36 -> 34 answered, 2 recorded wide · census 2,088 of 2,110, 0 unexplained · dated claims 1,872 -> 1,899 · topics 1,708 -> 1,709
word screen: 5 listed, 2 of them the wave's own; draft screen: 34 answered, 1 narrowed, 0 widened; census: 86 moved, 78 by one, 3 from the break-glass fix
Break-Glass Accounts said many tenants expire passwords by default; Learn says they never expire by default, and the row now says so
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-sixth wave, and four claims a second reading took back

§200's queue: AB-900's second gap. *Content ideas* §201 is the table.

### Read first

Twelve pages on Microsoft Learn, fetched before the census queries were written: Copilot's overview, its page on data,
privacy and security, and Microsoft's Zero Trust guidance for it; semantic indexing for Copilot; five on Purview, its
protections for generative AI apps, its management of Microsoft 365 Copilot, DLP for Copilot, auditing Copilot and
retention for it; SharePoint's Restricted Content Discovery; Defender's protection for AI assets; and a training module
that came back as its title alone. AB-900's study guide was read again from the copy the hundred-and-ninety-fourth wave
fetched, for the two bullets the gap holds. Ten pages are cited, and the one read and not cited is named in §201.

### The order, kept

The thirty-six queries were written before the draft, from the guide's two bullets and the pages' words, and measured a
site without the topic, 0 of 36: fourteen zeros and twenty-two that found other cards. The draft was scanned for the
words earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
reworded once, screened again, read sentence by sentence beside its sources, and spliced.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings, and the annotator added seven expansions:
*HTTPS*, *PDF*, *DLP*, *AI*, *XDR*, *LLM* and *MFA*. The topic was written without *CA*, which `m365` reads as a
Certificate Authority, so Conditional Access is spelled out all three times it appears; *XPIA*, *BYOK* and *EU* have no
entry in the registry, so each stands beside its words, the cross-prompt injection attack, a bring-your-own root key and
the European Union. The finding of the wave is in its own draft. Both screens passed four sentences that said something
the pages do not: when new mail is indexed, who may override an inherited label, when `AIAppInteraction` records exist,
and whether the workplace-harm filters always apply. Only reading each sentence beside its page caught them, after the
screens and before the splice, because a census query asks whether a card answers and not whether it is right; §201
gives each. The path's blurb needed a correction of its own: it counted two topics that mention activity explorer in
passing, and this topic made three. `check_volatility.py` still counts the three console candidates recorded as false
positives. The topic, its links and its path step cost the page 35,417 bytes, so the 0.41 MiB left holds about 12 topics
like it, and the page budget's estimate fell from ~66 to ~60.

```
2 commits · 1 topic, 8 cards · 22 anchors, 4 spans · AB-900 path 33 -> 34 steps, 2 of 6 gaps filled
36 census queries, 0 of 36 -> 36 of 36 · census 2,124 of 2,146, 0 unexplained · dated claims 1,899 -> 1,925 · topics 1,709 -> 1,710
word screen: 5 listed, 4 recorded wide; draft screen: 36 answered, 5 narrowed, 2 widened, 1 reworded away; census: 89 moved, 47 by one
the second reading took back four claims both screens passed; blast radius incident graph sits at 56 through Microsoft Graph
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-seventh wave, and a tuning rule that emptied a queue

§201's queue: AB-900's third gap. *Content ideas* §202 is the table.

### Read first

AB-900's study guide again, from the copy the hundred-and-ninety-fourth wave fetched, for the gap's four bullets; then
fourteen pages on Microsoft Learn, fetched before the census queries were written: Compliance Manager's overview, its
scoring, its improvement actions, its assessments and its setup; DLP's overview, its alerts, the alerts dashboard and
Defender's page on investigating DLP alerts; Communication Compliance's overview, its policies and its page on
investigating and remediating alerts; and activity explorer, with the list of labeling activities it shows. All fourteen
are cited.

### The order, kept

The thirty-six queries were written before the draft, from the gap's four bullets and the pages' words, and measured a
site without the topic, 0 of 36: fourteen zeros and twenty-two that found other cards. The first draft ran to 57 KB,
anchors included, which ship in the page, and was rewritten at 39 KB with shorter anchors and fewer details. It was
scanned for the words earlier waves had to take out and for every query's own words, screened by the word screen and the
draft screen, reworded, screened again, read sentence by sentence beside its sources, and spliced.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings, and the annotator added eleven expansions: *DLP*,
*NIST*, *CSF*, *ISO*, *FedRAMP*, *GDPR*, *AWS*, *DoD*, *XDR*, *GUIDs* and *BI*. The finding of the wave is on Defender's
own page. Purview's page on DLP alerts, updated in June 2026, still recommends the Defender portal for investigating
them; Defender's page says a built-in tuning rule took effect in early October 2026 and records DLP signals as
behaviors, which raise no alert and never reach the incident queue. A security team that watches only that queue has
seen no DLP alert since, and nothing on Purview's side says so. The topic gives both pages, the rule in dated spans, and
a verdict: decide which team answers DLP alerts, then disable the rule or give the data protection team Purview's
dashboard. The second reading corrected seven sentences both screens had passed, and §202 gives each. `make check` then
failed once, on `check_renames.py`: the topic used two old names as though current, Office 365 Advanced Threat
Protection, which Learn still uses for Defender for Office 365 Plan 2, and Azure Information Protection, whose legacy
labels activity explorer can show as GUIDs. Each now says the name is old, with *formerly* and *since renamed*, the
words the check reads for, and a census after the rebuild moved nothing. A census note on *how do i prove it is not the
network* lost a count that had gone stale, 83 where the query finds 104. The topic, its links and its path step cost the
page 39,330 bytes, so the 0.37 MiB left holds just under ten topics like it, and the page budget's estimate fell from
~60 to ~55.

```
2 commits · 1 topic, 8 cards · 20 anchors, 5 spans · AB-900 path 34 -> 35 steps, 3 of 6 gaps filled
36 census queries, 0 of 36 -> 36 of 36 · census 2,160 of 2,182, 0 unexplained · dated claims 1,925 -> 1,950 · topics 1,710 -> 1,711
word screen: 6 listed on the final draft, 3 recorded wide; draft screen: 36 answered, 3 narrowed, 3 widened, 1 reworded away; census: 138 moved, 97 by one
the second reading corrected seven sentences both screens passed; Defender's DLP tuning rule sits in four of the five dated spans
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-eighth wave, and an acronym that answered for every Sam

§202's queue: AB-900's fourth gap. *Content ideas* §203 is the table.

### Read first

AB-900's study guide again, from the copy the hundred-and-ninety-fourth wave fetched, for the gap's three bullets; then
thirteen addresses on Microsoft Learn, requested before the census queries were written, of which nine pages came back:
SharePoint Advanced Management's overview, its prerequisites and its page on getting ready for Copilot; the data access
governance reports and the site access reviews they start; restricting site access with groups; the change history
report; DSPM's data risk assessments; and the deployment guidance that the Copilot oversharing blueprint's address now
leads to. Four guessed addresses were not found. The page on restricted content discovery was read from the copy an
earlier wave fetched. All ten are cited.

### The order, kept

The thirty-six queries were written before the draft, from the gap's three bullets and the pages' words, and measured a
site without the topic, 0 of 36: seven zeros and twenty-nine that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
reworded, read sentence by sentence beside its sources, and spliced.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings. The finding of the wave is that an entry in the
acronym registry is search as well as annotation. To stop the annotator expanding the topic's *SAM* and *DAG* with the
meanings they carry elsewhere, Security Account Manager and Database Availability Group, the registry was given their
SharePoint meanings, and the first census after the splice found *sharepoint advanced management* at 19 cards where the
draft screen had said 2: the search mapped a query that is exactly an expansion to its acronym in every domain, and
fourteen of the 19 were about Windows accounts, sample code that names someone Sam, or an email to Sam. The draft screen
could not have seen it, since the page it injects into had not been built since the registry changed. The meanings came
back out, the topic gave each acronym once, in parentheses after the name, where the annotator leaves it alone, and the
query came back to 2. Writing this record, two cards were read against their pages once more, and two sentences were
corrected, on the sharing restriction and on the report with three names; §203 gives both, and a census after each
rebuild matched the last one line for line. Then `make check` failed: its contradiction gate read the topic's
*SharePoint Advanced Management (SAM)* against a dictionary that knew SAM only as Security Account Manager. The gate was
right, so the meanings went back in, *SAM*'s with a domain map, and the search was fixed where the fault was: an
expansion maps back to an acronym with more than one meaning only in the domains whose map names that meaning, a fifth
field `build.py` sends and `script.js` reads. That closed a leak older than the wave, *security account manager* from 16
cards to 9 and *policy enforcement point* from 7 to 5, and *sharepoint advanced management* ends at 5. A note for later
waves: a new registry meaning is screened by a rebuild, a census and `make check`'s contradiction gate, never by the
draft screen alone. The topic, its links and its path step cost the page 37,147 bytes, and the meanings and the
payload's field 4,466 more, so the 0.33 MiB left holds about nine topics like it, and the page budget's estimate fell
from ~55 to ~49.

```
2 commits · 1 topic, 8 cards · 18 anchors, 6 spans · AB-900 path 35 -> 36 steps, 4 of 6 gaps filled
36 census queries, 0 of 36 -> 36 of 36 · census 2,196 of 2,218, 0 unexplained · dated claims 1,950 -> 1,974 · topics 1,711 -> 1,712
word screen: 4 listed on the final draft, 2 recorded wide; draft screen: 36 answered, 2 narrowed, 1 traded, 0 widened; census: 90 moved, 50 by one, 3 narrowed
SharePoint meanings for SAM and DAG: in, sharepoint advanced management 7 -> 19; out, 7 -> 2, and make check failed; back in with a domain map, 7 -> 5
an ambiguous acronym's expansion maps back only where its domain map names it: security account manager 16 -> 9, policy enforcement point 7 -> 5
dictionary 1,202 -> 1,204 meanings · acronym payload 59,172 -> 61,432 characters
the second reading corrected six sentences both screens passed, and a last reading two more
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the hundred-and-ninety-ninth wave, and a link that came ahead of its target

§203's queue: AB-900's fifth gap. *Content ideas* §204 is the table.

### Read first

AB-900's study guide again, from the copy the hundred-and-ninety-fourth wave fetched, for the gap's three bullets; then
twenty-six addresses on Microsoft Learn and three Microsoft Support articles, fetched before the census queries were
written: eight units of the agent administration learning path's modules and of a module on data insights with AI, and
sixteen product pages, on Researcher and its FAQ, the Word, Excel and PowerPoint Agents, the agent store, Agent Builder,
declarative and custom engine agents, managing agents and their settings in the admin center, Prompt Gallery and its
export, organizational prompts, and scheduled prompts with their environment and inventory. Two index pages gave no
text. Twenty-two pages are cited.

### The order, kept

The thirty-seven queries were written before the draft, from the gap's three bullets and the pages' words, and measured
a site without the topic, 0 of 37: six zeros and thirty-one that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
reworded, read sentence by sentence beside its sources, and spliced.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings, and `check_renames.py` found *Office 365
Outlook*, the connector's own name, which the environment page gives beside *Outlook*; the registry now allows that
phrase, as it allows *Defender for Office 365*. The finding of the wave is that a cross-reference is search too. The
concept card hands the reader to *Agents in Microsoft 365* with a sentence that said the registry, Entra Agent ID and
the sponsor who answers for each agent are there, and that sentence held every word of *entra agent id sponsor*, a query
that had found the Agents topic alone: it now found the new topic first, ahead of the topic the sentence points to. No
screen flags it, since the query stays answered with its card among the hits, and the draft screen counted it as one
card more; it showed only when the census was read for first cards. *sponsor* came out of the sentence, which still says
who answers for each agent, and the query came back to its one card. A note for later waves: a cross-reference that
restates its target's words can lead the target's own queries, so read the census for first cards as well as counts. The
same reading had found only eight of the thirty-seven led by the topic, three of the rest asking by Learn's own names,
*the Researcher agent*, *the Analyst agent* and *the built-in capabilities of Copilot and agents*; with those phrases in
the topic, eleven lead with it. And *dag reports sharepoint* widened from 5 cards to 10 because the topic says
SharePoint: that word's count of topics had stood one short of four times *dag*'s, so any topic naming SharePoint would
have tipped it, and the census row records it. Writing this record, one claim was given its own anchor, read against the
agent settings page, as §204 says. A census after each rebuild matched the last but for the lines each change meant to
move. The topic, its links and its path step cost the page 45,810 bytes, so the 0.29 MiB left holds about six and a half
topics like it, and the page budget's estimate fell from ~49 to ~42.

```
2 commits · 1 topic, 8 cards · 41 anchors, 9 spans · AB-900 path 36 -> 37 steps, 5 of 6 gaps filled
37 census queries, 0 of 37 -> 37 of 37 · census 2,233 of 2,255, 0 unexplained · dated claims 1,974 -> 2,024 · topics 1,712 -> 1,713
word screen: 5 listed on the final draft, 3 recorded wide; draft screen: 37 answered, 1 widened, 1 traded, 0 narrowed; census: 116 moved, 78 by one
a cross-reference that named the sponsor led entra agent id sponsor with the new topic, 1 -> 2; reworded, 2 -> 1
three of Learn's own phrases took researcher agent, analyst agent and built-in capabilities from 3, 11 and 2 cards to 1
the second reading corrected seven sentences both screens passed, and a last reading anchored one more
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundredth wave, and a disagreement that was two controls

§204's queue: AB-900's sixth gap. *Content ideas* §205 is the table.

### Read first

AB-900's study guide again, from the copy the hundred-and-ninety-fourth wave fetched, for the gap's four bullets; then
Learn's search and the tables of contents of the Agent 365, Microsoft 365 admin and Power Platform admin documentation,
to find the pages, and twenty-nine pages fetched before the census queries were written: the eight units of the training
module on administrative tasks for Copilot agents, a unit on creating an agent in SharePoint with its module's index,
and nineteen product pages, on the roles that act on agents, their settings, details, registry, requests, lifecycle
actions, policy templates and installation, Agent Builder's building, knowledge and sharing, Copilot Studio's sharing,
the agents usage report and agent activity, Copilot's admin reports, and Power Platform's inventory, agent counts and
monitoring. The agent settings page was read again from the copy the last wave fetched. Twenty-four pages are cited.

### The order, kept

The thirty-eight queries were written before the draft, from the gap's four bullets and the pages' words, and measured a
site without the topic, 0 of 38: three zeros and thirty-five that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
reworded, read sentence by sentence beside its sources, and spliced.

### What the gates found

The linter passed the splice, its warnings at their recorded ceilings, and `check_renames.py` found no unexplained use
of a renamed product. The finding of the wave is a correction. What the last wave recorded as two Learn pages
disagreeing on whether an admin can block Researcher and Analyst was two controls: the agent settings, which don't reach
the pair, and the Block action, which does, for the whole tenant, as two pages read for this gap say plainly. The fifth
gap's Researcher card says so now, with two anchors more, and §205 records it. Reading the census for first cards, as
the last wave taught, found its lesson again in another form: the search adds an acronym's expansion to a query, so a
cross-reference whose title says *Data Access Governance* answers for *dag*, and *dag reports sharepoint*, which the
last wave had widened, came back from 10 cards to 6 with its card first and the new topic second. The same reading found
the topic leading only 7 of its 38 queries. Four more asked in the study guide's own words, and with those phrases in
the cards a second census took them to the topic alone and moved nothing else. A census after each rebuild matched the
last but for the lines each change meant to move. The topic, its links, its path step and the correction cost the page
51,355 bytes, so the 0.24 MiB left holds about five topics like it, and the page budget's estimate fell from ~42 to ~35.

```
2 commits · 1 topic, 8 cards · 50 anchors, 9 spans · AB-900 path 37 -> 38 steps, 6 of 6 gaps filled
38 census queries, 0 of 38 -> 38 of 38 · census 2,271 of 2,293, 0 unexplained · dated claims 2,024 -> 2,085 · topics 1,713 -> 1,714
word screen: 9 listed on the final draft, 3 recorded wide; draft screen: 38 answered, 87 by one, 2 narrowed, 0 lost; census: 124 moved, 79 by one
the fifth gap's Researcher card corrected: two controls, not two pages that disagree, and two anchors added
four of the study guide's phrases took four queries from 22, 17, 30 and 21 cards to 1
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-first wave, a user's Copilot in an admin's topics

§205's queue. *Content ideas* §206 is the table.

### Read first

AB-730's study guide, fetched again in this wave and compared with the copy the hundred-and-ninety-fourth wave fetched:
not a word changed, skills measured as of October 20, 2026, last updated November 16, 2026. The path maps its four skill
areas onto 17 existing topics, twelve of them in `ai` and five in `m365`, and names four gaps.

### What the gates found

A path wave adds no census queries, and the census stayed at 2,271 of 2,293, every line the same as the last wave's. The
paths gate counted 139 paths and 3,010 steps, and every hand-written topic is still on one. Before the blurb named a
gap, the site's visible text was searched for the guide's terms, and each pattern's hits were read before the count
stood. The first count took 47 terms and found 9 absent; reading the hits changed twenty patterns, fourteen narrowed,
three widened and three both, and split one term and added another, and the second count found 18 of 49 absent.
*Delegate* matched 67 topics, from a DNS zone delegated to a subcontractor's work, and once it needed Copilot or Cowork
beside it, it found only delegated mailboxes and a Power BI setting delegated to capacity administrators; it now looks
for work delegated and finds nothing. *Facilitator* found a retrospective's facilitator and a purple team's; *catch up*
found a workshop, a virtual WAN router, an eventstream's backfill and Intune's dynamic groups; *model choice* found a
pricing model, a hardware refresh and Python's concurrency; *custom skills* found Azure AI Search's; and *scheduled
tasks* found Windows' in seven topics, from Configuration Manager's client health check to an attacker's persistence.
Each now needs Copilot, Cowork, Teams or a meeting beside it, as the guide's feature would have, and the first five
found nothing. *Custom instructions* found only a declarative agent's own, not a user's, and *chat history* a clause
saying a stopped scheduled prompt's earlier responses stay in it, which says nothing of finding a chat. The widened ones
found the site's own words: *Copilot Grounding*'s card on the premium license beside Copilot Chat, *Deploying AI
Assistants*' enterprise grounding beside the consumer chatbot, *Using AI Well*'s *iterate: refine and ask again* and
*Verify, Don't Outsource Judgment*, where the first pattern for validation had found only Configuration Manager
validating content on a distribution point, and Copilot's prompts and answers *not used for training the foundation
models*. Each claim the blurb makes about a step was checked against that step, 46 on 17 steps. The social card did not
change, since it counts topics and domains, and the page budget's estimate fell by one topic, to ~34, from the path
alone, which cost the page 5,276 bytes.

```
2 commits · 1 path, 17 steps · 4 gaps named · paths 138 -> 139, steps 2,993 -> 3,010 · topics 1,714
terms: 49 from 41 bullets, 18 absent once 20 patterns were corrected after their hits were read
census 2,271 of 2,293, 0 unexplained
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-second wave, and a second reading that came late

§206's queue: AB-730's first gap. *Content ideas* §207 is the table.

### Read first

AB-730's study guide again, from the copy the last wave fetched, for the gap's seven bullets; then Learn's search, web
searches, and AB-730's course page with Learn's catalog, to find the pages, and twenty-nine pages fetched before the
census queries were written: thirteen Microsoft Support articles, on memory, custom instructions, chat history, deleting
Copilot's activity, Researcher's model choice, agents and Notebooks; three Learn product pages, on personalization and
memory, the enhanced personalization control and what Microsoft Copilot is; eleven units of three of the course's
modules; the course page; and a module's index. Nineteen pages are cited.

### The order, kept and not

The forty queries were written before the draft, from the gap's seven bullets and the pages' words, and measured a site
without the topic, 0 of 40: eight zeros and thirty-two that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
reworded, and spliced. The step between the screens and the splice, reading every sentence beside its source, has no
trace in this wave's notes, so it was done when the record was written, on the spliced topic. It found six anchors dated
by the wrong line of their pages and a sentence that said *the 300 files* where its page says up to 300; no census query
could have found either, and both are fixed. The order is the lesson: read after the splice, the same check costs a
rebuild and a census that it doesn't cost before it.

### What the gates found

The linter failed the splice on GPT, which no `m365` topic had used and which `data/acronyms.json` gave no meaning
there; given *Generative Pre-trained Transformer*, it passed, its warnings at their recorded ceilings.
`check_volatility.py` listed the topic among those that name a console with no dated span, because a fact comment says
*admin center*, and the topic now has eight. `check_renames.py` found no unexplained use of a renamed product, with
Copilot Notebooks and Copilot Workspaces now in its registry. Reading the census for first cards found the guide's own
bullet on filtering chats at 19 cards with a botnet card first, and the topic now says it in the guide's words. A census
after each rebuild matched the last but for the line each change meant to move. The topic, its links and its path step
cost the page 41,729 bytes, so the 0.19 MiB left holds about five topics like it, and the page budget's estimate fell
from ~34 to ~28.

```
2 commits · 1 topic, 8 cards · 34 anchors, 8 spans · AB-730 path 17 -> 18 steps, 1 of 4 gaps filled
40 census queries, 0 of 40 -> 40 of 40 · census 2,311 of 2,333, 0 unexplained · dated claims 2,085 -> 2,127 · topics 1,714 -> 1,715
word screen: 8 listed, 3 reworded around, 5 on the final draft, 3 recorded wide; draft screen: 40 answered, 76 by one, 2 narrowed, 0 lost; census: 118 moved, 76 by one
second reading after the splice: 6 anchors re-dated to their pages' ms.date, 1 sentence to "up to 300"
the guide's "filter chats by agents" in the chat-history table took its query from 19 cards to 1
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-third wave, and a second reading in its place

§207's queue: AB-730's second gap. *Content ideas* §208 is the table.

### Read first

AB-730's study guide again, from the copy fetched on December 9, for the gap's six bullets; then Learn's catalog and
search for the course's modules, and forty-one pages fetched before the census queries were written: twenty-three
Microsoft Support articles, on what Copilot answers from, references, file formats, sources, Copilot in Word, Excel and
PowerPoint, Outlook's drafting and coaching, images, licenses, Researcher and Analyst; four Learn pages, on federated
connectors, Work IQ, its API and Microsoft IQ; and fourteen pages of three training modules. Twenty-seven pages are
cited.

### The order, kept

The forty-two queries were written before the draft, from the gap's six bullets and the pages' words, and measured a
site without the topic, 0 of 42: seven zeros and thirty-five that found other cards. The draft was scanned for the words
earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen, and
then read sentence by sentence beside its sources, the step the last wave took after the splice. Done in its place, it
changed every card and cost no rebuild. The draft screen moved one thing more before the splice: a cross-reference whose
title widened an older query became a See also link. After the splice, two small things: a title copied with an
acronym's expansion inside it, and a list of file types the acronym pass read in the DNS sense.

### What the gates found

The linter failed the splice on the cross-reference to *Microsoft 365 Copilot Settings*, whose title had been copied
from the built page with *(Artificial Intelligence)* inside it; quoting the title passed it, its warnings at their
recorded ceilings. The acronym pass expanded *TXT* as *Text Record*, the one meaning `data/acronyms.json` gives it, in a
list of file types, which now says *text files*. `check_renames.py` found no unexplained use of a renamed product.
Reading the census for first cards found *work iq button* and *turn off work iq* at six cards with a Foundry card first,
and the topic now says both in Support's words. A census after each rebuild matched the last but for the lines each
change meant to move. The topic, its links and its path step cost the page 57,145 bytes, so the 0.14 MiB left holds
about two and a half topics like it, and the page budget's estimate fell from ~28 to ~20: the two remaining AB-730 gaps
fit, and raising the ceiling again is the owner's call.

```
2 commits · 1 topic, 8 cards · 54 anchors, 7 spans · AB-730 path 18 -> 19 steps, 2 of 4 gaps filled
42 census queries, 0 of 42 -> 42 of 42 · census 2,353 of 2,375, 0 unexplained · dated claims 2,127 -> 2,188 · topics 1,715 -> 1,716
word screen: 2 reworded around, 5 on the final draft, 3 recorded wide; draft screen: 42 answered, 109 by one, 3 narrowed, 2 widened, 0 lost; census: 155 moved, 109 by one
second reading before the splice: every card changed, 1 claim out, a verdict and 4 anchors in
"the Work IQ button" and "turn off Work IQ" took two queries from 6 cards to 1
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fourth wave, and a source that sat in another topic

§208's queue: AB-730's third gap. *Content ideas* §209 is the table.

### Read first

AB-730's study guide again, from the copy fetched on December 9, for the gap's five bullets; then the gap's module in
Learn's catalog, *Manage meetings and collaboration using Microsoft Copilot*, two units of a second, *Make your meetings
more productive with AI*, and twenty-two pages fetched before the census queries were written: thirteen Microsoft
Support articles, on Facilitator, catching up, recaps with and without transcription, Copilot without transcribing,
meeting notes, live transcripts, Copilot in Outlook and Copilot Pages; two Learn admin pages, on AI in Teams and on
intelligent recap without saved transcripts; and seven training units. Two more Learn pages came after the splice, for
one sentence. Eighteen pages are cited.

### The order, kept

The forty-five queries were written before the draft, from the gap's five bullets and the pages' words, and measured a
site without the topic, 0 of 45: twenty-three zeros and twenty-two that found other cards. The draft was scanned for the
words earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
and read sentence by sentence beside its sources before the splice, where the last wave put that step too. The draft
screen moved three older queries the wrong way, and the words behind them came out before the splice; the census after
the build found all three where they were.

### What the gates found

The linter passed the splice, and the acronym pass expanded *AI* and *PDF* where each first appears, both reading as
meant. `check_renames.py` found no unexplained use of a renamed product. Writing the record found one sentence whose
source sat in another topic: the Meet app *since renamed Events*, anchored in *Teams Meetings &amp; Events* to *Plan for
Teams events* and here only to a training unit that says *Meet*. The page was fetched again and read, and an anchor went
in beside the sentence; the rebuild cost 311 bytes, and the plan check after it found the census's six numbers
unchanged. The topic, its links and its path step cost the page 55,046 bytes, so the 0.088 MiB left holds one topic like
it and not two, and the page budget's estimate fell from ~20 to ~13: AB-730's last gap fits, and raising the ceiling
again is the owner's call.

```
2 commits · 1 topic, 9 cards · 36 anchors, 3 spans · AB-730 path 19 -> 20 steps, 3 of 4 gaps filled
45 census queries, 0 of 45 -> 45 of 45 · census 2,398 of 2,420, 0 unexplained · dated claims 2,188 -> 2,227 · topics 1,716 -> 1,717
word screen: 13 on the first draft, 8 on the final, 3 recorded wide; draft screen: 45 answered, 122 by one, 1 narrowed, 1 widened, 2 crossed 60, 0 lost; census: 165 moved, 119 by one
second reading before the splice: 6 of 9 cards changed; after it, one anchor for a rename it had passed
"do while loop" at exactly 60, through "while" and the Loop page's name
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifth wave, and a cross-reference that came out for one word

§209's queue: AB-730's fourth and last gap. *Content ideas* §210 is the table.

### Read first

AB-730's study guide again, from the copy fetched on December 9, for the gap's seven bullets; then the gap's module in
Learn's catalog, *Get more done with Copilot Cowork*, and twenty-two pages fetched before the census queries were
written: twelve Learn pages, ten on Cowork itself and one each on Copilot Credit usage and on Purview DLP for Copilot
and Cowork; one Microsoft Support article, on Cowork for personal accounts; and nine of the module's units. Support's
*Personalize what Microsoft Copilot remembers* was read again from an earlier wave's copy. Seventeen pages are cited.

### The order, kept

The forty-six queries were written before the draft, from the gap's seven bullets and the pages' words, and measured a
site without the topic, 0 of 46: twelve zeros and thirty-four that found other cards. The draft was scanned for the
words earlier waves had to take out and for every query's own words, screened by the word screen and the draft screen,
and read sentence by sentence beside its sources before the splice, with every sentence's anchor in this topic. The
first draft screen widened five older queries; the words behind four came out, and the fifth, *score*, stayed for a
query of this wave's. The second screen and the census after the build found the same 211 counts moved.

### What the gates found

The linter passed the splice, and the acronym pass expanded eight acronyms where each first appears in the topic, *FAQ*,
*PDF*, *YAML*, *AI*, *CSV*, *HTML*, *DLP* and *UTC*, each reading as meant; *AI*'s went into the custom skills' verdict
rather than into the cross-reference to *Microsoft 365 Copilot Settings*, so that title still matches.
`check_renames.py` found no unexplained use of a renamed product. Writing the record found one sentence that said more
than its page: the amber verdict on approvals set Learn's overview against Use Cowork and the training, and the
overview's own section on approvals says what they say. Only its opening has the user approve each action, and its note
for GCC has every action approved, file creation included. The verdict now says the overview says two things, and names
the note for GCC, with an anchor for that section; the rebuild cost 603 bytes, and the census after it moved nothing.
The topic, its links and its path step cost the page 54,503 bytes; 37,700 are left, 0.036 MiB, and the page budget's
estimate fell from ~13 topics to ~5. A path fits in that and a topic like this one doesn't, so whatever the next path
names waits on the owner's decision on the ceiling.

```
2 commits · 1 topic, 11 cards · 63 anchors, 4 spans · AB-730 path 20 -> 21 steps, 4 of 4 gaps filled
46 census queries, 0 of 46 -> 46 of 46 · census 2,444 of 2,466, 0 unexplained · dated claims 2,227 -> 2,294 · topics 1,717 -> 1,718
word screen: 8 on the final draft, 3 recorded wide; draft screen: 46 answered, 173 by one, 3 narrowed, 5 widened, 0 crossed 60; after the fixes, 161 by one and 1 widened; census: 211 moved, 162 by one
second reading before the splice: 7 of 11 cards changed; after it, one verdict that set a page against itself
page: 54,503 bytes for the topic, links and path step; 37,700 bytes left, ~5 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixth wave, an architect's exam on a site without its platforms

§210's queue. *Content ideas* §211 is the table.

### Read first

AB-100's study guide, fetched again in this wave and compared with the copy the hundred-and-ninety-fourth wave fetched:
its skills are now measured as of January 11, 2027 rather than November 16, 2026, and five bullets are reworded, none
added or removed, four for Microsoft Copilot's name and one for workflows. The path maps its three skill areas onto 27
existing topics, fifteen in `ai`, seven in `cloud`, four in `m365` and one in `eng`, and names four gaps.

### What the gates found

A path wave adds no census queries, and the census stayed at 2,444 of 2,466, every line the same as the last wave's. The
paths gate counted 140 paths and 3,041 steps, and every hand-written topic is still on one. Before the blurb named a
gap, the site's visible text was searched for the guide's terms, and each pattern's hits were read before the count
stood. The first count took 71 terms and found 22 absent; reading the hits changed twenty-nine patterns, nineteen
narrowed, five widened and five both, and left the acronym pages out of every count, and the second count found 30 of 71
absent. *Computer use* found carpal tunnel syndrome; *monitoring agents* found Wazuh's endpoint agents, Google's Ops
Agent, the Azure Monitor agent and a Teams call queue's agents; *telemetry* found Zeek's and auditd's, a stack trace, a
certificate that traces back to Azure OpenAI and two Power BI traces; *topics in Copilot Studio* found this site's own
word; *AI in a canvas app* found the sentence saying AI Administrators don't see canvas apps; *MCP in Copilot Studio*
found the admin center's Tools list; *multi-agent* found a C2 framework; *ROI* found the highest-ROI skill and quality
practice, a 401(k) match and an adversary's ROI; *Researcher* found firmware analysis done as a buyer rather than a
researcher; *ALM* found Power BI's ALM Toolkit; and *end-to-end tests* found a CI/CD pipeline's, an accessibility
audit's and a covert red team's, with no Dynamics 365 app near any of them. Foundry's prompt agent is a way of building
an agent, not the guide's prompt-and-response type, so that pattern now needs the guide's words and finds nothing. The
widened ones found the site's own words: *Hallucination*'s retrieval with dates in the source, *Copilot or an Agent*'s
agent built to act by itself, *Microsoft Foundry*'s deployment type that exists only to evaluate fine-tuned models, *AI
Tools for IT Work*'s writing unit tests, Foundry's AI Red Teaming Agent and prompt-agent optimizer, Copilot Studio's
session success rate and *MLOps*'s versioned datasets. Each claim the blurb makes about a step was checked against that
step, 47 on 27 steps, and nine of the gaps' claims against the topics they name. *AI Governance &amp; Frameworks* joined
the path after the first build, since the guide's last group names governance, risk management and compliance and it
holds the EU AI Act and ISO/IEC 42001; its claim, an AI Act that applies now with its high-risk rules moved to December
2027, was checked with the rest. The social card did not change, since it counts topics and domains, and the page
budget's estimate fell by one topic, to ~4, from the path alone, which cost the page 6,677 bytes; 31,023 are left. The
*Content ideas* row of the contents table pointed to §185 to §207 here, though three waves had added sections after it,
and points to §185 to §211 now.

```
2 commits · 1 path, 27 steps · 4 gaps named · paths 139 -> 140, steps 3,014 -> 3,041 · topics 1,718
terms: 71 from 74 bullets, 30 absent once 29 patterns were corrected after their hits were read
claims: 47 on 27 steps and 9 on the topics the gaps name, 0 failed
census 2,444 of 2,466, 0 unexplained · page: 6,677 bytes for the path, 31,023 left, ~4 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-seventh wave, a maker's exam on a site that only governs the platform

§211's queue. *Content ideas* §212 is the table.

### Read first

AB-410's and AB-620's study guides, fetched again in this wave and compared with the copies the
hundred-and-ninety-fourth wave fetched: both are word for word the same, and both measure skills as of December 18,
2026. The path maps AB-410's three skill areas onto 9 existing topics, three in `m365`, two in `data`, two in `ai` and
one each in `script.05-platform` and `script.06-admin-automation`, and names seven gaps, one for each of the guide's
groups.

### What the gates found

A path wave adds no census queries, and the census stayed at 2,444 of 2,466, every line the same as the last wave's. The
paths gate counted 141 paths and 3,050 steps, and every hand-written topic is still on one; all nine steps were on other
paths already, so 1,658 topics are on a path, as before. Before the blurb named a gap, the site's visible text was
searched for the guide's terms, and each pattern's hits were read before the count stood. The first count took 48 terms
and found 26 absent; reading the hits changed twenty-nine patterns, twenty narrowed, four widened and five both, and the
second count found 35 of 48 absent. Three of the narrowed ones found nothing either way and were narrowed to match a
sibling. *Environment types* found production environments in general, a landing zone's, test data's, a data
inventory's, a GameDay's and a single-board computer's, and the *trial environment* inside an *industrial environment*;
*ALM* and *cloud flow actions* found Fabric Activator running a Power Automate flow; *table relationships* found Power
BI's semantic models, a SQL aggregation, a Python course's relational database and the schema topic's join table;
*public views* found a Linux mount namespace's *filesystem view*; *main forms* found the *domain form* of a
userPrincipalName; *security* found Fabric's and Power BI's security roles, SOC 2's criteria and two career topics';
*forms for model-driven apps* found YANG's model-driven APIs; *access to forms and views* found twenty-two passages on
access to something else; *named formulas and user-defined functions* found T-SQL's and DAX's functions and two web
component libraries; *error handling* found Go's, Python's, PowerShell's, a saga's, a user story's and OWASP's; *a
prompt in a cloud flow* found Copilot's legacy scheduled prompts in Power Automate; *business rules* found a dataflow's,
a T-SQL function's, hexagonal architecture's, a user story's, a type checker's and a WAF's; *calculated, rollup and
formula columns* found DAX's calculated columns and Excel's formula columns; and *business logic* found a Fabric User
Data Function. *A canvas app from data*, *automated processes* and *cloud flow triggers* found one sentence, the one
saying an AI Administrator doesn't see canvas apps, cloud flows or Power Pages sites. *Extensibility* found the agent
registry's Tools list, and once widened, *connectors* found Data Factory's SAP connector, Copilot connectors and an
admin setting's plugins, and *approvals* the approval requests for agents; all were narrowed out. The widened ones found
the site's own words: the choice between a flow and a script, Copilot's prebuilt agents, the connector library, real
branching and loops, and testing before a run. Each claim the blurb makes about a step was checked against that step, 37
on 9 steps, and ten of the gaps' claims against the topics they name. The social card did not change, since it counts
topics and domains, and the page budget's estimate fell by one topic, to ~3, from the path alone, which cost the page
6,172 bytes; 24,851 are left. The *Content ideas* row of the contents table points to §185 to §212 now.

```
2 commits · 1 path, 9 steps · 7 gaps named · paths 140 -> 141, steps 3,041 -> 3,050 · topics 1,718
terms: 48 from 48 bullets, 35 absent once 29 patterns were corrected after their hits were read
claims: 37 on 9 steps and 10 on the topics the gaps name, 0 failed
census 2,444 of 2,466, 0 unexplained · page: 6,172 bytes for the path, 24,851 left, ~3 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-eighth wave, a builder's exam on a site that only administers the agents

§212's queue. *Content ideas* §213 is the table.

### Read first

AB-620's study guide, the copy the last wave fetched, which is word for word the hundred-and-ninety-fourth wave's and
measures skills as of December 18, 2026. The path maps AB-620's three skill areas onto 20 existing topics, eight in
`m365`, seven in `ai`, four in `cloud` and one in `script.06-admin-automation`, and names eight gaps, one for each of
the guide's groups.

### What the gates found

A path wave adds no census queries, and the census stayed at 2,444 of 2,466, every line the same as the last wave's. The
paths gate counted 142 paths and 3,070 steps, and every hand-written topic is still on one; all twenty steps were on
other paths already, so 1,658 topics are on a path, as before. Before the blurb named a gap, the site's visible text was
searched for the guide's terms, and each pattern's hits were read before the count stood. The first count took 36 terms
and found 6 absent; reading the hits changed twenty-seven patterns, seventeen narrowed, four widened and six both, and
the second count found 8 of 36 absent. A script compared the two counts' patterns and found every changed one marked and
no unchanged one marked. Two patterns needed a second correction. *Security and governance*, once held near an AI agent,
Copilot or an LLM, still counted Security Copilot and GitHub Copilot, whose names carry both words, and security groups,
security compute units and the verb *govern* near Copilot. And *a skill* still counted Azure AI Search's custom skills
after a lookahead was meant to exclude them: `skills?` gave back its *s*, so *custom skill* matched with *s that call*
left over, the same backtracking the last wave met in *canvas apps*, and a word boundary before the lookahead held it.
Each claim the blurb makes about a step was checked against that step, 50 on 20 steps, and eighteen of the gaps' claims
against the topics they name. The social card did not change, since it counts topics and domains, and the page budget's
estimate fell by one topic, to ~2, from the path alone, which cost the page 7,890 bytes; 16,961 are left. The *Content
ideas* row of the contents table points to §185 to §213 now.

```
2 commits · 1 path, 20 steps · 8 gaps named · paths 141 -> 142, steps 3,050 -> 3,070 · topics 1,718
terms: 36 from 36 bullets, 8 absent once 27 patterns were corrected after their hits were read
claims: 50 on 20 steps and 18 on the topics the gaps name, 0 failed
census 2,444 of 2,466, 0 unexplained · page: 7,890 bytes for the path, 16,961 left, ~2 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-ninth wave, two dates that passed while the site still said they were coming

§213's queue. *Content ideas* §214 is the table.

### Read first

Learn's page on building a workflow in Microsoft Foundry and its migration guide, read again in December 2026, and
MS-102's exam page, study guide and certification page, which say the exam and its certification were retired on
November 30, 2026. Eight sentences were corrected, five in four topics and three in two paths' entries, across five data
files: one in `cloud`, one in `eng`, two in `infra`, one in `m365` and three in `paths.json`. No topic was added and no
path changed its steps.

### What the gates found

A correction wave adds no census queries, and the census held at 2,444 of 2,466 only on the third build. The first
rewrite of the Foundry sentence lost the word *retiring*, and `foundry workflows retiring` found nothing; the second
said *unsupported*, which holds *supported* for a search that matches inside words, and `copilot supported file types`
gained the topic as an eleventh card. *Out of support* kept Learn's meaning, the four other queries that hold *support*
were tested against the topic before the build, and the third census matched the last wave's line for line.
`check_plan_numbers.py` failed once, on the README: the expansion the build gave the new sentence's YAML is one more
content element, 175,889, and the README said 175,888. `check_renames.py` counts 0 unexplained uses, since the registry
already held MS-102 → AB-650. The scan behind the corrections read 71 sentences dated on or before 12 December 2026 near
a word that once made the date future; two claims had passed, and the rest read true after their dates. The social card
did not change, since it counts topics and domains, and the page budget still has room for about two topics; the
corrections cost 879 bytes and 16,082 are left. The *Content ideas* row of the contents table points to §185 to §214
now.

```
2 commits · 8 sentences corrected in 5 files · 0 topics added · paths 142, steps 3,070 · topics 1,718
scan: 14, then 27, then 71 sentences dated on or before 12 December 2026 near a future marker, read; 2 claims had passed
census 2,444 of 2,466, 0 unexplained, on the third build · page: 879 bytes for the corrections, 16,082 left, ~2 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-tenth wave, a retirement two topics had not heard of

§214's queue. *Content ideas* §215 is the table.

### Read first

Learn's article on passkeys by default and the retirement of Microsoft-provided SMS and voice authentication, its FAQ,
the registration campaign's page and the SSPR deep dive, all updated between December 3 and December 9, 2026. Two topics
were corrected: *Multi-Factor Authentication — Layers of Proof* in `sec`, whose campaign sentence now gives both of
Microsoft managed's targets and whose new span gives the retirement, and *Self-Service Password Reset &amp; Password
Protection* in `m365`, whose new span says the retirement covers SSPR. No topic was added and no path changed.

### What the gates found

Four census queries were added before the fixes and opened at 0 of 4; they closed at 4 of 4, and the census at 2,448 of
2,470. `tools/screen_draft.py`, run on each topic's old and new HTML, caught *date time group*, recorded as wide at 66,
which *for a time* and *dates* would have put at 67. The first census after the build caught *front door classic
retirement* gaining the MFA topic ahead of the card it wants, through *retirement* and an older *data center door*; the
span says *are retired* instead, and the query meant for it became *sms and voice retired*. The second caught *how do i
push back on a deadline* gaining it through *deadline*, and the opt-out clause went to the anchor. The third census left
two queries one card wider, *always allow security admin rule* and *publish agent to the agent store*, through
*Microsoft Security Store* in the SSPR topic, each keeping its first card. `check_plan_numbers.py` found the *Dated
claims* row and the README behind the two spans and two anchors: 245 spans and 2,053 anchors now, 2,298 dated claims,
and 175,891 content elements. The campaign's older anchor was read against the page's December copy and every fact held.
The social card did not change, and the page budget still has room for about two topics; the corrections cost 2,955
bytes and 13,127 are left. The *Content ideas* row of the contents table points to §185 to §215 now.

```
2 commits · 2 topics corrected, 2 spans and 2 anchors added, 1 anchor re-read · 0 topics added · topics 1,718
census: 4 queries added before the fixes, 0 of 4 then 4 of 4; 2,448 of 2,470, 0 unexplained, on the third build
moved: 2 reworded away, 2 one card wider with their first card kept · screen: 1 caught before the build
page: 2,955 bytes for the corrections, 13,127 left, ~2 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-eleventh wave, a leader's exam on a site written for the people who build

§215's queue. *Content ideas* §216 is the table.

### Read first

AB-731's study guide, fetched again in this wave and word for word the hundred-and-ninety-fourth wave's copy: skills
measured as of January 11, 2027, last updated November 17, 2026. Its certification page, fetched with it, notes
Microsoft's rename of Microsoft 365 Copilot to Microsoft Copilot, a name the license keeps. The path maps AB-731's three
skill areas onto 28 existing topics, eighteen in `ai`, five in `m365` and five in `cloud`, and names four gaps.

### What the gates found

A path wave adds no census queries, and the census stayed at 2,448 of 2,470, every line the same as the last wave's. The
paths gate counted 143 paths and 3,098 steps, and every hand-written topic is still on one; all twenty-eight steps were
on other paths already, so 1,658 topics are on a path, as before. Before the blurb named a gap, the site's visible text
was searched for the guide's terms, and each pattern's hits were read before the count stood. The first count took 58
terms and found 16 absent; reading the hits changed thirty-seven patterns, fifteen narrowed, thirteen widened and nine
both, and the second count found 8 of 58 absent. A script compared the two counts' patterns and found every changed one
marked and no unchanged one marked, once it was taught to read a term named in double quotes, which three of the guide's
terms needed for their apostrophes. Each claim the blurb makes about a step was checked against that step, 42 on 28
steps, and four of the gaps' claims against the topics they name. The social card did not change, since it counts topics
and domains, and the page budget's estimate fell by one topic, to ~1, from the path alone, which cost the page 5,531
bytes; 7,596 are left. The *Content ideas* row of the contents table points to §185 to §216 now. plan.md is 6,590 lines.

```
2 commits · 1 path, 28 steps · 4 gaps named · paths 142 -> 143, steps 3,070 -> 3,098 · topics 1,718
terms: 58 from 39 bullets, 8 absent once 37 patterns were corrected after their hits were read
claims: 42 on 28 steps and 4 on the topics the gaps name, 0 failed
census 2,448 of 2,470, 0 unexplained · page: 5,531 bytes for the path, 7,596 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twelfth wave, a rename that stops at the license

§216's queue. *Content ideas* §217 is the table.

### Read first

Learn's pages on the rename: *Deploy the unified Microsoft Copilot application*, *Connect to the Microsoft Copilot
Dashboard for Microsoft 365 customers* and *Data, Privacy, and Security for Microsoft Copilot*, beside the certification
page the last wave read, and four sets that still use the old name: Purview's page on AI protections, *Learn about data
loss prevention*, *Federated connectors overview* and AB-900's study guide. Each of the site's 24 uses of the old name
was read in its sentence and sorted: eleven for the product, renamed; ten for the license and three for a feature's own
name or the past, kept. A second reading moved Communication Compliance's coverage to the renamed, beside DLP's
location, since both sentences say what a Purview tool covers.

### What the gates found

The renames gate, with the new entry, flagged two kept uses, one whose allowed phrase was split by a line break and one
historical mention just outside its window, and both were fixed in the prose, not in the gate. The slug-alias check
recorded the settings topic's move, 166 aliases. The census added two queries before the edit, opened at 0 of 2 and
closed at 2 of 2, 2,450 of 2,472 in all; one older query widened by one card and kept its first. The plan-numbers gate
caught the dated-claims row and the README's element count, 246 spans and 2,054 anchors, 2,300 dated claims, and 175,892
elements, and both were updated. The social card did not change. The page grew by 1,047 bytes, and 6,549 are left. The
*Content ideas* row of the contents table points to §185 to §217 now. plan.md is 6,691 lines.

```
2 commits · 11 uses renamed, 13 kept · 1 sentence and 1 anchor added · 1 slug moved, 166 aliases · renames 42 -> 43
census 2,450 of 2,472, 0 unexplained · 2 queries, 0 of 2 -> 2 of 2 · page: 1,047 bytes, 6,549 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirteenth wave, two dates read again and a verdict that was wrong

§217's queue. *Content ideas* §218 is the table.

### Read first

Learn's pages on Q&amp;A: the visualizations overview, seven en-us pages on Q&amp;A itself and four en-au and en-gb
copies, the buttons page and the November 2026 *What's New*; and on Targeted release, *Plan for the retirement of
Targeted release in Microsoft 365*, *Set up the Standard or Targeted release options for Microsoft 365 services* and
*Configure new Standard and Deferred release options for Microsoft 365*. The post the Q&amp;A pages link, on the Fabric
community site, refused automated fetches, so its address is the only part of it read. Reading found more than the queue
named: the site gave two dates for Q&amp;A, the buttons topic gave none, the org-settings table showed a panel
commercial tenants can no longer use, *Running Copilot* read a Copilot rule into a setting's name, and its verdict
denied a successor that Microsoft's own mapping provides.

### What the gates found

The census added three queries before the edit, opened at 0 of 3 and closed at 3 of 3, 2,453 of 2,475 in all. After the
first build it caught three older queries the draft had moved, two emptied by a word that left its card and one widened
from 20 to 53 by the relaxation's ratio, and all three were fixed in the prose, the last by the sentence that corrects
the old verdict. The plan-numbers gate caught the dated-claims row and the README's element count, 249 spans and 2,055
anchors, 2,304 dated claims, and 175,895 elements, and both were updated. The renames gate found nothing to flag. The
social card did not change. The page grew by 2,107 bytes, and 4,442 are left. The *Content ideas* row of the contents
table points to §185 to §218 now. plan.md is 6,791 lines.

```
2 commits · 4 topics corrected, 0 added · 3 spans and 1 anchor added, 3 anchors amended · 1 wrong verdict reversed
census 2,453 of 2,475, 0 unexplained · 3 queries, 0 of 3 -> 3 of 3 · page: 2,107 bytes, 4,442 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fourteenth wave, one FAQ answer read and one clause brought up to it

§218's queue. *Content ideas* §219 is the table.

### Read first

Five Learn pages on Application Gateway: *Frequently asked questions about Application Gateway*, *Migrate from
Application Gateway V1 to V2*, *Frequently asked questions about Application Gateway V1 retirement*, *What is Azure
Application Gateway?* and *What is Azure Application Gateway v2?*. The queue asked whether Microsoft had given its
notice. No page says whether every owner has been told, but the FAQ says more: decommissioning of the remaining v1
gateways has begun. The migration page says what decommissioning does and in what order, and the retirement FAQ and the
two overviews say nothing the topic's anchors do not already hold.

### What the gates found

The census added three queries before the edit, opened at 0 of 3 and closed at 3 of 3, 2,456 of 2,478 in all. After the
first build it caught one of the three still at zero, because *disrupted* does not hold *disruption*, and one older
query one card wider, *custom themes* at 192, because the search offers *them* as a singular of *themes*; both were
fixed in the clause, and the second census moved nothing else. The plan-numbers gate caught the dated-claims row and the
README's element count, 250 spans and 2,055 anchors, 2,305 dated claims, and 175,896 elements, and both were updated.
The social card did not change. The page grew by 368 bytes, and 4,074 are left. The *Content ideas* row of the contents
table points to §185 to §219 now. plan.md is 6,866 lines.

```
2 commits · 1 topic corrected, 0 added · 1 span added, 1 anchor amended · 1 future tense the calendar overtook
census 2,456 of 2,478, 0 unexplained · 3 queries, 0 of 3 -> 3 of 3 · page: 368 bytes, 4,074 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifteenth wave, the pages found by their dates and four claims they no longer make

§219's queue. *Content ideas* §220 is the table.

### Read first

The Learn pages cited beside every span last checked in November 2026, 174 titles, put through Learn's search API for a
date each; the 82 it dated later than their anchors, fetched for their own footers; and the 12 of those updated in
December, read again: the MCRA, Foundry's guardrails, the agent registry, the auto attendant setup and voice
applications overview, Foundry's AI Gateway, call forwarding and delegation, virtual network flow logs, Fabric's native
execution engine, Document Intelligence, Copilot Cowork's administration and Copilot Studio's external threat detection.
Fabric's page on the Canadian time zone changes and the Teams devices known-issues page were read for the
daylight-saving claim, after the setup page dropped it.

### What the gates found

The census added four queries before the edits, opened at 1 of 4 and closed at 4 of 4, 2,460 of 2,482 in all. After the
first build it caught one older query one card wider, *how long do we keep backups*, through *keeps*, and the clause was
reworded; eight older queries narrowed by one card through words the corrections removed, and three gained the
guardrails topic, which now discusses them. The plan-numbers gate found nothing to update: no span or anchor was added
or removed, so the dated claims stay at 250 spans and 2,055 anchors, 2,305 in all, and the README's element count did
not move. The social card did not change. The page grew by 707 bytes, and 3,367 are left. The *Content ideas* row of the
contents table points to §185 to §220 now. plan.md is 6,972 lines.

```
2 commits · 4 topics corrected, 0 added · 4 spans and 14 anchors dated to December pages · 12 pages read again
census 2,460 of 2,482, 0 unexplained · 4 queries, 1 of 4 -> 4 of 4 · page: 707 bytes, 3,367 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixteenth wave, ten November pages and two claims made exact

§220's queue. *Content ideas* §221 is the table.

### Read first

The ten Learn pages that §220's footer comparison found updated in November 2026, after the dates their anchors cite:
Microsoft 365 Backup's overview, Cloud Voicemail's setup, Front Door (classic)'s retirement FAQ, Foundry's built-in
evaluators reference and Agent Monitoring Dashboard, Azure Managed Redis's overview, Plan Direct Routing, the page on
managing usage-based billing, Front Door's Private Link page and Azure Speech's overview; and Front Door's route
matching page, on the same card. Front Door's comparison with Azure CDN was read again for the retirement table behind
the classic span. Each was read against every claim beside it.

### What the gates found

The census added three queries before the edits, opened at 1 of 3 and closed at 3 of 3, 2,463 of 2,485 in all, and no
older query moved. The plan-numbers gate found the README's element count one short, because the build expanded the new
IPv6 at its first use in the card, and the count was updated to 175,897; no span or anchor was added or removed, so the
dated claims stay at 250 spans and 2,055 anchors, 2,305 in all. The social card did not change. The page grew by 236
bytes, and 3,131 are left. The *Content ideas* row of the contents table points to §185 to §221 now. plan.md is 7,061
lines.

```
2 commits · 2 topics corrected, 0 added · 5 spans and 11 anchors dated to their pages · 11 pages read again
census 2,463 of 2,485, 0 unexplained · 3 queries, 1 of 3 -> 3 of 3 · page: 236 bytes, 3,131 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-seventeenth wave, 27 pages that hold and the metadata date their anchors cited

§221's queue. *Content ideas* §222 is the table.

### Read first

The 27 Learn pages left from §220's 38, each against every claim its anchors make: Teams' custom meeting templates,
emergency calling policies, emergency call routing policies, SIP Gateway's configuration and Shared Calling's plan;
Machine Configuration, Defender for Cloud's CSPM and CIEM pages, Fabric's pipeline triggers, warehouse ingestion,
licenses and warehouse development, SQL Server's resource governor, Azure Translator, the load balancer's inbound NAT
rules and SKUs, virtual hub routing, extended network for Azure, Sentinel's content overview and roles, Intune's
Holographic and BitLocker pages, Global Secure Access's traffic forwarding profiles, Windows Admin Center's server
tools, logman and logman create counter, and the MDM registration error values. *Automate threat response in Microsoft
Sentinel with automation rules* was fetched for the second source of the Sentinel portal anchor.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485, because the wave changed only anchors and `data-checked`
attributes. The plan-numbers gate found nothing to update: no span or anchor was added or removed, so the dated claims
stay at 250 spans and 2,055 anchors, 2,305 in all. The social card did not change. The page grew by 54 bytes, all of it
the Holographic page's longer heading once the Sentinel and Windows Admin Center headings cancel out, and 3,077 are
left. The *Content ideas* row of the contents table points to §185 to §222 now. plan.md is 7,136 lines.

```
2 commits · 0 topics corrected, 0 added · 12 spans and 30 anchors dated to their pages · 28 pages read again
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 54 bytes, 3,077 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-eighteenth wave, 83 titles matched and seven changed pages that hold

§222's queue. *Content ideas* §223 is the table.

### Read first

The 83 Learn titles §220's search left unmatched, each matched to its page by the page's own heading: 31 through Learn's
search without quotes, 49 at the address the page would have, and three by hand, Azure VPN Gateway's device tunnel page,
Teams' *Manage emergency calling* and the Copilot Credits billing overview. Then the seven of them whose metadata date
moved after their anchors were written, each against every claim its anchors make: the Managed Instance link's overview,
Foundry's role-based access control, Fabric's mirroring overview, Content Understanding's quotas and limits, the search
service's roles and document-level access control, and the usage-based billing overview. *What is Dataflow Gen2?* was
read again for the span it shares with mirroring.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485, because the wave changed only anchors and `data-checked`
attributes. The plan-numbers gate found nothing to update: no span or anchor was added or removed, so the dated claims
stay at 250 spans and 2,055 anchors, 2,305 in all. The social card did not change. The page grew by 11 bytes, the
billing page's heading being longer than its HTML title, and 3,066 are left. The *Content ideas* row of the contents
table points to §185 to §223 now. plan.md is 7,214 lines.

```
2 commits · 0 topics corrected, 0 added · 4 spans and 9 anchors dated to their pages · 83 titles matched · 8 pages read again
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 11 bytes, 3,066 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-nineteenth wave, 42 republished pages that hold

§223's queue. *Content ideas* §224 is the table.

### Read first

The 42 Learn pages of §223's 83 that were published again after the date their anchors cite, with their `ms.date`
unchanged, each against every claim its anchors make, 50 anchors in all: 29 pages behind `cloud.html`, from Foundry's
deployment types to Fabric's time travel; five behind `endpoint.html`, among them Intune's troubleshooting dashboard and
FSLogix's prerequisites; four behind `m365.html`, dynamic emergency calling, SIP Gateway, the Survivable Branch
Appliance and Cloud Voicemail policies; and four behind `sec.html`, Defender for IoT, the Security Adoption Framework's
*Technologies*, the cloud security benchmark's introduction and critical asset management. The Redis retirement FAQ was
read in its HTML as well, and the RaMP address was fetched again.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485, because the wave changed only anchors and `data-checked`
attributes. The plan-numbers gate found nothing to update: no span or anchor was added or removed, so the dated claims
stay at 250 spans and 2,055 anchors, 2,305 in all. The social card did not change. The page did not grow, every date the
wave changed keeping its length, and 3,066 bytes are left. The *Content ideas* row of the contents table points to §185
to §224 now. plan.md is 7,293 lines.

```
2 commits · 0 topics corrected, 0 added · 17 spans and 50 anchors dated to their pages · 42 pages read again
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 0 bytes, 3,066 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twentieth wave, the older anchor forms and the pages published since

§224's queue. *Content ideas* §225 is the table.

### Read first

The 42 Learn titles that 33 of §220's 48 cards quote in older anchor forms, each matched to its page by heading, with
the page's `ms.date` and footer. Then the eight of them published since the date their anchors give, or undated with a
November footer, each against every claim its anchors make: the What If tool, the Microsoft 365 Apps admin center's
overview, Copilot in Intune, multi admin approval, how self-service password reset works, restoring a deleted group, the
Defender portal's incidents overview and Windows Admin Center's overview. With them, the four pages cited beside them:
Cloud Policy's overview, password writeback, the groups expiration policy and the legacy incidents page. The multi admin
approval page was read for the Change Review Agent as well, and the Copilot page for the agents it lists.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485, because the wave changed only anchors and `data-checked`
attributes. The plan-numbers gate found nothing to update: no span or anchor was added or removed, so the dated claims
stay at 250 spans and 2,055 anchors, 2,305 in all. The social card did not change. The page shrank by 19 bytes, the
dropped clause outweighing what the standard forms add, and 3,085 bytes are left. The *Content ideas* row of the
contents table points to §185 to §225 now. plan.md is 7,396 lines.

```
2 commits · 0 topics corrected, 0 added · 9 spans and 12 anchors dated to their pages · 1 anchor clause dropped
42 titles matched · 12 pages read again · 1 claim found stale outside the queue, for the next wave
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 19 bytes saved, 3,085 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-first wave, one agent left on the overviews and two older dates

§225's queue. *Content ideas* §226 is the table.

### Read first

*Security Copilot agents in Intune overview*, published December 1, beside *Microsoft Copilot in Intune*, read in §225's
wave, for the agents they list; *Vulnerability Remediation Agent in Microsoft Intune* for its status; and the MD-102
study guide for its agent skills. Learn's search was asked for the three retired agents' pages, and their likely
addresses were requested. Then the two pages whose anchors on other cards give older dates than their footers: the
Purview DLP page for Microsoft 365 Copilot, Copilot Chat and Cowork in its December 9 version, against its November
copy, and *Automate threat response in Microsoft Sentinel with automation rules*, against the copy §221's wave saved.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved one row: the mean characters
per concept card rose from 1,607 to 1,608. The dated claims stay at 250 spans and 2,055 anchors, 2,305 in all. The
social card did not change. The page grew by 273 bytes, and 2,812 bytes are left. The *Content ideas* row of the
contents table points to §185 to §226 now. plan.md is 7,479 lines.

```
2 commits · 2 topics corrected, 0 added · 3 anchors dated to their pages, 1 anchor's heading · 0 spans
5 pages read · 3 agent pages not found · 13 November anchors compared with December ones
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 273 bytes, 2,812 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-second wave, 453 pages found and fifteen read

§226's queue. *Content ideas* §227 is the table.

### Read first

Learn's search, for each of the 500 titles, and each candidate page's heading, title bar, `ms.date` and footer. Then the
fifteen pages whose `ms.date` had passed their anchors' dates, against every claim beside them; *Copilot connectors
overview* and *Federated connectors overview*, for the connectors card's claims; *Manage Microsoft Copilot Search*, on
the same card; Fabric Data Warehouse's *Statistics*, which shares a heading with SQL Server's; *Memory in Microsoft
Foundry Agent Service (preview)*, for the memory search tool; and the Cloud Adoption Framework card's other pages, *What
is an Azure landing zone?*, *Platform landing zone implementation options* and *Azure landing zone design areas and
conceptual architecture*.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row. The dated claims
stay at 250 spans and 2,055 anchors, 2,305 in all. The social card did not change. The page grew by 528 bytes, and 2,284
bytes are left. The *Content ideas* row of the contents table points to §185 to §227 now. plan.md is 7,594 lines.

```
2 commits · 3 topics corrected, 0 added · 22 anchors dated to their pages, 3 anchors' sources · 0 spans
500 titles searched, 453 pages matched · 23 pages read · 4 cards' text corrected
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 528 bytes, 2,284 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-third wave, 180 pages read again and one card corrected

§227's queue. *Content ideas* §228 is the table.

### Read first

The December copies of the 180 pages published again since their anchors' dates with their `ms.date` unchanged, against
every anchor that cites them and, for the 44 published in November or December, every card's visible text; *Microsoft
Defender SmartScreen* again, fetched into a folder of its own after its saved copy proved to be its settings page; the
pages cited beside them on the anchors being rewritten, *What is Microsoft Entra ID Protection?*, *Get started with data
explorer* and *Get started with Content Explorer (classic)*; and *Federated connectors overview*, for the connectors
card.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved one row, the dated claims,
which now stand at 250 spans and 2,056 anchors, 2,306 in all, with the federated connectors anchor. The social card did
not change. The page grew by 379 bytes, and 1,905 bytes are left. The *Content ideas* row of the contents table points
to §185 to §228 now. plan.md is 7,697 lines.

```
2 commits · 1 topic corrected, 0 added · 188 anchors dated to their pages, 187 checked in December · 1 anchor added · 0 spans
180 pages read · 23 headings put in place of titles · 5 anchors rewritten whole · 1 card's text corrected
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 379 bytes, 1,905 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```
