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
| **Phase 11 — the verification debt** | What is dated, and why the denominator is not countable. A standing discipline, run as a review pass twice a year since the owner asked on December 28, 2026; the next is due in June 2027 | 📘 living |
| **The risk register, revisited** | Four accumulation risks that only a measurement could find | 📘 living |
| **Knowledge integration** | Seven items of incoming study notes mapped onto the domains — the first queue in a while that arrived as a list, and three of its seven destinations moved when they were checked. Conducted: one moved again, one of the five concepts §2 called absent was written behind a hyphen, and nine of the reader's sixteen misses found the wrong sense of a word | ✅ **shipped** — see its §6 |
| **csvistool** | An outbound link to [csvistool.com](https://csvistool.com/), Georgia Tech's data-structures visualizer, and its 41 concepts checked against the site. Half already have a card to hang a link on, 12 of 40 searches return nothing, and one cluster (minimum spanning trees and union-find) is a real gap. Conducted: 39 deep links on the cards that already teach each concept, the gap and both candidates written, and a reader that opened at 0 of 16 closed at 16 of 16 | ✅ **shipped** — see its §5 |
| **Study notes, batch two** | Study notes on databases, SQL, regex, pandas and Java, checked against the site. The notes are in SQL Server and Java, and the site is in Postgres and Python, so most of the concepts are written and most of the words are not. UML is now asked for by both batches, twelve claims should not reach a card as written, and two regex examples were broken by the spelling sweep | ✅ **shipped** — see its §8 |
| **Content ideas** | A request for more content to add, in the same clean look. 839 candidate phrases in 17 reader groups, each checked against the content and against the built page's search: 81 are owned by a title, 452 are mentioned in passing and 306 are absent. The largest finding was not on the list: the page is headed *Cycles, Concepts &amp; Diagrams* and 58 of 1,503 hand-written topics carry a shape. Twenty diagrams from components that already exist, about thirty-five candidate cards, exam paths that need no new content, and a look contract with one hole in it. First wave conducted: the hole fixed and gated, the exam reader at 16 of 16, the UML lines drawn, six cards and a topic. Second wave conducted: twelve cards over ten rows, the reader's second batch at 23 of 23, and three tools fixed at their own edges. Third wave conducted: a topic and ten cards over five rows, twelve connectors drawn, the reader's third batch at 16 of 16, and two census answers that were coincidences. Fourth wave conducted: seven theory cards, the theory reader at 15 of 15, and a spelling gate taught a suffix. Fifth wave conducted: three topics and eight cards in the human domains, each under its row's condition, at 17 of 17. Sixth wave conducted: three quotes topics, every line read at its source, two lines moved to Misattributed, at 10 of 10. Seventh wave conducted: the nineteen remaining pictures of §2 in fourteen domains, eight of them drawn with another component than their row named, and two numbers corrected by drawing them. Eighth wave conducted: four exam paths over topics that exist, a path as a deck, the two gaps the census carried, search that no longer reads acronym expansions, and a spelling gate that knows prefixes. Ninth wave conducted: §16's list emptied, five topics for the A+ objectives the paths skipped and a Security+ SY0-801 path read from CompTIA's own objectives. Tenth wave conducted: four more exam paths, PenTest+, CySA+, Linux+ and CISSP, each read from the exam body's own document, and six topics for the objectives they found with nothing to point at. Eleventh wave conducted: a SecurityX path read from CompTIA's own document, and the two CISSP objectives the tenth left, one of which SecurityX needed too. Fourteenth wave conducted: MD-102 and MS-102 paths read from Microsoft's study guides, AZ-800 found retired and its tag corrected, and the gaps both outlines found listed as the next queue. Fifteenth wave conducted: four topics for MS-102's Defender XDR area, each read from Microsoft's own pages first, at 13 of 13. Sixteenth wave conducted: MS-102's identity and Purview gaps, four topics at 13 of 13, and IdFix found retired. Seventeenth wave conducted: MS-102's last three Defender objectives, three topics at 13 of 13, and the standalone Defender Threat Intelligence portal found retired. Eighteenth wave conducted: four of MD-102's seven gaps at 13 of 13, the Semi-Annual Enterprise Channel found merged into Monthly Enterprise and Windows Backup for Organizations found renamed. Nineteenth wave conducted: MD-102's last three gaps at 13 of 13, and three of the four Security Copilot agents in Intune found retired. Twentieth wave conducted: RASP and IAST from NIST's catalog, and a CKA path read from the Linux Foundation's outline with its three gaps, at 15 of 15, and Ingress NGINX found retired. Twenty-first wave conducted: a GCIH path read from GIAC's objectives and a topic for SANS's DAIR, at 5 of 5, and two statements about NIST SP 800-61 corrected. Twenty-second wave conducted: an AWS SAA-C03 path read from AWS's exam guide, topics for its three gaps, and two AWS services found closed to new customers. Twenty-third wave conducted: seven services the guide gives as examples and the site had never mentioned, at 15 of 15. Twenty-fourth wave conducted: the guide's remaining examples and in-scope services, at 17 of 17, and a discovery service found closed. Twenty-fifth wave conducted: cards inside the AWS topics that already owned each subject, and purpose-built databases, at 15 of 15. Twenty-sixth wave conducted: the NAT instance and AWS's regional NAT gateway, after which every service the SAA-C03 task statements name is on the site. Twenty-seventh wave conducted: a Google Cloud Associate Cloud Engineer path read from Google's exam guide, three gap topics, and Cloud Functions found renamed. Twenty-eighth wave conducted: Deployment Manager's retirement written as a retirement, and two more groups of the guide's items, at 12 of 12. Twenty-ninth wave conducted: the guide's operations and storage items, as cards in the topics that owned them, at 10 of 10. Thirtieth wave conducted: the AI+ tag found to name no CompTIA exam, replaced with SecAI+ and a 30-step path. Thirty-first wave conducted: OWASP's 2026 lists for LLM applications and for agents, and the EU AI Act's dates after the AI Omnibus. Thirty-second wave conducted: NIST AI RMF's seven characteristics and its Generative AI Profile, and a card that had put NIST's name on somebody else's list. Thirty-third wave conducted: OWASP Top 10:2025 in the three topics that teach it, with a map from 2021. Thirty-fourth wave conducted: NIST CSF 2.0's six functions wherever `grc` named five, in NIST's own colors. Thirty-fifth wave conducted: SecAI+'s words for what two `blueteam` topics already taught, and a PenTest+ badge two exams old. Thirty-sixth wave conducted: ATT&amp;CK version 19's fifteen tactics. Thirty-seventh wave conducted: NIST IR 8547's post-quantum dates, HQC, and AES-128 as NIST rates it. Thirty-eighth wave conducted: public TLS certificate lifetimes falling to 47 days, and revocation after Let's Encrypt ended OCSP. Thirty-ninth wave conducted: the EU Cyber Resilience Act, a regulation the site had never named. Fortieth wave conducted: the CIS Controls named at version 8.1, and Kerberos RC4 against Microsoft's current defaults. Forty-first wave conducted: how a package repository is trusted, in the thinnest topic on the site, and Netlify Functions at the owner's request. Forty-second wave conducted: three thin topics deepened from FM 6-0, NVD and GitHub's documentation, and the visual baseline's failure traced to a Playwright version. Forty-third wave conducted: the last three thin topics, a SQL puzzle run on PostgreSQL 16, HTTP errors read by the layer that sends them and what certifications cost to keep, and a gate taught to check a row's headline. Forty-fourth wave conducted: the twelve oldest dated claims re-checked against their owners' current pages, seven corrected, and CI green on the first pull request since the runner pin. Forty-fifth wave conducted: the twenty-two `m365` claims from September re-checked, four corrected. Forty-sixth wave conducted: the seventeen `endpoint`, `infra` and `cloud` claims from September, two corrected and six given their owners' pages in place of secondhand sources. Forty-seventh wave conducted: September's last twenty-six claims, the csvistool routes confirmed against the live site, and no dated claim left older than October. Forty-eighth wave conducted: the October claim's page read at last, and every dated claim on the site checked this month. Forty-ninth wave conducted: Phase 11's tier-gating pass redone against Microsoft's pages, two of three claims corrected. Fiftieth wave conducted: the product-names class, eight stale names corrected in seventeen topics from their owners' pages, and the rename guard's own current names found aged. Fifty-first wave conducted: the registry's other twenty-three current names re-checked on their owners' pages, all twenty-three current, and each entry now dated. Fifty-second wave conducted: the thirty comparison tables read, two cells corrected on their owners' pages, and a census query the fiftieth wave broke put back. Fifty-fourth wave conducted: Microsoft's 2026 certification retirements, AZ-500 gone and MS-102 going, corrected on the roadmap and the MS-102 path. Fifty-fifth wave conducted: an AB-650 path read from Microsoft's study guide, the header tags moved off MS-102 and MEM, and AB-650's gaps listed as the next queue. Fifty-sixth wave conducted: Microsoft 365 Copilot's settings, the first AB-650 gap, read from six Microsoft pages, at 5 of 5. Fifty-seventh wave conducted: agents in Microsoft 365, the agent registry, Entra Agent ID and Conditional Access for agents, at 5 of 5. Fifty-eighth wave conducted: running Copilot, its credits, spending policies, usage reports and release timing, and Microsoft 365 E7 in the licensing table, at 6 of 6. Fifty-ninth wave conducted: Copilot's data readiness and Purview for AI, as cards in the two topics that own them, at 5 of 5. Sixtieth wave conducted: AB-650's last three gaps, Microsoft 365 Backup, Copilot in Teams meetings and network connectivity, as cards, at 3 of 3, and every gap the guide showed now answered. Sixty-first wave conducted: an AZ-802 path read from Microsoft's study guide, the exam that replaced AZ-800 and AZ-801, with the infra header tag moved to it and its gaps listed. Sixty-second wave conducted: read-only domain controllers and domain controllers in Azure, AZ-802's first gap, at 4 of 4, and a stamping tool taught where a topic ends. Sixty-third wave conducted: Azure Files and Azure File Sync, AZ-802's second gap, as a card in File Services, at 3 of 3. Sixty-fourth wave conducted: Hyper-V's own features, AZ-802's third gap, as a card in the Hyper-V topic, at 4 of 4. Sixty-fifth wave conducted: Windows Server storage, AZ-802's fourth gap, as two cards, at 3 of 3 | ✅ **shipped** — see its §9 to §219 in `plan-archive.md` and §220 to §276 here |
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
| Topics | **1,726** across 30 domains | `depth_report.py` |
| Thin (one card, under 1,800 chars) | **0**, 0% — and `--thin` prints badge, position and xref count beside each, because a short topic can be short by design. Three of the eight were not: two military lookup cards and a domain preamble each had a judgement they were not making. The forty-first wave took a seventh off the list: `linux`'s *Package Management*, the thinnest topic on the site, which had a table of commands and nothing on how a repository is trusted. The forty-second wave took three more: the two military lookup topics, neither of which said that their numbers name only one of FM 6-0's three kinds of staff officer, and `devops`'s supply-chain overview, which never named the pipeline's own dependencies. The forty-third wave took the last three: `data`'s interview topic, `web`'s full-stack overview and `eng`'s certification roadmap, each given the card its table implied and never wrote. When those cards landed the row still read **3** while the tool printed 0, and `check_plan_numbers.py` passed it on the 0 of *0%*; it checks each row's headline now | `depth_report.py` |
| Mean chars per concept card | **1,617**, or **1,321 excluding verdicts** — the second is the padding counter-metric. It has tracked the first within two across every wave this session, which is the shape to want: the two numbers moving together | `depth_report.py` |
| Orphans | **60**, every one generated, **0 deep** | `orphan_report.py` |
| Near-duplicate pairs | **99** (41 by overlap, 58 by containment) — 79 explained by §3, 20 read and recorded, **0 unread** | `near_duplicates.py` |
| Reader questions answered | **2,592 of 2,614**, **0 unexplained** — two hundred and twenty-seven batches. The newest is the two-hundred-and-seventy-first wave's, 16 queries for ICMP, the second hole the knowledge map found, every query added before the card was written. Probed before the splice, it stood at **0 of 16**, five zeros and eleven that found other cards, and it closed at 16 of 16: *what port does ping use*, *asterisks in traceroute*, *echo request and echo reply*, *communication administratively prohibited* and *source quench* find the new topic alone; *ttl expired in transit*, *icmp rate limiting* and *icmpv6 firewall rules* find it among two; *tracert vs traceroute* among three, *destination host unreachable* among five, *icmp types and codes* among seven, *should i block icmp* among eight, *how does traceroute work* among nine, *port unreachable* among eleven, *request timed out* among fourteen and *what is icmp* among sixteen. *asterisks in traceroute*, *echo request and echo reply*, *communication administratively prohibited*, *source quench* and *icmpv6 firewall rules* had found nothing before it, and *what port does ping use* fell from 23 cards to 1, because the topic's verdict holds every word of it and the relaxation no longer runs. What moved for good: *what is arp*, *how does arp work*, *mac address for an ip* and *neighbor discovery ipv6* gain the topic through ICMPv6's neighbor discovery and the ARP topic it names; *what is an rfc*, *is every rfc a standard* and *how to read an rfc* through the RFCs it cites by number; *maximum ethernet frame size* through tracert's maximum of 30 hops and the Ethernet of RFC 1122's broadcast storms, and *ethernet header size* through that Ethernet and the IP header an error carries; *index fragmentation* through Fragmentation Needed; *is my windows 32 or 64 bit* through Windows ping's 32 bytes, Linux's TTL of 64 and the top bit that sorts ICMPv6's types; *what is a subnet mask* through the deprecated Address Mask messages and a subnet swept by scanning; *direct routing ipv6*, *data zone standard*, *near real time rule*, *tcp timestamps health probe*, *i cannot find the big files* and *ai act prohibited practices* through words its cards use in their own senses — a routing loop, the firewall topic's zones and the standards, Learn's near side and a firewall rule, ping's timestamp and traceroute's probes, Packet Too Big and the ARP topic's title, and code 13's name — none of them near the 60-card line; and *how do i prove it is not the network*, *what is big o for* and *how does dns work*, wide already, gain it too. Four more moved through the relaxation without the topic among their cards: *can windows home join a domain* from 1 card to 3, *teams sbc ipv6 range* from 4 to 8, *dns zone scope client subnet* from 16 to 12 and *days before passwords expire* from 29 to 14, since the relaxation drops a query's commonest word by how many topics hold it and the topic is one more holding some of their words. Before the splice, the screen flagged *do while loop*, at 60, with every word in the draft, and *the policy says one thing and we do another* and *what is a default gateway*, at 55 and 54, and four phrases were reworded. As first spliced, the topic added itself to nine rows it has nothing to say to, through *sending*, *nobody*, *calls*, *returns*, *function*, *idea*, *connection*, *write* and *tracert's*, which the search folds to *tracerts* and so finds *certs* in, and each was reworded before the record; the last rewording brought in *i got laid off* through *laid*, and one more took it out. Before it came the two-hundred-and-seventieth wave's, 16 queries for the Ethernet frame and the MAC address, the first hole the knowledge map found, every query added before the card was written. Probed before the splice, it stood at **0 of 16**, five zeros and eleven that found other cards, and it closed at 16 of 16: *frame check sequence*, *multicast mac address*, *mac address randomization*, *private wifi address* and *qinq* find the new topic alone; *what is an ethertype* and *ethernet ii vs 802.3* find it among two; *minimum ethernet frame size*, *what is an oui* and *mac address vendor lookup* among three; *maximum ethernet frame size*, *locally administered mac address* and *802.1q tag format* among five, *how many vlans* among eight, *ethernet header size* among nine and *ethernet frame format* among twenty. *minimum ethernet frame size*, *locally administered mac address*, *802.1q tag format*, *ethernet ii vs 802.3* and *qinq* had found nothing before it. What moved for good: *crc errors* and *lldp* gain the topic through its FCS and its table of EtherTypes; *what is arp*, *how does arp work* and *mac address for an ip* through the ARP request its first card takes apart; *what is an rfc*, *is every rfc a standard* and *how to read an rfc* through the RFCs it cites by number; *the user cannot sign in on their phone* through the guest portal that asks a phone with a new address to sign in again; *is my windows 32 or 64 bit*, *guest configuration*, *security profile priority* and *security admin configuration* through words its cards use in their own senses, none of them near the 60-card line; *public ip prefix* and *index fragmentation* through the relaxation, which drops *public* and *index* and keeps *ip prefix* and *fragmentation*, words the topic holds; and *how do i prove it is not the network*, *custom themes* and *change organization name*, wide already, gain it too. Before the splice, the screen flagged *how long to keep logs*, at 60, with every word in the draft, *log* among them, and *the user changed their name* and *i cannot remember any of this*, at 58 and 57; the three sentences were reworded. As first spliced, the topic added itself to six more, through *laptops*, *room*, *records*, *writes* and *published*, and each was reworded before the record. Before it came the two-hundred-and-sixty-sixth wave's, 16 queries for low-code apps as a builder meets them, every query added before the card was written. It opened at **0 of 16**, two zeros and fourteen that found other cards, and closed at 16 of 16: *model driven app*, *set vs updatecontext* and *onselect* find the new topic alone; *what is dataverse*, *dataverse vs sharepoint list*, *lookup column* and *dataverse security roles* find it among two; *canvas app vs model driven app*, *delegation warning*, *many to many relationship*, *option set* and *global variable vs context variable* among three, *what is power fx* among four, *cascade delete* among ten, *first 500 records* among twelve and *patch function* among thirty-one. *set vs updatecontext* and *onselect* had found nothing, since no card named either. What moved for good: *label activity report*, *custom security attributes* and *row context vs filter context* gain the topic through a Label control and an activity table, custom tables and the old name *attribute*, and a context variable beside rows and filters; *custom themes* and *change organization name*, wide already, gain it too; and *vm applications gallery* narrowed from 10 topics to 4 without gaining it, because one more card holding *gallery* kept the relaxation from dropping *vm*. Before the splice, the draft census found *where are copilot prompts stored* widened from 8 topics to 21 the same way, one more card holding *stored* pushing that word past the relaxation's ratio, and the sentence was reworded. As first spliced, the topic added itself to three more, through *PowerPoint*, *documentation*, *belongs*, *kept* and *writes*, and each was reworded before the record. Before it came the two-hundred-and-sixty-fifth wave's, 16 queries for how an internet standard comes to exist, every query added before the card was written. It opened at **0 of 16**, six zeros and ten that found other cards, and closed at 16 of 16: *rfc 2119*, *must vs should*, *internet draft*, *rfc errata*, *obsoleted rfc* and *418 teapot* find the new topic alone; *robustness principle* finds it among two, beside *The Named Laws*, *ieee vs ietf* among three, *proposed standard vs internet standard* among four, *april fools rfc* among five, *what is the ietf* among seven, *rough consensus* among eight, *how to read an rfc* among fourteen, *is every rfc a standard* among sixteen, *what is an rfc* among thirty-one and *who makes internet standards* among forty-six. *must vs should* answers only because the card's title says *MUST vs SHOULD*: both words are stop words, and the widened search's first stage matches the whole query in order. What moved for good: *postel's law* finds the new topic beside *The Named Laws*, *what is arp* and *mac address for an ip* gain it through its ARP example, and *update a published app* gains it through *updated* and *published*, the words its last card is about. As first spliced, the topic added itself to fifteen more, through *room*, *peers*, *near*, *endorsement*, *bridge*, *web*, *edit*, *skips*, *using*, *47*, *many*, *nobody*, *wrong* and *cut off*, and each was reworded before the record. The registry's second meaning for BCP first named only `net`, and *business continuity plan* fell from 9 topics to 6 until the four domains that use the first meaning were named too. Before it came the two-hundred-and-sixty-fourth wave's, 15 queries for what a hash function promises and how a password is stored, every query added before the card was written. It opened at **0 of 15**, six zeros and nine that found other cards, and closed at 15 of 15: *preimage resistance*, *second preimage*, *sha-3 vs sha-2* and *get-filehash sha256* find the new topic alone, and *bcrypt 72 bytes* finds *Passwords &amp; Hashing* alone; *collision resistance* and *sha1 collision* find the new topic among two and *argon2id parameters* finds the passwords card among two, *pbkdf2 iterations* among three, *what does a hash function guarantee* among four, *is md5 broken* and *hmac vs hash* among five, *length extension attack* and *md5 vs sha256* among seven, and *verify a file hash* among twenty-six. What moved for good: two queries already past 60 each gained the topic, *what is a hash*, its own subject, and *is the attacker still in*. As first spliced, the topic and the passwords card's new sentence added themselves to nine more, through *researchers*, *publisher*, *late*, *changed*, *custom* and *had*, and each was reworded before the record. Before it came the two-hundred-and-sixty-third wave's, 11 queries for ARP, the first topic planned by subject rather than by an exam's outline, every query added before the card was written. It opened at **0 of 11**, three zeros and eight that found other cards, and closed at 11 of 11: *gratuitous arp*, *proxy arp*, *stale arp entry* and *arp probe* find the new topic alone, *arp spoofing* and *dynamic arp inspection* among two, *arp cache* among three, *neighbor discovery ipv6* among five, *how does arp work* among eight, *what is arp* among sixteen and *mac address for an ip* among eighteen. What moved for good: *what is a subnet mask* and *what is a default gateway* each gained the topic, which says both, and still find the cards they want. The topic as first spliced added itself to eight more, through words such as *laptop*, *directly*, *rule*, *listener*, *queue* and *using*, and each was reworded before the record. Before it came the two-hundred-and-sixty-second wave's, 3 queries for the roadmap topic's other certifications, each read on its owner's page and every query added before any edit. It opened at **1 of 3**, one zero and one that found another card, and closed at 3 of 3: *jncia junos* finds its topic alone, where the table said only *Juniper JNCIA*; *certified kubernetes administrator* finds it alone, as it did through CKA's expansion before the row spelled the name out; and *does oscp expire* finds the pentest topic among two, now that its OSCP row says a pass also earns OSCP+, which lapses after three years. What moved for good: *why do certificates expire* gained the pentest topic, whose new text says *expire* beside the *certifications* it already had, and returns 32. It still finds the card it wants. Before it came the two-hundred-and-sixty-first wave's, 4 queries for §265's two leads, AWS's retired Machine Learning Specialty and Google's closed TensorFlow exam, each read on its owner's page and every query added before the edit. It opened at **0 of 4**, four zeros, and closed at 4 of 4: *tensorflow developer certificate* finds its topic alone, *aws machine learning engineer associate* among two, and *google professional machine learning engineer* and *aws machine learning specialty retired* among three. The roadmap card named none of them until it said which two exams are gone and which two replace them. What moved for good: *skip list* gained the roadmap topic, whose new text says *lists*, and returns 49; *approve an agent request* gained it too, and returns 19, because the topic says *approved* and now *agentic*, and the search's fourth stage drops *request*, a word at least four times commoner than the rarest one typed. Both still find the card they want. Before it came the two-hundred-and-sixtieth wave's, 4 queries for the names the acronym expansions and Apple's renames corrected, each read on its owner's page and every query added before the edits. It opened at **1 of 4**, three that found other cards, and closed at 4 of 4: *managed apple accounts* finds its topic alone, *apple business manager* among three, *apple business automated device enrollment* among five, and *microsoft endpoint configuration manager* among three, where it had found 32. The three Apple queries wanted the slug the topic took when its title said *Apple Business*. The MECM expansion moved the other query the opposite way: the search treats a typed expansion as its acronym, so *microsoft configuration manager*, the current name, now finds the 32 cards that name MECM, its own topic among them, where it had found 5, and the old name finds the 3 that say it in prose. What moved for good: *windows app personal microsoft account* gained the Apple topic, which says *Apple Account* now, and returns 10; *compliance manager roles* lost the Intune topic, whose only *manager* was Apple Business Manager, and returns 17. Before it came the two-hundred-and-fifty-ninth wave's, 6 queries for §263's three leads, ISACA's former name, the price of Google's IT Support certificate and IBM QRadar, each read on its owner's page and every query added before the edits. It opened at **4 of 6**, two zeros, and closed at 6 of 6: *google it support coursera free trial* and *cobit isaca* find their topic alone, *ibm qradar siem* finds it among two, *google it support certificate cost* and *siem elastic security sentinel* among three, and *isaca code of professional ethics* among four. The two zeros were the certificate row's, which said neither *cost* nor *trial* until it gave the price. The first rebuild moved one older query: *api management self-hosted gateway* found its topic among 3 cards instead of 10, with the `ops` SIEM card first, because the new LogRhythm entry said *self-hosted*. The entry says *sold by Exabeam* now, and the query is back to 10. What moved for good: *should i get a degree or certs* gained the roadmap card, which says *degree* now, and returns 3; *i have no portfolio* lost it, with the portfolio claim no page supported, and returns 8. Before it came the two-hundred-and-fifty-eighth wave's, 10 queries for the old names it corrected, each name read on its owner's page and every query added before the edits. It opened at **3 of 10**, six zeros and one that found other cards, and closed at 10 of 10: *levelblue otx*, *psedition core desktop* and *dod 8570 security+* find their topic alone, *zap by checkmarx*, *owasp zap*, *netexec*, *dod 8140* and *isc2 code of ethics* find it among two, and *elastic security siem* among nine. *dod 8570 security+* needed one more sentence: the first correction left *8570* only in *8570.01*, which the search did not match as *8570*, and the probe check caught the miss, so the verdict now says a posting that still says 8570 is quoting the old manual. What moved for good: *powershell core*, with the phrase gone from its card, returns 22 topics and still finds its own; *writing a cv* and *how do i explain a gap in my cv* lost one card each, the certifications verdict that had said *CV*; and *how do i prove it is not the network*, recorded as wide, gained one, to 105. Before it came the two-hundred-and-fifty-fifth wave's, 12 queries for the owner's two packaging requests, answered by two new `endpoint` topics, *32-bit vs 64-bit Windows — x86, x64, ARM64 &amp; What WOW64 Redirects* and *Dependencies vs Supersedence — What Installs First, and What Gets Replaced*, and added before them. It opened at **0 of 12**, two zeros and ten that found other cards, and closed at 12 of 12: *32 bit vs 64 bit*, *x86 vs x64*, *syswow64 vs system32* and *dependencies vs supersedence* find their topic alone, and the other eight find it among two to seven. `tools/screen_draft.py` caught three older queries before the splice: *misremembered* would have put *i cannot remember any of this* at 58, *already* would have put *port already in use* past 60, and *runtimes*, through *times*, would have made *date time group*, recorded as wide, one card wider, so the topics say *slips*, *first* and *both versions of the runtime*. The draft screen caught two more: the supersedence topic's *graph* and *ID* would have widened *blast radius incident graph* from 11 cards to 56 and *entra verified id* from 9 to 14, because each word crossed the relaxation's ratio of four and was dropped, so both words went. What moved for good: ten older queries gained one or two cards each, none past 60 and none losing its card, *i cannot install software*, recorded as wide, from 71 to 73. Before it came the two-hundred-and-sixteenth wave's, 3 queries for two claims that Learn pages updated in November 2026 make more exact, answered by corrections to *Azure Application Gateway &amp; Front Door — Listeners, Routing Rules, Origins &amp; Caching* in `cloud` and *Teams Direct Routing — Pairing the SBC, Voice Routes, Translation Rules, Location-Based Routing &amp; Media Bypass* in `m365`, and added before them. It opened at **1 of 3** and closed at 3 of 3: *direct routing ipv6* relaxes to *routing* and *ipv6* and finds the Direct Routing topic among twelve, now that its firewall sentence names the IPv6 signaling range; *teams sbc ipv6 range* relaxes to *sbc* and *ipv6* and finds it among four; and *front door classic new profiles*, added to guard the Front Door topic through its correction, found it among two before and after. No other query moved: the new words, *IPv6*, *2603:1063:400::/40* and *1 April 2025*, reach no older query. Before it came the two-hundred-and-fifteenth wave's, 4 queries for four claims that Learn pages updated in December 2026 no longer support, answered by corrections to *Microsoft's Security Frameworks — MCRA, the Cloud Security Benchmark &amp; the Security Adoption Framework* in `sec`, *Securing AI Workloads in Azure — the AI Gateway, Foundry Guardrails &amp; Copilot Studio's Real-Time Protection* and *Fabric Lakehouses &amp; Spark — Tables and Files, Notebooks, Delta Maintenance, V-Order, Structured Streaming &amp; Spark Performance* in `cloud`, and *Teams Voice Applications — Auto Attendants, Call Queues, Resource Accounts &amp; Teams Phone Agent* in `m365`, and added before them. It opened at **1 of 4**, three zeros, and closed at 4 of 4: *mcra latest version december* relaxes to *mcra* and finds the frameworks topic among two, now that it names the December 2026 release; *does a hosted agent use its model's guardrail*, which already found the guardrails topic through *hosted* and *guardrail*, now finds a sentence that answers it; *british columbia permanent daylight saving time* relaxes to *columbia* and finds the voice applications topic alone; and *when does the native execution engine help most* relaxes to *native*, *execution* and *help* and finds the lakehouses topic among two. The census after the first build caught one older query one card wider: *how long do we keep backups*, 29 to 30, through the new clause's *keeps its hours*, so the clause says the auto attendant *needs a time zone at the new offset* instead. What moved for good: eight queries narrow by one card each, with words that left their topics — the MCRA topic leaves *microsoft foundry*, *foundry classic* and *foundry user role* with the June release's *Microsoft Foundry*, the voice applications topic leaves *share a copilot page*, *copilot create report page*, *edit in pages* and *the user changed their name* with *setup page* and *changed by hand*, and the lakehouses topic leaves *too many open files* with *open-source Spark* — and three gain the guardrails topic, *prompt agent* and *hosted agent* from 2 to 3 and *copilot harness* from 1 to 2, because it now says how each kind of agent is judged. Before it came the two-hundred-and-fourteenth wave's, 3 queries for the decommissioning of Application Gateway's v1 gateways, answered by a correction to *Azure Application Gateway &amp; Front Door — Listeners, Routing Rules, Origins &amp; Caching* in `cloud`, and added before it. It opened at **0 of 3**, two zeros and a miss, and closed at 3 of 3, each query relaxing to *v1* and its rarest word: *application gateway v1 decommissioning* finds the topic alone, through the FAQ's own word; *is application gateway v1 still supported*, which found three SAP topics through *supported*, finds it beside them now that it says *no longer supported* where it said *without support*; and *application gateway v1 traffic disruption* finds it alone. The census after the first build caught two things the draft did: *traffic disruption* stayed at zero, since *disrupted* does not hold *disruption*, so the clause took the migration page's own *traffic disruptions*; and *custom themes*, recorded as wide at 191, went to 192, because the search offers both *theme* and *them* as singulars of *themes* and the clause's *through them* met the topic's *custom probes*, so the clause says *they* instead. Nothing else moved. Before it came the two-hundred-and-thirteenth wave's, 3 queries for the end of Power BI's Q&amp;A in February 2027 and the retirement of Targeted release, answered by corrections to *Power BI Report Interactivity — Bookmarks, Buttons, Drillthrough, Tooltips, Edit Interactions, the Selection Pane, Sorting &amp; Sync Slicers* in `cloud` and to *Running Copilot — Copilot Credits, Spending Policies, the Usage Report &amp; When Features Arrive* in `m365`, and added before them. It opened at **0 of 3**, two zeros and a miss, and closed at 3 of 3: *q&amp;a explorer going away* finds the buttons topic alone, through the Q&amp;A button's row; *targeted release retirement* relaxes to *targeted* and *retirement* and finds Running Copilot among two, through its verdict's *before its retirement*; and *targeted release for selected users*, which found the Enrollment Status Page and org-settings topics, finds it beside them, through Microsoft's mapping for that option. The census after the first build caught three older queries the draft had moved: *targeted release retired* and *q&amp;a visual deprecated* went to zero when *retired* and *deprecated* left their cards, and both words went back; and *the log says success and the data is wrong* went from 20 to 53, because the verdict's *successor* had gone, *success* grew rarer, and *says* crossed the relaxation's ratio of four and was dropped, so the verdict was rewritten to answer its old claim in its own words, *a successor of the same shape*, and the query went back to 20. What moved for good: *deferred release*, *organization profile tab* and *release preferences* narrow from 8, 11 and 4 to the two topics that now hold each phrase, and three queries gained one card each, Running Copilot through *mapping* and the org-settings topic twice through *exceptions*. Before it came the two-hundred-and-twelfth wave's, 2 queries for Microsoft's rename of Microsoft 365 Copilot to Microsoft Copilot, answered by a sentence in *Copilot Grounding — Microsoft Graph, the Semantic Index, Purview &amp; Defender: What Copilot Can Read and What Stops It* that says the license keeps the old name, and by the new title of *Microsoft Copilot Settings — Where Each Control Lives, Web Search &amp; the AI Providers That See Your Data*, both in `m365`, and added before them. It opened at **0 of 2**, two that found other cards, and closed at 2 of 2: *microsoft copilot settings*, at 29 before the title moved, now finds the seven topics that carry the title as a phrase, the topic and the six that cite it, and *microsoft 365 copilot renamed*, which no topic answers whole, relaxes to *365*, *copilot* and *renamed* and finds the grounding topic among five. A third, *microsoft 365 copilot new name*, was written and dropped before the edit, since it already found the grounding topic among 23 through a *new* and a *name* that have nothing to do with the rename. The census after the build found one more, one card wider: *rename a copilot chat*, 4 to 5, through *renamed* in the new sentence, keeping its first card. Before it came the two-hundred-and-tenth wave's, 4 queries for Entra's retirement of Microsoft-provided SMS and voice, answered by corrections to *Multi-Factor Authentication — Layers of Proof* in `sec` and *Self-Service Password Reset &amp; Password Protection* in `m365`, and added before them. It opened at **0 of 4**, four zeros, and closed at 4 of 4: *sms and voice retired* and *sspr text message retirement* find their topic alone, and *telephony provider security store* and *passkeys by default* lead with it, the search relaxing each to its rarest word, *telephony* in six topics and *passkeys* in seven. `tools/screen_draft.py` caught one older query before the build: *for a time* and *dates* would have put *date time group*, recorded as wide at 66, at 67, and the clause said *for now* instead. The censuses after the builds found four more, each one card wider. Two were reworded away: *front door classic retirement*, which no topic answers whole and the search relaxes to *door* and *retirement*, gained the MFA topic ahead of the one it wants, through an older sentence's *data center door* and the new *The retirement comes*, so the topic says *are retired* and the query meant for it became *sms and voice retired*; and *how do i push back on a deadline* gained it through *not out of the deadline*, which went with the temporary opt-out to the fact anchor. Two stay, each keeping its first card: *always allow security admin rule*, 14 to 15, and *publish agent to the agent store*, 11 to 12, through *Microsoft Security Store*, the service's own name, in the SSPR topic. Before it came the two-hundred-and-fifth wave's, 46 queries for AB-730's fourth and last gap, answered by a new `m365` topic, *Copilot Cowork — Delegating Multi-Step Work, Skills, Approvals, Reviewing Results, Scheduled Prompts & Known Limitations*, and added before it. It opened at **0 of 46**, twelve zeros and thirty-four that found other cards, none wider than 9: seven older `m365` topics that mention Cowork from the admin's side, and two that say *coworker*, which a word longer than four letters matches inside. A scan for the words earlier waves have had to take out found *first*, *time*, *belongs*, *updates*, *works*, *work* in Work IQ and *work or school accounts*, and *owner*, none of which moved a census query past 60, and two that would have: *changed*, twice in *persists until changed*, which became *until the user picks another* because it would have put *the user changed their name* at 60, and *Microsoft Graph* in the title of an xref to *Copilot Grounding*, which came out, the two topics linked by related links instead. The same scan found *vs* and *existing* missing from the draft: *vs* went in as *Learn's FAQ on Chat vs Cowork*, *existing* as *Editing an existing Word file*. `tools/screen_draft.py` listed eight older queries holding every word, none of them at 60, the nearest *allow once or always allow* at 58 and *too many open files* at 57. The draft screen answered all 46, found the topic as one card more for 173 older queries, narrowed three and widened five: *blast radius incident graph* from 11 cards to 56 through the xref's *Graph*, *entra verified id* from 9 to 14 through *Microsoft Entra ID sign-in*, which became *signed in as them*, *prebuilt layout* from 1 to 10 through *layouts*, which went from the Adaptive Cards sentence, *extract usage right* from 1 to 4 through a row for the EXTRACT right, which came out, and *waf anomaly score* from 1 to 2 through *score*, which stays because *cowork skill report score* needs it. Screened again after those edits and the second reading, it moved 211, and the census after the build moved the same 211: the 46 answered, 162 older queries by one card, *waf anomaly score* among them, and three narrowed, each keeping its card, *revoke encrypted email* from 8 cards to 3 and *where are copilot prompts stored* from 20 to 8 because with the topic counted the search no longer drops a word from them, and *scheduled prompts* from 12 to 2, which now stops at an exact match. *allow once or always allow* stands at 59 and *too many open files* at 58; *do while loop*, *port already in use* and *what is our data retention policy* stay at exactly 60, the topic holding none of *while*, *loop*, *already*, *port* or *retention*. Read for first cards, it found the topic leading 5 of the 46, alone each time; thirty fall back to *cowork* alone and return ten cards, where page order puts this topic eighth, after the two that say *coworker* and five of the older `m365` ones. Before it came the two-hundred-and-fourth wave's, 45 queries for AB-730's third gap, answered by a new `m365` topic, *Copilot in Meetings — Preparing, the Facilitator Agent, Catching Up, Intelligent Recap & Copilot Pages*, and added before it. It opened at **0 of 45**, twenty-three zeros and twenty-two that found other cards, *edit in pages* the widest at 38. A scan for the words earlier waves have had to take out found *first*, *time* in *time zone* and *time left*, *belongs*, *updates*, *dates*, *works* in two card titles and inside *Workspace*, *join* in the catch-up card's title and the recap's join markers, *work* in Work IQ and *work or school account*, and *owner*; none moved a census query past 60. The same scan found *prep*, *showing* and *vs* missing from the draft: *prep* went in as *For meeting prep*, *showing* into the header of the table of reasons Facilitator isn't showing the agenda, and *vs* into the first card's verdict and the Pages card's *Copilot page vs Loop page*, with the FAQ's sentence added to its anchor. `tools/screen_draft.py` listed thirteen older queries holding every word, among them the recorded zero *the user says the file is gone*, whose *gone* became *has been deleted* and *no longer available*, *which of these two alerts do i work first*, recorded wide, whose *alerts* became *warns*, and *i cannot remember any of this* at 57, whose *remember* became *keep*. The draft screen answered all 45, found the topic as one card more for 122 older queries, narrowed one, keeping its card, and moved three the wrong way: *port already in use* and *what is our data retention policy* from 60 cards to 61, so the draft's three *already* came out and *a retention choice* became *decides what is kept, not who is named*, and *direct guest join* from its one card to 9, through *a licensed guest*, which became *a licensed participant*. The census after the build moved 165: the 45 answered, 119 older queries by one, three fewer than the screen found before those edits and the second reading, and *what does copilot remember about me* narrowed from 2 cards to the one it wants, because with the topic counted the search no longer drops *remember*. The three the screen moved the wrong way are back where they were, and *do while loop* now stands at exactly 60, through six *while* and the Loop page Facilitator writes its notes in, a product's name that can't come out. Read for first cards, it found the topic leading 16 of the 45, 15 of them alone. Before it came the two-hundred-and-third wave's, 42 queries for AB-730's second gap, answered by a new `m365` topic, *Drafting & Analyzing Business Content With Copilot — Work IQ, Connectors, Word, Excel, PowerPoint, Outlook, Images, Charts & Checking the Result*, and added before it. It opened at **0 of 42**, seven zeros and thirty-five that found other cards, *allow once or always allow* the widest at 56. *work iq* already wants the grounding topic, so this wave asks *work iq button* instead. A scan for the words earlier waves have had to take out found *work* and *works* in Work IQ and work content, *first*, *time*, *graph* in Microsoft Graph and in a cross-reference's title, and *updated*; none moved a census query past 60. The same scan found *supported*, *types*, *dall-e* and *validate* missing from the draft, and each went in where a card already said the thing, *DALL·E* as the *DALL-E* one Support page writes. `tools/screen_draft.py` listed *port already in use* at exactly 60, matched through *ports* inside *supports* and *Support's*, and *do while loop* at 59, so the draft's three *already* and its one *while* came out. On the final draft it listed five, three recorded as wide, *allow once or always allow* at 56 and *too many open files* at 55, which the census after put at 57 and 56. The draft screen answered all 42, found the topic as one card more for 109 older queries, narrowed three, each keeping its card, and widened two: *revoke encrypted email*, 3 cards to 8, through *email* again, and *fabric mirroring*, 5 to 8, through *Fabricate* in a cross-reference to the *Hallucination* topic, which brought *fabric* to exactly four times *mirroring*'s count of topics. The cross-reference became a See also link, which the search doesn't read. *email* stays, because the topic's own *reference an email in copilot* needs it, and *revoke encrypted email* keeps its card among 8. The census after the build agreed with the screen, less *fabric mirroring*: 155 moved, the 42 answered, 109 older queries by one, one widened and three narrowed, each keeping its card: *content credentials* from 35 cards to 2, the Foundry image topic and this one, through the phrase in the Image Creator sentence, and *save a copilot prompt* from 18 to 6 and *who can use copilot cowork* from 8 to 7, because with the topic counted the search no longer drops one of their words. Read for first cards, it found the topic leading 5 of the 42, all alone. With Support's *the Work IQ button* and *turn off Work IQ* in the topic, a census after the rebuild took *work iq button* and *turn off work iq* from 6 cards to the topic alone and moved nothing else. *allow once or always allow* stays at 57 although the connectors card now holds the phrase: a lone phrase hit whose slug carries none of the query's words widens by design. Before it came the two-hundred-and-second wave's, 40 queries for AB-730's first gap, answered by a new `m365` topic, *Copilot Memory & Chat History — Response Modes, Custom Instructions, Saved Memories, Notebooks & Workspaces*, and added before it. It opened at **0 of 40**, eight zeros and thirty-two that found other cards, *filter chats by agent* the widest at 18. A scan for the words earlier waves have had to take out found *works* inside *Workspaces*, the product's own name, *work* in *work insights* and *Work IQ*, *Memory updated*, the notice's own words, and *Microsoft Graph*; none moved a census query past 60. `tools/screen_draft.py` listed eight older queries holding every word. *how long to keep logs* and *what is our data retention policy* stood at exactly 60, so the draft's *long cited reports* became *cited research reports* and its five *policy* and *policies* became *Purview retention*, *retention rules* and *a retention rule*; *the user says the file is gone*, a recorded zero whose four words two earlier topics had each widened to 33 cards, lost *says* and *gone*. The screen still matched *how long to keep logs* through *longs*, inside *belongs* and then inside *alongside*, and both words went. The first draft screen answered all 40 and moved two older queries the wrong way: *delete copilot activity history* went from 11 cards to the new topic alone, losing the card it wants, through the dialog's name, *Delete Copilot activity history*, which became *the dialog that opens*; and *revoke encrypted email* went from 3 cards to 8 a second time, through *email*, which the topic now writes as *mail*. On the final draft the screen answered all 40, found the topic as one card more for 76 older queries and narrowed two, each keeping its card: *work iq* from 4 cards to 2, the grounding topic and this one, and *can windows home join a domain* from 3 to its one card, because with *Home* counted once more the search no longer drops *windows*. The census after the build agreed exactly: 118 moved, the 40 answered, 76 by one and the same two narrowed. Read for first cards, it found the topic leading 8 of the 40, 7 of them alone, and *filter chats by agent*, the study guide's own bullet, at 19 cards with a card on botnets first. The chat-history table already said the thing, as *Filter the conversation history by agent*; with the cell in the guide's words, a census after the rebuild took the query to the topic alone and moved no other line. Before it came the two-hundredth wave's, 38 queries for AB-900's sixth and last gap, answered by a new `m365` topic, *Administering Agents — User Access, Sharing, Approval Requests, Activity Reports & Block, Delete or Reassign*, and added before it. It opened at **0 of 38**, three zeros and thirty-five that found other cards, *who can share agents* the widest at 61. A scan for the words earlier waves have had to take out found *belongs*, which became *make it a step in*; it still finds *time* in *agent run-time*, the metric's own name, which moved no census query past 60. The first draft screen answered all 38 and moved four older queries the wrong way. *ownerless agents* went from 6 cards to the new topic alone, losing the card it wants, and *custom security attributes* from 25 to 2, each to an exact phrase in the draft; *revoke encrypted email* went from 3 cards to 8 through *emails*; and *copilot training on prompts* narrowed through a cross-reference whose title says *Prompts*. The phrases were reworded and the cross-reference came out. The word screen then listed *no users can access agents* at exactly 60 and *who can share agents* at 61, and with those phrases whole in the topic both went to its one card, as *block an agent* did from 54 once the topic said *To block an agent*. On the final draft the screen answered all 38, found the topic as one card more for 87 older queries and narrowed two, each keeping its card. The census after the build agreed: 86 older queries moved, 79 by one, five by two and two narrowed. The five by two had gained the fifth gap's topic as well, whose Researcher card was corrected in the same wave in words that hold *locking*, *lifecycle* and *activity*. *copilot training on prompts* went from 17 cards to 5 with its card kept, because with the new topic counted the search no longer drops one of its words; and *dag reports sharepoint*, which the last wave widened from 5 cards to 10, came back to 6 with its wanted card first and the new topic second, matched through *Data Access Governance*, the expansion of *DAG*, in a cross-reference's title. Read for first cards, the census found the topic leading 7 of the 38. Four more asked in the study guide's own words, and with *configure user access to agents*, *the agent approval process*, *install an agent for all users* and *the agent lifecycle* in the topic, a second census took those four from 22, 17, 30 and 21 cards to the topic alone and moved nothing else. Before it came the hundred-and-ninety-ninth wave's, 37 queries for AB-900's fifth gap, answered by a new `m365` topic, *Copilot or an Agent — Researcher, Analyst, Custom Agents & the Prompts People Save, Share, Schedule and Delete*, and added before it. It opened at **0 of 37**, six zeros and thirty-one that found other cards, *share a prompt with a team* the widest at 38. A scan for the words earlier waves have had to take out found *first* twice, *time* in *takes its time*, *long* in *long-form* and *already*, and each was reworded; it still finds *graph* in a cross-reference whose title names Microsoft Graph, which moved no census query past 60. The same scan found *capabilities*, *multiple*, *limit*, *pin* and *retirement* missing from the draft, and each went in where a card already said the thing. The first draft screen answered 36 and widened two older queries, *revoke encrypted email* and *dag reports sharepoint*. The first went from 3 cards to 8 because one more topic holding *email* tipped the search's relaxation ratio and the word was dropped, so *email* and *encrypted* came out of the visible text. The query left unanswered, *how long does researcher take*, found nothing until *long* went back in as *how long it takes*, after which `tools/screen_draft.py` listed *how long to keep logs*, at exactly 60, until the card that named the audit log named Purview's audit records instead. On the final draft the screen answered all 37 and still widened one, *dag reports sharepoint*, 5 cards to 10. It keeps its card, but it now relaxes to *dag* alone and lists Airflow and Spark beside it: the topic's *SharePoint* brought that word to exactly four times *dag*'s count of topics, the ratio at which the search drops the commoner word, so any new topic naming SharePoint would have done the same. The census after the build agreed with the screen. A second, after the topic called the two agents by Learn's names, *the Researcher agent* and *the Analyst agent*, and used the exam's phrase, *the built-in capabilities of Copilot and agents*, took those three queries from 3, 11 and 2 cards to the topic alone. A third, after a cross-reference to *Agents in Microsoft 365* dropped the word *sponsor*, took *entra agent id sponsor* back to that topic alone, which this one had come ahead of with a sentence that only pointed there: 116 counts moved, the 37 answered, 78 by exactly one and the one widened, and *dlp for copilot prompts* kept its 5 cards with its wanted card now first, the oversharing topic traded for this one. Before it came the hundred-and-ninety-eighth wave's, 36 queries for AB-900's fourth gap, answered by a new `m365` topic, *Oversharing in SharePoint — Data Access Governance Reports, Site Access Reviews & Restricted Access Control*, and added before it. It opened at **0 of 36**, seven zeros and twenty-nine that found other cards, *data risk assessment* the widest at 35. A scan for the words earlier waves have had to take out found *long*, *works* and *time-bound*, and each was reworded, and a cross-reference whose title names Microsoft Graph gave way to another; it still finds *owner*, which a topic that hands the cleanup to site owners cannot do without, and *times* inside *sometimes*, the prerequisites page's own word, which moved none of the three census queries that hold it. The same scan found *troubleshoot*, *surfacing* and *licensing* missing from the draft, and each went in where a card already said the thing. `tools/screen_draft.py` listed *what is our data retention policy*, at exactly 60 since the last wave, so every visible *retention* came out of the topic again; on the final draft it lists four queries, two recorded as wide and two answered at 50 and 52, each of which the topic takes one card closer to 60. The draft screen answered all 36, narrowed two older queries, each keeping its card, traded one card for another in a third, and widened none. The first census after the splice found what the screen could not: *sharepoint advanced management* went from 7 cards to 19 where the screen had said 2. The registry had been given SharePoint meanings for *SAM* and *DAG*, so that the annotator would stop expanding them as Security Account Manager and Database Availability Group, and the search mapped a query that is exactly an acronym's expansion to the acronym in every domain: fourteen of the 19 had nothing to do with SharePoint, five on Windows' Security Account Manager, eight whose sample code names someone Sam, seven of them beginner scripting topics, and a productivity topic's *Email Sam*. The screen had missed it because it injects a draft into the page as last built, and the page had not been built since the registry changed. The meanings came back out and the topic gave each name in full with its acronym once in parentheses, and a census after that rebuild agreed with the screen exactly; then `make check`'s contradiction gate failed on *SharePoint Advanced Management (SAM)*, against a dictionary whose only SAM was Security Account Manager. So the meanings went back in, *SAM*'s with a domain map, and the search changed instead: an expansion now maps back to an acronym with more than one meaning only in the domains whose map names that meaning. That closed an older leak as well, *security account manager* from 16 cards to 9, the scripting and productivity topics' Sams gone, and *sharepoint advanced management* ends at 5. The final census: 90 counts moved, the 36 answered, 50 by exactly one, one by two and three narrowed, each keeping its card, and the traded query kept its count. Before it came the hundred-and-ninety-seventh wave's, 36 queries for AB-900's third gap, answered by a new `m365` topic, *Purview Risk Tools — Compliance Manager, DLP Alerts, Communication Compliance & Activity Explorer*, and added before it. It opened at **0 of 36**, fourteen zeros and twenty-two that found other cards, *compliance manager* the widest at 28. A scan for the words earlier waves have had to take out found *time* in *at a time* and *real time*, *long* in *how long*, *dates* inside *validates*, and *changed*, and each was reworded. The same scan found *storage limit* and *delay* missing from the draft, and both went in where a card already said the thing; it still finds *long* missing, the one word of *how long are dlp alerts kept* the draft cannot take, and the search's relaxation answers that query without it. `tools/screen_draft.py` first listed *what is our data retention policy*, at exactly 60, with all three of its words in the draft, so every visible *retention* came out of the topic; on the final draft it lists six queries, three recorded as wide and three answered at 51 to 53, each of which the topic takes one card closer to 60. The first draft screen answered all 36, narrowed three older queries, each keeping its card, and widened three. *unified labeling client* went from 1 card to 5 through *client*, and the clause that held it came out. *onedrive is not syncing* went from 2 to 6 and *paginated report vs power bi report* from 6 to 8, the relaxation the last wave met: the draft's *OneDrive* and *BI* each put a common word in enough topics that the search answered with the rarer word alone. Both words stayed, OneDrive among the locations DLP scans and activity explorer reports and Power BI among the sources whose labeling events activity explorer lacks, and both queries stay answered, their cards among the 6 and the 8. The census after the build agreed with the second screen exactly: 138 counts moved, the 36 answered, 97 by exactly one, three narrowed and two widened. Before it came the hundred-and-ninety-sixth wave's, 36 queries for AB-900's second gap, answered by a new `m365` topic, *Copilot Grounding — Microsoft Graph, the Semantic Index, Purview & Defender: What Copilot Can Read and What Stops It*, and added before it. It opened at **0 of 36**, fourteen zeros and twenty-two that found other cards, *user level index* the widest at 30. A scan for the words earlier waves have had to take out found *graph* eleven times and *work* three, every one of them in *Microsoft Graph* or *Work IQ*, the names the topic is about, so all of them stayed. The same scan found six query words missing from the draft, *accesses*, *exclude*, *stored*, *XPIA*, *training* and *EU*, and each went in where a card already said the thing in other words. `tools/screen_draft.py` listed five queries holding every word: four recorded as wide, the last wave's two among them, and *what is our data retention policy* at 59, which the topic takes to exactly 60, the edge the census still counts as answered. The first draft screen answered all 36, narrowed five older queries, each keeping its card, and widened two. *onedrive is not syncing* went from 2 cards to 6: the draft's *OneDrive* put that word in four times as many topics as *syncing*, so the search's relaxation dropped it and answered with *syncing* alone. The sentence was reworded to the tenant setting it was about, and the second screen found that widening gone. *blast radius incident graph* went from 11 to 56 the same way, through *graph*, which the topic cannot drop since Microsoft Graph is its subject; it stays answered, its card among the 56. The census after the build agreed with the second screen but for one query more up by one: 89 counts moved, the 36 answered, 47 by exactly one, five narrowed and one widened. Before it came the hundred-and-ninety-fifth wave's, 36 queries for AB-900's first gap, answered by a new `m365` topic, *Org Settings & Enterprise Applications — Tenant-Wide Switches in the Microsoft 365 and Entra Admin Centers*, and added before it. It opened at **0 of 36**, nine zeros and twenty-seven that found other cards, *custom themes* the widest at 181. A scan for the words earlier waves have had to take out found *updates* twice, which holds *dates*, *unchanged*, which holds *changed*, *owner* seven times and *work* once; both *updates*, *unchanged* and one *owner* came out, and the other *owner*s stayed as the Billing account owner role, group owners and a service principal's owners, and *Work* as a word in the name of the Break-Glass topic the card links to. The same scan found every query's words in the draft. `tools/screen_draft.py` listed five queries holding every word: two recorded as wide, *what is a service principal* at 51, and two of the wave's own, *custom themes* at 181 and *change organization name* at 97. The draft screen answered 34 of the 36, narrowed one older query, *create server audit to url* from 8 cards to 6, keeping its card, and widened nothing. It could not answer those two: each phrase is in one card, this one, and a lone exact hit whose slug doesn't name the query escalates to the all-words stage, which reaches 182 and 98 cards through words most cards hold. Both are recorded as wide and inherent with the wanted card in the set, because only a second card saying either phrase would stop the escalation, and writing one for that reason is the keyword stuffing kind 3 forbids. The census after the build agreed but for three counts the draft screen could not see: 86 counts moved, 78 by exactly one, and the correction the wave made to *Break-Glass Accounts*, whose test row said many tenants expire passwords by default and now says they never expire unless a policy is set, put *passwords never expire by default* at 2 cards rather than 27, two exact hits stopping the widening, and took *password expiration policy* and *group expiration auto renew* each up by two, the second card in each being that topic. Each kept its card. Before it came the hundred-and-ninety-third wave's, 36 queries for AZ-120's seventh and last gap, answered by a new `cloud` topic, *SAP on Azure Operations — Azure Monitor for SAP Solutions, Starting and Stopping Through the Workload Center, LaMa, and the Cost Levers*, and added before it. It opened at **0 of 36**, nineteen zeros and seventeen that found other cards, *native storage extension* the widest at 8. A scan for the words earlier waves have had to take out found *time* twice, *changed* once and again inside *exchanged*, *works* twice and *networking*, and all came out; *workspace*, which holds *works*, stayed four times as the Log Analytics resource's name, and *Accelerated Networking* stayed as the feature's. The same scan found two queries whose words the draft lacked, *serverfarms subnet delegation* needing *delegation* and *reserved instances sap* needing *reserved*, before either screen ran. `tools/screen_draft.py` listed nine older queries holding every word: four recorded as wide, and *what is a load balancer*, *i cannot remember any of this*, *what is a service principal*, *check disk space* and *what is our data retention policy* at 50 to 58. The draft held *remember* once, which came out; the other four the draft takes one card higher and none past 60, the retention query to 59. The draft screen answered all 36 and narrowed three, *alert processing rule* from 12 cards to 2, *subnet delegation* from 3 to 2 and *ip flow verify* from 4 to 2, each keeping its card: the draft holds each as a phrase, and two exact hits stop the search widening. It widened three, none past 60 and none losing its card: *floating static route* from 1 to 9 and *managed service for prometheus* from 1 to 7, because the draft is a second card holding all their words, which turns a lone hit into a widened answer that keeps only the rarest word; and *intune suite included in e3* from 1 to 2, because the draft's *included* lifts that word to four times the rarest one's card count and the search drops it as filler, which lets in the licensing card that names E3. The census after the build agreed: 182 counts moved, 174 by exactly one, the 36 answered, the three narrowings and the two wider widenings. Before it came the hundred-and-ninety-second wave's, 30 queries for AZ-120's sixth gap, answered by a new `cloud` topic, *SAP on Azure Disaster Recovery & Backup — Site Recovery Replicates the VMs, the Database Replicates Itself, Backint and Snapshot Backups, and a Tested Failover*, and added before it. It opened at **0 of 30**, sixteen zeros and fourteen that found other cards, *table consistency check* at 27 through *consistency* and *check* alone. A scan for the words earlier waves have had to take out found *first*, *time* three times, *long*, *updated*, *join* twice, *work* and *geography* twice, which holds *graph*, and all came out; *recovery time objective* became *RTO*, so the expansion carries *time* where search does not read it, and *accelerated networking* stayed as the feature's name. The same scan found four queries whose words the draft lacked, three needing *DR* and one *sapmnt*, before either screen ran. `tools/screen_draft.py` listed eight older queries holding every word: three recorded as wide, and *job runs failed*, *what is a default gateway*, *what is a load balancer*, *check disk space* and *what is our data retention policy* at 50 to 57. The draft held *job* only in *the plan's job*, which became *for the plan to rebuild*; the other four the draft takes one card higher and none past 60, the retention query to 58. The draft screen answered all 30, widened nothing and narrowed two, *cross region restore* from 20 cards to 2 and *write accelerator* from 8 to 2, each keeping its card, and the census after the build agreed: 137 counts moved, 131 by exactly one, the 30 answered, the two narrowings, and *azure site recovery failover* and *azure sql failover group* up by two, the second card being wave 190's storage topic, whose Performance Plus sentence now names Site Recovery's support matrix. Before it came the hundred-and-ninety-first wave's, 30 queries for AZ-120's fifth gap, answered by a new `cloud` topic, *SAP on Azure High Availability — Composite SLAs, Zones, Pacemaker Fencing With SBD or the Azure Fence Agent, Clustered ASCS and HANA, the Load Balancer in Front and Restarts*, and added before it. It opened at **0 of 30**, twenty-two zeros and eight that found other cards, *fence agent managed identity* and *linux fence agent role* at 10 through *fence* alone. A scan for the words earlier waves have had to take out found *frameworks* and *networks*, which hold *works*, *rejoins*, which holds *joins*, *slow* and *work* before either screen ran, and all came out; *Premium* stayed as the name of the disks, and *timestamps*, which holds *times*, as the setting a census query asks for. `tools/screen_draft.py` listed five older queries holding every word, *job runs failed*, *what is a default gateway*, *what is a load balancer*, *windows won't boot* and *too many open files*, at 50 to 52, each of which the draft takes one card higher and none past 60. The draft screen answered all 30 and widened one query: *floating static route*, a CompTIA card's, went from 1 card to 8, because the draft held all three of its words, *Floating IP*, a *static* address and *a route to the Azure API*, so the wide stage found 2 cards and the relaxation then fell back to *floating*. *Route* became *path*, and the query went back to 1. The screen also predicted sixteen narrowings, and the census after the build agreed with it exactly: 113 counts moved, 67 by exactly one, the 30 answered, and the sixteen SAP queries that had been answered by the 10 topics holding *sap*, *sap licensing on azure*, *sap transport directory azure files* and *firewall between sap and database* among them, now at 1 to 7 cards, each keeping its card. *Sap* is in 11 topics now, one past `NARROW`, so the relaxation can no longer fall back to it alone and keeps the pair. Before it came the hundred-and-ninetieth wave's, 28 queries for AZ-120's fourth gap, answered by a new `cloud` topic, *SAP on Azure Networking &amp; Storage — No Appliance Between the Tiers, Accelerated Networking, Proximity Placement Groups, Disk Caching, Write Accelerator and NFS Volumes*, and added before it. It opened at **0 of 28**, sixteen zeros and twelve that found other cards, *network virtual appliance sap database* and *firewall between sap and database* at 9. A scan for the words earlier waves have had to take out found *networking*, which holds *working*, *networks*, which holds *works*, *times*, *time*, *long*, *belongs*, which holds *longs*, *already*, *changed* and *first* before either screen ran; all came out but the feature name *Accelerated Networking*, and *Premium*, which earlier waves wrote around, stayed as the name of the disk types the topic is about. `tools/screen_draft.py` listed four older queries holding every word: *how do i prove it is not the network*, past 60 before the draft, and *too many open files*, *what is a load balancer* and *windows won't boot*, at 50, 51 and 52, each of which the draft would have taken one card higher. *Reboots*, *many*, *open*, *opens* and *improve* were reworded, and only *what is a load balancer* was left. The first draft screen answered 27 and missed *anchor vm ascs proximity placement group*: the draft wrote *ASCS/SCS*, the search folds a slash between 2 letters away, so the page held the one word *ascsscs*, and *ascs*, 4 letters and so matched as a whole word, couldn't find it. The draft says *ASCS or SCS* now, and the second screen answered all 28. Both screens widened *azure firewall premium idps*, the hundred-and-seventeenth wave's, from 1 card to 10: *premium* is in 40 topics now, exactly four times *idps*'s 10, so the relaxation stage drops it, and the query still finds its card among the 10. Earlier waves wrote around the word because their uses of it were incidental; here it is the product's name, so the widening is kept as a trade, and the query stays at 10 until another topic names IDPS. The census after the build agreed with the screen: 87 counts moved, 56 by exactly one, the 28 answered, the 2 narrowings the screen predicted, *expressroute route filter* 10 to 6 and *expressroute global reach* 10 to 7, each keeping its card, and the widening. Before it came the hundred-and-eighty-ninth wave's, 28 queries for AZ-120's third gap, answered by a new `cloud` topic, *SAP on Azure Compute — Choosing a Certified VM, the VM Extension for SAP, Images, and Deployment by Framework or Workload Center*, and added before it. It opened at **0 of 28**, eighteen zeros and ten that found other cards, *workload virtual instance* at 15. A scan for the words earlier waves have had to take out found *times*, *works*, *first*, *ownership*, which holds *owner*, and *networking*, which holds *working*, before either screen ran; all came out but the feature name *accelerated networking*. `tools/screen_draft.py` listed six older queries holding every word: three past 60 before the draft, and *what is a default gateway*, *what is a load balancer* and *windows won't boot*, at 50, 50 and 51. The draft screen answered 27 and left 1 unmoved, and of the older queries it lost 1 and widened 1. The lost one was *sap hana certified iaas platforms*, the hundred-and-eighty-seventh wave's: the draft held the directory's name as an exact phrase, so the strict phrase answered with the new topic alone; reworded, the query finds both. The unmoved one was *m-series sap hana*, because the draft said *M-family*; it says *M-series* now. The widened one, *entra verified id*, from 8 cards to 13, was the relaxation stage's ratio again: *id* sat just under four times *verified*, and the extension's `msi_res_id` setting, which the search reads as *msi res id*, tipped it, so *id* was dropped. The setting's name left the visible text for the fact anchor, the draft injected by hand put the query back at 8, and the census after the build agreed with the screen: 98 counts moved, 90 by exactly one, and the other 8 were 5 new queries and the 3 narrowings the screen predicted, *nva in virtual wan hub* 7 to 3, *sap netweaver saml* 2 to 1 and *how long do instance role credentials last* 4 to 2, each keeping its card. Before it came the hundred-and-eighty-eighth wave's, 28 queries for AZ-120's second gap, answered by a new `cloud` topic, *SAP on Azure Identity &amp; RISE — Entra SSO for SAP and Its SaaS Apps, RBAC, Azure Policy &amp; Landing Zones, and Connecting a RISE Landscape*, and added before it. It opened at **0 of 28**, nineteen zeros and nine that found other cards, *azure policy for sap* among the four at 7. A scan for the words earlier waves have had to take out found *geography*, which holds *graph*, and *belongs*, which holds *longs*, before either screen ran, and they came out. `tools/screen_draft.py` listed six older queries holding every word: four past 60 before the draft, and *how does a vpn actually work* and *what is our data retention policy*, which it takes from 54 and 56 to 55 and 57. The draft screen answered 27 and widened one: *technology infrastructure resilience*, from 1 card to 3, through *resilience*, which went; a sentence on certificate rollover answered the 28th, *saml certificate rollover*. Screened again, the draft answered all 28, and 104 older queries took it as one card more, 3 narrowed, 1 traded a card, and none widened or passed 60. The census after the first build disagreed once: *blast radius incident graph* went from 11 cards to 56, the hundred-and-eightieth wave's edge again, *graph* in 228 topics against four times *blast*'s 57. The new *graph* was not in the topic. A meaning for *ECC* filed under *Enterprise*, *ERP Central Component*, had carried the whole entry, *Elliptic Curve Cryptography* with it, into the acronym domain's *By Area — Enterprise* topic. The meaning came out, *ECC* goes unannotated in `cloud`, as eight other acronyms go unannotated in one domain or more, the topic spells *ERP Central Component* out, and the census after the second build matched the draft screen query for query. Before it came the hundred-and-eighty-seventh wave's, 26 queries for AZ-120's first gap, answered by a new `cloud` topic, *SAP on Azure Planning — SAPS Sizing, the SAP Notes That Gate Support, Supported Scenarios, vCPU Quotas, Licensing &amp; Support, and the Migration Choice*, and added before it. It opened at **0 of 26**, twenty-one zeros and five that found other cards, *software provisioning manager* at 7. A scan for the words earlier waves have had to take out found *already*, *time* and *downtimes*, which carries *times*, before either screen ran, and they came out. `tools/screen_draft.py` then flagged one older query the draft would have moved: *how long to keep logs*, at exactly 60, through *alongside*, which holds *longs*, the plural the search tries for *long*. Both went, and so did *frameworks*, whose *works* reached *how does a vpn actually work* at 54, and *slow*, which reached *the database is slow*, already past 60; *i cannot install software* and *how do i prove it is not the network*, past 60 before the draft, were left. The draft screen answered all 26 and found 54 older queries taking the draft as one card more, none narrowed, widened, traded or past 60. Two corrections after it, an overstated *every combination* and a *because* the planning guide doesn't say, took *item pairing* off the topic through *pairing*, so the census after the build moved the 26 and 53 older queries that found the topic as one more card, and nothing else. Before it came the hundred-and-eighty-fifth wave's, 20 queries for PL-300's seventh gap, answered by a new `cloud` topic, *Securing a Power BI Semantic Model — Model Permissions, Row-Level Security, Dynamic Rules, Role Membership, Object-Level Security &amp; Sensitivity Labels*, and added before it. It opened at **0 of 20**, ten zeros and ten that found other cards, *semantic model build permission* and *manage permissions semantic model* at 13. A scan for the words earlier waves have had to take out found *already*, *sometimes* and *two* before either screen ran, and they came out. `tools/screen_draft.py` then flagged two older queries: *i cannot remember any of this*, at 56, through *remembering*, which went, and *the user says the file is gone*, which it counted as staying at 0. The draft screen answered all 20 and found that one stale, a recorded zero that returned 34 through the draft's *gone*, with a loss and three widenings: the draft's *export underlying data*, an exact phrase, took *export underlying data* from 4 cards to 2; *owner* and *ownership* widened *intune provisioning client group owner* from 3 to 18; *join*, in a table heading, widened *direct guest join* from 1 to 9; and *dynamic* widened *dynamic per recipient subscription* from 2 to 3. The phrase and the three words went, and a probe of the six queries put each back where it began but the last, which keeps its answer through the word the topic is about. The census after the build moved the 20, 65 older queries that found the topic as one more card, two more than the draft screen counted before the fixes, five that narrowed and kept their answers through *DAX* and *paginated*, and that widening. Before it came the hundred-and-eighty-fourth wave's, 20 queries for PL-300's sixth gap, answered by a new `cloud` topic, *Distributing Power BI Content — Workspace Apps, Org Apps, Dashboards, Subscriptions &amp; Data Alerts*, and added before it. It opened at **0 of 20**, three zeros and seventeen that found other cards, *update a published app* at 23. `tools/screen_draft.py` flagged three older queries through incidental words, *already*, *time* and *changed*, and the words came out. The draft screen then found a loss, three widenings and a miss: the draft's *Activator rule*, an exact phrase, took *activator rule*'s answer away; *Premium* and *Fabric* widened *azure firewall premium idps* from 1 card to 10 and *fabric mirroring* from 5 to 8 again; and *push apps to end users* needed *push* and *end users*, which Learn's own heading uses and the draft did not. The phrase, the capacity names and the reader's words were fixed, and a narrowing through *experience* went with its word. A third run moved only the 20, 40 older queries that found the topic as one more card, two that narrowed and kept their answers through words the topic is about, *slicers* and *alert*, and *bidirectional relationship power bi*, which widened from 2 cards to 7 and kept its answer, because the topic is the twenty-eighth card to hold *BI*, four times the seven that hold *bidirectional*. The census after the build agreed with that run on all 63. Before it came the hundred-and-eighty-third wave's, 20 queries for PL-300's fifth gap, answered by a new `cloud` topic, *Patterns &amp; Trends in Power BI — the Analyze Feature, Groups, Bins &amp; Clusters, AI Visuals, the Analytics Pane &amp; Anomalies*, and added before it. It opened at **0 of 20**, seven zeros and thirteen that found other cards, *find where this distribution is different* at 25. `tools/screen_draft.py` flagged three older queries through incidental words, *changed*, *date* and *already*, the last of them holding *port already in use* at 60, one card from losing its answer, and the words came out. The draft screen then found a trade the word screen cannot see: the topic's *DirectQuery* stopped the search relaxing *import vs directquery* to its rarer word, and its *imported data* put the topic in the set that holds both. The data became *loaded into the model*, and the query narrowed instead. Two of the 20 needed words the draft did not hold, *binning* and *identify*, and two narrowings through incidental words, *slicers*, and *wants* with *experiences*, went with their words. A third run moved only the 20, 32 older queries that found the topic as one more card, and four that narrowed and kept their answers through words the topic is about, *DirectQuery* twice, *calculated* and *waterfall*. The census after the build agreed with that run on all 56. Before it came the hundred-and-eighty-second wave's, 20 queries for the second half of PL-300's fourth gap, answered by a new `cloud` topic, *Power BI Reports for Every Reader — Mobile Layout, Accessibility, Export Data, Personalize Visuals &amp; Automatic Page Refresh*, and added before it. It opened at **0 of 20**, six zeros and fourteen that found other cards, *change detection measure* at 19. `tools/screen_draft.py` flagged four older queries through incidental words, *user*, *says*, *gone*, *changed*, *already* and *fails*, and the words came out. The draft screen then found three widenings and two trades the word screen cannot see: *azure firewall premium idps* from 1 card to 10 again, this time through *Premium P*, *fabric mirroring* from 5 to 8 through *Fabric F*, *optimize for large audience* from 1 to 3 through *audience*, and two conditional-formatting queries that traded a card through *conditional* and *percent*. The capacities became *an F or a P SKU* and the other words came out, and a second run moved only the 20, 56 older queries that found the topic as one more card, and eight that narrowed and kept their answers, because the topic holds words of theirs it is about, *formatting*, *slicer*, *bookmark* and *reset*, *page navigator*, *Direct Lake*, *priority* and *most restrictive*, and *limit*, which one of the 20 needs. The census after the build agreed with that run on all 84. Before it came the hundred-and-eighty-first wave's, 18 queries for the first half of PL-300's fourth gap, answered by a new `cloud` topic, *Power BI Report Interactivity — Bookmarks, Buttons, Drillthrough, Tooltips, Edit Interactions, the Selection Pane, Sorting &amp; Sync Slicers*, and added before it. It opened at **0 of 18**, four zeros and fourteen that found other cards, *group visuals power bi* at 10. Two screens read the draft before the splice. `tools/screen_draft.py` flagged five older queries through incidental words, *say*, *gone*, *already*, *nobody*, *fails* and *time*, and the words came out. The new draft screen, `query_probe.mjs --draft`, then searched every query on the page with the draft put in and found what the first cannot see: *blast radius incident graph* from 11 cards to 56 and *azure firewall premium idps* from 1 to 10, the two the hundred-and-eightieth wave found only after its build, this time through *Geography* in a DAX example and *Premium Per User* in an aside, and *waf rate limit rule* narrowed from 11 to 9 through *limits*. All three were put back before the splice, and the census after the build agreed with the screen's second run on every query: the 18 answered, and 33 older queries found the topic as one more card. Before it came the hundred-and-eightieth wave's, 16 queries for PL-300's third gap, answered by a new `cloud` topic, *Building a Power BI Report — Choosing a Visual, the Format Pane, Report Themes, Conditional Formatting, Slicers &amp; Filters, Paginated Reports &amp; Copilot*, and added before it. It opened at **0 of 16**, seven zeros and nine that found other cards, *lock filter power bi* at 15. `tools/screen_draft.py` read the draft before the splice and flagged four: *port already in use*, at 60, and *the user changed their name*, at 59, through *already* and *changed*; *date time group*, recorded as wide by two, through *group*; and *it works the first time and fails after that*, through *fail*. The four words came out of the visible text and a second run flagged none. The first build answered all 16 and put no query over 60, but it moved two the screen does not look for, because neither was near the line, wide or a zero, and each turned on how many cards hold a word rather than on whether the draft holds the query: *blast radius incident graph* went from 11 cards to 56, because *geography* and *Background graphics* hold *graph* and one more topic holding it tipped the search's ratio rule, which then dropped it from the words it keeps; and *azure firewall premium idps* went from 1 to 10, because *Premium Per User* made *premium* common enough for the search to answer with *idps* alone. A location field *such as a city*, a tenant's *region*, a report *set to print backgrounds* and *PPU*, the abbreviation the site already used six times, put both back, at 11 and at 1. Fifty-six older queries found the topic as one more card and kept their answers, and four narrowed and kept theirs: *onelake shortcuts* and *onelake integration for semantic models* from 10 cards to 7, because the topic's *OneLake* made the word alone an answer of eleven cards and the search answers with one word alone only while it finds ten cards or fewer; and *image builder managed identity* from 10 to 3 and *visual query builder* from 10 to 4, the same way, through *Report Builder*. Before it came the hundred-and-seventy-ninth wave's, 16 queries for PL-300's second gap, answered by a new `cloud` topic, *Date Tables &amp; Time Intelligence in Power BI — Mark as Date Table, Auto Date/Time, Calendar-Based Time Intelligence, Semi-Additive Measures, Quick Measures, Statistical Functions &amp; Column Properties*, and added before it. It opened at **0 of 16**, five zeros and eleven that found other cards, *week to date* at 77. The order held this time, and the screen was a script rather than a reading: given the census taken before the splice and the draft, it flags every query at or near the line, every wide one and every recorded zero whose content words are all in the draft. It is now `tools/screen_draft.py`, which reads the search's own matching rules out of `script.js`, where the first version had restated them looser, and on this draft the two flag the same. Beside the topic's own *week to date* it flagged three: *date time group*, through *Groups* in the name of the relationships topic, which a cross-reference had put in a card; *port already in use*, at 60, through *already*, with *port* found as *ports*, the plural the search also tries, inside *reports*; and *nobody owns this service*, through *nobody* and *own*. The cross-reference became prose and a related link, the two words were rewritten, and a second run flagged only *week to date*. The first build answered all 16, moved no query over 60, made no recorded verdict stale and left all twelve wide queries where they were. Forty older queries found the topic as one more card and kept their answers. Three narrowed and kept theirs, through one word: *dataflow* had been in ten topics as the relaxation stage counts them, the most a single kept word may answer with, so *copy activity vs dataflow*, *dataflow refresh history* and *dataflow exactly once* each answered with the same ten, labeled *these contain “dataflow”*. The topic's one *dataflow*, named as a home for a shared date table, made it eleven, and each now keeps a second word, *activity*, *refresh* and *exactly*, for 5, 6 and 6 cards. Before it came the hundred-and-seventy-eighth wave's, 16 queries for PL-300's first gap, answered by a new `cloud` topic, *Power Query in Power BI Desktop — Privacy Levels, Credentials, Parameters, Profiling, Errors, Data Types, Unpivoting, JSON, Reference Queries, Merges &amp; Appends*, and added before it. It opened at **0 of 16**, five zeros and eleven that found other cards, *reference vs duplicate query* at 25. The order slipped this time: the draft was written while the path wave's gates ran, before the queries existed, and it was not screened against the queries at or near the line before the splice, so the first build's census did that work. It answered 15: *disable load staging query* found nothing, because the card said *disabling* and the search does not stem, and quoting the heading Microsoft's data reduction guidance gives the advice, *Disable Power Query query load*, answered it. No query crossed 60. One recorded verdict went stale: *date time group*, recorded as wide by one at 61, went to 62, because the topic has a Date/Time type and a Group by command, and its note now says wide by two. Sixty-eight older queries found the topic as one more card and kept their answers, and one narrowed and kept its: *fabric mirroring* from 7 cards to 5, because the topic's link to the Data Factory topic made it a fifth topic holding both words, and the search now answers with both rather than with *mirroring* alone, which had brought in RAID's. The same build put the search suite's ceiling for *how do i find a file* one over, 170 topics against 169, and raising it found the page's widening cap fixed at 184, a share of 1,534 topics rather than of the site: the cap now tracks the corpus, 203 today, and not one census answer moved. Before it came the hundred-and-seventy-sixth wave's, 16 queries for DP-600's fifth gap, answered by a new `cloud` topic, *Views, Stored Procedures &amp; Functions in a Fabric Warehouse — the SQL and Visual Query Editors &amp; OneLake Integration for Eventhouses and Semantic Models*, and added before it. It opened at **0 of 16**, six zeros and ten that found other cards, *save as view* at 20. The drafts were screened before the splice against every query at or near the line and every kind 3 zero a new topic has reached by chance, and this time the word kept out was *date*, not *group*: the cards cannot avoid *GROUP BY*, and the link to the warehouse topic carries *Time Travel* in its name, so *date time group*, recorded as wide by one at 61, needed only *date* to grow. With it went *changed*, *log* and *logs*, *already*, *says*, *gone* and *audit*. The first build answered 15: *visual query builder* found only other cards, because the topic never said *builder*, and naming the term Microsoft's tutorial uses answered it. No query crossed 60 and no recorded verdict went stale. A hundred and twelve older queries found the topic as one more card and kept their answers, and two wide ones grew by one, *which of these two alerts do i work first* to 144 and *it works the first time and fails after that* to 88. Five moved further and kept theirs: *stored access policy* narrowed from 48 cards to 31, because the topic's many *stored* kept *access* among the terms; *metadata mirroring* widened from 1 to 7, because the topic holds both words, so the word stage found two cards where it had found one and relaxation then dropped *metadata*, bringing in every topic with *mirroring*, RAID's among them; *materialized view kql* narrowed from 4 to 2, its terms now *materialized* and *kql*; and *calculation groups* from 5 to 2 and *shared semantic model* from 12 to 2, each phrase now in a second topic, the second through the name of a linked topic. Before it came the hundred-and-seventy-fifth wave's, 16 queries for DP-600's fourth gap, answered by a new `cloud` topic, *Power BI Development Lifecycle — Desktop Projects, TMDL, PBIR, the XMLA Endpoint, Templates, Data Source Files, Shared Semantic Models &amp; Impact Analysis*, and added before it. It opened at **0 of 16**, eight zeros and eight that found other cards, among them *build permission* at 59: its phrase was in one topic, so the search widened to the two words. The drafts were screened before the splice against every query at or near the line and every kind 3 zero a new topic has reached by chance: no *group*, no *log* or *logs*, no *already*, no *says* or *gone*, and no *audit*. The first build answered all 16, moved no query over 60 and made no recorded verdict stale, and *build permission* narrowed to 2, its phrase now in two topics. Sixty-four older queries found the topic as one more card and kept their answers. Three narrowed and kept theirs: *private endpoint feed workspace* from 4 cards to 1, because the topic's *feed* made the query's rarest word commoner and *private* is no longer four times as common, so it stays; *offset index window dax* from 5 to 1 the same way, with *DAX* in one more topic, so *offset* stays; and *pivot table* from 12 to 2, because the topic's *PivotTables* put the phrase in a second topic and the search widens past a phrase only when it finds one. *Nobody owns this service*, wide and inherent, went from 158 to 159. Before it came the hundred-and-seventy-fourth wave's, 16 queries for DP-600's third gap, answered by a new `cloud` topic, *Optimizing a Semantic Model — Performance Analyzer, DAX Query View, Incremental Refresh, Direct Lake's Cold and Warm States &amp; Lighter Report Pages*, and added before it. It opened at **0 of 16**, six zeros and ten that found other cards, after one query was rewritten before the topic existed: *detect data changes* returned 90 cards, its three words being ordinary ones, and *incremental refresh detect data changes* returned none. The first build answered all 16 and moved no query over 60, because the drafts were screened before the splice for every word the queries at or near the line need: no *group* anywhere, since *date* and *time* are on every card and *date time group* sits at 61, so the visible text speaks of Parquet data and segments, and the term *row group* survives only in the anchors; no *log* or *logs*; and no *already*, and no word with *ports* inside it. It did make one recorded verdict stale. *The user says the file is gone*, kept at zero because no topic held all four words, found the new topic at 34 through *says* in a card title, *user*, *file* and one *gone* in a sentence about dropped segments; *gone* became *removed* and the query went back to zero. *Audit standard 180 days* found it as a third card through an *audit column* and the 180 milliseconds of Microsoft's five-visual example, and Microsoft's other name for the column, a *last-update column*, took it back to 2. Sixty-four older queries found the topic as one more card and kept their answers. Three widened further and kept theirs: *copilot ai providers subprocessor* from 1 card to 5, *who can use copilot cowork* from 3 to 5 and *materialized view kql* from 1 to 4, because the topic's *Copilot* and *KQL* made each of those words four times as common as the query's rarest, so the search now drops it. Four narrowed: *hybrid table* from 26 to 2, *field parameters* from 21 to 2 and *capacity metrics app* from 5 to 2, because each phrase is now in two topics and the search widens past a phrase only when it finds one; and *cross database query fabric* from 14 to 11, because the topic's many *query* made the search keep *database* in its place. *It works the first time and fails after that*, wide and inherent, went from 86 to 87. Before it came the hundred-and-seventy-third wave's, 16 queries for the other half of DP-600's second gap, answered by a new `cloud` topic, *Semantic Model Relationships — Cardinality, Cross-Filter Direction, Inactive Paths, Bridge Tables, Calculation Groups, Dynamic Format Strings &amp; Field Parameters*, and added before it. It opened at **0 of 16**, five zeros and eleven that found other cards, and the first build answered all 16 and moved no query over 60, because the drafts were read against the three queries that sat at or over the line before they were spliced: no *time* anywhere in a topic that says *date* and *group* throughout, which would have taken *date time group* from 61 to 62; no *logs*; and no *already*, and no word with *ports* inside it. Twenty-eight older queries found the topic as one more card and kept their answers, and four moved further. *Setting up a new laptop* widened from 13 cards to 34 and kept its answer: the topic's *New measure* and *New parameter* made *new* four times as common as *laptop*, so the search now drops it. *Secured virtual hub firewall manager* narrowed from 8 to 2, because a calculation item that refers to a *secured* object made *secured* commoner and *hub* is no longer four times as common, so it stays; *DAX user-defined functions* narrowed from 3 to 2 the same way, with *DAX* in one more topic, so *user-defined* stays. *Limited relationship* narrowed from 5 to 2, because the phrase is now in two topics and the search widens past a phrase only when it finds one. Before it came the hundred-and-seventy-second wave's, 16 queries for DP-600's second gap, answered by a new `cloud` topic, *DAX — Row and Filter Context, CALCULATE, Variables, Iterators, Window Functions &amp; Information Functions*, and added before it. It opened at **0 of 16**, ten zeros and six that found other cards, and the first build answered 16 and pushed two of the three queries at 60 over the line. *Port already in use* reached the topic only through the plural its matcher also tries, `ports`, inside *exports* and inside two *report's* whose apostrophes the search folds away; three rewordings that read the same took it back to 60. *Date time group* reached it through a table named Date, a run time and a table grouped by color, each word doing its ordinary job, and is recorded as wide by one and inherent, with the military card that spells the format out inside the set. Twenty-two older queries each found the topic as one more card and kept their answers; *semantic model refresh failed* narrowed from 4 cards to 1, the one it wants, because *semantic* and *refresh* are each in one more topic now and *failed* is no longer four times as common as the rarer of them, so the search stopped dropping it; *how long to keep logs* at 60 and *check disk space* at 47 held. Before it came the hundred-and-seventy-first wave's, 15 queries for DP-600's first gap, answered by a new `cloud` topic, *Semantic Model Storage Modes — Import, DirectQuery, Dual, Direct Lake, Composite Models &amp; the Large Model Format*, and added before it. It opened at **0 of 15**, five zeros and ten that found other cards, and the first build answered 15 and made one recorded verdict stale: *the same query is fast sometimes and slow other times*, kept at zero as kind 3 because no topic held all its words, found the new topic, which did, with *sometimes* only in the DirectQuery card's sentence on why security can decide for DirectQuery. The sentence reads the same without the word, and the second build answered 15 of 15 with the verdict true again. Sixty-one older queries each found the topic as one more card and kept their answers; *onelake security* narrowed from 7 cards to 2, now that a second topic says the phrase, and *optimize and vacuum* from 10 to 4 and *materialized view kql* from 3 to 1, each on a word one more topic now holds; the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-ninth wave's, 12 queries for DP-700's streaming-engine choice, answered by a new card, *Choosing an engine*, in *Real-Time Intelligence — Eventstreams, Eventhouses, Retention and Caching, Update Policies, Windowing &amp; Activator*, and added before it. It opened at **5 of 12**: five found the topic through words its other cards hold, six were zeros and one found other cards. The first build answered 10. *Medallion architecture* stayed at zero because the card said *medallion design*, and *exactly-once delta sink* because the card wrote *exactly once* without the hyphen, which the search drops inside a word on both sides, so the query looked for *exactlyonce*. The card says *medallion architecture* and *exactly-once* now, and the second build answered 12 of 12. Nineteen older queries each found the topic as one more card and kept their answers, among them *foreach activity*, *structured streaming checkpoint* and *trigger interval streaming*; *which of these two alerts do i work first*, wide by record, went from 142 to 143, and the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-eighth wave's, 16 queries for DP-700's last gap, answered by a new `cloud` topic, *Monitoring Fabric — the Monitor Hub, Workspace Monitoring, Capacity Metrics, Refresh Failures, Alerts &amp; Errors by Item*, and added before it. It opened at **0 of 16**, seven zeros and nine that found other cards, and the first build answered 15 and widened *open mirroring* from 1 card to 6: the topic said *open* and named *mirroring* in a cross-reference, so a query whose phrase found one card found both its words in a second and relaxed. *Scheduled refresh disabled* stayed off the topic, which wrote that Power BI *deactivates* a schedule. The topic says *disables* now and has no *open*, and the second build answered 16 of 16 with *open mirroring* back at 1. Four older queries narrowed and kept their answers: *query insights* from 15 cards to 2 and *real-time hub* from 6 to 2, now that a second topic says each phrase, and *email sending limit exceeded* from 10 to 2 and *advanced hunting kql* from 4 to 3, each on a word one more topic now holds; the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-seventh wave's, 14 queries for DP-700's sixth gap, answered by a new `cloud` topic, *Real-Time Intelligence — Eventstreams, Eventhouses, Retention and Caching, Update Policies, Windowing &amp; Activator*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and the first build answered 14 of 14 but widened *setting up a new laptop* from 13 cards to 34: *new* stood at 471 topics, one below four times *laptop*'s 118, and a table cell's *new rows* tipped it. The cell says *arriving rows* now, the query is back at 13, and it joins the queries that sit one topic below the ratio. Six older queries narrowed and kept their answers, four on *lakehouse* and two on *kafka*, each a word one more topic now holds; the three queries at 60 and *check disk space* at 47 held. Before it came the hundred-and-sixty-sixth wave's, 14 queries for DP-700's fifth gap, answered by a new `cloud` topic, *Fabric Data Warehouse — Loading, Object-, Column- and Row-Level Security, Masking, Statistics, Query Insights &amp; Time Travel*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and the first build answered 13: *direct lake fallback* stayed at zero because the card said Power BI *falls back* without the noun. The word went in and the second build answered 14 of 14, with the three queries at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* at 11 and 16. Three older queries narrowed and kept their answers: *item permissions* from 26 cards to 2, now that a second topic says the phrase, *compute optimizer* from 10 to 2, and *replace a file server with azure files* from 22 to 13. Before it came the hundred-and-sixty-fifth wave's, 14 queries for DP-700's fourth gap, answered by a new `cloud` topic, *Fabric Lakehouses &amp; Spark — Tables and Files, Notebooks, Delta Maintenance, V-Order, Structured Streaming &amp; Spark Performance*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and closed at 14 of 14 on the first build with no older query moved by more than one card: the three queries at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* at 11 and 16. Microsoft's pages carried two of the words those queries turn on, *disk-level* and the *loop* in read-eval-print loop, and neither reached the cards. Before it came the hundred-and-sixty-fourth wave's, 14 queries for DP-700's third gap, answered by a new `cloud` topic, *Data Factory in Fabric — Pipelines, Activities, Parameters, Triggers, Dataflow Gen2, Copy Job &amp; Mirroring*, and added before it. It opened at **0 of 14**, seven zeros and seven that found other cards, and the first build answered 13 and pushed *date time group* to 61: the card wrote *datetime*, which is that query's first two words joined, the very alternate the matcher builds for a reader who types them run together, and the topic already said *groups*. *Pipeline failure notification* missed because the card said failed runs send email without Microsoft's name for it. The card now says *timestamp* and *failure notifications*, and the second build answered 14 of 14 with *date time group* back at 60. Three older queries moved without losing an answer: *event hubs kafka* narrowed from 8 cards to 1 and *variable library* from 17 to 2, and *no experience but i want the job* widened from 9 to 16, because *job* stood at 371 topics, one below four times *experience*'s 93, and a topic about the copy job cannot avoid the word. Before it came the hundred-and-sixty-third wave's, 14 queries for DP-700's second gap, answered by a new `cloud` topic, *Fabric Lifecycle Management — Git Integration, Deployment Pipelines, Deployment Rules &amp; Database Projects*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and closed at 14 of 14 on the first build, with the three queries at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* still at 11 and 16; *deployment rules* went from 59 cards to one, the topic's own phrase. Two older queries narrowed and kept their answers, the relaxation stage's ratio working the other way from the hundred-and-sixtieth wave: one more topic containing *studio*, 12 now, put *real-time*'s 44 under four times the rarest word, so *copilot studio real-time protection* stopped dropping it and went from 5 cards to 2, and one more containing *syncing*, 6 now, stopped *onedrive is not syncing* relaxing to *syncing* alone, 5 cards to 2. Before it came the hundred-and-sixty-second wave's, 14 queries for DP-700's first gap, answered by a new `cloud` topic, *Fabric Workspaces &amp; Capacities — Capacity Units, Throttling, Workspace Roles, Item Permissions, Domains, Endorsement &amp; Spark Settings*, and added before it. It opened at **0 of 14**, eight zeros and six that found other cards, and closed at 14 of 14 on the first build, with *port already in use*, *date time group* and *how long to keep logs* at 60, *check disk space* at 47, and *blast radius incident graph* and *the log says success and the data is wrong* still at 11 and 16. The draft was read first for the words those queries turn on, *graph* inside *geographic* among them, and the topic's name lost *SKUs* before it went in, so the annotator's expansion would land in the text rather than the title; the queries' wanted slug was corrected once to match. Before it came the hundred-and-sixtieth wave's, 12 queries for AI-103's last gap, answered by a new `cloud` topic, *Image &amp; Video Generation in Foundry — GPT-Image Models, Editing and Inpainting, Sora 2, Content Filters and Content Credentials*, and added before it. It opened at **0 of 12**, six zeros and six that found other cards, and the first build answered all 12 but widened two older queries without adding a match to either: *blast radius incident graph* went from 11 cards to 56 and *the log says success and the data is wrong* from 16 to 49. The topic was one more containing *graph*, inside *cryptographically*, which took that word to 228 topics, exactly four times *blast*'s 57, and one more containing *says*, which took it to 472, exactly four times *success*'s 118; at that ratio the relaxation stage drops the commoner word. The topic now says *digitally signed* and puts its three *says* sentences another way, and the second build closed at 12 of 12 with both queries back at 11 and 16, *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47. Both sit one topic below the ratio now, at 227 and 471, so the next topic to contain *graph* or *says* widens them again. Before it came the hundred-and-fifty-ninth wave's, 14 queries for AI-103's sixth gap, answered by a new `cloud` topic, *Azure Speech &amp; Translator — Real-Time, Fast and Batch Transcription, Custom Speech, Neural Voices and SSML, Speech Translation, Voice Live*, and added before it. It opened at **0 of 14**, four zeros and ten that found other cards, and the first build answered 13: *multichannel transcription* stayed at zero because the card described two channels transcribed apart without Microsoft's word for it. The word went in and the second build closed at 14 of 14, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-eighth wave's, 14 queries for AI-103's fifth gap, answered by a new `cloud` topic, *Foundry Evaluations, Tracing &amp; Red Teaming — Evaluators, Continuous Evaluation, the Monitoring Dashboard and Content Safety*, and added before it. It opened at **0 of 14**, five zeros and nine that found other cards, and the first build left two misses. *Evaluate rag responses* stayed at zero because the topic said evaluation and evaluators but never *evaluate*. *Foundry user role*, answered by the *Microsoft Foundry* topic since the hundred-and-fifty-fourth wave, found only the new topic, because its card named the role as the phrase *the Foundry User role*, and a phrase match ends the search before the word-by-word stage that had found the right card. The phrase was reworded to *the role of Foundry User*, a sentence on evaluating RAG responses went in, and the second build closed at 14 of 14, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-seventh wave's, 14 queries for AI-103's fourth gap, answered by a new `cloud` topic, *Content Understanding &amp; Document Intelligence — Analyzers, Fields, Confidence and Grounding, Prebuilt and Custom Models*, and added before it. It opened at **0 of 14**, seven zeros and seven that found other cards, and closed at 14 of 14 on the first build, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47; the topic leaves out the same words as the last, and *group* besides, since a field type of that name would have given it all three words of *date time group*. Before it came the hundred-and-fifty-sixth wave's, 14 queries for AI-103's third gap, answered by a new `cloud` topic, *Foundry IQ (Azure AI Search) — Classic Search and Agentic Retrieval, Indexers and Skillsets, Hybrid and Semantic Ranking, Keys &amp; Roles*, and added before it. It opened at **0 of 14**, nine zeros and five that found other cards, and closed at 14 of 14 on the first build, with *port already in use*, *date time group* and *how long to keep logs* at 60 and *check disk space* at 47: the topic leaves out *already*, *keep* and every word with *dates* inside it, a word that each of those three queries needs. Before it came the hundred-and-fifty-fifth wave's, 13 queries for AI-103's second gap, answered by a new `cloud` topic, *Foundry Agent Service — Prompt, Voice and Hosted Agents, Conversations, Toolboxes, Memory &amp; Agent Identity*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, which also pushed an answered query over the ceiling: *date time group* read 61, because the matcher offers *dates* as the plural of *date*, and at five letters it matches inside a longer word — here *consolidates*, in a sentence on how the memory service merges what it extracts. The verb was replaced and the query returned to 60, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-fourth wave's, 13 queries for AI-103's first gap, answered by a new `cloud` topic, *Microsoft Foundry — the Foundry Resource and Projects, Model Deployments, Quotas &amp; Keyless Access*, and added before it. It opened at **0 of 13**, two zeros and eleven that found other cards, and closed at 13 of 13 on the first build, which also woke a recorded zero: *the user says the file is gone* read 34, because a verdict said Foundry's names had *come and gone*, and one more *gone* on the site was enough to change how the query relaxed. The verdict was reworded and the zero returned, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-second wave's, 6 queries for MS-721's last gap, the network readiness tools, answered by a new card in *Teams Call Quality* and added before it. It opened at **0 of 6**, one zero and five that found other cards, after a seventh, *teams bandwidth requirements*, was dropped for being answered before the card existed, and closed at 6 of 6 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fifty-first wave's, 13 queries for MS-721's Teams Rooms and devices gap, answered by a new `m365` topic, *Teams Rooms &amp; Devices — Rooms Basic and Pro, Room Resource Accounts, Pro Management, Third-Party Join &amp; SIP Gateway*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-fiftieth wave's, 13 queries for MS-721's calling features gap, answered by a new `m365` topic, *Teams Phone Calling Features — Dial Plans, Call Park, Caller ID, Voicemail, Delegation &amp; Shared Calling*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-ninth wave's, 13 queries for MS-721's Direct Routing gap, answered by a new `m365` topic, *Teams Direct Routing — Pairing the SBC, Voice Routes, Translation Rules, Location-Based Routing &amp; Media Bypass*, and added before it. It opened at **0 of 13**, four zeros and nine that found other cards, and closed at 13 of 13 on the first build, with *port already in use* at 60 and *check disk space* at 47, though the topic says *port* and *ports* throughout and never *already*. Before it came the hundred-and-forty-eighth wave's, 12 queries for MS-721's dynamic emergency calling gap, answered by a new `m365` topic, *Teams Emergency Calling — Emergency Addresses, Dynamic Locations, Emergency Policies &amp; Remote Workers*, and added before it. It opened at **0 of 12**, seven zeros and five that found other cards, and closed at 12 of 12 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-seventh wave's, 11 queries for MS-721's voice applications gap, answered by a new `m365` topic, *Teams Voice Applications — Auto Attendants, Call Queues, Resource Accounts &amp; Teams Phone Agent*, and added before it. It opened at **0 of 11**, four zeros and seven that found other cards, and closed at 11 of 11 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-sixth wave's, 11 queries for MS-721's meetings and events gap, answered by a new `m365` topic, *Teams Meetings &amp; Events — Webinars, Town Halls, eCDN, Teams Premium &amp; Audio Conferencing*, and added before it. It opened at **0 of 11**, eight zeros and three that found other cards, and closed at 11 of 11 on the first build, with *port already in use* at 60 and *check disk space* at 47. Before it came the hundred-and-forty-fourth wave's, 8 queries for DP-300's platform edges, answered by three cards, SQL Server enabled by Azure Arc in *Azure Arc*, SQL database in Fabric in *Azure Data Integration &amp; Analytics* and BACPAC and DACPAC in *Azure Migration*, and added before them. It opened at **0 of 8**, six zeros and two that found other cards, and closed at 8 of 8 on the first build, but *port already in use* rose to 61 and read WIDE: the BACPAC card said what Azure SQL Database *supports*, and the search matches the plural *ports* anywhere inside a word, so the migration topic, which already held *already* and *use*, now matched all three. The card says *the surface area of Azure SQL Database*, Microsoft's own phrase, and the query returns its 60 again. Before it came the hundred-and-forty-third wave's, 12 queries for DP-300's HA/DR gap, answered by a new `cloud` topic, *SQL Server HA/DR on Azure — Always On Availability Groups, Failover Cluster Instances, Log Shipping &amp; the Managed Instance Link*, and added before it. It opened at **0 of 12**, two zeros and ten that found other cards, after *managed instance link*, which an earlier wave's census already asks of the migration topic, became *managed instance link failback*, and closed at 12 of 12 on the first build. *check disk space* moved from 46 cards to 47, the new topic naming Azure shared disks and Storage Spaces Direct, and still finds its card. Before it came the hundred-and-forty-second wave's, 10 queries for DP-300's automation gap, answered by a new `data` topic, *SQL Server Agent &amp; Elastic Jobs — Jobs, Schedules, Alerts, Operators, Proxies &amp; Database Mail*, and added before it. It opened at **0 of 10**, three zeros and seven that found other cards, and closed at 10 of 10 after one prose fix: *sql agent job* kept returning only *Azure Databases*, the one card holding the words as a phrase, because the search keeps a lone phrase hit whose slug carries a word of the query, and *sql* is in that slug. The topic now calls Managed Instance's jobs *SQL Agent jobs*, Microsoft's own name for them, and the query returns both cards. Before it came the hundred-and-forty-first wave's, 18 queries for DP-300's monitoring and maintenance gap, answered by two new `data` topics, *SQL Server Monitoring — Extended Events, Intelligent Insights &amp; the Retiring Database Watcher* and *SQL Server Maintenance — Indexes, Statistics, DBCC CHECKDB, Resource Governor, Compression &amp; Partitioning*, and added before them. It opened at **0 of 18**, seven zeros and eleven that found other cards, and closed at 18 of 18 on the first build, with the two older queries the last waves broke and restored unmoved: *port already in use* at 60 and *check disk space* at 46. Before it came the hundred-and-fortieth wave's, 10 queries for DP-300's query performance gap, answered by a new `data` topic, *SQL Server Query Performance — Query Store, DMVs, Execution Plans, Blocking &amp; Automatic Tuning*, and added before it. It opened at **0 of 10**, three zeros and seven that found other cards, after *query store*, which returned 92 cards before any topic existed, became *query store sql server*, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-ninth wave's, 10 queries for DP-300's security gap, answered by a new `cloud` topic, *Securing Azure SQL — Entra Authentication, TDE, Always Encrypted, Dynamic Data Masking &amp; Ledger*, and added before it. It opened at **0 of 10**, four zeros and six that found other cards, and closed at 10 of 10 on the first build, though an older query, *check disk space*, fell to a miss on that build: one more topic holding *disk* changed which word the search's relaxation keeps. The topic says *storage* and *data file* instead, and the query returns its 46 cards again. Before it came the hundred-and-thirty-seventh wave's, 10 queries for SC-100's last three gaps, answered by cards in three topics that own them: *External Collaboration*, *Microsoft Defender for Cloud* and *Azure Security*, and added before them. It opened at **0 of 10**, three zeros and seven that found other cards, and closed at 10 of 10 on the first build, with *port already in use* pushed to 61 by a card's *uses*, which the search stems to *use*, until the card said *puts* instead. Before it came the hundred-and-thirty-sixth wave's, 10 queries for SC-100's Security Service Edge gap, answered by a new `sec` topic, *Microsoft Entra Internet Access — the Identity-Aware Web Gateway, Microsoft Traffic &amp; Universal Tenant Restrictions*, and added before it. It opened at **0 of 10**, four zeros and six that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-fifth wave's, 10 queries for SC-100's OT gap, answered by a new `sec` topic, *Microsoft Defender for IoT — Agentless OT Monitoring, Network Sensors &amp; Analytics Engines*, and by a card on ATT&amp;CK's three matrices in `threat`'s *MITRE ATT&amp;CK Framework*, and added before them. It opened at **1 of 10**, seven zeros and two that found other cards, the one answered a coincidence: *impair* matched *Defense Impairment*. It closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-fourth wave's, 10 queries for SC-100's exposure gap, answered by a new `sec` topic, *Microsoft Security Exposure Management — Attack Paths, Choke Points, Initiatives &amp; Defender EASM*, and added before it. It opened at **0 of 10**, three zeros and seven that found other cards, and closed at 10 of 10 on the first build, after one query that duplicated another batch's word for word was reworded before the topic was written. Before it came the hundred-and-thirty-third wave's, 10 queries for SC-100's privileged access gap, answered by a new `sec` topic, *Privileged Access Strategy — the Enterprise Access Model, Security Levels &amp; Privileged Access Workstations*, and added before it. It opened at **0 of 10**, four zeros and six that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirty-second wave's, 10 queries for SC-100's frameworks gap, answered by a new `sec` topic, *Microsoft's Security Frameworks — MCRA, the Cloud Security Benchmark &amp; the Security Adoption Framework*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-thirtieth wave's, 10 queries for AZ-140's image gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Images — VM Image Builder, Custom Image Templates &amp; Azure Compute Gallery*, and added before it. It opened at **0 of 10**, seven zeros and three that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-ninth wave's, 10 queries for AZ-140's client gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Clients — Windows App, Redirection, Multimedia Redirection &amp; Teams*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build, after the draft wrote *VDI* where it had said *virtual desktops*, the word a query asked for. Before it came the hundred-and-twenty-eighth wave's, 10 queries for AZ-140's apps gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Apps — Application Groups, Workspaces, RemoteApp &amp; App Attach*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-seventh wave's, 10 queries for AZ-140's network gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Networking — DS Shortpath, DS Multipath, QoS &amp; Private Link*, and added before it. It opened at **0 of 10**, seven zeros and three that found other cards, and closed at 10 of 10 on the first build; *rdp shortpath* and *rdp multipath*, the exam's names, find the topic beside the new ones. Before it came the hundred-and-twenty-sixth wave's, 10 queries for AZ-140's host pool gap, answered by a new `endpoint` topic, *Azure Virtual Desktop Host Pools — Pooled vs Personal, Load Balancing, Start VM on Connect &amp; Licensing*, and added before it. It opened at **0 of 10**, two zeros and eight that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-fifth wave's, 10 queries for AZ-140's FSLogix gap, answered by a new `endpoint` topic, *FSLogix — Profile Containers, ODFC, Cloud Cache &amp; Application Masking*, and added before it. It opened at **0 of 10**, six zeros and four that found other cards, and closed at 10 of 10 on the first build. Before it came the hundred-and-twenty-third wave's, 10 queries for AZ-305's migration gap, answered by a new `cloud` topic, *Azure Migration — Cloud Adoption Framework Strategies, Azure Catalyst, Database Migration &amp; Data Box*, and added before it. It opened at **0 of 10**, two zeros and eight that found other cards, and closed at 10 of 10 on the first build; *azure migrate*, the name a reader learned first, finds the topic through *formerly*. Before it came the hundred-and-twenty-second wave's, 9 queries for AZ-305's data integration and analytics gap, answered by a new `cloud` topic, *Azure Data Integration &amp; Analytics — Data Factory, Fabric, Databricks, Synapse &amp; Stream Analytics*, and added before it. It opened at **0 of 9**, seven zeros and two that found other cards, and closed at 9 of 9 on the first build. Before it came the hundred-and-twenty-first wave's, 10 queries for AZ-305's application architecture gaps, answered by a new `cloud` topic, *Azure Application Architecture — Messaging, Events, API Management, Caching &amp; Configuration*, and added before it. It opened at **0 of 10**, seven zeros and three that found other cards, and closed at 10 of 10 on the first build, with *FIFO* and *retirement* written in from the start. Before it came the hundred-and-twentieth wave's, 9 queries for AZ-305's data, key and compute gaps, answered by two cards in *Azure Databases*, one in *Azure Security* and one in *Azure PaaS Compute*, added before them. It opened at **2 of 9**, four zeros and three that found other cards, and closed at 9 of 9 on the first build. Before it came the hundred-and-nineteenth wave's, 9 queries for AZ-305's framework gaps, answered by a card in *Well-Architected &amp; the Architecture Framework* and two in *Landing Zones &amp; Multi-Account Structure*, added before them. It opened at **1 of 9**, five zeros and three that found other cards, and closed at 9 of 9 on the first build. Before it came the hundred-and-seventeenth wave's, 14 queries for AZ-700's last gaps, Azure Firewall and the Web Application Firewall, answered by two new `cloud` topics, *Azure Firewall — SKUs, Rule Processing, Firewall Policy &amp; Forced Tunneling* and *Azure Web Application Firewall — Policies, Detection &amp; Prevention, Rule Sets &amp; Exclusions*, and added before them. It opened at **0 of 14**, four zeros and ten that found other cards, and closed at 14 of 14 on the first build. Before it came the hundred-and-sixteenth wave's, 6 queries for AZ-700's Private Link and service endpoint gaps, answered by a new `cloud` topic, *Azure Private Link &amp; Service Endpoints — Private Endpoints, DNS, Your Own Service &amp; Endpoint Policies*, and added before it. It opened at **0 of 6** and closed at 6 of 6 on the first build, every query in words the topic already used. Before it came the hundred-and-fifteenth wave's, 9 queries for AZ-700's Application Gateway and Front Door gaps, answered by a new `cloud` topic, *Azure Application Gateway &amp; Front Door — Listeners, Routing Rules, Origins &amp; Caching*, and added before it. It opened at **0 of 9**, seven zeros and two that found other cards, and closed at 9 of 9 once the topic used three of the readers' words it had written around: *retirement* twice, where it had said *retired* and *retires*, and *autoscale*, which the search does not find inside *autoscaling*. One verdict's *already* put *port already in use* over the wide line a third time and was reworded. Before it came the hundred-and-fourteenth wave's, 7 queries for AZ-700's Load Balancer gaps, answered by a new `cloud` topic, *Azure Load Balancer — Standard Only, NAT Rules, Outbound SNAT &amp; the Gateway and Global Kinds*, and added before it. It opened at **0 of 7**, four zeros and three that found other cards, and closed at 7 of 7 once the outbound card named *SNAT port exhaustion*, Microsoft's phrase and the reader's, where it had said only that the default allocation runs out. Before it came the hundred-and-thirteenth wave's, 6 queries for AZ-700's Virtual WAN gaps, answered by a new `cloud` topic, *Azure Virtual WAN — Hubs, Scale Units, Route Tables &amp; What Basic Leaves Out*, and added before it. It opened at **0 of 6**, one zero and five that found other cards, and closed at 6 of 6 once the isolation verdict said *VNets*, the reader's word, where the topic had written *virtual networks* throughout. Before it came the hundred-and-twelfth wave's, 9 queries for AZ-700's ExpressRoute gaps, answered by a new `cloud` topic, *Azure ExpressRoute — A Private Circuit, Two Peerings &amp; the Options That Change Its Reach*, and added before it. It opened at **0 of 9**, four zeros and five that found other cards, and closed at 9 of 9 with no query replaced and no word changed for it. Before it came the hundred-and-eleventh wave's, 9 queries for AZ-700's VPN gateway gaps, answered by a new `cloud` topic, *Azure VPN Gateway — Site-to-Site, Point-to-Site &amp; the Settings Both Ends Must Match*, and added before it. It opened at **0 of 9**, one zero and eight that found other cards, and closed at 9 of 9 once the local network gateway sentence said *the on-premises site*: the search folds *point-to-site* into one word, and *site*, at four letters, has to stand alone to match. The topic's first verdict said *already*, which put *port already in use* back over the wide line at 61, as a card had in the wave before; the verdict was reworded. Before it came the hundred-and-tenth wave's, 8 queries for AZ-700's network monitoring gaps, answered by cards in four `cloud` topics, *Azure Troubleshooting Playbook*, *Azure Monitor, Log Analytics &amp; KQL*, *Azure Security* and *Microsoft Defender for Cloud*, and added before them. One first-draft query, *packet capture on an azure vm*, already reached the playbook and was replaced before the cards with *vpn gateway troubleshoot*. It opened at **0 of 8**, two zeros and six that found other cards, and closed at 8 of 8 once the flow logs card said *retirement*, the reader's word. On the way, the explorer card named *Defender for Servers Plan 2* as a phrase, the second card on the site to do so, and the search's strict stage, finding two cards rather than one, stopped widening, so the older query *defender for servers plan 2* lost the hardening topic it wants; the card now says *Defender for Servers, on its Plan 2*, and the query is answered again. Before it came the hundred-and-ninth wave's, 6 queries for AZ-700's addressing and routing gaps, answered by two cards in `cloud`'s *Azure Networking* and added before them. One first-draft query, *azure route server*, already reached that topic, whose text had all three words in other senses, and was replaced before the cards with *nva bgp peering*. It opened at **0 of 6**, one zero and five that found other cards, and closed at 6 of 6. Before it came the hundred-and-seventh wave's, 6 queries for SC-401's last gaps, answered by cards in `m365`'s *Retention Policies vs Retention Labels* and *eDiscovery, Content Search &amp; the Audit Log* and in `sec`'s *The Insider Threat Program* and added before them. One first-draft query, *audit premium*, already reached the eDiscovery topic through its eDiscovery (Premium) and was replaced before the cards with *audit standard 180 days*. It opened at **0 of 6**, two zeros and four that found other cards, and closed at 6 of 6. Before it came the hundred-and-sixth wave's, 5 queries for SC-401's encryption and DLP gaps, answered by a card in `m365`'s *Mail Flow* and one in its *Sensitivity Labels &amp; DLP* and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 once the cards said *email* and *Endpoint DLP*, the words the queries used. Before it came the hundred-and-fifth wave's, the thousandth answer, 5 queries for SC-401's classification and labeling gaps, answered by a card in `m365`'s *Sensitive Information Types &amp; Endpoint DLP* and one in its *Sensitivity Labels &amp; DLP* and added before them. Two first-draft queries, *publish sensitivity labels to users* and *label files on a network share*, already reached the labels topic and were replaced before the cards with *unified labeling client* and *scanner discovery mode*. It opened at **0 of 5**, four zeros and one that found other cards, and closed at 5 of 5. Before it came the hundred-and-third wave's, 6 queries for SC-200's last gaps, answered by a card in `blueteam`'s *Threat Hunting — Assume Breach, Go Looking* and one in `m365`'s *eDiscovery, Content Search &amp; the Audit Log* and added before them. It opened at **0 of 6**, two zeros and four that found other cards, and closed at 6 of 6 once the Graph card asked, in the reader's words, which app called the Graph API. Before it came the hundred-and-second wave's, 6 queries for SC-200's Sentinel gaps, answered by two cards in `cloud`'s *Microsoft Sentinel* and added before them. It opened at **0 of 6**, two zeros and four that found other cards, and closed at 6 of 6 with no query replaced. Before it came the hundred-and-first wave's, 4 queries for SC-200's Windows Event Forwarding, answered by a card in `blueteam`'s *Windows Event Logs — The IDs That Matter* and added before it. Two first-draft queries, *windows event forwarding* and *windows event collector*, already reached that topic, whose existing card says to forward logs to a collector, and were replaced before the card with *wef subscription* and *read existing events*. It opened at **0 of 4**, three zeros and one that found other cards, and closed at 4 of 4. Before it came the hundredth wave's, past a thousand queries, 5 queries for SC-200's Defender for Endpoint gaps, answered by two cards in `endpoint`'s *Defender for Endpoint &amp; Intune* and added before them. It opened at **0 of 5**, one zero and four that found other cards, after a first-draft query, *live response*, was replaced before the cards: its two words already met in 60 topics, and the card would have made it 61, wide. Its replacement, *live response session*, is the button's own name. Before it came the ninety-ninth wave's, 6 queries for SC-200's Defender XDR gaps, answered by three cards in `m365`'s *Defender XDR Incidents &amp; Advanced Hunting* and added before them. It opened at **0 of 6**, three zeros and three that found other cards, and closed at 6 of 6 once two cards used the words Microsoft and the reader share: *case management*, which the cases card had not said, and *natural language*, where it had said plain language. Before it came the ninety-seventh wave's, 5 queries for SC-300's last gap, answered by a card in `m365`'s *Secure Score &amp; the Tenant Baseline* and one in `cloud`'s *Entra ID — Sign-In &amp; Conditional Access Troubleshooting* and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 once the provisioning card said in the reader's words that a user was not provisioned. Before it came the ninety-sixth wave's, 5 queries for SC-300's attribute and governance gaps, answered by a card in `cloud`'s *Azure Hierarchy, RBAC Scopes &amp; Policy* and one in `m365`'s *Entra ID Governance* and added before them. It opened at **0 of 5**, all five finding other cards, and closed at 5 of 5 with no query replaced. Before it came the ninety-fifth wave's, 5 queries for SC-300's authentication gaps and Application Proxy, answered by two cards in `sec`, one in *Multi-Factor Authentication* and one in *ZTNA*, and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 with no query replaced and no word changed. `application proxy` finds its card among 38, because 37 other topics hold both words, as the baseline showed; the census lists hits in domain order, not by rank. Before it came the ninety-fourth wave's, 5 queries for SC-300's role and tenant gaps, answered by two cards in `m365`, one in *Admin Roles &amp; Least Privilege* and one in *External Collaboration*, and added before them. It opened at **0 of 5**, one zero and four that found other cards, after a first-draft query for administrative units, which an existing topic already answers, was replaced, and closed at 5 of 5 once the cross-tenant card said in plain words that it keeps users in sync between tenants; that query finds its card among 13. Before it came the ninety-second wave's, 5 queries for AZ-104's Azure DNS and Advisor, answered by a card in `cloud`'s *Azure Networking* and one in its *Cloud Cost Control* and added before them. It opened at **0 of 5**, three zeros and two that found other cards, after one first-draft query that already matched was replaced, and closed at 5 of 5. Before it came the ninety-first wave's, 5 queries for AZ-104's Azure Monitor alerting, answered by a card in `cloud`'s *Azure Monitor, Log Analytics &amp; KQL* and added before it. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5 once the card used Microsoft's names for its alert types and its heading for maintenance windows. Before it came the ninetieth wave's, 5 queries for AZ-104's storage access and tools, answered by two cards in `cloud`'s *Azure Compute &amp; Storage* and one in `infra`'s *File Services* and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-ninth wave's, 5 queries for AZ-104's blob and file data protection, answered by a card in `cloud`'s *Azure Compute &amp; Storage* and one in `infra`'s *File Services* and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-eighth wave's, 5 queries for AZ-104's backup and recovery, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-sixth wave's, 3 queries for MD-102's device query, answered by a card in `endpoint`'s *Microsoft Intune* and added before it. It opened at **0 of 3**, one zero and two that found other cards, and closed at 3 of 3 once the card's verdict used Microsoft's own words for the checks it replaces. Before it came the eighty-fifth wave's, 5 queries for SC-500's data controls, answered by a card in `cloud`'s *Azure Databases* and one in its *Azure Compute &amp; Storage* and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5. Before it came the eighty-fourth wave's, 5 queries for SC-500's VM security, answered by a card in `cloud`'s *Azure Compute &amp; Storage* and one in its *Azure Arc* and added before them. It opened at **0 of 5**, three zeros and two that found other cards, and closed at 5 of 5. Before it came the eighty-third wave's, 5 queries for SC-500's network services, answered by a card in `cloud`'s *Azure Networking* and one in `sec`'s *ZTNA* and added before them. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5. Before it came the eighty-second wave's, 5 queries for SC-500's AI workloads in Azure, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, three zeros and two that found other cards, and closed at 5 of 5. Before it came the eighty-first wave's, 5 queries for SC-500's Microsoft Sentinel items, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, four zeros and one that found other cards, and closed at 5 of 5. Before it came the eightieth wave's, 5 queries for SC-500's Defender for Cloud plans, answered by a new `cloud` topic and added before it. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5. Before it came the seventy-seventh wave's, 3 queries for MD-102's specialty devices, answered by a card in `endpoint`'s shared and kiosk devices topic and added before it. It opened at **0 of 3**, all three zeros, and closed at 3 of 3 after one wording fix: the card said *LifeGuard Over-the-Air* and the reader typed `ota`. Before it came the seventy-sixth wave's, 3 queries for MD-102's enrollment time grouping and Samsung Knox Mobile Enrollment, answered by cards in two `endpoint` topics and added before them. It opened at **0 of 3**, all three zeros, and closed at 3 of 3. Before it came the seventy-fifth wave's, 3 queries for MD-102's custom compliance, BitLocker key rotation and troubleshooting pane, answered by cards in three `endpoint` topics and added before them. It opened at **0 of 3**, two zeros and one that found other cards, and closed at 3 of 3. Before it came the seventy-third wave's, 4 queries for AZ-802's AD delegation and DNS policies, answered by cards in two existing topics and added before them. It opened at **1 of 4**, `ad delegation service administrators` already answered, two zeros and one that found other cards, and closed at 4 of 4. Before it came the seventy-second wave's, 4 queries for the Hyper-V VM's own configuration, answered by a card in the Hyper-V topic and added before it. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4. Before it came the seventy-first wave's, 3 queries for PowerShell remoting's second hop, answered by a card in the JEA topic and added before it. It opened at **0 of 3**, two zeros and one that found another card, and closed at 3 of 3; the card's own words also took `protected users group` from the sixty-sixth wave's topic, until that topic said *the Protected Users group* itself. Before it came the seventieth wave's, 4 queries for AZ-802's SMB Direct, Storage QoS and connection security rules, answered by cards in three existing topics and added before them. It opened at **1 of 4**, `smb direct rdma` already answered by the SMB topic's version table, one zero and two that found other cards, and closed at 4 of 4. Before it came the sixty-ninth wave's, 4 queries for the Hyper-V items AZ-802 lists and the sixty-fourth wave left, answered by a card in the Hyper-V topic and added before it. It opened at **0 of 4**, three zeros and one that found other cards, and closed at 4 of 4. Before it came the sixty-eighth wave's, 3 queries for AZ-802's access to Azure VMs, answered by a card in `cloud`'s Azure networking topic and added before it. It opened at **0 of 3**, two zeros and one that found another card, and closed at 3 of 3. Before it came the sixty-seventh wave's, 6 queries for AZ-802's monitoring tools and SmartScreen, answered by a new topic and a card and added before them. It opened at **0 of 6**, four zeros and two that found other cards, and closed at 6 of 6 with no wording fix. Before it came the sixty-sixth wave's, 4 queries for AZ-802's Windows Server security, answered by a new topic and added before it. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4 after one wording fix: the topic said *Local Security Authority* and *isolated*, and the reader typed `lsa` and `isolation`. Before it came the sixty-fifth wave's, 3 queries for AZ-802's Windows Server storage, answered by cards in two existing topics and added before them. It opened at **0 of 3**, all three finding other cards, and closed at 3 of 3. Before it came the sixty-fourth wave's, 4 queries for AZ-802's Hyper-V features, answered by a card in the Hyper-V topic and added before it. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4, `powershell direct` among twenty-seven. Before it came the sixty-third wave's, 3 queries for AZ-802's Azure Files and Azure File Sync, answered by a card in *File Services* and added before it. It opened at **0 of 3**, one zero and two that found other cards, and closed at 3 of 3, each among two to thirteen. Before it came the sixty-second wave's, 4 queries for AZ-802's read-only domain controllers and domain controllers in Azure, added before the topic. It opened at **0 of 4**, two zeros and two that found other cards, and closed at 4 of 4 after one wording fix: the card described administrator role separation without using Microsoft's name for it. Before it came the sixtieth wave's, 3 queries for AB-650's last gaps, answered by cards in three existing topics and added before them. It opened at **0 of 3**, one zero and two that found other cards, and closed at 3 of 3 with no wording fix. Before it came the fifty-ninth wave's, 5 queries for AB-650's data readiness and Purview for AI, answered by cards in two existing topics and added before them. It opened at **0 of 5**, one zero and four that found other cards, and closed at 5 of 5 with no wording fix. Before it came the fifty-eighth wave's, 6 queries for AB-650's monitoring of AI services and for Microsoft 365 E7, added to *a service desk engineer* before the topic. It opened at **0 of 6**, three zeros and three that found other cards, and closed at 6 of 6 after one wording fix: Microsoft's page says Targeted release *will be retired*, and the card had said *retires*, which does not contain the reader's *retired*. Before it came the fifty-seventh wave's, 5 queries for AB-650's agents, added to *a service desk engineer* before the topic. It opened at **0 of 5**, two zeros and three that found other cards, `agent registry` among thirteen, and closed at 5 of 5 after one wording fix: the card said an agent *loses its owner*, and Microsoft's page and the reader say *ownerless*. Four find the topic alone. Before it came the fifty-sixth wave's, 5 queries for AB-650's Copilot settings, added to *a service desk engineer* before the topic. It opened at **0 of 5**, all zeros, on a site that had never said how Copilot's controls work, and closed at 5 of 5: four alone, and `turn off web search in copilot` among eight, behind a general card on AI tools. Before it came the fifty-fourth wave's, 3 queries for Microsoft's 2026 certification retirements, added to *somebody looking for a job* before the roadmap was corrected. It opened at **1 of 3**: `what replaces ms-102` reached the roadmap on the exam's code, and `az-500 retired` and `sc-500 certification` were zeros, the second a code the site had never written. It closed at 3 of 3, two alone. Before it came the fifty-second wave's, 2 queries for the comparison-table cells it corrected, added to *somebody with a cloud bill and a pager* before the edits. It opened at **2 of 2**, both alone, because the cells were wrong rather than missing, and it closed the same: the census measures whether a reader arrives, and this wave fixed what they found. Before it came the fiftieth wave's three, 7 queries for product names measured against the page before the renames: 3 added to *a service desk engineer*, 1 to *a Linux or platform engineer* and 3 to *somebody with a cloud bill and a pager*. They opened at **3 of 7**: `wdac`, `msonline retired` and `google cloud observability` already reached their topics on the old wording, `hcp terraform` was a zero, a name the site had never written, and three found other cards, `microsoft configuration manager` among sixteen because the topic still carried the 2019 name. They closed at 7 of 7 with no wording fix, three alone. Before them came the forty-ninth wave's, 2 queries for the licensing claims it rewrote, added to *a service desk engineer* and measured against the page before the rewrite. It opened at **0 of 2**, both finding other cards, and closed at 2 of 2 after two wording fixes, *includes* and *requirement*, the words the reader types. Before it came the forty-seventh wave's two: 1 query for the DSM's next edition, added to *a learner meeting a subject*, and 1 for how long cloud credentials last, added to *somebody with a cloud bill and a pager*, both measured against the page before the corrections were built. They opened at **0 of 2** and closed at 2 of 2, both alone, with no wording fix. Before them came the forty-sixth wave's, 2 queries for the endpoint and infra claims it corrected, added to *a service desk engineer* and measured against the page before the corrections were built. It opened at **0 of 2**, both zeros, and closed at 2 of 2, one alone, after one wording fix: the reader asks what is *included* in E3, and the card said E3 *includes*. Before it came the forty-fifth wave's, 3 queries for the m365 claims it re-checked, added to *a service desk engineer* before the corrections. It opened at **1 of 3**: `admin.cloud.microsoft` already reached the tenant topic, which named the address in passing, and two were zeros. It closed at 3 of 3, two alone, after three wording fixes: Microsoft's own terms, *quarantine retention period* and *expiration policy*, and *auto-renews*, because a four-letter word must match a whole word and *automatically* does not contain the word *auto*. Before it came the forty-fourth wave's two: 4 queries for the Microsoft claims it re-checked, added to *a service desk engineer*, and 1 for a price the memory shortage moved, added to *somebody looking for a job*, all before the corrections. They opened at **2 of 5**: `shared mailbox size limit` and `gmsa password length` already reached their topics on ordinary words, around claims that were vague or wrong, and three were zeros. They closed at 5 of 5, one alone, after one wording fix: the Pi line said *dearer*, and the reader asks what it *costs*. Before them came the forty-third wave's three: 3 queries for the second-highest-salary puzzle added to *somebody looking for a job*, 3 for which layer sent an HTTP error added to *somebody debugging their own code*, and 3 for what certifications cost to keep added to *somebody revising for a CompTIA exam*, all before the cards. They opened at **1 of 9**, four zeros and four that found other cards; `second highest salary` already reached the interview topic, whose table named the puzzle without doing it. They closed at 9 of 9, two alone and seven among two to nine, after three wording fixes that put the reader's words in the cards: each status code's name, *Gateway Timeout* among them, *CEUs* beside continuing education units, and *requirements*. Before them came the forty-second wave's two: 6 queries for the staff officers FM 6-0 describes added to *a learner meeting a subject*, and 4 for a CI pipeline's own dependencies added to *a Linux or platform engineer*, all before the cards. They opened at **0 of 10**, six zeros and four that found other cards, `what does the s-3 do` among them reaching forty on its letters, and closed at 10 of 10: five alone, and five among two to forty-one. Before them came the forty-first wave's, 3 queries for how a package repository is trusted, added to *a Linux or platform engineer* before the card. It opened at **0 of 3** and closed at 3 of 3, all alone. Before it came the fortieth wave's two: 2 queries for the CIS Controls' version and parts added to *somebody answerable to an auditor*, and 2 for Kerberos after CVE-2026-20833 added to *a SOC analyst or defender*, all before the fixes. They opened at **0 of 4**, all zeros, and closed at 4 of 4, all four alone; the two Kerberos terms closed only once they were in the row's visible text and not just its fact anchor, which search does not read. Before them came the thirty-ninth wave's, 3 queries for the EU Cyber Resilience Act, added to *somebody answerable to an auditor* before the card. It opened at **1 of 3**, and that one by coincidence: `cyber resilience act` reached the regulatory topic through *cyber*, *resilience* and *act* in three unrelated sentences, on a site that had never named the regulation. It closed at 3 of 3, the regulation's name alone. Before it came the thirty-eighth wave's, 4 queries for public TLS certificate lifetimes and the end of OCSP at Let's Encrypt, added to *a Linux or platform engineer* before the cards. It opened at **0 of 4**, all zeros, and closed at 4 of 4: two alone, and `47 day certificates` and `ocsp turned off` among five and six. Before it came the thirty-seventh wave's, 4 queries for NIST's post-quantum transition report and HQC, added to *somebody revising for a CompTIA exam* before the cards. It opened at **1 of 4**: `post-quantum migration deadline` reached the topic on ordinary words, and `nist ir 8547`, `hqc` and `is aes-128 quantum safe` were zeros, the first two words the site had never written. It closed at 4 of 4, three alone. Before it came the thirty-sixth wave's, 3 queries for ATT&CK version 19's fifteen tactics, added to *a SOC analyst or defender* before the cards. It opened at **1 of 3**: the old name, `defense evasion`, already reached the framework topic, and the two new names were zeros. It closed at 3 of 3, each among two. Before it came the thirty-fifth wave's, 6 queries for the rest of SecAI+'s summary terms, added to *somebody revising for a CompTIA exam*. It opened at **4 of 6**: four already reached a fitting topic, and two found other cards, `alert correlation` because the correlation topic never says *alert*, and `behavior analysis` because the UEBA topic says *analytics*. It closed at 6 of 6, those two alone, with one sourced sentence in each topic. Before it came the thirty-fourth wave's, 3 queries for NIST CSF 2.0, added to *somebody answerable to an auditor* before the fixes. It opened at **2 of 3**: the two about the functions were already answered, because the errors were inside cards the reader could find, and only `technology infrastructure resilience`, one of NIST's category names, was a zero. It closed at 3 of 3, that one alone. A census measures whether the reader reaches a card, not whether the card is right, and this wave was the second kind. Before it came the thirty-third wave's, 5 queries for OWASP Top 10:2025, added to *somebody revising for a CompTIA exam* before the cards. It opened at **0 of 5**, one zero, `mishandling of exceptional conditions`, and four that found other cards. It closed at 5 of 5, all five among three to six topics, after one wording fix: the first closing run found `security logging and alerting failures` in two topics but not the one it wanted, which wrote the category with an ampersand, as OWASP's introduction does, and now writes *and*, as OWASP's list does. Before it came the thirty-second wave's, 6 queries for NIST's AI RMF and its Generative AI Profile, added to *somebody revising for a CompTIA exam* before the cards. It opened at **0 of 6**, five zeros, every one a term NIST uses and the site never had, and `valid and reliable` reaching twelve cards on ordinary words. It closed at 6 of 6: three alone, two among two, and `valid and reliable` among thirteen, because a phrase found in one topic whose address holds neither word widens, and TCP's reliability comes first in page order. Before it came the thirty-first wave's two: 8 queries for OWASP's 2026 lists added to *somebody revising for a CompTIA exam*, and 4 for the EU AI Act's dates after the AI Omnibus added to *somebody answerable to an auditor*, both before the cards. They opened at **0 of 12**, ten zeros and two that found other cards by coincidence: `unbounded consumption` reached the Azure Functions card, whose cheapest plan is called Consumption and whose dearest runs unbounded, and `denial of wallet` the observability topic's card on attacker-controlled cardinality, which is one. They closed at 12 of 12, three alone and nine among two to four. Before them came the thirtieth wave's, 7 queries for CompTIA's SecAI+, added to *somebody revising for a CompTIA exam* before its path. It opened at **5 of 7**, because the site had the subjects and lacked two of the exam's words: CompTIA's name for its largest domain, `securing ai systems`, and the field's standard term, `adversarial machine learning`, each of which found other cards. It closed at 7 of 7 with a sentence in each topic using the term; one finds its topic alone and six among two to ten, `data poisoning attack` behind DNS cache poisoning in first place. Before it came the twenty-ninth wave's, 10 queries for the ACE guide's operations and storage items, answered by cards in existing GCP topics. It opened at **1 of 10**, four zeros, five that found other cards and one already reaching its topic on ordinary words, and closed at 10 of 10, five alone and five among two to eleven. Before it came the twenty-eighth wave's, 12 queries for Deployment Manager's retirement and two more of the ACE guide's gaps, added to *somebody with a cloud bill and a pager* before the topics. It opened at **0 of 12**, five zeros and seven that found other cards, and closed at 12 of 12, five alone and seven among two to ten. On the way it briefly answered an old recorded zero by accident: `terraform state locked` matched the Deployment Manager card's *new users blocked*, because search matches inside words and *blocked* holds *locked*; the census reported the note as stale, and the row now says *refused*. Before it came the twenty-seventh wave's, 12 queries for gaps Google's Associate Cloud Engineer guide shows, added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 12**, five zeros, `eventarc` and `workforce identity federation` among words the site had never written, and seven that found other cards, `cloud run functions` reaching 30 and none of them about the product, which the site still called by its old name; it closed at 12 of 12, four alone and eight among two to fifteen. Before it came the twenty-sixth wave's, 3 queries for task 4.4's NAT instance and per-zone gateways, a card added to the AWS VPC topic. It opened at **2 of 3**: two reached the VPC topic on ordinary words, a topic that priced NAT gateways and never named the NAT instance, and `regional nat gateway` found one other card, because AWS had added the regional kind since the topic was written. It closed at 3 of 3. Before it came the twenty-fifth wave's, 15 queries for the guide's last task-statement examples and five in-scope databases, most of them answered by cards added to existing topics. It opened at **3 of 15**, the first batch to open above zero: three reached their existing topic on ordinary words without it naming the thing asked for, nine were zeros and three found other cards. It closed at 15 of 15, twelve alone and three among two to five. The wave also answered an old recorded zero: `nat gateway is the biggest line on the bill` reaches the cost control topic, whose new Compute Optimizer card names NAT gateways among what it rightsizes, beside the card on finding which resource a bill line comes from; it is recorded as answered, with a note that the per-GB reason the line is large is in another topic the query does not reach. Before it came the twenty-fourth wave's, 17 queries for the SAA-C03 guide's remaining examples and in-scope gaps, added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 17**, eleven zeros, `rekognition`, `sagemaker` and `appflow` among words the site had never written, and six that found other cards, `aws config rules` reaching 31 and none of them about AWS Config, and closed at 17 of 17 after two wording fixes made before the first run, each giving a card AWS's own words: *AWS DMS* beside the service's full name, and *migrate* where the Classic Load Balancer card had said *migrating*, because search matches inside words and *migrate* is not inside *migrating*. Twelve find their topic alone and five among two to seven. Before it came the twenty-third wave's, 15 queries for seven services the SAA-C03 guide names as examples, added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 15**, twelve zeros, `valkey` and `quicksight` among words the site had never written, and three that found other cards, `aws backup vault lock` reaching six and none of them about AWS Backup, and closed at 15 of 15 with no prose fix: eight find their topic alone and seven among two to six. The three Cognito queries return five cards each because search matches inside words, and `cognito` is inside *incognito*, which the browser shortcut and web cards use for private windows. Before it came the twenty-second wave's, 14 queries for the AWS SAA-C03 outline's gaps added to *somebody with a cloud bill and a pager* before their topics. It opened at **0 of 14**, seven zeros, `eventbridge`, `kinesis` and `datasync` among words the site had never written, and seven that found other cards, and closed at 14 of 14 after one prose fix: `step functions express` reached 27 cards on ordinary words until the Express verdict named the service in full, and it finds its topic alone now. Eight find their topic alone and six among two to six. Before it came the twenty-first wave's, 5 queries for DAIR and NIST's 2025 revision added to *a SOC analyst or defender* before the topic. It opened at **0 of 5**, two zeros and three that found other cards, and closed at 5 of 5 once one query's want moved to the card that actually answered it: `nist 800-61 rev 3` had been aimed at the PICERL topic, and the DAIR topic's third card is about that revision. Before it came the twentieth wave's two: 4 queries for RASP and IAST added to *somebody revising for a CompTIA exam*, which opened at **0 of 4**, all zeros, and 11 for the CKA outline's gaps added to *a Linux or platform engineer*, which opened at **0 of 11**, seven zeros and four that found other cards. Both closed in full, 15 of 15, after two prose fixes that put the reader's form of a word in a card, `expired` beside the certificates and `throttling` beside the CPU limit; ten find their topic alone. The wave also pushed two old queries over the wide line, `i cannot install software` and `why do we use containers`, each to 61 by ordinary words in the new Kubernetes topics, and both now carry verdicts; the Docker card the second wants is still among its answers. Before them came the nineteenth wave's, 13 queries for MD-102's last three gaps, added to *a service desk engineer* before their topics. It opened at **0 of 13**, seven zeros and six that found other cards, `policy configuration agent` among them reaching 21 cards and none of them about Intune, and closed at 13 of 13 after two prose fixes: `vbs not running` is the name of Autopatch's own alert, which the Hotpatch card mentioned without naming, and `approval request expired` stopped at a governance card holding all three words until the approval card used Microsoft's status name, *Expired*. Six find their topic alone and seven among two to sixteen. Before it came the eighteenth wave's, 13 queries for four of MD-102's gaps, added to *a service desk engineer* before their topics. It opened at **0 of 13**, four zeros and nine that found other cards, `app control for business` among them reaching 34 cards and none of them about App Control, and closed at 13 of 13: eight find their topic alone and five find it among two to twenty. The old zero `the user says the file is gone` was answered by coincidence a second wave running, this time by the Microsoft 365 Apps topic's *the slow lane is gone*; the phrase was reworded, and the query's note now records that its words are common enough for this to recur. Before it came the seventeenth wave's, 13 queries for MS-102's last three Defender objectives, added to *a SOC analyst or defender* before their topics. It opened at **0 of 13**, eight zeros and five that found other cards, `alert policy email notifications` among them reaching fourteen cards and none of them about alert policies, and closed at 13 of 13: seven find their topic alone and six find it among two to fifteen. The wave also gave an old zero an answer it should not have had: `the user says the file is gone` reached the threat intelligence topic, which held *users*, *says*, *files* and *gone* in four unrelated sentences, and relaxation widened that one match to 33 cards. *A portal that is gone* became *a portal that no longer exists*, and the query is back to the zero its note records. Before it came the sixteenth wave's, 13 queries for MS-102's identity and Purview objectives, added to *a service desk engineer* before their topics. It opened at **0 of 13**, nine zeros and four that found other cards, and closed at 13 of 13 after one prose fix: `helpdesk admin for one office only` lacked only *office*, which is what the card's example of a region meant. The wave also took an old query's answer away for an hour. `bitlocker recovery key` had matched one card exactly and widened to the BitLocker topic; the administrative units card's *BitLocker recovery keys* made two exact matches, so search stopped widening, and the BitLocker topic, which said *recovery key* but never Microsoft's full name for it, dropped out. It says the full name in its table now. Before it came the fifteenth wave's, 13 queries for MS-102's Defender XDR objectives, added to *a SOC analyst or defender* before their topics. It opened at **0 of 13**, five zeros and eight that found other cards, `exposure score` among them reaching ten cards and none of them about Microsoft's product, and closed at 13 of 13: five find their topic alone and eight find it among two to eighteen. Before it came the twelfth wave's, 8 queries for the owner's packaging and error-code items, added to *a service desk engineer* before their topics. It opened at **0 of 8**, one zero and seven that found other cards, and closed at 8 of 8. The same topic gave an older question its target: `the software installed but does not appear`, recorded with none, now names the error-code topic, which says it in those words. Before it came the eleventh wave's, 8 queries for CISSP 1.6 and 7.15, added to *somebody revising for a CompTIA exam* before their topics. It opened at **0 of 8**, four zeros and four that found the wrong card, `cobit` among them reaching only the acronym dictionary, and closed at 8 of 8: five find their topic alone and three find it among two or three. Before it came the tenth wave's, 18 queries for six objectives four exam outlines had no topic for, added to *somebody revising for a CompTIA exam* before their topics. It opened at **0 of 18**, eleven zeros and seven that found the wrong card, `incident communication plan` among them reaching 23 topics and none of them a plan, and closed at 18 of 18: fourteen find their topic alone, and four find it among two to eight. Before it came the ninth wave's, 16 queries for the five A+ objectives the exam paths skipped, added to *somebody revising for a CompTIA exam* before their topics. It opened at **0 of 16**, ten zeros and six that found the wrong card, and closed at 16 of 16 with three `endpoint` topics and two in `hw`. Two closed in prose, each by the card saying what the reader asked in the reader's words: `windows 11 tpm requirement` once the card called them Windows 11's requirements, and `fat32 file size limit` once it named FAT32's file size limit. Before it came the sixth wave's, 10 queries for §4 rows 32 to 34, the quotes, added to *a learner meeting a subject* before their topics. It opened at **0 of 10**, all ten zeros, and closed at 10 of 10, with every line in the three topics read at its source first. Before it came the fifth wave's, 17 queries for *Content ideas* §4 rows 28 to 31 and 35, added before their cards to two readers that already ask about those subjects, *a learner meeting a subject* and *somebody looking for a job*. It opened at **0 of 17** and closed at 17 of 17: 14 zeros and 3 that found the wrong card, `active listening` among them through load balancers and nmap. One closed in prose, not a card: `depressed for weeks` needed the low-mood topic to use the reader's word. Before it came *a student on a theory course*, the second reader *Content ideas* §7.3 named: 15 queries for its fourth wave, seven rows, added before their cards. It opened at **0 of 15** and closed at 15 of 15: 8 zeros and 7 that found the wrong card, `segmentation fault` among them through network segmentation. Before it, the exam reader's third batch, 16 queries for the third wave, opened at **0 of 16** and closed at 16 of 16: 12 zeros and 4 that found the wrong card, `pivot table` among them through *pivot* and *table* in threat and grc cards. Its second, 23 queries for the second wave, opened at **0 of 23** and closed at 23 of 23: 16 zeros and 7 that found the wrong card, among them three that reached only the acronym dictionary and one an AI card that happens to contain *tone* and *probe*. Its first batch, *somebody revising for a CompTIA exam*, was added the same way for the first wave's five rows. It opened at **0 of 16** and closed at 16 of 16: 8 zeros and 8 that found the wrong card. Four of the zeros were words the site had never written, among them `scannow` and `pbq`, and `crc errors` reached a modular-arithmetic card. The wave also disturbed one old query: `the user has two accounts` sat on the wide threshold at 60 and went to 61, and it carried a verdict naming the gap underneath it until the eighth wave wrote that gap as its own topic, which the query now finds alone. The reader before it, *somebody looking up a character code or a handshape*, was added from a request for the ASCII character set with ASL added to it, before the card was written. It opened at **0 of 12** and closed at 12 of 12: five zeros, and seven that found cards but never the chart. `asl` was a zero the corpus counted fifteen times, every one inside another word: *asleep*, ASLR, Maslow, SASL. The reader before it, *a student with a data structures course*, was added from *csvistool* the same way. It opened at **0 of 16** and closed at 16 of 16, the first reader to open with nothing answered: eleven zeros, and five that find the wrong card. The one before that, *a student on a software engineering course*, was added from *Knowledge integration* the same way. It opened at 9 of 25 and closed at 25 of 25, and **nine of its first sixteen misses found cards, just not the right ones**: `logic gates` reaches pipeline gates and `multi core processor` the GDPR's data processor, the wrong-sense shape the last two queue sections found in chip subtitles and in *stack* and *queue*, counted here for the first time. Before that, *a student on a SQL Server and Java course* opened at 14 of 15 missing and closed at 15 of 15. The first two subject-shaped ones opened at a third missing; the ten symptom-shaped ones at **two thirds**, and that gap is the census's most repeated finding — batches seventeen and eighteen opened at 22 of 29 and 20 of 28 — the same two thirds twice more. Of the **21** zeros and **1** wrong-card, all are recorded verdicts. Two recorded zeros left that list by coincidence in the third wave, and their notes say so. `the user says the file is gone` matched the Windows tools topic with `user` found only inside the expansion of UDP, until the eighth wave stopped search matching inside expansions and it went back to zero, which is what a reader gets. `the usb ports on one side stopped working` matched a connector card's *wider on one side*, and relaxation added Motherboard Anatomy, which was half an answer until the eighth wave wrote the card it needed there. The 14 wide results are verdicts too, and all six of these numbers are checked against a live census by `query_probe.mjs --check-plan` — the row needs a browser, so the browser checks it. The staleness check reports a verdict that has stopped describing its row, and it has now caught two, both on a note of its own author's: the first time the note was right and the check was wrong — `\bzeros?\b` was matching *zero* inside **zero-touch** — and the second time the note was simply out of date, which is what it is for. The wrong-card one is kept on purpose: `the intern deleted the wrong thing` asks the site to contain a word it has no reason to contain, and writing one in is the keyword stuffing the census exists to refuse | `query_probe.mjs` |
| Learning paths | **143 paths, 3,107 steps, 1,666 of 1,726 topics, 0 hand-written topics off a path** | `check_paths.py` |
| Related links | **1,666 topics, 6,876 links, 0 one-way** — one mainland of **1,650 (99%)** and **one** island: `math`, 16 of 16, which is a decision rather than a backlog. It read *three reference-domain islands* until somebody measured how much of each island's domain was already connected — 29 of `shortcut`'s 36 and 3 of `quotes`' 6 — and `orphan_report.py` prints that figure now | `suggest_related.py --check` |
| Page budget | **24% raw** headroom — room for ~536 more topics, under the 16.0 MB ceiling the owner set on December 15, 2026, when the page reached 12.0 MB | `page_budget.py` |
| Throttled load | **~3.0 s** = 0.5 s shell + 1.0 s script.js + ~190 ms/MB — *this container only* | `measure_load.mjs` |
| Search &amp; heap at 3x the content | **86 ms · 93 MB** at 4,602 indexed topics — search is not the constraint, load is | `measure_load.mjs --synthetic` |
| Depth tail | **10th percentile 2,382 chars**, median 4,070 — the number a deepening wave has to move | `depth_report.py` |
| Dated claims | **254 volatile spans and 2,186 fact anchors: 2,440 dated claims**, and **3** console candidates — all three read and recorded as false positives in `context()`'s docstring. The denominator is still not countable and that is Phase 11 §3's whole finding; the numerator always was, and spent a year in prose because nobody noticed the difference. It rose by two in the V2 pass, against §6's counter-discipline that a rising count is not automatically progress — both are limits a card **designs around**, which is the one case §5 says a span is right for, and the same pass rewrote nothing because the other ten claims were never facts about the world. It rose by eighteen with the csvistool deep links, one anchor per line of links, which is the rise csvistool §1 asked for: a route is a key in someone else's repository, and one rename there breaks it silently. It rose by one with the ASCII chart's source link, and that anchor records that this container could not fetch the page rather than claiming a check. It rose by one more with GCM's random-nonce limit in the cipher-modes card, and that anchor says the NIST figure was confirmed in search results and the PDF was not fetched. One more for Cisco's default administrative distances, said the same way, and two for the Windows repair ladder: Microsoft's DISM-before-SFC order and the two failed starts that open WinRE. And one for CompTIA's rule that a virtual PBQ cannot be skipped and returned to, which this container could not fetch from comptia.org and says so. Two more for Cisco's syslog defaults in the severity card: the trap level that ships as informational, and the two messages one interface going down produces, both confirmed in search results with the pages not fetched. Three more in the cabling and discovery cards, said the same way: the standard's preference for T568A, Cisco's rule that fixing speed and duplex turns Auto-MDI-X off, and the CDP and LLDP timers. One more for the Excel versions that have XLOOKUP, one for the A+ objective numbers behind the malware removal steps, one for the two exercise studies the header image's numbers were checked against, two in `cs` for ECC memory's code and the Mars Pathfinder mutex, and five in `military` for the transition programs, the 9-line, the date-time group and METT-TC, said the same way. The date-time group's anchor says that no source was found for it, which is what an anchor is for. Two in `mind` date the health services' two-week line and the COBRA trial, and one in `philosophy` records which translation the Epicurus quotation is from. Four in `quotes` record the pages each line was read on, fetched this time and not only searched. One more in `military` records where Boyd's line from Orient to Act was read about, and that both primary PDFs refused the fetch, and one in `blueteam` dates the Pyramid of Pain to Bianco in 2013 from a secondary overview, his post unread. One in `infra` records that an Enforced link moves to the end of processing, from Microsoft's pages as quoted in search, and one in `m365` that a rule setting the spam level to −1 cannot pass malware or high-confidence phishing, said the same way. Two in `infra`'s two-accounts topic date how sync matches a user and how long a deleted one can be restored, and three in `endpoint` date the edition differences, subscription activation, and the MBR, GPT and Windows 11 limits. Three in `hw` date the file systems' limits and support, NTFS permissions on copy and move, and Backblaze's SMART figures, which are from its 2016 data. Ten more in the tenth wave's six topics, all from search results with the pages not fetched: two in `linux` for dracut's `mkinitrd` wrapper and libvirt's open network mode, three in `threat` for ATT&CK's injection and side-loading numbers and Sysmon's events, three in `sec` for the DES search, the padding oracles and the side-channel papers, and two in `ops` for the NIS2 and Form 8-K clocks. Eleven more in the twelfth wave's two `endpoint` topics. Eight are from Microsoft's own pages, fetched and read — the Windows Installer, Intune and Configuration Manager error references, msiexec's switches, the Win32 content prep tool and both tools' app settings — and one from Inno Setup's documentation. Two are from search results and say so: NSIS's case-sensitive switch, whose manual page refused the request, and Intune's default return codes, which Microsoft's page says exist without listing them. Twenty-one more anchors and four spans in the fifteenth wave's four Defender topics, every anchor from a Microsoft page fetched and read, with the date Microsoft last updated it. The spans mark the console paths, where the portal is and where a setting lives, because those are what Microsoft renames, and the console count asked for them: it went from three to six when the topics landed and back to three when the spans did. Thirteen more anchors and two spans in the sixteenth wave's four topics. Twelve anchors are from Microsoft pages fetched and read; the thirteenth records IdFix's retirement from its own repository, beside the 404 that Microsoft's page about it now returns. One older anchor changed too: *One User, Two Accounts* had cited the July 2026 hard-match hardening from search results, and now says the sync-errors page was read. Sixteen more anchors and three spans in the seventeenth wave's three topics, every anchor from a Microsoft page fetched and read, among them the cmdlet reference that documents `Set-ProtectionAlert`'s `NotifyUser` as reserved for Microsoft's own use. The console count went from three to six when the topics landed, all three new ones naming the Defender portal, and back to three when the spans did, the same as in the fifteenth wave. Seventeen more anchors and two spans in the eighteenth wave's four `endpoint` topics, every anchor from a Microsoft page fetched and read; two record changes a deployment guide may predate, the Semi-Annual Enterprise Channel unified into Monthly Enterprise from Version 2606 in July 2026, and Windows Backup for Organizations renamed *Windows settings backup and restore*. Ten more anchors and three spans in the nineteenth wave's three `endpoint` topics, one of them recording the retirement dates of three Security Copilot agents from the agents' own pages, which Microsoft's overview of Copilot in Intune still lists. The console count went to four when the Copilot topic named the Intune admin center, and back to three with a span. Seventeen more anchors in the twentieth wave's four topics: two in `sec` from NIST SP 800-53's own catalog, read as the OSCAL JSON NIST publishes, one recording that SecurityX names RASP and IAST, one from OWASP, and thirteen in `devops` from kubernetes.io, among them the etcd page's fix of 27 October 2026 to its restore steps and the November 2025 notice retiring Ingress NGINX. Seven more in the twenty-first wave: six in the DAIR topic, from SANS's announcement of 15 September 2026, its poster of 13 October, NIST's page for SP 800-61 Revision 3 and GIAC's GCIH page, and one beside the PICERL card's corrected account of where its six steps came from. Eighteen more in the twenty-second wave's three `cloud` topics, every one from an AWS page fetched and read, among them two closures the SAA-C03 guide predates: Snowball Edge and FSx File Gateway are no longer available to new customers, and the guide's in-scope list still names the Snow Family. Twenty-two more in the twenty-third wave's five `cloud` topics, every one from an AWS page fetched and read, among them the AWS Quick guide's own history recording QuickSight's rename on 9 October 2025. Twenty-three more in the twenty-fourth wave's five `cloud` topics, all from AWS pages fetched and read, among them Application Discovery Service's closure to new customers on 7 November 2025 and SageMaker's rename to SageMaker AI on 3 December 2024. Fourteen more in the twenty-fifth wave's eight cards in six existing `cloud` topics and one new one, all from AWS pages fetched and read, among them gp3's ceiling of 80,000 IOPS and the rule that hibernation cannot be turned on after launch. Five more in the twenty-sixth wave's NAT card, among them AWS's regional NAT gateway, which spreads across zones by itself, and the NAT AMI's end of maintenance on 31 December 2023. Thirteen more in the twenty-seventh wave's three Google Cloud topics, from Google's pages fetched and read, among them the blog post of 21 August 2024 that renamed Cloud Functions. Twelve more in the twenty-eighth wave, two of them Google's notice that Deployment Manager's support ended on 31 March 2026 and its description of Infrastructure Manager. Ten more in the twenty-ninth wave's five cards in existing GCP topics, among them the 30-day default log retention and the charge for keeping logs longer, applied since 1 April 2023. Two more in the thirtieth wave's `ai` topics: SecAI+'s domain weights from CompTIA's exam page, and the date of NIST's adversarial machine learning taxonomy, AI 100-2 E2025, from NIST's publication page, both fetched and read. Five more in the thirty-first wave's three `ai` topics, all from pages fetched and read: OWASP's 2026 list of LLM risks twice, where the governance topic names it and where the security topic's table explains it; its 2023/24 and 2025 editions, for what changed between them; its agentic list; and the Commission's AI Act page, last updated 19 October 2026, for the dates the AI Omnibus moved. Five more in the thirty-second wave's two `ai` topics, all from NIST's own pages fetched and read: the AI RMF's seven characteristics and its four functions from NIST's AI Resource Center, the framework page's dates twice, where the ethics topic and the governance topic give them, and the Generative AI Profile's twelve risks from its PDF. Six more in the thirty-third wave's three OWASP topics, all from OWASP's pages fetched and read: the 2025 list three times, once in each topic that teaches it; the introduction's account of what changed since 2021; four category pages' details; and the foundation's about page for its current name. Four more in the thirty-fourth wave's three `grc` topics, all from NIST's CSF documents fetched and read: version 2.0's six functions twice, its 22 categories, and version 1.1's categories, for the names a list carried over from 2018. Two more in the thirty-fifth wave's two `blueteam` topics, both CompTIA's SecAI+ page, for the exam's words for what those topics already taught. Two more in the thirty-sixth wave's two `threat` cards, both from MITRE's ATT&CK pages fetched and read, for version 19's split of Defense Evasion. Two more in the thirty-seventh wave's post-quantum topic, both NIST's: IR 8547 as published in October 2026, read as its PDF, and the March 2025 release that chose HQC. Two more in the thirty-eighth wave's PKI topic: the CA/Browser Forum's Baseline Requirements 2.3.1 for the lifetime schedule, read as its PDF, and Let's Encrypt's two posts on ending OCSP. One more in the thirty-ninth wave's regulatory landscape topic, from the Commission's two pages on the Cyber Resilience Act. Two more in the fortieth wave: CIS's pages for the Controls' version and parts, and Microsoft's KB5073381 with its Kerberos guidance for the end of RC4 as a domain controller's default. Three more in the forty-first wave's *Package Management*, from Debian's apt-key(8) and sources.list(5) and DNF's configuration reference. Five more in the forty-second wave: three in `military`, two from FM 6-0 read as its PDF and one recording the Joint Staff's J-7 from search results, because jcs.mil refused the fetch; and two in `devops`, from NVD's record of CVE-2025-30066 and GitHub's pages on pinning actions and on workflow lockfiles. Four more in the forty-third wave: two in `data`, PostgreSQL's documentation on how nulls sort and a record of the queries run on PostgreSQL 16 that fill the card's table; one in `web` from RFC 9110 and RFC 6585; and one in `eng` from six certification bodies' renewal pages, all fetched and read. The forty-fourth wave re-checked the twelve claims last checked in August, the oldest on the site, and found seven that had moved or were wrong. It re-dated eleven, removed one span, a used-hardware price no authority publishes, and added nine anchors, each saying what its claim was checked against: Microsoft's pages for gMSA passwords, shared mailboxes, message trace, holds and the What If tool; NIST's SP 800-57 PDF; the eCFR; Fortinet's product matrix; LangChain's and LlamaIndex's own pages; and Raspberry Pi's price posts. The forty-fifth wave re-checked the twenty-two `m365` claims from September, re-dated all of them and added nine anchors: the admin consoles' addresses, requested one by one, and Microsoft's pages for quarantine, SharePoint's limits, group expiry, Graph batching and guest access. The forty-sixth wave re-checked the seventeen `endpoint`, `infra` and `cloud` claims from September, re-dated them, replaced six anchors' secondhand sources with the owners' pages and added four. The forty-seventh wave re-checked September's last twenty-six claims, eighteen of them csvistool routes, confirmed against the live site's own bundle because its repository is outside this session's GitHub scope; it added three anchors, and no claim on the site is now older than October. The forty-eighth wave read the one October claim's page, a link an earlier container could not fetch, and every dated claim on the site has now been checked this month. The forty-ninth wave redid Phase 11's tier-gating pass against Microsoft's own pages and added three anchors, one per licensing claim it corrected or confirmed. The fiftieth wave added eight beside the product names it corrected, each from the owner's page: Google's for Deployment Manager's end, the SecOps rebrand and Google Cloud Observability, AWS's for Security Hub CSPM, HashiCorp's for HCP Terraform, and Microsoft's for Configuration Manager's name and release cadence, App Control for Business and the PowerShell modules' retirement. The fifty-second wave added two beside the comparison-table cells it corrected: Microsoft's retirement notice for Azure CDN (classic) and Google's page on cost anomaly detection. The fifty-fourth wave added one beside the certification roadmap, from Microsoft's credentials roundup and the certification pages for AZ-500, MS-102, SC-500 and AB-650. The fifty-sixth wave's Copilot settings topic added six anchors and two spans, every anchor from a Microsoft page fetched and read: the settings page, web search, the AI providers' terms, Cowork, Copilot Search and connectors, and the spans on the two menu paths a rename would move. The fifty-seventh wave's agents topic added four anchors and a span, from Agent 365's overview, the agent registry, Entra's governance of agent identities and Conditional Access for agents. The fifty-eighth wave added eight and a span: seven in its topic on running Copilot, from Microsoft's pages on usage-based billing, spending policies, monitoring spend, the usage report, Copilot controls, the AI disclaimer and release options, and one beside the licensing table's new E7 row. The fifty-ninth wave added five anchors and a span in two cards, from Microsoft's pages on SharePoint Advanced Management, Restricted Content Discovery, Restricted SharePoint Search's retirement, DLP for Copilot and DSPM for AI; the span is on the SharePoint admin center, which the console census counted as a fourth candidate until it was dated. The sixtieth wave added three anchors and two spans in AB-650's last three cards, from Microsoft's pages on Microsoft 365 Backup, Copilot in Teams meetings and network connectivity; one span went on the admin center the Backup card names, the census's fourth candidate a second time. The sixty-second wave added three in its topic on read-only domain controllers and domain controllers in Azure, from Microsoft's security groups reference, its RODC installation page and the Azure Architecture Center. The sixty-third wave added three in its Azure File Sync card, from Microsoft's pages on Azure Files, Azure File Sync and cloud tiering. The sixty-fourth wave added four in its Hyper-V card, from Microsoft's pages on PowerShell Direct, nested virtualization, checkpoints and Hyper-V Replica. The sixty-fifth wave added three in two storage cards, from Microsoft's pages on Storage Spaces Direct, Storage Replica and SMB over QUIC. The sixty-sixth wave added five in its server-hardening topic, from Microsoft's pages on Credential Guard, the Protected Users group, the Windows Server 2025 security baseline, Defender for Servers and exploit protection; the row's sentence for it was missed then and written in the sixty-seventh. The sixty-seventh wave added nine anchors and a span: two in a SmartScreen card, from Microsoft's SmartScreen overview and its settings page, and seven in its monitoring topic, from Microsoft's pages on logman, `logman create counter`, Windows Admin Center's server tools, System Insights and managing it, data collection rules and monitoring Azure VMs. The span is on Windows Admin Center, a name the console census matches. The sixty-eighth wave added three in its card on reaching Azure VMs, from Microsoft's pages on just-in-time VM access, Azure Bastion and Bastion's configuration settings. The sixty-ninth wave added four in its Hyper-V hardware card, from Microsoft's pages on enhanced session mode, Discrete Device Assignment and GPU partitioning, and the Azure Local host network page that its Windows Server docs link for Switch Embedded Teaming. The seventieth wave added three in three cards, from Microsoft's pages on SMB Direct, Storage Quality of Service and managing Windows Firewall from the command line. The seventy-first wave added one in its second-hop card, from the PowerShell team's page on the second hop. The seventy-second wave added five in its card on the Hyper-V VM's own settings, from Microsoft's pages on creating a virtual switch, Hyper-V's overview, `New-VHD`, integration services and `Set-VMMemory`. The seventy-third wave added two, one in each of its cards, from Microsoft's pages on delegating administration through OUs and on DNS policies. The seventy-fifth wave added three anchors and two spans in MD-102's device-operations cards, from Microsoft's pages on BitLocker with Intune, custom compliance and the troubleshooting dashboard; the spans date the two console paths the cards name. The seventy-sixth wave added two in its enrollment cards, from Microsoft's pages on enrollment time grouping and Samsung Knox Mobile Enrollment. The seventy-seventh wave added four anchors and a span in its specialty devices card, from Microsoft's pages on Teams Rooms' supported policies, Windows Holographic, Zebra's Mobility Extensions and Zebra LifeGuard Over-the-Air; the span dates the connector's console path. The eightieth wave added six anchors and a span in its Defender for Cloud topic, from Microsoft's pages on Defender for Cloud, its two CSPM plans, regulatory compliance, and Defender for Storage, Key Vault and AI threat protection; the span dates the move into the Defender portal, which a fact anchor had named first and the console census counted. The eighty-first wave added seven anchors and a span: six in its Microsoft Sentinel topic, from Microsoft's pages on Sentinel's roles, its content, syslog and CEF through the Azure Monitor agent, automation rules, and tables, tiers and retention, and one in *Azure Security*'s Sentinel card, where the tiers it named were out of date; the span dates the end of Sentinel in the Azure portal on 31 March 2027. The eighty-second wave added five anchors and three spans in its topic on securing AI workloads in Azure, from Microsoft's pages on the AI gateway in API Management, configuring a gateway for Foundry, Foundry's guardrails, Copilot Studio's external threat detection and the Data and AI security dashboard; the spans date how Foundry now reaches API Management, the guardrails still in preview with groundedness detection's retirement on 30 April 2027, and the Power Platform admin center path for Copilot Studio's threat detection. The eighty-third wave added six in two cards: four in *Azure Networking*, from Microsoft's pages on Virtual Network Manager, its security admin rules, the secured virtual hub and Virtual WAN's routing intent, and two in *ZTNA*, from its pages on Entra Private Access and Quick Access. The eighty-fourth wave added two anchors and a span: one in *Azure Compute &amp; Storage*'s trusted launch card, from Microsoft's trusted launch page, and one in *Azure Arc*'s Machine Configuration card, from its overview, where the span dates the Linux upgrade that page announces for November 2026. The eighty-fifth wave added five in two cards: three in *Azure Databases*' auditing card, from Microsoft's pages on SQL Database auditing, server- and database-level policies and Managed Instance auditing, and two in *Azure Compute &amp; Storage*'s access policies card, from its pages on stored access policies and shared access signatures. The eighty-sixth wave added one anchor and a span in *Microsoft Intune*'s device query card, from Microsoft's device query page, at its new address under Intune's advanced analytics; the span dates where the admin center puts it. The eighty-eighth wave added five in its Azure Backup and Site Recovery topic, from Microsoft's pages on Azure Backup, the Recovery Services vault and the Backup vault, Azure Backup's security and cyber recovery, and Site Recovery. The eighty-ninth wave added four in two cards: two in *Azure Compute &amp; Storage*'s blob data protection card, from Microsoft's data protection overview and its object replication page, and two in *File Services*' Azure Files card, from its pages on share snapshots and share soft delete. The ninetieth wave added four in three cards: one for the storage firewall's network rules and two for AzCopy and Storage Explorer in *Azure Compute &amp; Storage*, and one for Azure Files' identity-based access in *File Services*, all from Microsoft's own pages; Storage Explorer's anchor says its page still carries a 2019 date while describing 2026 releases. The ninety-first wave added four in *Azure Monitor, Log Analytics &amp; KQL*'s alerting card, from Microsoft's pages on alert types, action groups, alert processing rules and Connection monitor. The ninety-second wave added four in two cards: two in *Azure Networking*'s Azure DNS card, from Microsoft's DNS overview and its Private DNS page, and two in *Cloud Cost Control*, from its budgets tutorial and the Advisor introduction. The ninety-fourth wave added three in two `m365` cards: two in *Admin Roles &amp; Least Privilege*'s card on narrowing a role, from Microsoft's pages on PIM for Groups and protected actions, and one in *External Collaboration*'s card on its own tenants, from its page on cross-tenant synchronization. The ninety-fifth wave added three in two `sec` cards: two in *Multi-Factor Authentication*, from Microsoft's overview of certificate-based authentication and its page on registration campaigns, and one in *ZTNA*, from its page on publishing apps with Application Proxy. The ninety-sixth wave added three in two cards: one in `cloud`'s *Azure Hierarchy, RBAC Scopes &amp; Policy*, from Microsoft's page on custom security attributes, and two in `m365`'s *Entra ID Governance*, from its pages on terms of use and connected organizations. The console count went to four when that card's table named the admin center, and back to three when the cell was reworded, since where an administrator clicks was not the point. The ninety-seventh wave added two, one in `m365`'s *Secure Score &amp; the Tenant Baseline*, from Microsoft's page on the Identity Secure Score, and one in `cloud`'s *Entra ID — Sign-In &amp; Conditional Access Troubleshooting*, from its page on the provisioning logs. The ninety-ninth wave added four in `m365`'s *Defender XDR Incidents &amp; Advanced Hunting*: three from Microsoft's pages on automatic attack disruption, case management and Security Copilot in Defender, and one in the topic's automated investigation card, from two Defender for Endpoint pages that record a change the Defender XDR overview does not yet mention, automated investigation and response no longer running as a separate investigation experience from 1 September 2026. The hundredth wave added four in two `endpoint` cards in *Defender for Endpoint &amp; Intune*, from Microsoft's pages on response actions on a device, live response, device groups and automation levels; the response actions anchor records that its page still lists starting an automated investigation by hand. The hundred-and-first wave added two in `blueteam`'s *Windows Event Logs*, from Microsoft's page on Windows Event Forwarding and Sentinel's data connector reference. The hundred-and-second wave added four in two cards in `cloud`'s *Microsoft Sentinel*, from Microsoft's pages on threat detection, threat intelligence, custom tables and SOC optimization. The hundred-and-third wave added five: four in `blueteam`'s *Threat Hunting — Assume Breach, Go Looking*, from Microsoft's pages on the hunting graph, the Sentinel graph, Jupyter notebooks and Sentinel's MCP server, and one in `m365`'s *eDiscovery, Content Search &amp; the Audit Log*, from its page on Microsoft Graph activity logs. The hundred-and-fifth wave added five in two `m365` cards, from Microsoft's pages on trainable classifiers, Data explorer with the classifiers overview and content explorer, publishing sensitivity labels, the Information Protection client and its scanner. The hundred-and-sixth wave added five in two `m365` cards, from Microsoft's pages on Purview Message Encryption, Advanced Message Encryption, the DLP policy reference, Adaptive Protection and Endpoint DLP's just-in-time protection. The hundred-and-seventh wave added five in three cards: one in `m365`'s *Retention Policies vs Retention Labels*, from Microsoft's page on adaptive scopes; two in `sec`'s *The Insider Threat Program*, from its pages on Insider Risk Management and its policy templates; and two in `m365`'s *eDiscovery, Content Search &amp; the Audit Log*, from its pages on Purview's auditing solutions and audit log retention policies. The hundred-and-ninth wave added eight in two cards in `cloud`'s *Azure Networking*: three in its addressing card, from Microsoft's pages on public IP address prefixes, custom IP prefixes and subnet delegation, and five in its routing card, from its pages on virtual network traffic routing, forced tunneling and its Default Site, and Azure Route Server's overview and FAQ. The hundred-and-tenth wave added ten anchors and a span in four `cloud` cards: three in *Azure Troubleshooting Playbook*'s Network Watcher card, from Microsoft's pages on Network Watcher, IP flow verify and next hop; three in *Azure Monitor, Log Analytics &amp; KQL*'s flow logs card, from its pages on virtual network flow logs, Network Watcher and network insights, with the span dating NSG flow logs' retirement on 30 September 2027; two in *Azure Security*'s DDoS card, from the DDoS Protection overview and its tier comparison; and two in *Microsoft Defender for Cloud*'s card on the cloud security graph, from its pages on cloud security explorer and attack paths. The hundred-and-eleventh wave added ten anchors and a span in its new *Azure VPN Gateway* topic, from Microsoft's pages on VPN Gateway's configuration settings and its SKUs, custom IPsec/IKE policies, highly available connections, point-to-site VPN, the Always On device tunnel, Azure Network Adapter and Azure Extended Network; the span dates the Extended Network extension's absence from Windows Admin Center 2410 and the manually registered VPN clients' end on 31 March 2028. The hundred-and-twelfth wave added fourteen in its new *Azure ExpressRoute* topic, from Microsoft's pages on ExpressRoute, its connectivity models, circuits and peering, the FAQ, route filters for Microsoft peering, ExpressRoute gateways, disaster recovery with private peering, BFD, FastPath, Global Reach, ExpressRoute Direct and encryption. The hundred-and-thirteenth wave added six anchors and a span in its new *Azure Virtual WAN* topic, from Microsoft's pages on Virtual WAN, virtual hub settings, Virtual WAN gateway settings, virtual hub routing and NVAs in a Virtual WAN hub; the span dates the end of new VMware SD-WAN deployments in a hub, from the end of June 2026. The hundred-and-fourteenth wave added eight anchors and a span in its new *Azure Load Balancer* topic, from Microsoft's pages on Load Balancer's SKUs, the Basic upgrade, inbound NAT rules, HA ports, SNAT, outbound rules, Gateway Load Balancer and the global load balancer; the span dates inbound NAT pools' end, closed to new pools from 15 November 2026 and retired on 30 September 2027. The hundred-and-fifteenth wave added fifteen anchors and a span in its new *Azure Application Gateway &amp; Front Door* topic, from Microsoft's pages on Application Gateway, its v1 retirement, components, backend settings, health probes, TLS, rewrites and scaling, and on Front Door's tier comparison, classic retirement, route matching, caching, rule sets, Private Link origins and TLS; the span dates Front Door (classic)'s retirement on 31 March 2027 and Azure CDN Standard from Microsoft (classic)'s on 30 September 2027. The hundred-and-sixteenth wave added seven anchors and no span in its new *Azure Private Link &amp; Service Endpoints* topic, from Microsoft's pages on private endpoints, their DNS zone values and DNS integration, private endpoint network policies, Private Link service, service endpoints and service endpoint policies; nothing in it is dated ahead. The hundred-and-seventeenth wave added twenty-five anchors and no span in its two new topics, *Azure Firewall* and *Azure Web Application Firewall*, from Microsoft's pages on Azure Firewall's SKUs and features, rule processing, threat intelligence and Premium, Firewall Manager's policies and architectures, the secured virtual hub, the management NIC, forced tunneling, SNAT ranges and the DNS proxy, and on the WAF's policies, custom rules, rate limiting, modes, rule sets and exclusions on Application Gateway and Front Door; nothing in them is dated ahead. The hundred-and-nineteenth wave added twelve anchors and no span in three cards, one in *Well-Architected &amp; the Architecture Framework* and two in *Landing Zones &amp; Multi-Account Structure*, from Microsoft's pages on the Azure Well-Architected Framework and its pillars, the Cloud Adoption Framework, Azure landing zones, their design areas and implementation options, management groups, subscriptions and tagging. The hundred-and-twentieth wave added ten anchors and no span in four cards, two in *Azure Databases*, one in *Azure Security* and one in *Azure PaaS Compute*, from Microsoft's pages on Azure SQL's vCore tiers, serverless compute, elastic pools, business continuity, active geo-replication and failover groups, on choosing a key management solution and Managed HSM, and on Container Instances and Batch. The hundred-and-twenty-first wave added nine anchors and two spans in its new *Azure Application Architecture* topic, from Microsoft's pages comparing Event Grid, Event Hubs and Service Bus, on Event Grid and Event Hubs themselves, storage queues against Service Bus queues, API Management and its tiers, Azure Managed Redis, Azure Cache for Redis's retirement and App Configuration; the spans date the two steps of that retirement, the Enterprise tiers on 31 March 2027 and Basic, Standard and Premium on 30 September 2028. The hundred-and-twenty-second wave added seven anchors in its new *Azure Data Integration &amp; Analytics* topic, from Microsoft's pages on Data Factory, Synapse Analytics, Microsoft Fabric, OneLake, Data Lake Storage, Azure Databricks and Stream Analytics. The hundred-and-twenty-third wave added six anchors and one span in its new *Azure Migration* topic, from Microsoft's pages on the Cloud Adoption Framework's migration strategies, Azure Catalyst, the Database Migration Service, migrating to SQL Managed Instance, Data Box and migrating unstructured data; the span dates the 80 TB Data Box's retirement, region by region. The hundred-and-twenty-fifth wave added eight anchors and one span in its new *FSLogix* topic in `endpoint`, from Microsoft's pages on FSLogix itself, its container types, Cloud Cache, its storage options in Azure Virtual Desktop, its prerequisites and application masking; the span dates the April 2026 Windows Server update that moves Kerberos's default from RC4 to AES-SHA1. The hundred-and-twenty-sixth wave added seven anchors in its new *Azure Virtual Desktop Host Pools* topic in `endpoint`, from Microsoft's pages on Azure Virtual Desktop's terminology, host pool load balancing, Start VM on Connect, autoscale scaling plans and licensing. The hundred-and-twenty-seventh wave added six anchors and one span in its new *Azure Virtual Desktop Networking* topic in `endpoint`, from Microsoft's pages on DS Shortpath, DS Multipath, QoS and Private Link for Azure Virtual Desktop; the span dates the RDP labels Microsoft leaves in the Intune admin center and the Azure portal while the streaming stack's new name, Direct Stream, takes over. The hundred-and-twenty-eighth wave added three anchors and one span in its new *Azure Virtual Desktop Apps* topic in `endpoint`, from Microsoft's pages on Azure Virtual Desktop's terminology, publishing applications with RemoteApp, and App Attach; the span dates which tools can publish RemoteApp applications, the Azure portal and Azure PowerShell but not the Azure CLI. The hundred-and-twenty-ninth wave added five anchors and one span in its new *Azure Virtual Desktop Clients* topic in `endpoint`, from Microsoft's pages on Windows App, redirection over Direct Stream, the DS properties, multimedia redirection and Teams on Azure Virtual Desktop; the span dates the classic Teams app's end of availability in VDI on 1 April 2027. The hundred-and-thirtieth wave added three anchors in its new *Azure Virtual Desktop Images* topic in `endpoint`, from Microsoft's pages on Azure VM Image Builder, Azure Virtual Desktop's custom image templates and Azure Compute Gallery. The hundred-and-thirty-second wave added nine anchors and four spans in its new *Microsoft's Security Frameworks* topic in `sec`, from Microsoft's pages on the Security Adoption Framework, how existing guidance fits into it, its disciplines and business scenarios, the Zero Trust adoption framework, the MCRA and the cloud security benchmark's two versions; the spans date SC-100's guide still naming the Zero Trust adoption framework, the Rapid Modernization Plan's address now opening the framework's technologies page, the MCRA's June 2026 version, and MCSB v2's preview with its baselines still to come. The hundred-and-thirty-third wave added six anchors in its new *Privileged Access Strategy* topic in `sec`, from Microsoft's pages on the enterprise access model, the privileged access strategy and its security levels, privileged access devices, intermediaries, and emergency access accounts. The hundred-and-thirty-fourth wave added six anchors and one span in its new *Microsoft Security Exposure Management* topic in `sec`, from Microsoft's pages on Exposure Management, critical assets, attack paths, exposure insights, initiatives and Defender EASM; the span dates where the service runs, its public-cloud-only availability and the two halves of its overview. The hundred-and-thirty-fifth wave added three anchors and one span in its new *Microsoft Defender for IoT* topic in `sec`, from Microsoft's overview and architecture pages, and one anchor in a new card in `threat`'s *MITRE ATT&amp;CK Framework*, from MITRE's three matrix pages, two ICS tactic pages and the October 2026 (v20) updates page; the span dates which portals document the service and where its traffic is routed. The hundred-and-thirty-sixth wave added six anchors and one span in its new *Microsoft Entra Internet Access* topic in `sec`, from Microsoft's pages on Global Secure Access, its traffic forwarding profiles, Internet Access for all apps, the Microsoft traffic profile and Universal Tenant Restrictions; the span dates the admin center that manages it and the size of the network it runs on. The hundred-and-thirty-seventh wave added four anchors and one span in three cards: Verified ID in `m365`'s *External Collaboration*, cloud infrastructure entitlement management in *Microsoft Defender for Cloud*, and double encryption in *Azure Security*, from Microsoft's pages on Verified ID, CIEM in Defender for Cloud, double encryption and Azure Storage's infrastructure encryption; the span dates Entra Permissions Management's deprecation. The hundred-and-thirty-ninth wave added six anchors in its new *Securing Azure SQL* topic in `cloud`, from Microsoft's pages on Entra authentication for Azure SQL, TDE, Always Encrypted and its secure enclaves, dynamic data masking and ledger. The hundred-and-fortieth wave added six anchors in its new *SQL Server Query Performance* topic in `data`, from Microsoft's pages on execution plans, Query Store, dynamic management views, blocking, automatic tuning and intelligent query processing. The hundred-and-forty-first wave added nine anchors and five spans in its two new topics in `data`, *SQL Server Monitoring* and *SQL Server Maintenance*, from Microsoft's pages on Extended Events, Intelligent Insights, database watcher, index maintenance, statistics, DBCC CHECKDB, Resource Governor, data compression and partitioned tables; the spans date Intelligent Insights' preview, database watcher's retirement and what SQL Server 2025 adds to Resource Governor. The hundred-and-forty-second wave added nine anchors and two spans in its new *SQL Server Agent &amp; Elastic Jobs* topic in `data`, from Microsoft's pages on SQL Server Agent, creating a job, job history, alerts, operators, proxies, Database Mail, Agent in Managed Instance and elastic jobs; the spans date what Managed Instance's Agent leaves out and the elastic job agent's tiers. The hundred-and-forty-third wave added ten anchors and a span in its new *SQL Server HA/DR on Azure* topic in `cloud`, from Microsoft's pages on availability groups and their commit modes, availability groups and failover cluster instances on Azure virtual machines, business continuity there, log shipping, the Managed Instance link, Managed Instance failover groups, long-term retention and backup to URL; the span dates which SQL Server versions the link serves in which direction. The hundred-and-forty-fourth wave added four anchors and two spans in three cards in `cloud`, from Microsoft's pages on SQL Server enabled by Azure Arc, SQL database in Fabric, BACPAC export and data-tier applications; the spans date Arc's licensing and Extended Security Updates and Database Hub's preview. The hundred-and-forty-sixth wave added ten anchors and two spans in its new *Teams Meetings &amp; Events* topic in `m365`, from Microsoft's pages on meetings and events, planning events, who can schedule and attend them, Microsoft eCDN, Teams Premium, meeting templates, appointments and Audio Conferencing; the spans date the events' capacities and what Teams Premium kept after April 2026, with the Virtual Appointments app's end. The hundred-and-forty-seventh wave added eleven anchors and two spans in its new *Teams Voice Applications* topic in `m365`, from Microsoft's pages on resource accounts, voice applications' licensing, nesting, the overview of voice applications, auto attendant and call queue setup, holidays, call priorities, Teams Phone Agent's agents and queues and the supported configurations; the spans date Teams Phone Agent's availability and the time zone change three Canadian provinces forced on auto attendants. The hundred-and-forty-eighth wave added twelve anchors and two spans in its new *Teams Emergency Calling* topic in `m365`, from Microsoft's pages on managing emergency calling, dynamic emergency calling, emergency calling policies, emergency call routing policies, emergency locations and remote workers' addresses; the spans date the Teams web client's lack of dynamic emergency calling and the plus sign Teams clients no longer put before a Direct Routing emergency dial string. The hundred-and-forty-ninth wave added eight anchors and three spans in its new *Teams Direct Routing* topic in `m365`, from Microsoft's pages on planning Direct Routing, connecting the SBC, call routing, number translation, Location-Based Routing, media bypass, Local Media Optimization and the Survivable Branch Appliance; the spans date the SIP interface's TLS requirement, the Transport Relay port range Microsoft plans to replace, and the appliance's PowerShell-only setup. The hundred-and-fiftieth wave added eleven anchors and two spans in its new *Teams Phone Calling Features* topic in `m365`, from Microsoft's pages on dial plans, calling policies, call park, caller ID, Cloud Voicemail and its policies, group call pickup, delegation, Shared Calling and Teams Phone Mobile; the spans date voicemail triage with AI and where Shared Calling is unavailable, and they bring the count to a thousand. The hundred-and-fifty-first wave added eight anchors and one span in its new *Teams Rooms &amp; Devices* topic in `m365`, from Microsoft's pages on Teams Rooms licenses, room resource accounts, Conditional Access for rooms, Pro Management and its inventory, third-party meetings and SIP Gateway; the span dates SIP Gateway's absence from DoD. The hundred-and-fifty-second wave added three anchors and one span in a new card in *Teams Call Quality*, from Microsoft's pages on Network Planner, preparing the network for Teams and the Microsoft 365 network connectivity test; the span dates the test's address. The hundred-and-fifty-fourth wave added seven anchors and two spans in its new *Microsoft Foundry* topic in `cloud`, from Microsoft's pages on what Foundry is, its architecture, deployment types, quota, role-based access, Entra ID authentication and network isolation; the spans date instant access to models and the Foundry roles' rename. The hundred-and-fifty-fifth wave added ten anchors and one span in its new *Foundry Agent Service* topic in `cloud`, from Microsoft's pages on agents in Foundry, hosted agents, the runtime components, function calling, Toolbox, the MCP tool, memory, workflows and agent identity; the span dates the retirement of Foundry's workflows. The hundred-and-fifty-sixth wave added seventeen anchors and four spans in its new *Foundry IQ (Azure AI Search)* topic in `cloud`, from sixteen of Microsoft's pages on the service; the spans date the documentation's new title, the remote knowledge sources in preview, which source permissions are generally available and which in preview, and the Serverless tier's terms. The hundred-and-fifty-seventh wave added eleven anchors and four spans in its new *Content Understanding &amp; Document Intelligence* topic in `cloud`, from eight of Microsoft's pages on the two services; the spans date the containers as the only on-premises option, the API versions, which analyzers return confidence scores, and Document Intelligence's version retirements. The hundred-and-fifty-eighth wave added ten anchors and four spans in its new *Foundry Evaluations, Tracing &amp; Red Teaming* topic in `cloud`, from ten of Microsoft's pages on evaluation, evaluators, tracing, the monitoring dashboard, red teaming, guardrails and Azure AI Content Safety; the spans date which evaluators are in preview, where tracing is generally available, the regions for cloud red teaming, and Content Safety's retirements. The hundred-and-fifty-ninth wave added twelve anchors and three spans in its new *Azure Speech &amp; Translator* topic in `cloud`, from twelve of Microsoft's pages on Speech and Translator; the spans date batch transcription's best-effort timings with the newer transcription models, the models Voice Live offers, and the newest text translation API. The hundred-and-sixtieth wave added four anchors and two spans in its new *Image &amp; Video Generation in Foundry* topic in `cloud`, from three of Microsoft's pages, on the image models, Sora 2 and Content Credentials; the spans date which image models are generally available and which take an application, and Sora 2's preview limits. The hundred-and-sixty-second wave added ten anchors and two spans in its new *Fabric Workspaces &amp; Capacities* topic in `cloud`, from ten of Microsoft's pages on licenses and capacity, throttling, workspace roles, sharing, the permission model, OneLake security, domains, endorsement, Spark workspace settings and shortcuts; the spans date the retirement of the Power BI Premium P SKUs, and the throttling stages, which Microsoft reserves the right to change. The hundred-and-sixty-third wave added ten anchors and four spans in its new *Fabric Lifecycle Management* topic in `cloud`, from nine of Microsoft's pages on Git integration, the CI/CD workflow options, deployment pipelines and their rules, and warehouse and SQL database source control; the spans date the Git integration restriction of 28 February 2027 with the item types still in preview, the deployment plan's preview, deployment pipelines' end of support for semantic models without enhanced metadata, and warehouse source control's preview. The hundred-and-sixty-fourth wave added eight anchors and two spans in its new *Data Factory in Fabric* topic in `cloud`, from eight of Microsoft's pages on the choice among Fabric's data movement tools, activities, parameters, expressions, schedules and triggers, the copy job, Dataflow Gen2 and mirroring; the spans date interval-based schedules' preview, and Dataflow Gen2's move to Git support for every new item with mirroring for Google BigQuery reaching general availability. The hundred-and-sixty-fifth wave added ten anchors and three spans in its new *Fabric Lakehouses &amp; Spark* topic in `cloud`, from ten of Microsoft's pages on the lakehouse, its SQL analytics endpoint, notebooks, high concurrency mode, Spark runtimes, table maintenance, V-Order, streaming, the native execution engine and autotune; the spans date which Spark runtime is generally available and which has its end of support announced, the Lakehouse Maintenance pipeline activity's preview, and autotune's preview. The hundred-and-sixty-sixth wave added ten anchors and two spans in its new *Fabric Data Warehouse* topic in `cloud`, from ten of Microsoft's pages on choosing a warehouse, loading it, its security, column- and row-level security, dynamic data masking, statistics, query insights, time travel and clones; the spans date the bulk copy API's preview and the preview label on time travel. The hundred-and-sixty-seventh wave added ten anchors and two spans in its new *Real-Time Intelligence* topic in `cloud`, from ten of Microsoft's pages on eventstreams, the Real-Time hub, eventhouses, data policies, update policies, materialized views, the SQL operator's windows, KQL's bin() and window functions, and Activator; the spans date the eventstream features in preview, and Activator's business event action | `check_volatility.py` |
| Gates | **48**, and the same 48 in `make all` and in CI | `check_gates.py` |
| Gate results | check · smoke **169** · search **59** · resilience **64** · axe 33/33 · mobile 16/16 · visual 2/2 · backup 3/3. The error-code lookup added one check to each of smoke, mobile and axe's two themes, the expand switch one to smoke, and the owner's 0x80070001 one more to smoke, and the codes the topics name one more. Visual is 0/2 in the container that ran the last session, and that is not a regression: its Playwright is 1.63.0, whose Chromium 153 draws the chip labels about 10% wider than the 1.56.0 CI pins (Chromium 141), and CI matched the same baselines 2/2 on 2026-10-11. `visual_test.mjs` names both versions now, and refuses `--update` under any Playwright but the pinned one | `make all` |
| Cards ending on a table with no verdict | **10**, all deliberate lookup tables in `military` — two of the original twelve turned out to have a judgement their table was carrying silently | `lint_content.py` |
| Session records | **57** here, **559** in `plan-archive.md` | `check_plan_numbers.py` |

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

**Review is a pass twice a year, not a session's opening move.** Since December 28, 2026,
at the owner's request, re-reading claims at their owners' pages runs as one pass every six
months, and the next is due in June 2027. A session between passes reads the queue in the
newest record and adds content; `check_volatility.py` is for the pass. Phase 11 §6 has the
rule, and what happens to a claim found stale in between.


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

**Since December 28, 2026, this queue runs twice a year, at the owner's request.** The waves
above, with the rename census and `check_volatility.py --expiry`, are one review pass every
six months. The next is due in June 2027, six months after December's, when every dated
claim on the site but IdFix's carried a December check. Between passes a wave adds content.
A dated claim on a card that a content wave edits is read with that card, because the card
is open anyway, and a claim the owner reports wrong is fixed when it is reported. Anything
else waits for the pass, and a sentence whose date falls between passes, an exam's beta
ending or a version retiring, stays as written until then. That is the cost of the cadence
the owner chose, and it is why the pass starts with `check_volatility.py --expiry`.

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
| **The plan outgrows its own readability** — 11,600 lines, and the useful part is the last few hundred | `check_plan_numbers.py` reports the live file past **8,000 lines** | ✅ **Closed, reopened, and closed again.** Option 3 shipped, then option 1 at 22,745 lines by somebody noticing. The condition then fired on its own at **8,020**, and option 1 ran again — 45 records moved, 8,020 → 4,227, lines conserved. It fired a third time at **8,009**, and the same move took the file to 4,092. It fired a fourth time at **8,044**, in the seventy-ninth wave, and moving the oldest 45 records took it to 5,486. It fired a fifth time at **8,014**, in the hundred-and-thirty-first wave, and the same move took it to 6,869. It fired a sixth time at **8,036**, in the hundred-and-fifty-third wave, and the same move took it to 6,978. It fired a seventh time at **8,054**, in the hundred-and-seventy-second wave, and the same move took it to 6,890. It fired an eighth time at **8,065**, in the hundred-and-eighty-third wave, the first firing with fewer than 45 records to move, and moving the oldest 12, all but the four newest, took it to 7,592. It was due a ninth time with the hundred-and-eighty-seventh wave's record, at about 8,040, with seven records left to move, and the move the eighth firing named was made first: the *What shipped* sections §9 to §184, whose session records were already archived, moved whole to the end of `plan-archive.md`, taking the file from 7,917 lines to 3,221. It was due a tenth time with the two-hundred-and-twenty-sixth wave's record, at about 8,010, and both moves ran in one commit: the oldest 35 session records, the hundred-and-eightieth wave's to the two-hundred-and-fourteenth, went to the end of the archive's records, and their *What shipped* sections, §185 to §219, to the end of its *Content ideas, continued*, taking the file from 7,919 lines to 3,506. **The reopen condition is the only part of this register that has ever been tested, and it worked** |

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
| New exam paths, and waves planned from an exam's outline | **Decided against by the owner, December 28, 2026** | The site is a wealth of knowledge, not a guide to one certification at a time. A gap is a subject the site does not explain, found by subject. The paths already built stay as reading orders over topics that exist, and an exam's code, price or date is written only where it helps somebody understand the subject |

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

**§9 to §219 are in `plan-archive.md`**, at its end, under *Content ideas, continued*: the *What shipped* sections
from the first wave to the two-hundred-and-fourteenth, moved whole and in their order once their session records
were there, §9 to §184 in the hundred-and-eighty-seventh wave and §185 to §219 in the two-hundred-and-twenty-sixth.
Their numbers are kept, so a reference to any of them still names its section. From §220 on they are here, beside
their session records.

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

## 229. What shipped — the two-hundred-and-twenty-fourth wave, the 46 titles found, the anchors with no date or no footer, and the migration strategies Microsoft rewrote

Recorded below as *Session — the two-hundred-and-twenty-fourth wave, 65 pages read and one card corrected*. One topic
was corrected in place, *Azure Migration — Cloud Adoption Framework Strategies, Azure Catalyst, Database Migration &amp;
Data Box*, and none was added. §228's queue named the work: the 46 titles §227's search found no page for, the 10 quoted
with no date and the 3 pages with no footer.

**How the 46 were found.** Learn's search missed most of them again, so each page was fetched at the address its title
points to. 44 answered there, and two more were found by searching their own words: *Planning - Nested Call Flows* sits
at an address about nesting, and the page on error codes 5.7.700 to 5.7.750 is now headed for the four codes it covers.
25 of the 46 are headed as their anchors quote them. The other 21 are not: most had been quoted by their title bar, and
three addresses now redirect to pages headed otherwise. *Select your cloud migration strategies* goes to *Migration
strategies*, *Get started with group managed service accounts* to *Manage group Managed Service Accounts*, and *Connect
Microsoft 365 to Microsoft Defender for Cloud Apps* to a section of *How Defender for Cloud Apps helps protect your
Microsoft 365 environment*. Seven more pages cited beside them on the same anchors were read too, and so was *Configure
Microsoft Entra Connect for an existing tenant*, the install page one anchor called still unfetched.

**How they were read.** As §228's wave read its 180: every clause of the 56 anchors that cite these pages was scored
against the December copies of all the pages its anchor cites, and the numbers and capitalized names were looked for on
them. 40 of the 247 clauses fell below the line, and each was read beside its page. Six anchors had a name or number
missing: two were the migration and App Control anchors below, and the rest an abbreviation the page spells out, a
capitalized phrase the screen misread, or the support article's. The five pages published in November or December after
the dates their anchors give, or quoted with no date, were read beside their cards' text, and so was *Planning - Nested
Call Flows*. All hold but one card.

**The migration strategies.** *Migration strategies*, published on December 1, no longer lists eight strategies, the Rs
of cloud migration. It settles each workload in two steps. Rationalization decides whether it moves at all: retire,
retain, replace or migrate. Strategy selection then picks one of five migration strategies for the rest: rehost,
replatform, refactor, rearchitect or rebuild. A retained workload gets a review date. The DHCP server that the card said
must be rebuilt is gone; domain controllers are still the page's example of a rebuild, deployed new in Azure rather than
migrated. The warnings changed too. Rehosting carries a workload's performance and reliability problems along, with
nothing now said of architectural ones, and where the card said to rehost only a workload that would not need
modernizing for two years, the page says a modernization planned within the next year or two is often best funded as
part of the migration. It adds that many organizations set one default strategy and ask owners to justify exceptions.
The card's title, text, table and anchor now say so, and the table lists the three dispositions first.

**One anchor that cited the wrong page.** The App Control card's anchor quoted *Application Control for Windows*, the
landing page of App Control's documentation, which has no footer and none of the anchor's claims. Every claim, and the
date the anchor gave, November 17, are on *App Control for Business*, the overview beneath it, and the anchor now cites
that page. The other two pages with no footer, the *Azure Well-Architected Framework* hub and the *Set-VMMemory* cmdlet
reference, keep the `ms.date` their anchors give, which the pages still carry; *New-VHD*, one of the 46, is a cmdlet
reference without a footer as well.

**The anchors with no date.** Nine of the ten titles quoted with no date were left; §228's wave dated the tenth, *What
is Microsoft Entra ID Protection?*, when it rewrote the Conditional Access anchor. The nine sit in eight anchors, and
each now gives its pages' headings and footers. Two anchors in older forms were rewritten whole. The sync matching
anchor had quoted the errors page from search results; the install page confirms the repair the card gives, setting
mS-DS-ConsistencyGuid to the cloud user's ImmutableId, and the errors page, now headed *Understanding errors during
Microsoft Entra synchronization*, confirms the match order and the July 2026 hardening. The sync errors anchor gave only
the month it was read. The RC4 anchor cites a support article beside its Learn page; KB5073381 was fetched and read as
well, and its dates hold.

**What changed in the anchors.** 56 anchors cite the 46, the nine and the three, with the pages beside them: 65 Learn
pages and the support article. Each now gives its pages' headings and footers, and 55 are checked in December. 26 quoted
a title that is gone: 25 now give the heading of the page they quoted, and one the page its claims come from. One keeps
November: the Configuration Manager anchor, whose October 2022 date for the Intune family comes from search results,
which name no page to check. Sixteen of the pages had been published again since the date their anchors gave, three of
them in November or December: *Data collection rules (DCRs) in Azure Monitor* on November 17, *Migration strategies* on
December 1 and *Overview of Microsoft Agent 365* on December 9. Of the pages quoted with no date, the CDN retirement FAQ
and *App Control for Business* were published on November 17; *Planning - Nested Call Flows*, whose anchor gave its
`ms.date`, has a footer of November 24.

| Site page | Anchors given their pages' footers | Checked in December | Learn pages they cite |
|---|---|---|---|
| `m365` | 17 | 17 | 24 |
| `cloud` | 14 | 14 | 15 |
| `infra` | 10 | 10 | 11 |
| `endpoint` | 5 | 4 | 6 |
| `sec` | 5 | 5 | 5 |
| `data` | 3 | 3 | 3 |
| `blueteam` | 2 | 2 | 2 |

*App Control for Business* is cited from both `endpoint` and `sec`, so the pages column adds to 66.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485, with the
migration card's new text in the index.

**The queue.** The wave cost the page 277 bytes, most of it the migration card's corrected text and anchor, and 1,628
are left. 148 of the site's 250 spans and 1,441 of its 2,056 anchors now carry a December check. The 615 still checked
in November are what remains: 343 cite Learn, most of them pages §227 found not published since their dates, and 272
cite other sources. Next come the 26 Learn anchors that quote no title, the 25 cards of §220's 48 that are left, the ten
cards with other sources and the five whose spans have no anchor. One addition still waits for bytes: *Data-tier
applications (DAC) overview* warns that a .bacpac or .dacpac holds its data compressed but not encrypted, where the
BACPAC card says only that it is not a backup.

## 230. What shipped — the two-hundred-and-twenty-fifth wave, the 26 Learn anchors that quoted no title, the admin addresses requested again, and the mail rule Microsoft redescribed

Recorded below as *Session — the two-hundred-and-twenty-fifth wave, 48 pages fetched and one card corrected*. One topic
was corrected in place, *Mail Flow — Connectors, Transport Rules &amp; the Path a Message Takes*, and none was added.
§229's queue named the work: the 26 November anchors that cite Learn and quote no title, which a check by heading cannot
match.

**How the pages were found.** Each anchor described its page rather than quoting it, as *the call analytics article* or
*Microsoft Learn's Windows subscription activation page*, so each page was fetched at the address the description points
to, and every one answered there. Eight of the 26 had taken some or all of their claims from search results; seven now
cite pages read in December, and the eighth, on file systems, waits below. Where a claim had come from a site other than
Microsoft's, a Microsoft page was looked for that makes it: *Join a computer to a domain* lists the editions that can
join a domain, and Home is not one of them; *Install Hyper-V* says Hyper-V can't be installed on Home; *Windows Sandbox*
lists the editions it runs on, without Home; and Microsoft Support's *How to use Remote Desktop* says the PC being
reached must run Pro. They replace Microsoft Q&amp;A and Windows Central on the editions card. *Windows 11 requirements*
on Learn replaces the Support page the GPT card quoted from search results, and *Convert a disk to GPT or MBR partition
scheme* gives the 2 TB limit. KB 310316 is on Learn now, as *How permissions are handled when you copy and move files
and folders*, and *File System Functionality Comparison* shows that exFAT and FAT32 hold no access control lists, which
is the card's last claim.

**How they were read.** Every claim of the 26 anchors was looked for on the December copies of the pages they cite, and
the cards' text was read beside the five pages published in November or December after the dates their anchors give or
with no date: *Tutorial: Walkthrough Microsoft Intune admin center* and *Set up a Dev Drive on Windows 11* on November
12, *Add, Assign, and Monitor a Win32 App in Microsoft Intune* on November 11, the MS-102 study guide on November 24,
whose skills measured as of April 28, 2026 are unchanged and still name IdFix and Defender Threat Intelligence, and the
SCL page below, on December 5. The footers of two pages differ from the dates their anchors give, which were the pages'
`ms.date`: *Azure Monitor Metrics overview*, September 21 rather than August 21, and *Use Call Analytics to troubleshoot
poor call quality*, March 24, 2026 rather than September 15, 2025. The cmdlet references *New-ProtectionAlert* and
*Set-ProtectionAlert* have no footer and are dated by their `ms.date`, as *Set-VMMemory* is. All hold but two claims.

**The mail rule.** *Use mail flow rules to set the spam confidence level (SCL) in messages in Exchange Online*,
published on December 5, calls SCL values requests that filtering might not honor. A rule that sets -1 bypasses most
spam filtering, messages are always scanned for malware, and the rule doesn't deliver high confidence phishing or
malware; only when the MX record points to a non-Microsoft service first can high confidence phishing reach the Inbox.
The path card's verdict said Microsoft quarantines malware and high-confidence phishing unless the mail reaches
Microsoft 365 through another filtering service first, which put malware inside the exception. It now says malware is
quarantined whatever a rule says, and high-confidence phishing too unless the mail comes through another service. The
anchor cites the SCL page, which makes all its claims.

**The grace period.** The subscription activation anchor gave a grace period of up to 90 days, taken from search
results. *Windows subscription activation* gives no figure: a device whose user's subscription expires or moves to
another user reverts to Pro once the current subscription validity expires, and upgraded devices renew their licenses
about every 30 days. *Deploy Windows Enterprise licenses* gives none either. The card says only that the device steps
back down after a grace period, which stays; the anchor now says what the page says.

**The admin addresses.** Every address in the consoles table of *M365 Tenant Anatomy — The Tenant, Its Domains &amp; the
Admin Centers* was requested again from this container on December 14. admin.microsoft.com still redirects to
admin.cloud.microsoft, admin.cloud.microsoft/exchange answers, the Exchange, Teams and Purview centers send the request
to Microsoft's sign-in, and both Teams addresses serve the web app. The walkthrough's link for the Intune admin center
leads to intune.microsoft.com, and the SharePoint page's to admin.microsoft.com/sharepoint. The card's eight spans and
its anchor are checked in December, and the anchor gives the new date.

**The three that wait.** Three anchors cite Learn beside other sites and keep November. The certification renewal anchor
reads six vendors' pages; Microsoft's is a hub headed *Keep pace with technology*, with no footer, and its terms hold,
but the CompTIA, ISC2, GIAC, AWS and Google pages belong to the queue of other sources. The file systems anchor takes
its macOS claims from Eclectic Light and Setapp through search results, and Apple's guide to Disk Utility's formats
refused the fetch; kernel.org's *NTFS3* page and *Set up a Dev Drive on Windows 11* were read and hold. The IdFix anchor
reads its README on GitHub, which is outside this session's repository scope; the Learn page it names returned 404
again, and the study guide holds.

**What changed in the anchors.** 23 anchors now quote their pages' headings and footers, and all 23 are checked in
December. Two of them, on two cards in `m365`, are the same anchor on the service descriptions, and both now name the
descriptions in their source rather than their fact.

| Site page | Anchors given their pages' headings | Checked in December | Pages they cite |
|---|---|---|---|
| `endpoint` | 13 | 13 | 21 |
| `m365` | 7 | 7 | 11 |
| `hw` | 1 | 1 | 2 |
| `infra` | 1 | 1 | 2 |
| `cloud` | 1 | 1 | 1 |

*Tutorial: Walkthrough Microsoft Intune admin center* is cited from both `endpoint` and `m365`, so the pages column adds
to 37 for 36 pages: 33 on Learn and three on Microsoft Support. Twelve more were fetched and not cited, among them
*Secure by default in cloud organizations*, which agrees with the SCL page but adds nothing the anchor needs.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485, with the path
card's corrected verdict in the index.

**The queue.** The wave cost the page 964 bytes, nearly all of it headings and dates in anchors that had none, and 664
are left. 156 of the site's 250 spans and 1,464 of its 2,056 anchors now carry a December check. The 592 still checked
in November are what remains: 320 cite Learn, most of them pages §227 found not published since their dates, and 272
cite other sources. Next come the 25 cards of §220's 48 that are left, the ten cards with other sources, the five whose
spans have no anchor, and the three anchors above, with the other sources. The addition from *Data-tier applications
(DAC) overview*, that a .bacpac or .dacpac holds its data compressed but not encrypted, still waits, and the bytes left
would hold it. plan.md is 7,919 lines, so the next wave archives before it records.

## 231. What shipped — the two-hundred-and-twenty-sixth wave, the archive moved, 45 cards read again, and two sites that answered this time

Recorded below as *Session — the two-hundred-and-twenty-sixth wave, 72 pages read and every card left with a November
span cites Learn*. No topic was corrected or added. The wave began with the archive: plan.md was 7,919 lines, so before
anything else the oldest 35 session records and *What shipped* §185 to §219 moved to `plan-archive.md` in one commit,
taking the file to 3,507 lines. §230's queue named the rest: the cards left of §220's 48, the ten cards that cite other
sites, the five whose spans have no anchor, and three anchors that wait on other sites.

**The cards.** §220's filter, run again on December 14, found 33 cards: the five whose spans have no anchor and 28 more,
three more than the 25 §230 counted. Sixteen of the 28 cite Learn in older anchor forms, with titles that are not the
pages' headings or dates that are not their footers; the other twelve have every anchor checked in December and a span
that was not. With the ten cards that cite other sites and the two that share the SharePoint limits anchor, the wave
read 45 cards: every card that held a November span, except the 42 whose November anchors cite Learn, all but one of
them in the standard form.

**What was read.** 53 pages on Learn and Microsoft Support, fetched on December 14: the 29 the anchors cite, the eight
that make the five unanchored cards' claims, and the 16 behind the twelve December cards' spans. And 19 pages on other
sites: Raspberry Pi's October price post; *MongoDB Limits and Thresholds*; AWS's *Methods to assume a role* and
*Retrieve security credentials from instance metadata*; NCCIH's *Tai Chi: What You Need To Know*; LangChain's 1.0
announcement and LlamaIndex's framework documentation; the pricing post of December 4, 2025 and Microsoft's packaging
FAQ; the PCI SSC document library; Regulation S-K Item 106; the European Commission's two Cyber Resilience Act pages;
Fortinet's product matrix; NPR's report on the next DSM; and four pages on psychiatry.org. Five searches found the
pricing post and its FAQ, NPR's report and the DSM-5-TR release, and checked the Form 8-K guidance.

**What held.** Everything. Every claim of the sixteen cards' 18 anchors is on the December copies of their pages, and so
are the claims of the two other anchors that cite *Hotpatch updates*, on the cadence and troubleshooting cards, which
moved with it. The five unanchored cards' consoles are where Learn puts them: *What are the default user permissions in
Microsoft Entra ID?* for the Entra admin center's restriction, the tenant attach and Defender for Endpoint onboarding
pages for the Intune admin center and the Defender portal, *Windows Admin Center overview* for its topic's name, and the
overviews of the Microsoft 365 admin center, the Purview portal and device identities in the Entra admin center for the
tenant card's three. Their spans moved to December without anchors, which a span does not need. The twelve December
cards' spans hold on the pages their anchors cite.

**What the pages add.** Four pages say something the cards don't, and none contradicts a card. *Windows settings backup
and restore overview* now says backup is on by default from 26H2; the card says nothing about the default. *What are the
default user permissions in Microsoft Entra ID?* now says restricting the administration portal is not a security
measure; the card already says Graph still reads. *Guest access in Microsoft Teams* calls guest access an
organization-wide setting that also needs settings in Entra, Groups and SharePoint, which the anchor's *its own setting
beside Entra B2B and SharePoint* still describes. *MAI-Transcribe in Azure Speech*, updated December 3, lists
MAI-Transcribe-2.5, with 65 languages, beside the MAI-Transcribe-2 the speech card names; the 2.5 model waits for bytes.

**The pages that moved.** Microsoft Support's recycle bin page redirects to *Restore items in the recycle bin that were
deleted from SharePoint or Teams*, dated November 28, 2026, where the anchor said February 23; its 93 days hold. The
pricing post, *Advancing Microsoft 365: New capabilities and pricing update*, is on the Microsoft Copilot Blog now,
under the same heading and date, and the FAQ is headed *Microsoft 365 Packaging and Pricing Updates Public FAQ*; the
anchor names both as they are. LangChain's post moved to langchain.com/blog under the same heading.

**Raspberry Pi.** *Price increases for 2GB Raspberry Pi 4 and Raspberry Pi 5*, of October 1, 2026, holds: the 2GB
variants rose by $12.50, to $67.50 and $77.50, the 1GB variants did not change, and April's round had held the 2GB price
while raising the higher-memory variants. *More memory-driven price rises* answered 403 and was not read, so its
February rise is gone from the anchor, which now cites the October post alone and says what that post says. The card's
text never used the February rise.

**The eCFR and the Commission.** The eCFR's pages send automated requests to a CAPTCHA and point programs to its API, so
Item 106 was read from the API's copy of Title 17, up to date as of December 10, 2026: still the rule of August 4, 2023.
A search for the four-business-day Form 8-K Item 1.05 filing returns 2026 guidance that still describes it, among it a
law firm's guide of September 2026. The SEC anchor's CRA row had rested on the thirty-ninth wave's reading of the
Commission's two pages; both were read again, still last updated November 23, 2026, so the CRA card's own anchor,
checked in November though not in the queue, moved to December with them.

**psychiatry.org.** It answered this time, where it had refused before: its DSM page names DSM-5-TR as the manual, its
updates page gives the latest DSM-5-TR changes as effective October 1, 2025, and the APA's release of March 18, 2022
dates the text revision. NPR's report of January 28, 2026 holds. The DSM anchor cites them now, in place of
*psychiatry.org refused the fetch*.

**The rest of the other sites.** The MongoDB limit, AWS's role-session lifetimes and EC2's credential rotation, NCCIH's
tai chi figures, on a page last updated in December 2023, LangChain 1.0 and LlamaIndex's description of itself, the
packaging dates, PCI DSS v4.0.1 as the library's featured version, and Fortinet's matrix, still the November 2026
edition with the 40F's figures unchanged, all hold.

**What changed in the anchors.** 33 anchors are checked in December: the sixteen cards' 18, now in the standard form
with their pages' headings and footers; the two other *Hotpatch updates* anchors; the SharePoint limits anchor on both
its cards, with its three pages in the source; and eleven that cite other sites. 49 spans moved to December.

| Site page | Anchors checked in December | Spans moved to December |
|---|---|---|
| `m365` | 14 | 23 |
| `endpoint` | 8 | 10 |
| `grc` | 3 | 2 |
| `philosophy` | 2 | 2 |
| `infra` | 1 | 3 |
| `cloud` | 0 | 4 |
| `ai` | 1 | 1 |
| `career` | 1 | 1 |
| `data` | 1 | 1 |
| `net` | 1 | 1 |
| `redteam` | 1 | 1 |

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 232 bytes, and 432 are left. 205 of the site's 250 spans and 1,497 of its 2,056
anchors now carry a December check. Of the 559 anchors still checked in November, 298 cite Learn and 261 cite other
sites. The 45 spans left in November are on 42 cards, and every one of them cites Learn in an anchor checked in
November: 20 in `cloud`, 9 in `m365`, 5 in `endpoint`, 4 in `sec`, 3 in `data` and 1 in `ai`. 90 of their 91 November
anchors are in the standard form; the 91st, on the threat intelligence card in `m365`, gives its three pages one date in
parentheses. They come next, with the three anchors that wait on other sites: the certification renewal anchor's five
vendors, the file systems anchor's Apple and macOS pages, and the IdFix README, which is outside this session's
repository scope. The DAC addition still waits, and so does MAI-Transcribe-2.5; the bytes left would hold one of them.

## 232. What shipped — the two-hundred-and-twenty-seventh wave, the 42 cards read again, and no span left in November

Recorded below as *Session — the two-hundred-and-twenty-seventh wave, 65 pages read and every span on the site checked
in December*. No topic was corrected or added. §231's queue named the 42 cards whose November spans sit on anchors that
cite Learn and are checked in November: 20 in `cloud`, 9 in `m365`, 5 in `endpoint`, 4 in `sec`, 3 in `data` and 1 in
`ai`, with 45 spans and 61 November anchors among them.

**What was read.** 65 pages fetched from Learn on December 14: the 61 pages the November anchors cite; three more, *What
is a deployment plan in Microsoft Fabric? (preview)*, the SC-100 study guide and *View threat intelligence in entity
pages in Microsoft Defender (Preview)*; and one page fetched from a wrong address and set aside, *Microsoft Teams
Premium licensing*, which the wave's title list had matched to *Microsoft Teams Premium - Overview for admins*. The
overview was then fetched from its own address. The spans that rest on the cards' December anchors were read against the
December copies of seven pages already fetched on December 12 to 14. Learn's search gave the deployment plan page's
address; the entity pages article's came from an earlier copy.

**How it was read.** Every number in the 61 anchors is on its page. A word-share test of each anchor's clauses against
its page flagged eight clauses, and all eight hold on a closer reading: Content Understanding's generate method, Sora
2's per-second billing, the NVA clause on availability zones, infrastructure units and peering with the hub router,
notebooks adding lakehouses, the SBC's 200 OK answers to SIP OPTIONS in both directions, what removing, reassigning or
porting a Shared Calling number does, the network connectivity page's three ways to give office locations, and the
events policy clauses. Then each of the 45 spans was read against its page, and all 45 hold.

**What changed in the anchors.** 63 anchors are checked in December: the 61 on the 42 cards, and the two on the next
threat intelligence card in `m365`, whose pages the wave had read. Four needed more than the month.

- *SharePoint Advanced Management overview* is headed *What is SharePoint Advanced Management?* now, with the same
  footer, October 28; the anchor quotes the new heading.
- *Manage who can schedule and attend events in Microsoft Teams* shows a footer of November 7, where the anchor gave
  November 10, the page's metadata date; the anchor gives the footer now.
- The threat intelligence card's three pages, given one date in parentheses, are in the standard form now, each with its
  footer, September 23. The next card's two anchors, on the Intel explorer and entity pages articles, were in the older
  form too and are in the standard form now.
- The CI/CD anchor said a deployment plan is in preview, citing *What is CI/CD in Microsoft Fabric?*, which does not say
  so. *What is a deployment plan in Microsoft Fabric? (preview)*, updated December 9, says so in its heading, and the
  anchor cites both pages now.

**What the pages add.** One page says something the cards don't, and it contradicts none: *Microsoft Teams Premium -
Overview for admins* says customers who bought Teams Premium before April 1, 2026 keep the features it then included
until those licenses expire. The Teams Premium card says only what moved to Teams Enterprise on that date.

| Site page | Anchors checked in December | Spans moved to December |
|---|---|---|
| `cloud` | 27 | 20 |
| `m365` | 19 | 9 |
| `endpoint` | 7 | 5 |
| `sec` | 4 | 4 |
| `data` | 3 | 6 |
| `ai` | 3 | 1 |

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 127 bytes, and 305 are left. All 250 of the site's spans and 1,560 of its 2,056
anchors now carry a December check. Of the 496 anchors still checked in November, 235 cite Learn and 261 cite other
sites. The 235 are on 171 cards with no span: 77 in `cloud`, 41 in `m365`, 24 in `endpoint`, 13 in `infra`, 7 in `sec`,
5 in `data`, 2 in `blueteam`, 1 in `hw` and 1 in the admin automation script page; 39 of them are in older forms. They
come next, then the 261, with the three anchors that wait on other sites: the certification renewal anchor's five
vendors, the file systems anchor's Apple and macOS pages, and the IdFix README, which is outside this session's
repository scope. The DAC addition still waits, and so does MAI-Transcribe-2.5; the bytes left would hold one of them.

## 233. What shipped — the two-hundred-and-twenty-eighth wave, the 171 spanless cards read again, and the file policies' second retirement date

Recorded below as *Session — the two-hundred-and-twenty-eighth wave, 232 Learn anchors checked in December and the file
policies' second date*. One topic was corrected and none added. §232's queue named the 235 November anchors that cite
Learn on the 171 cards with no span. 232 of them are checked in December now, and 3 wait.

**What was read.** 239 page copies fetched from Learn on December 14:

- the 227 pages the anchors cite, found by their headings, or by their title bars where the heading had changed; Learn's
  search found the one page neither matched, *App Control for Business and AppLocker Overview*;
- four copies set aside because each came from a page that shares its heading with the cited one: *Double encryption* in
  Microsoft's style guide, *Data protection overview* for Azure DevOps, *Dynamic data masking* for SQL Server and the
  Defender for Office 365 page titled *Alert policies in the Microsoft Defender portal*. Each cited page was then
  fetched from its own address. The Office 365 page is the one the alert tuning anchor already cites, checked in
  December;
- the Intune agents overview, where the three retired agents' addresses lead now;
- seven pages for the anchors the generator left to a person: *Migrate file policies to Microsoft Purview*, the
  *Advanced AD DS Management using Active Directory Administrative Center (Level 200)* article, the EmailEvents,
  EmailUrlInfo, UrlClickEvents and DeviceProcessEvents table pages, and *What is Configuration Manager?*.

The Copilot settings page was read in the December 14 copy that wave 226 fetched.

**How it was read.** Every number in the 233 anchors checked is on its page. A word-share test of each anchor's clauses
against its pages flagged 60 clauses, six of them the file systems anchor's, which waits on other sites. Each of the
other 54 was read against its page, and 53 hold, among them Defender for Storage's SAS clause, where the page speaks of
leaked or overly permissive shared access signatures; the October 1, 2023 limit on policy-based VPN gateways; the SQL
Server Agent proxy clauses; the EPSS thresholds; and the password normalization pairs. The 54th is below.

**What was corrected.** The Defender for Cloud Apps policies card said file policies retire on January 6, 2027. Learn
gives that date for SharePoint and OneDrive, and April 30, 2027 for non-Microsoft workloads, on the policies page and on
the migration page, updated December 9; the November copy of the policies page gave both dates too. The table row and
the anchor give both dates now, and the verdict's *by January 2027* is *in 2027*. The anchor cites the migration page
too, which is where the Purview DLP and auto-labeling routes are.

**What changed in the anchors.** 232 anchors are checked in December: 120 in `cloud`, 55 in `m365`, 26 in `endpoint`, 13
in `infra`, 10 in `sec`, 5 in `data`, 2 in `blueteam` and 1 in the admin automation script page. 170 needed only the
month.

- 35 were in older forms and are in the standard form now.
- 31 quote a new heading, the page's H1 where the anchor had quoted its title bar or an older heading.
- 2 are re-dated to their pages' footers: *Double encryption* to July 21 and *Data protection overview* to October 5.
  Both pages share their headings with others, and both anchors' clauses hold on the right pages.
- 3 name a second page by its heading. The tombstone lifetime anchor had cited the AD Administrative Center article as
  quoted in search results, and the article, read now, gives the 60-day default for forests begun before Windows Server
  2003 SP1. The AI models anchor had cited *the Copilot settings page*, which is *Configure Microsoft Copilot settings
  in the Microsoft 365 admin center*. The file policies anchor cites the migration page, new to it.
- The hunting schema anchor names its four table pages as a group still, to save bytes. Their footers are EmailEvents
  September 2, EmailUrlInfo July 6, UrlClickEvents June 4 and DeviceProcessEvents August 7.

**What waits.** Three anchors that cite Learn stay in November. The Intune agents anchor's pages lead to the agents
overview, as wave 221 found. The Configuration Manager anchor's *since October 2022* comes from search results: neither
the FAQ nor *What is Configuration Manager?* gives the date. The file systems anchor waits on its macOS and kernel
pages.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 187 bytes, and 118 are left. All 250 spans and 1,792 of the 2,056 anchors carry a
December check. Of the 264 anchors checked in November, 261 cite other sites and come next, among them the certification
renewal anchor's five vendors and the IdFix README, which is outside this session's repository scope. The DAC addition
and MAI-Transcribe-2.5 still wait. Neither fits in the bytes left, and raising the budget is the owner's decision.

## 234. What shipped — the two-hundred-and-twenty-ninth wave, the 83 AWS anchors read again, and io2 without Block Express

Recorded below as *Session — the two-hundred-and-twenty-ninth wave, 83 AWS anchors checked in December and the EBS
card's io2*. One topic was corrected and none added. §233's queue named the 261 November anchors that cite other sites.
The first batch is the 83 that cite AWS, all in `cloud`. All 83 are checked in December now.

**What was read.** 97 page copies fetched from AWS's sites on December 14, with the plain client:

- the 92 pages the anchors cite, 90 in AWS's documentation and 2 of its FAQ pages. AWS's documentation search could not
  be reached from this session, so the 89 titles that 79 anchors quote were matched against the tables of contents of
  their 58 guides. 59 matched exactly, and the other 30 were found by hand, among them pages renamed or merged and one
  that is a section of another page now. The other 4 anchors cite the two FAQ pages and two pages of the SAA-C03 exam
  guide;
- three AWS Config pages, *Evaluating Resources with AWS Config Rules*, *Deleting AWS Config Rules* and *AWS Config
  Custom Rules*, for the Config anchor's clauses that its first copies did not hold;
- *Opting in to AWS Compute Optimizer*, for the card's clause that an organization's management account brings its
  member accounts in;
- the AWS News Blog post of December 2, 2025, *AWS Security Hub now generally available with near real-time analytics
  and risk prioritization*, which a web search found.

AWS's pages show no dates, so the anchors carry none, as before.

**How it was read.** Every number in the 83 anchors is on its pages but one, the Security Hub anchor's 2025, which is on
the blog post. A word-share test of each anchor's clauses against its pages flagged 27 clauses in 20 anchors. Each was
read against its page, and 26 hold, among them the RDS Proxy's 16 KB statement that pins a session on every engine
family; EventBridge's *For new applications, start with the Custom Event Bus*; Compute Optimizer's findings in the
consoles of supported services; and Security Hub's general availability on December 2, 2025, correlating GuardDuty,
Inspector, Security Hub CSPM and Macie. The 27th is below.

The Config rules anchor's three flagged clauses, ideal configuration settings, the Lambda invocations of a custom rule
with no scope and the ResourceCompliance cost of deleting rules, are on the page the anchor names. The table of contents
lists that page as *AWS Config Rules*, so the title match had led to *Evaluating Your Resources with AWS Config Rules*,
a different page whose heading differs by one word. A fetched page's heading is compared with the quoted title now, and
a mismatch means looking for the page that carries the title, not re-heading the anchor.

**What was corrected.** The EBS volume types card called the Provisioned IOPS volume io2 Block Express. *Amazon EBS
volume types* calls it io2 and uses the name Block Express nowhere. The text, the table row and the anchor say io2 now.
The rest of the card holds on the page: 256,000 IOPS and 4,000 MiB/s, average latency under 500 microseconds, 99.999%
durability, Multi-Attach for every Provisioned IOPS type, and 32,000 IOPS on instances not built on Nitro.

**What changed in the anchors.** 83 anchors in `cloud` are checked in December, and 81 needed only the month.

- The NAT instance anchor cites *NAT instances* alone. *NAT instance basics* is a section of that page now.
- The MSK anchor quotes the page's heading, *Welcome to the Amazon MSK Developer Guide*. *What is Amazon MSK?* is a
  section under it now, and every clause of the anchor holds there.

**New on the pages, not added.** The EBS page offers Adaptive Volumes, gp3a and io2a, which charge only for the data
stored, and gp3 and io2 volumes replicated across two Availability Zones. Compute Optimizer lists SageMaker among the
resources it covers; the card's list ends *and more*, and the anchor's says *include*. Each is a candidate when bytes
allow.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave saved the page 46 bytes, and 164 are left. All 250 spans and 1,875 of the 2,056 anchors carry a
December check. Of the 181 anchors checked in November, 178 cite other sites. Google Cloud's documentation comes next,
about 40 anchors, then the csvistool bundle's 18, kubernetes.io's 13, and NIST, OWASP, MITRE, CompTIA and the rest.
Three cite Learn and wait, as §233 says. The DAC addition and MAI-Transcribe-2.5 still wait; whether either fits in 164
bytes is measured before it is drafted, and raising the budget is the owner's decision.

## 235. What shipped — the two-hundred-and-thirtieth wave, the 40 Google Cloud anchors read again, and nine headings Google rewrote

Recorded below as *Session — the two-hundred-and-thirtieth wave, 40 Google Cloud anchors checked in December*. No topic
was corrected and none added. §234's queue named Google Cloud's documentation next. Its 40 anchors, all in `cloud`, are
checked in December now, and `cloud` has no anchor checked in November left.

**What was read.** 41 page copies fetched on December 14, with the plain client:

- 37 pages of Google Cloud's documentation. Their addresses on cloud.google.com lead to the same pages on
  docs.cloud.google.com now, and each shows a *Last updated* date between December 3 and December 14;
- the regional disks page, *About synchronous disk replication*. The first copy for that title came from a neighbor in
  the same guide, *Build HA services using synchronously replicated disks*. It was set aside, and the guide's own
  navigation led to the page the anchor names, under its new heading;
- the Google Cloud Blog post of August 21, 2024 that renamed Cloud Functions;
- the Google Cloud Community post about Google Security Operations, at an address a web search found.

**How it was read.** Every number in the 40 anchors is on its pages. A word-share test of each anchor's clauses against
its pages flagged 10 clauses in 9 anchors. Three are the anchors' own notes on the site's history, not claims from a
page: the Deployment Manager cell's name until the fiftieth wave, the cost anomaly cell's until the fifty-second, and
that no dated notice of the Observability rename was found. The other 7 hold on their pages: Organization Policy's three
common uses; Network Service Tiers' SLAs of 99.99% for Premium and 99.9% for Standard; Cloud Run's traffic split that
later deployments keep; NetApp Volumes' protocols, NFS v3, v4.1 and v4.2, SMB, iSCSI and NVMe/TCP; Managed Service for
Apache Kafka's single load-balanced bootstrap URL per cluster; the services that make up Google Cloud Observability; and
the _Required bucket's retention, which cannot be changed.

**What changed in the anchors.** 40 anchors in `cloud` are checked in December, and 29 needed only the month.

- 9 quote a new heading, the page's H1: *Organization Policy overview*, *Secure tags for firewalls*, *VM Manager*,
  *Google Cloud Hyperdisk overview*, *About synchronous disk replication*, *Storage Transfer Service*, *Google Cloud
  NetApp Volumes overview*, *Managed Lustre* and *Route log entries*. Each is the page the anchor cited, retitled.
- The Organization Policy anchor is re-dated from November 10 to December 3, the page's *Last updated* date. It is the
  only Google anchor that carries a date.
- The Cloud Functions anchor quotes the blog post's whole heading, which goes on after a dash: *event-driven programming
  in one unified serverless platform*.
- The Google SecOps anchor dates the community post April 29, 2024, when Google's staff posted it. The post is headed
  April 25, 2024, the date of the rebrand, which is the date the anchor's fact gives.

**New on the pages, not added.** NetApp Volumes adds S3 multiprotocol access, in ONTAP mode only, to its protocols.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 5 bytes, and 159 are left. All 250 spans and 1,915 of the 2,056 anchors carry a
December check. Of the 141 anchors checked in November, 138 cite other sites: the csvistool bundle's 18 next, then
kubernetes.io's 13, and NIST, OWASP, MITRE, CompTIA and the rest. Three cite Learn and wait, as §233 says. The DAC
addition and MAI-Transcribe-2.5 still wait; whether either fits in 159 bytes is measured before it is drafted, and
raising the budget is the owner's decision.

## 236. What shipped — the two-hundred-and-thirty-first wave, kubernetes.io's 13 anchors and the csvistool bundle's 18

Recorded below as *Session — the two-hundred-and-thirty-first wave, 31 kubernetes.io and csvistool anchors checked in
December*. No topic was corrected and none added. §235's queue named the csvistool bundle's 18 anchors and
kubernetes.io's 13 next. All 31 are checked in December now: 13 in `devops`, 17 in `cs` and 1 in the Python scripting
page.

**What was read.** 14 copies fetched on December 14, with the plain client:

- 11 pages of the Kubernetes documentation and the Kubernetes blog's post of Tuesday, November 11, 2025 on Ingress
  NGINX's retirement. Every heading is the one its anchor quotes, and each page shows when it was last modified;
- csvistool.com's front page, which still loads `static/js/main.318c57ca.js`, the bundle the anchors name, and the
  bundle itself.

**How it was read.** Every number in the 13 Kubernetes anchors is on its pages. A word-share test of their clauses
flagged one, in the etcd restore anchor, and it holds: *If <data-dir-location> is the same folder as before, delete it
and stop the etcd process before restoring the cluster.* Five of the anchors carry a last-modified date, and four have
it right: *Version Skew Policy* (April 14), *Operating etcd clusters for Kubernetes* (October 27, twice) and *Ingress*
(November 24, 2025). The fifth is the Gateway API anchor, below. Two pages changed in December, both on December 3, and
both changes were to links: *Resource Management for Pods and Containers* fixed a link to DRA extended resources after
the docs were split, and *Horizontal Pod Autoscaling* updated its link to `kubectl autoscale`. Neither anchor carries a
date, and both hold.

Each csvistool anchor names routes, and every one of them is a key in the bundle's algorithm map. *BST* and *AVL* are
among the entries that point to a class defined elsewhere in the bundle, which is why a search for the class form alone
misses them. Three made-up routes are absent from the bundle.

**What changed in the anchors.** 31 anchors are checked in December, and 30 needed only the month. The Gateway API
anchor gave the page's last change as August 19. The page was last modified on September 10, fixing a GRPCRoute example
that the anchor does not touch, and the anchor gives that date now.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave cost the page 3 bytes, and 156 are left. All 250 spans and 1,946 of the 2,056 anchors carry a
December check. Of the 110 anchors checked in November, 107 cite other sites. Their sources fall in two kinds. About
half cite pages that were fetched and read: NIST, OWASP, MITRE ATT&CK, CompTIA, the CIS Controls, SANS and GIAC come
next, then the single sites. The rest cite search results, or pages that refused the fetch. Each of those is tried again
at its own address, and an anchor whose pages still cannot be read keeps its November month and says why. Three cite
Learn and wait, as §233 says.

## 237. What shipped — the two-hundred-and-thirty-second wave, 20 NIST, CIS, CompTIA and GIAC anchors, and NIST's draft SI RMF 2.0

Recorded below as *Session — the two-hundred-and-thirty-second wave, 20 anchors checked in December and NIST's draft SI
RMF 2.0 named*. Two topics were corrected and none added. §236's queue named NIST, OWASP, MITRE ATT&CK, CompTIA, the CIS
Controls, SANS and GIAC next. This wave took NIST, the CIS Controls, CompTIA and GIAC: 20 anchors, 7 in `ai`, 4 in
`grc`, 3 in `blueteam`, 2 each in `ops` and `sec`, and 1 each in `cs` and `devops`.

**What was read.** 22 copies fetched on December 14, with the plain client:

- from NIST, 18: the framework page, the AI Resource Center's sections 3 and 5 of AI RMF 1.0 and its home page, the CSRC
  pages of AI 100-2 E2025, SP 800-57 Part 1 Rev. 5, SP 800-61 Rev. 3 and IR 8547, the HQC news release, the NVD API's
  record of CVE-2025-30066, the webinar page and the critical-infrastructure concept note's page, and six PDFs: NIST AI
  600-1, SP 800-57 Part 1 Rev. 5, CSWP 29, CSWP 04162018, IR 8547 and SP 2400-101 ipd, the draft below;
- the CIS Controls page and its v8.1 page, CompTIA's SecAI+ page and GIAC's GCIH page. comptia.org answered the plain
  client this time. The `productivity` anchor that says it was unreachable is in the queue.

**How it was read.** 18 of the anchors needed only the month. Every number in them is on its pages, and the word-share
test flagged four clauses, each of which holds. AI 600-1's footnote 6 says *Some commenters have noted that the terms
"hallucination" and "fabrication" anthropomorphize GAI, which itself is a risk related to GAI systems*. The NVD record
gives the KEV date in its `cisaExploitAdd` field, 2025-03-18. CSWP 29's Fig. 2, rendered from its page 5 and viewed,
still draws Govern as the inner ring in yellow, with Identify blue, Protect purple, Detect orange, Respond red and
Recover green, which the two `grc` anchors on it say. The rest read as the anchors have them: SecAI+'s CY0-001 launched
on February 17, 2026 with domains of 17, 40, 24 and 19 percent; GCIH's 69% applies to the exam version released on or
after May 10, 2025; v8.1 is the CIS Controls version offered; IR 8547's final was published in October 2026; SP 800-61
Rev. 3 in April 2025, superseding Rev. 2 of August 6, 2012; and CSRC lists no revision of SP 800-57 Part 1 after Rev. 5.
The HQC release is dated March 11, 2025 and was updated on March 20.

**What changed in the cards.** NIST's framework page is headed *SI Risk Management Framework* now. It says that on
December 9, 2026 NIST released the draft Super Intelligence Risk Management Framework (SI RMF) 2.0, the first update to
the 2023 AI RMF, and its quotation that *The AI RMF 1.0 is being revised as part of the White House AI Action Plan* is
gone. The draft, NIST SP 2400-101 ipd, explains the name: *On September 29th, 2026, the Executive Order on Inaugurating
the Era of Super Intelligence directed executive agencies to update use of "artificial intelligence" to "super
intelligence."* It defines an SI system in the words 1.0 used for an AI system and keeps the four functions, but it
lists eight trustworthiness characteristics where 1.0 has seven: *Fair* stands alone, without 1.0's *with harmful bias
managed*, and *Accurate, with Systematic Error Managed* is new, treating bias as systematic error. NIST takes comments
by February 8, 2027. 1.0 is still the final framework, and the cards still teach it.

Two cards said NIST was revising 1.0 under the AI Action Plan. *AI Ethics & Responsible AI (NIST AI RMF)* ends now
*NIST's draft 2.0 of 9 December 2026 renames it the Super Intelligence Risk Management Framework, adopting an executive
order's term for AI.* *AI Governance & Frameworks* says *a draft 2.0 of 9 December 2026 carries a new name, the Super
Intelligence Risk Management Framework.* Their two anchors cite the page under its new heading, the first with the draft
beside it and the second with AI 600-1, for the July 2024 the card gives it.

**The stamps.** A topic's `data-reviewed` stamp is when it was last genuinely edited, and the build turns each domain's
newest stamps into the *Updated* row of its landing card. The two corrected topics are stamped 2026-12. Comparing every
December commit's topics, with comments and the spans' check months set aside, found 23 more whose text December's
corrections had changed and whose stamps had not moved: the MFA passages after Entra's SMS and voice retirement, the
break-glass account's password default, Foundry's and MS-102's retirements, the io2 volume, the file-policy and Front
Door dates, and the rest. They are stamped 2026-12 too, in a commit of their own. The landing cards of `eng` and `sec`
said November and say December now.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The two commits cost the page 62 bytes: 23 for the wave, and 39 for the changelog the stamps feed. 94 are
left. All 250 spans and 1,966 of the 2,056 anchors carry a December check. Of the 90 checked in November, 87 cite other
sites: OWASP's 11 and MITRE ATT&CK's 3 come next, then SANS's 5, then the three that cite NIST's OSCAL catalog and this
plan, and then the single sites and the anchors that cite search results or refused fetches, each tried again at its own
address. Three cite Learn and wait, as §233 says. If NIST makes 2.0 final, the `ai` card's seven characteristics and its
table become eight.

## 238. What shipped — the two-hundred-and-thirty-third wave, 19 OWASP, MITRE ATT&CK and SANS anchors

Recorded below as *Session — the two-hundred-and-thirty-third wave, 19 OWASP, MITRE ATT&CK and SANS anchors checked in
December*. No topic was corrected or added. §237's queue named OWASP's 11 anchors and MITRE ATT&CK's 3 next, then SANS's
5, and this wave took all three: 19 anchors, 5 each in `ops` and `sec`, 4 in `ai`, 3 in `threat` and 2 in `pentest`.

**What was read.** 51 copies fetched on December 14, with the plain client:

- from OWASP, 34: 25 from the Gen AI Security Project's site, which are the 2026 LLM list and its ten entry pages, the
  agentic list and its ten, the 2023/24 list, the archive of LLM risks and the home page; and 9 from the foundation's
  own sites, which are the Top 10:2025's home page, its introduction and its A01, A03, A09 and A10 pages, the Top 10
  project page, the About page and the DevSecOps Guideline's IAST page;
- from MITRE ATT&CK, 12: the Enterprise tactics page, the TA0005, TA0112, TA0106 and TA0107 pages, the Enterprise,
  Mobile and ICS matrices, the versions page, the updates page and the April and October 2026 release notes;
- from SANS, 5: the press release of September 15, 2026, the book's page, the DAIR poster's page and the indexes of
  press releases and posters.

The `ops` anchor that also cites NIST's SP 800-61 Rev. 3 and GIAC's GCIH page was read against wave 232's copies of
them, from the same day.

**How it was read.** All 19 needed only the month. Every list is on its pages in the anchors' order: the ten LLM risks
of 2026, from Prompt Injection to Improper Output Handling; the ten agentic risks, from ASI01 Agent Goal Hijack to ASI10
Rogue Agents; the 2023/24 and 2025 editions' entries; the Top 10:2025's ten categories; and the Mobile and ICS matrices'
12 tactics each, beside Enterprise's 15. Both Gen AI lists were modified after they were published, the LLM list's page
on November 3 and the agentic list's on November 16, and neither change touched what the anchors say. OWASP's project
page still says *The most current released version is the OWASP Top 10 2025*. The introduction moves Injection from
third to fifth, still including cross-site scripting; A01 counts CWE-918, server-side request forgery, and lists CORS
misconfiguration; A10 recommends a global exception handler and rolling back a partial transaction, failing closed.
ATT&CK's versions page lists v20.1 as current since October 13, 2026, and the site's footer names content v20.1; TA0005
is headed *Stealth* and TA0112 *Defense Impairment*, as v19 made them. SANS's release, dated *Bethesda, MD, September
15, 2026*, describes a 720-page book free under a Creative Commons license, and the poster's page, published October 13,
2026, counts eight waypoints and maps them to CSF 2.0's six functions.

The agentic anchor quoted its list as *Top 10 for Agentic Applications 2026*. The page's title and its second heading
capitalize *For*, and the anchor does now. Its top heading puts *OWASP* in front, which would have cost the page 6
bytes.

**What the census caught.** Nothing moved, and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave changed only anchor months and one letter's case, so the page did not grow, and 94 bytes are
left. All 250 spans and 1,985 of the 2,056 anchors carry a December check. Of the 71 checked in November, 68 cite other
sites. The three in `sec` that cite NIST's OSCAL catalog and this plan come next: SA-11(9) and SI-7(17) can be read in
SP 800-53 Rev. 5's PDF on nvlpubs, and CompTIA's CAS-005 objectives can be read now that comptia.org answers, as can the
pages the `productivity` anchor says were unreachable. Then come the single sites and the anchors that cite search
results or refused fetches, each tried again at its own address. Three cite Learn and wait, as §233 says.

## 239. What shipped — the two-hundred-and-thirty-fourth wave, 23 anchors on single sites, two cards corrected

Recorded below as *Session — the two-hundred-and-thirty-fourth wave, 23 anchors checked in December and two cards
corrected*. §238's queue named the three `sec` anchors that cited NIST's OSCAL catalog and this plan, the `productivity`
anchor that said comptia.org was unreachable, and then the single sites. This wave took those four and the 19 other
anchors whose sources are pages already read once and still at their addresses: 23 anchors in 13 domains, 5 in `sec`, 3
in `linux`, 2 each in `data`, `devops`, `infra` and `military`, and 1 each in `ai`, `blueteam`, `cs`, `m365`,
`productivity`, `web` and the admin-automation script.

**What was read.** 40 copies fetched on December 14, with the plain client:

- from NIST, 3: CSRC's page for SP 800-53 Rev. 5, the Rev. 5 PDF, and the list of Release 5.2.0's changes;
- from CompTIA, 4: the SecurityX page, the CAS-005 objectives document from the file host CompTIA's pages use, and the
  two pages on performance-based questions;
- from Microsoft, 11: the Evaluation Center's Windows Server 2025 page, the Architecture Center's AD DS page, the
  Business Premium overview, the Exchange Online service description, the 2026 packaging and pricing page, two Entra
  Blog posts, Entra's what's-new page and its archive, and two Microsoft Q&A threads;
- from the CA/Browser Forum, 5: the Baseline Requirements page, the 2.3.1 and 2.3.2 PDFs, and Ballots SC081v3 and SC105;
- 5 from developer documentation: PostgreSQL's page on sorting rows, HashiCorp's *What is HCP Terraform?* and three
  GitHub Docs pages on Actions security and workflow lockfiles;
- 3 from Linux documentation: Debian's apt-key(8) and sources.list(5) and DNF's configuration reference;
- and 9 more: the European Commission's AI Act page, the UAH ASCII page, Let's Encrypt's two OCSP posts, RFC 9110 and
  RFC 6585, the SANS ISC diary on prefetch, and from the Army Publishing Directorate FM 6-0 and its list of field
  manuals, which still lists the May 2022 edition as active.

The `data` card's queries were run again too, on PostgreSQL 16.15 and SQLite 3.53.1 in this container, and agreed with
the card's table. Three sites gave no page: hashicorp.com refused its announcement with status 429 again, which the
`devops` anchor already records; jrsoftware.org reset the connection twice, so the Inno Setup anchor stays November; and
Pearson VUE's CompTIA client reference was unreachable through the proxy.

**What held.** 16 anchors needed only the month, or the month and a date their page now gives. SP 800-53 Rev. 5's PDF
words SA-11(9) and SI-7(17) as the two `sec` anchors quote them, and the 5.2.0 list changes neither, so both cite the
PDF now instead of the OSCAL JSON, which sits in a repository outside this session's scope. CompTIA's CAS-005 objectives
document is still version 7.0 and names IAST and RASP, and the `sec` anchor that cited only this plan for that cites the
document too. The admin-automation card's two Entra Blog posts read as it says, and the two Q&A threads, from May and
July 2025, show Connect-MsolService answering *Access Denied*, the July one for a Global Admin; Entra's what's-new pages
still carry no notice of either switch-off, and the anchor cites the threads now instead of search results. The Business
Premium overview's footer says 9 September 2025, not the 14 August its metadata gives, and the `m365` anchor quotes the
footer. The CA/Browser Forum's current requirements are 2.3.2 now, adopted by SC105 after its review period ended on
December 2. SC105 removed the *High Risk Certificate Request* duty from section 4.2.1, which the ballot calls vague and
unenforceable, and nothing in 6.3.2's lifetimes or 4.2.1's reuse periods moved, so the `sec` anchor names 2.3.2.

**What changed in the cards.** The AI Act page, updated on November 27, says prohibition 9 *is applicable from 02
December 2026*. The `ai` card gave the month alone, in a table whose other rows give the day; the row and the sentence
say *2 December 2026* now. CompTIA's pages say a simulation PBQ can be skipped and returned to, with the work saved, and
that a virtual one cannot, behind a warning screen. Neither says *mark it for review*, which the card had taken from
search results, and Pearson VUE's client reference for CompTIA did not answer. The card's table says *Skip it, and
return if time is left at the end; the work is saved* now, and its advice says *skip it* where it said *mark it*. *Exam
Technique* is stamped 2026-12; *AI Governance & Frameworks* was stamped in wave 232.

**What the census caught.** The two cards' new wording moved nothing, and no query was added: the census stays at 2,463
of 2,485.

**The queue.** The wave took 107 bytes out of the data, and the page has 201 bytes left. All 250 spans and 2,008 of the
2,056 anchors carry a December check. Of the 48 checked in November, 45 cite other sites. The four `quotes` anchors come
next, each wording read again at its page; then the anchors whose own pages can be fetched in place of the search
results they cite, among them NIST SP 800-38D, three ATT&CK technique pages, KB 929833 and Bianco's post; then the rest,
each tried at its own address. The Inno Setup page is tried again with them. Three cite Learn and wait, as §233 says.

## 240. What shipped — the two-hundred-and-thirty-fifth wave, the quotes read again and Hopper's phrase traced to 1976

Recorded below as *Session — the two-hundred-and-thirty-fifth wave, the quotes read again and Hopper's phrase given its
1976 source*. §239's queue put the four `quotes` anchors next, each wording read again at its page. Three of their facts
said *as read on 2026-11-21*; they say 2026-12-14 now.

**What was read.** 20 copies fetched on December 14, with the plain client:

- from Wikiquote, 8: the pages for Dijkstra, Kernighan, Hoare, Hopper, Knuth, Sun Tzu, Clausewitz and Moltke the Elder;
- from Wikipedia, 5: the articles on Conway's, Goodhart's, Brooks's and Hofstadter's laws, and on G. K. Chesterton;
- and 7 more: InfoQ's page for Hoare's 2009 talk, hyrumslaw.com, RFC 761 at the RFC Editor, the American Presidency
  Project's text of Eisenhower's remarks of November 14, 1957, Dijkstra's EWD249 from the University of Texas's archive,
  and Quote Investigator's two posts on Hopper's lines.

Wikimedia answered four of the first requests with status 429, and the same requests a few minutes later were answered.
A fifth, for the Hopper page's revision list, was refused the same way and not tried again. Yale's copy of Hopper's 1987
newsletter piece, which Wikiquote and Quote Investigator both cite, failed TLS verification through the proxy and was
not read; Quote Investigator quotes the line it holds, with the issue and date. EWD249 is a scan with no text layer, so
its pages were rendered as images and read: the contents list *On the reliability of mechanisms* third, at page 4, and
the corollary closes it on EWD249-7, word for word as the card gives it.

**What held.** Every wording in the four tables is on its page, with its location: Dijkstra's corollary, Kernighan and
Plauger's second edition, Hoare's Turing lecture in *Communications of the ACM* and his QCon London 2009 talk, Hopper's
1987 newsletter line, Knuth's 1974 passage and the doubtful *Hoare's Dictum*, the five laws on Wikipedia with their
originals cited, Hyrum's page, section 2.10 of RFC 761, Giles's chapter 1, the Princeton *On War*, Moltke's page 92 and
Eisenhower's *statement I heard long ago in the Army*. Hopper's 1987 line differs from Wikiquote's only in its inner
quotation marks, which the card nests. Hyrum's page names its author by his first name and the handle *@hyrumwright*.
The Goodhart card's account of Hoskin's 1996 chapter and Strathern's 1997 paper is the article's.

**What changed in the cards.** Wikiquote marks Hopper's *most dangerous phrase* as an unsourced variant and lists it
under *Disputed*, with a link to Quote Investigator's post on it, which the anchor did not cite. That post finds the
line in *Computerworld* of January 26, 1976, which reported her saying the most dangerous phrase a data processing
manager can use is *We've always done it that way*. It concludes that she said it more than once, in wording that
varied, and that the 1976 report is the one to cite. The site called the line unsourced in two places. The trap card in
*Computing Quotes* gives the 1976 report now, and *Hers, in words that varied. Cite the 1976 report*. The row in
*Misattributed — Famous Lines Nobody Can Source* is gone: that table is headed *Popular attributions that do not hold
up*, and this one holds up. *Computing Quotes* and *Misattributed* are stamped 2026-12.

**What the census caught.** The two cards' new wording moved nothing, and no query was added: the census stays at 2,463
of 2,485.

**The queue.** The wave took 100 bytes out of the data, and the page has 403 bytes left. All 250 spans and 2,012 of the
2,056 anchors carry a December check. Of the 44 checked in November, 41 cite other sites, most of them through search
results. The ones whose own pages can be fetched come next, a site at a time: NIST SP 800-38D and the three ATT&CK
anchors, KB 929833 and Bianco's post, then the rest. The Inno Setup page is tried again with them. Three cite Learn and
wait, as §233 says.

## 241. What shipped — the two-hundred-and-thirty-sixth wave, six anchors read at their own pages and two cards corrected

Recorded below as *Session — the two-hundred-and-thirty-sixth wave, six anchors read at their own pages, the pyramid's
hash layer dated and DET0382's sources named*. §240's queue put the anchors whose own pages can be fetched next, a site
at a time: NIST SP 800-38D, the three ATT&CK anchors, KB 929833 and Bianco's post. All six had been checked in November
through search results. Each cites the pages read on December 14 now.

**What was read.** 18 copies fetched on December 14, with the plain client:

- from NIST, 4: SP 800-38D's PDF and its page on csrc.nist.gov, and the two pre-draft calls for comments on its Rev. 1;
- from MITRE ATT&CK, 6: the pages for T1055, T1055.012, T1574.001 and T1574.002, the April 2025 release notes, and the
  detection strategy DET0382;
- from Microsoft, 3: the Sysmon page on Learn, the Sysinternals Blog's post on Sysmon v13.00, and KB 929833 on the
  support site;
- and 5 more: Netwrix's post on Sysmon 13, Bianco's post and the diagram in it, the SANS Internet Storm Center diary the
  threat anchor cited, and FalconForce's post on medium.com.

Two were not read. isc.sans.edu sent the client to a page saying its address was temporarily locked out, and medium.com
answered with status 403. Neither was tried again. Bianco's diagram is an image, and it was viewed: its six layers and
their labels are the card's table, word for word.

**What held.** Section 8.3 of SP 800-38D caps the authenticated encryption function at 2^32 invocations per key unless
an implementation uses only 96-bit initialization vectors from the deterministic construction, which is the card's cap
on random 96-bit nonces. NIST's first pre-draft call for Rev. 1, of January 6, 2025, repeats that limit for the random
method. The second, of June 1, 2026, proposes a wider variant, wGCM, and says no draft document exists yet. The anchor
had cited *its Rev. 1 draft*; it cites the first call by its date now. ATT&CK lists Process Hollowing as T1055.012, a
Windows sub-technique of T1055 at version 2.0. Its April 2025 notes say version 17 revoked DLL Side-Loading and merged
it into the technique renamed from DLL Search Order Hijacking to DLL, and T1574.002's page now forwards to T1574.001.
Sysmon's page gives event 8 as CreateRemoteThread and event 25 as ProcessTampering, raised when hiding techniques such
as *hollow* and *herpaderp* are detected. The Sysinternals Blog announced event 25 with Sysmon v13.00 on January 11,
2021, and Netwrix says the default installation does not log it until the configuration has a filter for it. KB 929833
says to run DISM before the System File Checker, because DISM provides the files it repairs with. It no longer ties that
order to a Windows version, and its *Applies to* list runs from Vista to Windows 11, so the anchor's *on Windows 8 and
later* is gone. Bianco posted the Pyramid of Pain on March 1, 2013.

**What changed in the cards.** Two cards said less than their pages.

- *Detection Tuning & the Pyramid of Pain* called its six-layer table Bianco's 2013 model. His post was updated on
  January 17, 2014, to add a level for hashes, so the 2013 pyramid had five layers. The card says *Bianco's model (2013,
  with hash values added in 2014)* now.
- *Process Injection, Hollowing & DLL Side-Loading* said MITRE's detection strategy for process hollowing is built on
  Sysmon events 8 and 10. DET0382's one analytic, AN1076, also reads event 1, process creation, and a kernel trace of
  the calls that unmap and rewrite the child process. The card says *events 1, 8 and 10 and a kernel trace of the
  hollowing calls* now.

Both topics are stamped 2026-12. The wave's first gate run was stopped by hand before it finished, when the second
correction was found, and the gates ran again on both.

**What the census caught.** The two cards' new wording moved nothing, and no query was added: the census stays at 2,463
of 2,485.

**The queue.** The wave added 127 bytes to the data, and the page has 276 bytes left. All 250 spans and 2,018 of the
2,056 anchors carry a December check. Of the 38 checked in November, 35 cite other sites, most of them through search
results. The ones whose own pages can be fetched come next, a site at a time: the three cryptography anchors in `sec`
(EFF's DES Cracker pages, the ROBOT paper with CERT/CC's note, and the record of Kocher's timing paper), then the two in
`linux` (man7.org's mkinitrd page and libvirt's network XML documentation), then the rest. Three cite Learn and wait, as
§233 says.

## 242. What shipped — the two-hundred-and-thirty-seventh wave, the cryptography and Linux anchors read at their own pages

Recorded below as *Session — the two-hundred-and-thirty-seventh wave, the cryptography and Linux anchors read at their
own pages*. §241's queue put the three cryptography anchors in `sec` next, then the two in `linux`. All five had been
checked in November through search results. Each cites the pages read on December 14 now.

**What was read.** 16 copies fetched on December 14, with the plain client:

- from EFF, 2: the DES Cracker page and its FAQ of July 16, 1998, both on w2.eff.org;
- for ROBOT and Bleichenbacher, 4: the USENIX Security 2018 paper page, robotattack.org, CERT/CC's note VU#144389, and
  Springer's record of the CRYPTO '98 paper;
- for the side channels, 5: Springer's records of Kocher's CRYPTO '96 paper, the CRYPTO '99 paper on differential power
  analysis, and the EUROCRYPT '97 and *Journal of Cryptology* papers by Boneh, DeMillo and Lipton, and Boneh's abstract
  page at Stanford;
- and 5 more: Wikipedia's article on the EFF DES cracker, mkinitrd(8) on man7.org and on manpages.debian.org, and
  libvirt's network XML page and release notes.

All 16 were read. CERT/CC's server sent its page as gzip data the client did not unpack, so the copy was unpacked by a
separate script before it was read.

**What held.** EFF's FAQ says the machine started on Monday, July 13, 1998, found the key at 5:03 PM Pacific on
Wednesday, July 15, and took 56 hours. Its DES Cracker page says that on January 19, 1999, distributed.net and the
machine won DES Challenge III in 22 hours and 15 minutes. The USENIX page names Böck, Somorovsky and Young and opens
with Bleichenbacher's 1998 attack on PKCS #1 v1.5 padding. Springer's record of that paper gives SSL 3.0 as its example
of a vulnerable protocol, which is the card's *in SSL*. CERT/CC's note was first published on December 12, 2017.
Springer's records place Kocher's timing paper at CRYPTO '96, the power analysis paper by Kocher, Jaffe and Jun at
CRYPTO '99 with DES among its keywords, and Boneh, DeMillo and Lipton at EUROCRYPT '97 and in volume 14 of the *Journal
of Cryptology* in 2001. That abstract says a single erroneous signature exposes the key of an RSA implementation based
on the Chinese Remainder Theorem, and Stanford's page says the same. Both man pages describe mkinitrd as *a compat
wrapper, which calls dracut to generate an initramfs*. libvirt's page says forward mode `open` routes guest traffic as
`route` does but adds no firewall rules, *Since 2.2.0*, and the release notes date 2.2.0 to September 2, 2016.

**What changed in the cards.** No visible text. Two anchors cite less than they did. The ROBOT anchor drops Rapid7's
post of December 2017, which was not fetched. The libvirt anchor drops *later libvirt stopped enabling IP forwarding for
it*. Neither the network XML page nor the release notes say so, and no card uses it. The notes' only later change to
`open` is in 10.8.0 of October 1, 2024, which lets such a network have no address on the host.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave added 28 bytes to the data, and the page has 248 bytes left. All 250 spans and 2,023 of the
2,056 anchors carry a December check. Of the 33 checked in November, 30 cite other sites, most of them through search
results. A test fetch of Cisco's document on administrative distance was answered on December 14 with status 403, so the
five that cite Cisco's documents and community threads (three in `net`, two in `ops`) wait for pages that can be read.
Next come the two in `mind`, the one in `philosophy` and the XLOOKUP anchor in `shortcut`, whose NHS, NIMH, PMC, MIT and
Microsoft support pages answer, then the rest. Three cite Learn and wait, as §233 says.

## 243. What shipped — the two-hundred-and-thirty-eighth wave, the mind, Epicurus and XLOOKUP anchors read at their own pages

Recorded below as *Session — the two-hundred-and-thirty-eighth wave, the mind, Epicurus and XLOOKUP anchors read at
their own pages*. §242's queue put the two anchors in `mind`, the one in `philosophy` and the XLOOKUP anchor in
`shortcut` next. All four had been checked in November through search results. Each cites the pages read on December 14
now.

**What was read.** 21 copies fetched on December 14, with the plain client:

- for the four anchors, 11: the NHS pages on low mood and on depression in adults, NIMH's depression publication, the
  COBRA paper on PubMed and its full text on PMC, the Letter to Menoeceus at MIT's Internet Classics Archive,
  Wikipedia's *Tetrapharmakos*, which redirects to its *Principal Doctrines* article, Microsoft Support's XLOOKUP page
  and its page on the #NAME? error, and two addresses of its page on the `_xlfn.` prefix;
- for anchors that still wait, 10: van Dongen's 2016 paper on PubMed, at its DOI and at cell.com, the 2024 review by
  Qazi and colleagues at Frontiers and on PMC, Learn's pages on Win32 apps in Intune and on Group Policy processing,
  Inno Setup's command-line page at two addresses, and Cisco's document on administrative distance.

16 were read. pubmed.ncbi.nlm.nih.gov answered both PubMed pages with status 203 and a page that checks for a browser,
so the COBRA paper's record came through NCBI's E-utilities, the interface NCBI documents for programs. cell.com and
cisco.com answered 403, and jrsoftware.org reset the connection on the command-line page while its frameset page loaded.
None of the three was tried again. The E-utilities also gave van Dongen's abstract and the review's record, Europe PMC's
search listed no open copy of van Dongen's paper, Crossref answered 429 and was not asked again, and Learn's search was
asked eight times for the Group Policy and return-code wording.

**What held.** The NHS low mood page, last reviewed on July 29, 2026, says to see a GP if *you've had a low mood for
more than 2 weeks*, if *you're struggling to cope with a low mood* or if *things you're trying yourself are not
helping*. NIMH's publication asks for symptoms *most of the day, nearly every day, for at least 2 weeks*, one of them a
depressed mood or a loss of interest or pleasure. The E-utilities record gives the COBRA paper as *The Lancet*
2016;388(10047):871–80, a non-inferiority trial of behavioral activation from junior mental health workers against CBT,
measured on the PHQ-9 at 12 months, and the PMC text says it worked *with no lesser effect than CBT has and at less
cost*. MIT's copy is *Translated by Robert Drew Hicks* and has the card's sentence on the prodigal word for word, and
bread and water that *confer the highest possible pleasure when they are brought to hungry lips*. Wikipedia gives the
four-part cure *as expressed by Philodemos, and preserved in a Herculaneum Papyrus (1005, 5.9–14)*, as a summary of the
first four doctrines. Microsoft's XLOOKUP page notes that *XLOOKUP is not available in Excel 2016 and Excel 2019*,
though a workbook using it can reach those versions from someone with a newer one. Its #NAME? page lists typos,
undefined names, missing quotation marks, a missing colon and add-ins, and no function too new for the version. Both
addresses of its page on the `_xlfn.` prefix now redirect to *Detect formula errors in Excel*, which says #NAME? *is
displayed when Excel does not recognize text in a formula*, a misspelled function's name among its examples.

**What changed in the cards.** No visible text. Three sources leave the anchors. The NHS depression page says it is
important to seek help from a GP *if you think you may be depressed* and gives no length. The NIHR summary of COBRA was
not fetched. The Epicurus anchor had leaned on course readers and on *general knowledge*. Its *Philodemus of Gadara*
becomes the cure *as Philodemus gave it, preserved in Herculaneum Papyrus 1005*, which is what the article says; the
card's *preserved in the writings of the Epicurean Philodemus* needed nothing. The XLOOKUP anchor names Excel 2016 and
2019, as Microsoft's note does, and gives #NAME? as Excel's answer to a function name it does not recognize. The card's
*shows #NAME?* rests on the two pages together, since no page read says it of XLOOKUP. The COBRA anchor now spells
*behavioral* the American way.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave took 69 bytes out of the data, and the page has 317 bytes left. All 250 spans and 2,027 of the
2,056 anchors carry a December check. Of the 29 checked in November, 26 cite other sites. Four of those wait on pages
this wave read. The abstract of van Dongen's study in `productivity` confirms its design but not the card's 90
picture-location pairs or 35 minutes of cycling, cell.com refused the full text and no open copy is listed. Learn's
Win32 page says Intune adds default return codes but does not list them. Learn's page on Group Policy processing says an
enforced link wins, but the `infra` anchor's *older documentation* still needs its page. Inno Setup's page reset the
connection. The five Cisco anchors wait as §242 says. Next come the NIS2 and Form 8-K anchors in `ops`, the TIA-568
anchor in `net`, the Pathfinder and ECC anchors in `cs` and the Backblaze anchor in `hw`, whose pages were found and
read while this wave's gates ran. Three cite Learn and wait, as §233 says.

## 244. What shipped — the two-hundred-and-thirty-ninth wave, six anchors in ops, net, cs and hw read at their own pages

Recorded below as *Session — the two-hundred-and-thirty-ninth wave, six anchors in ops, net, cs and hw read at their own
pages*. §243's queue put the NIS2 and Form 8-K anchors in `ops`, the TIA-568 anchor in `net`, the Pathfinder and ECC
anchors in `cs` and the Backblaze anchor in `hw` next. All six had been checked in November through search results. Each
cites the pages read on December 14 now.

**What was read.** 20 copies fetched on December 14, with the plain client:

- for NIS2, 7: EUR-Lex's text of the Directive, ENISA's NIS2 page and the address search results gave for its
  incident-reporting infographic, the Commission's NIS2 page, Wikipedia's NIS2 article, a Luxembourg regulator's page,
  and Article 23 as springlex.eu reproduces it from the Official Journal;
- for Form 8-K, 4: the Federal Register's record of the SEC's final rule through its API, the rule's text on
  federalregister.gov, the PDF on govinfo.gov that the record links, and the SEC staff statement of May 21, 2024;
- and 9 more: Wikipedia's articles on ANSI/TIA-568 and the Hamming code, its ECC memory article twice, Cornell's course
  copies of Mike Jones's and Glenn Reeves's Pathfinder accounts, Backblaze's SMART posts of 2014 and 2016, and Gleb
  Budman's SNIA deck of 2016.

14 were read. EUR-Lex answered with status 202 and a page that checks for a browser, and sec.gov answered 403; neither
was tried again. federalregister.gov sent the request for the rule's text to a page saying that programmatic access is
limited to its developer interfaces, and the record from that interface links the PDF on govinfo.gov, which was read.
ENISA's infographic and the regulator's page answered 404. Wikipedia answered the first request for the ECC memory
article with 429 and a later one with the article.

**What held.** Article 23 has essential and important entities notify their CSIRT or competent authority of a
significant incident: an early warning *without undue delay and in any event within 24 hours of becoming aware*, an
incident notification within 72 hours, and *a final report not later than one month after the submission of the incident
notification*. The pages from ENISA, the Commission and Wikipedia give no deadlines. The Federal Register's record dates
the rule to August 4, 2023, 88 FR 51896, effective September 5, 2023, and the PDF's amended instruction says *A report
pursuant to Item 1.05 is to be filed within four business days after the registrant determines that it has experienced a
material cybersecurity incident*. Wikipedia says *ANSI/TIA-568 recommends the T568A pinout for horizontal cables*, and
that the two pinouts exchange pairs 2 and 3, which its wiring table puts on pins 1, 2, 3 and 6, the transmit and receive
pins of 10BASE-T and 100BASE-TX. Jones's account of December 7, 1997, retells David Wilner's keynote at the IEEE
Real-Time Systems Symposium: the high-priority information bus task blocked on a mutex the low-priority meteorological
task held, the medium-priority communications task ran in between, a watchdog reset the system, and *A short C program
was uploaded to the spacecraft*, after which *No more system resets occurred*. Reeves's reply of December 15 gives the
fix as changing *the creation flags for the semaphore so as to enable the priority inheritance*. The Hamming code
article calls a Hamming code extended by one parity bit SECDED and names (72,64) among the forms common in memory, and
the ECC memory article gives DDR to DDR4 a 72-bit word of 64 data bits and 8 check bits. Backblaze's post of November
12, 2014, names SMART 5, 187, 188, 197 and 198, and its post of October 6, 2016, gives 76.7% of failed drives with one
or more above zero, 23.3% with none and 4.2% of operational drives. Budman's deck repeats the 76.7% and the 4.2%, for
operational drives as of July 31, 2016.

**What changed in the cards.** No visible text. Sources that were not read leave the anchors: ENISA's infographic, the
summaries from PwC, EY and Deloitte, the SEC staff statement, the cable vendors' guides, AMD's application note,
Wisconsin's course notes and the memory-controller patents. The TIA-568 anchor says *recommends* and *horizontal
cables*, as the article does, where it said *prefers* and *horizontal cabling*.

**What one page added.** The ECC memory article also says that DDR5 splits the bus into two 32-bit subchannels, so its
ECC memory is two 40-bit channels of 32 data and 8 check bits each. The card's *SECDED (72,64)* row and its *an eighth
check bit to each 64* hold from DDR to DDR4, and not for DDR5. The anchor moved to December on what the articles say of
DDR to DDR4, and the next wave corrects the card and its fact.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave took 126 bytes out of the data, and the page has 443 bytes left. All 250 spans and 2,033 of the
2,056 anchors carry a December check. Of the 23 checked in November, 20 cite other sites. Next comes the ECC card's DDR5
correction in `cs`, then three in `military`. FM 5-0 of November 2024, with its change of August 2025, superseded the
*2022 planning manual* the METT-TC row names, and still writes METT-TC (I). The date-time group's anchor names no source
yet. ATP 4-02.2 of July 2019 gives the nine-line request's lines in the card's order, but neither it nor the 2025
*Ranger Medic Handbook*'s page on the request says that lines 1 to 5 go first. Three cite Learn and wait, as §233 says.

## 245. What shipped — the two-hundred-and-fortieth wave, the ECC card corrected for DDR5 and two military anchors read at their own pages

Recorded below as *Session — the two-hundred-and-fortieth wave, the ECC card corrected for DDR5, FM 5-0's 2024 edition
named and the date-time group sourced*. §244's queue put the ECC card's DDR5 correction in `cs` next, then three anchors
in `military`: the METT-TC row's, the date-time group's and the nine-line request's. The three had been checked in
November, two through search results and one with no source at all. Two cite the pages read on December 14 now, and the
nine-line anchor waits.

**What was read.** 8 copies fetched on December 14, with the plain client:

- from armypubs.army.mil, 4: FM 5-0 and ATP 4-02.2 as PDFs, the site's list of soldier training publications, and its
  record for STP 21-1-SMCT, the *Soldier's Manual of Common Tasks, Warrior Skills, Level 1*;
- and 4 more: Wikipedia's date-time group article, the page of the 2025 *Ranger Medic Handbook* on jsomonline.com that
  gives the nine-line request, an army.mil article on the request, and a card for it on Joint Base Langley-Eustis's
  site.

6 were read. army.mil and jble.af.mil answered 403, and neither was tried again. The record dates STP 21-1-SMCT to
November 20, 2025, and lists it as active; its file was not fetched, as nothing on the record says it is cleared for
public release. The ECC card's correction rests on the ECC memory article §244 read.

**What held.** FM 5-0's cover reads *November 2024, Incorporating Change 1, August 2025*, and says it supersedes FM 5-0
of May 16, 2022. It gives the mission variables as mission, enemy, terrain and weather, troops and support available,
time available, civil considerations, *and integrated into the other variables, informational considerations, remembered
with the mnemonic METT-TC (I)*, and puts each CCIR in one of two categories, priority intelligence requirements and
friendly force information requirements. Wikipedia's article gives the US military form as *DD HHMM (SS) Z MON YY*, and
its list of zone letters gives Z as UTC±0, *Zulu time*. ATP 4-02.2 of July 2019 gives the nine lines in the card's order
in its Table C-1. The *Ranger Medic Handbook*'s page lists the same nine lines and says that casualty evacuation
requests *typically consist of the first 5 lines of a MEDEVAC request*. Neither says that lines 1 to 5 go first on every
request, with 6 to 9 allowed while the aircraft is on its way, which is what the card says.

**What changed in the cards.** Two cards were corrected.

- *Modular Arithmetic — The Clock Maths Behind Hashing, Checksums & Crypto* gave the SECDED (72,64) row's use as *ECC
  memory*, and its verdict said that ECC memory adds an eighth check bit to each 64. Both hold from DDR to DDR4. The row
  says *ECC memory up to DDR4* now, and the verdict adds that DDR5 gives each 32-bit half of the bus 8 check bits. The
  anchor's fact names both.
- *MDMP & the OPORD — The Planning Cycle and the Five-Paragraph Order* named *the 2022 planning manual* as the one
  writing METT-TC(I). FM 5-0 of November 2024 superseded it and still writes the mnemonic, so the row names *the 2024
  planning manual* now. Its anchor cites FM 5-0 itself, where it cited training material and Army.mil articles as quoted
  in search results.

Both topics are stamped 2026-12. The date-time group's anchor said its shape was written from general knowledge; it
cites Wikipedia's article now, and the card did not change.

**What the census caught.** The two cards' new wording moved nothing, and no query was added: the census stays at 2,463
of 2,485.

**The queue.** The wave added 172 bytes to the data, and the page has 272 bytes left. All 250 spans and 2,035 of the
2,056 anchors carry a December check. Of the 21 checked in November, 18 cite other sites. The nine-line anchor waits for
a current page that states the first-five rule. Next come the five anchors in `net` and `ops` whose sources are mostly
Cisco's documents and community forums, on a site that has answered the client with 403: Wikipedia's article on
administrative distance gives the first of them the same defaults, and its Cisco Discovery Protocol article gives part
of a second. Three cite Learn and wait, as §233 says.

## 246. What shipped — the two-hundred-and-forty-first wave, five anchors in net and ops read at pages other than Cisco's own

Recorded below as *Session — the two-hundred-and-forty-first wave, the five Cisco anchors in net and ops read at
Wikipedia, Cisco's firewall documentation and two training sites*. §245's queue put the five anchors in `net` and `ops`
whose sources were mostly Cisco's documents and community forums next. All five had been checked in November through
search results. Each cites the pages read on December 14 now.

**What was read.** 11 copies fetched on December 14, with the plain client:

- from Wikipedia, 3: the articles on administrative distance, the Cisco Discovery Protocol and the Link Layer Discovery
  Protocol;
- from Cisco, 2: the Secure Firewall documentation's page on the Auto-MDI/MDIX feature, and a Cisco Community thread on
  LLDP's timers;
- and 6 more: ipcisco.com's lessons on configuring CDP and LLDP, networklessons.com's lesson on Cisco IOS syslog
  messages, Tenable's copy of the CIS benchmark item that sets `logging trap informational`, Extreme Networks' table of
  default LLDP settings, and the section of O'Reilly's *Cisco IOS Cookbook* on restricting what is sent to the syslog
  server.

9 were read. community.cisco.com and oreilly.com answered 403, and neither was tried again.

**What held.** Wikipedia's table of Cisco's default administrative distances gives a directly connected interface 0, a
static route 1, external BGP 20, internal EIGRP 90, OSPF 110, IS-IS 115, RIP 120 and internal BGP 200. Cisco's Secure
Firewall page says that Auto-MDI/MDIX *requires either speed or duplex to be set to auto-negotiate*, that fixing both
disables it, and that at 1000 and full the interface always auto-negotiates, so the feature stays on. Wikipedia's CDP
article says *By default, CDP announcements are sent every 60 seconds* and gives the hold time's default as 180 seconds.
ipcisco.com's LLDP lesson says *LLDP is disabled by default*, that `lldp run` turns it on, and that the timer's default
is 30 and the holdtime's 120; Extreme Networks' table gives the same 30 and 120 seconds. networklessons.com's syslog
lesson lists the eight IOS keywords from emergencies at 0 to debugging at 7, and its `show logging`, run before any
server or level is set, reports *Trap logging: level informational*. It reads *%LINEPROTO-5-UPDOWN* as the facility,
severity 5 and the mnemonic UPDOWN, *for interfaces that go up or down*, and calls *%LINK-3-UPDOWN* *an important event
with severity level 3*.

**What did not.** ipcisco.com's CDP lesson gives CDP's holdtime a default of 120 seconds, where Wikipedia gives 180, and
the anchor does not cite it. Tenable's copy of the CIS item gives the `logging trap` setting's default value as
*Disabled*, with no level; the card's *informational* rests on the lesson's `show logging`. Wikipedia's LLDP article
gives no timers. The lesson's UPDOWN examples show an interface coming up, not going down.

**What changed in the cards.** No visible text. Sources that were not read leave the anchors: Cisco's document 15986,
the Cisco Community threads, the CCNA study guides, the O'Reilly cookbook and the Catalyst 3750 system message guide.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave took 54 bytes out of the data, and the page has 326 bytes left. All 250 spans and 2,040 of the
2,056 anchors carry a December check, and every one in `net`. Of the 16 checked in November, 13 cite other sites. Next
comes the malware-removal card in `ops`, which needs a correction: CompTIA's objectives for 220-1202, document version
4.0, number objective 2.6 from 1 to 10 and add *Reimage/reinstall* to remediation, where the card and its anchor give
seven steps for both exams. Professor Messer's pages for 220-1102 and 220-1202 have been read for it. Three cite Learn
and wait, as §233 says.

## 247. What shipped — the two-hundred-and-forty-second wave, the malware-removal card corrected for 220-1202

Recorded below as *Session — the two-hundred-and-forty-second wave, the malware-removal card corrected for CompTIA's
220-1202 objectives*. §246's queue put the malware-removal card in `ops` next. Its anchor had been checked in November
through search results that quoted Professor Messer's pages and study sites. It cites CompTIA's own documents and
Messer's pages, read on December 14, now.

**What was read.** 6 copies fetched on December 14, with the plain client, all of them read:

- from CompTIA, 4: its page for A+ Core 2 V15, and three PDFs from the address its downloads are served from: the
  220-1202 exam objectives at document version 4.0, a draft of them at version 1.1, and a summary of what changed from
  220-1102 to 220-1202;
- from Professor Messer, 2: his pages on removing malware for 220-1102 objective 3.3 and for 220-1202 objective 2.6.

**What held.** The change summary sets 220-1102's objective 3.3, *use best practice procedures for malware removal*,
beside 220-1202's 2.6, *implement procedures for basic small office/home office (SOHO) malware removal*, and gives 3.3
as the card's seven steps in the card's order, with remediation's two parts, updating the anti-malware software and the
scan and removal techniques, as 4a and 4b. Messer's page for 220-1102 says *The best practice almost universally is to
delete everything on a system, and either install from the original installation media, or reinstall from a known good
backup*, and his page for 220-1202 says the same. CompTIA's page gives Core 2 V15 a launch date of March 25, 2025.

**What changed.** The 220-1202 list adds a third part to remediation, *Reimage/reinstall*. The objectives at version 4.0
number the list from 1 to 10, remediation's three parts among them; the draft at version 1.1 and the change summary
number it from 1 to 7, with the parts as a, b and c. The card gave seven steps for both exams and set wiping and
reinstalling outside the list: *The seven steps are for the machine that cannot be rebuilt today*. Now:

- the description says that 220-1202 numbers the steps 1 to 10, counting step 4's parts;
- the fourth row says that 220-1202 adds reimage or reinstall;
- the verdict says that 220-1202 put wiping and reinstalling in step 4, and that the scan is for the machine that cannot
  be rebuilt today.

The anchor's fact names both exams' lists, and its source names the documents read. The topic, *Incident Response
Lifecycle — PICERL*, is stamped 2026-12.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave added 163 bytes to the data, and the page has 163 bytes left. All 250 spans and 2,041 of the
2,056 anchors carry a December check, and every one in `ops`. Of the 15 checked in November, 12 cite other sites. Next
comes the renewal anchor in `eng`, whose card gives what each certification body's pages said in November 2026:
CompTIA's four pages, ISC2's member policies, GIAC's renewal page, AWS's recertification page, Google Cloud's page for
the Associate Cloud Engineer and Microsoft Learn's renewal page. Three cite Learn and wait, as §233 says.

## 248. What shipped — the two-hundred-and-forty-third wave, the certification renewal card read again and its Google Cloud row corrected

Recorded below as *Session — the two-hundred-and-forty-third wave, the certification renewal card read again at each
body's pages*. §247's queue put the renewal anchor in `eng` next. Its card, *What Each Certification Costs to Keep, Not
Just to Earn*, gives what each certification body's own pages said in November 2026, and its anchor cites pages at six
sites. Each was read again on December 14.

**What was read.** 16 copies fetched on December 14, with the plain client, all of them read:

- from CompTIA, 11: its Continuing Education Overview and the index of its learning pages; its pages on renewal fees, on
  renewing several certifications, on the renewal options, and its FAQ; its three pages on renewing with a single
  activity, by a higher-level certification, the latest exam or a CertMaster CE course; and the index of its pages on
  renewing with several activities, with the page on training and higher education;
- from ISC2, 1: its member policies;
- from GIAC, 1: its renewal page;
- from AWS, 1: its recertification page;
- from Google Cloud, 1: its page for the Associate Cloud Engineer;
- from Microsoft Learn, 1: its page on renewing a Microsoft certification.

**What held.**

- CompTIA's overview says A+, Network+, Security+, Linux+, PenTest+, CySA+ and SecurityX *expire three years from the
  date you earn them*. The training and higher education page's row *Total CEUs required for renewal* gives A+ 20,
  Network+ 30, Security+ 50, Linux+ 50, PenTest+ 60, CySA+ 60 and SecurityX 75. The fees page gives the CE fee as $75
  for A+ and $150 for the other six, paid only when renewing by uploading CEUs, and only for the highest-level
  certification when several are renewed.
- CompTIA's page on a higher-level certification says that SecurityX *Fully renews* CySA+, PenTest+, Security+, Network+
  and A+, and that CySA+ fully renews PenTest+, Security+, Network+ and A+, with PenTest+ marked: *CEUs are provided
  when CySA+ certification is initially earned by passing the exam*. Its page on renewing several certifications says
  that renewing either of CySA+ and PenTest+ does not renew the other. The card's verdict names Security+, Network+ and
  A+ under CySA+, and holds either way.
- ISC2's member policies give the CISSP 120 CPE credits, 90 of them Group A, and in 4.2.1 an Annual Maintenance Fee of
  U.S. $135. GIAC's page says *collect 36 credits over four years*, with a renewal maintenance fee.
- AWS's page renews a certification for 3 more years by the latest version of its exam or a higher one, such as the
  Professional exam for Solutions Architect – Associate; it lets an associate certification be maintained for 1 more
  year on AWS Skill Builder, with a paid subscription; and the exams can be taken with the 50% discount voucher.
- Microsoft Learn's page renews associate, expert and specialty certifications annually and for free, by an open-book
  online assessment taken in a six-month eligibility window, and passing extends the certification one year from its
  expiration date. *Fundamentals certifications do not expire.*

**What changed.** Google Cloud's page gives three ways to renew the Associate Cloud Engineer, and the card set all three
under its 3 years. The standard exam, at $125, and the one-hour renewal exam, at $75, each give 3 years. The designated
courses and skill badges in Google Skills give *Validity period: 1 year*, and count only when completed in the last year
of the certification's active date. Now:

- the row says that the standard exam or a shorter renewal exam renews it, and that the courses and skill badges renew
  it for 1 year;
- its upkeep gives $75 for the renewal exam beside $125 for the standard exam;
- the description says December 2026.

The anchor's fact gives the Google Cloud terms the same way. It names the pages read: the Continuing Education Overview
for the three-year term, where it had named a renewal policy that was not fetched, and the training and higher education
page for the CEUs, where it had named a page on earning them. It is checked 2026-12. The topic, *Cert Roadmaps —
Choosing a Path*, was already stamped 2026-12.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave added 28 bytes to the data, and the page has 135 bytes left. All 250 spans and 2,042 of the
2,056 anchors carry a December check, and every one in `eng`. Of the 14 checked in November, 11 cite other sites. Next
comes the exercise card in `productivity`, *Exercise and Studying*. Its anchor quotes van Dongen and colleagues' 2016
paper in Current Biology and a 2024 meta-analysis in Frontiers from search results, and neither page was fetched. Three
cite Learn and wait, as §233 says.

## 249. What shipped — the two-hundred-and-forty-fourth wave, the exercise card read at its papers and its after-learning effect added

Recorded below as *Session — the two-hundred-and-forty-fourth wave, the exercise card read at its two papers*. §248's
queue put the exercise card in `productivity` next, *Exercise and Studying: the Header's Two Numbers, and the One That
Has a Study Behind It*. Its anchor had quoted van Dongen and colleagues' 2016 paper in Current Biology and Qazi and
colleagues' 2024 meta-analysis in Frontiers in Cognition from search results, and neither page was fetched.

**What was read.** 5 copies fetched on December 14, with the plain client, 4 of them read:

- from Europe PMC's REST API, 2: its records of the two papers, each with the abstract PubMed holds;
- from EurekAlert, 1: Cell Press's release on the 2016 paper, found by a search;
- from Frontiers, 1: the 2024 meta-analysis in full;
- from PubMed, 1, not read: its record of the 2016 paper answered with a browser check, status 203, and was not tried
  again. Europe PMC's record serves the same abstract.

**What held.** The abstract gives three randomly assigned groups who learned picture-location associations and then
exercised immediately, 4 hours later, or not at all, and a cued-recall test 48 hours later: *performing exercise 4 hr,
but not immediately, after encoding improved the retention of picture-location associations compared to the no-exercise
control group*. Cell Press's release gives the numbers the card uses: 72 participants, 90 picture-location associations
learned over about 40 minutes, and *35 minutes of interval training on an exercise bike at an intensity of up to 80
percent of participants' maximum heart rates*. The Frontiers article, in volume 3 and published April 4, 2024,
meta-analyzes 42 experiments. Exercise before encoding gave d = 0.23, *a small effect size*, and exercise during
encoding d = −0.04: *long-term episodic memory is not influenced by exercise when performed simultaneously with
encoding*.

**What changed.** The same article gives exercise after encoding d = 0.33, *a small-to-medium effect size*, larger than
the effect before it. The card named only the effects before and during. Now:

- the second row says the meta-analysis found a small benefit from exercise shortly before learning or after it, and
  none from exercise during it;
- the verdict says that moving shortly before a study session or after it may help a little.

The first row's status stays: the four-hour timing rests on one experiment, and the meta-analysis does not test it. The
anchor's fact adds the effect after encoding, and its source names the pages read. The topic, *Sleep — Where the
Studying Actually Sticks*, is stamped 2026-12.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave added 37 bytes to the data, and the page has 98 bytes left. All 250 spans and 2,043 of the 2,056
anchors carry a December check, and every one in `productivity`. Of the 13 checked in November, 10 cite other sites.
Next come the two silent-install anchors in `endpoint`, for Inno Setup's switches and NSIS's `/S`. jrsoftware.org reset
the connection again on December 14, and NSIS's own site refused in November, so they are read at Splashtop's
silent-install guide and NC State's Silent Installer Tips, which give both. Three cite Learn and wait, as §233 says.

## 250. What shipped — the two-hundred-and-forty-fifth wave, three `endpoint` anchors read at sites other than the ones that refused

Recorded below as *Session — the two-hundred-and-forty-fifth wave, the silent-install and return-code anchors read at
four other pages*. §249's queue put the two silent-install anchors in `endpoint` next, and the return-codes anchor that
waited after them was taken with them.

- The first two sit on the card *MSI vs EXE*, whose EXE row gives `/VERYSILENT` for Inno Setup and a case-sensitive `/S`
  for NSIS. The Inno Setup anchor cited jrsoftware.org, read in November. The NSIS anchor quoted the NSIS wiki from
  search results, because the manual's page had refused.
- The third sits on the card *Return Codes Are a Contract You Configure*. It gives the five return codes Intune adds to
  a new Win32 app, and it had quoted AdminStudio's and Patch My PC's documentation and a PowerShell Gallery module from
  search results.

**What was read.** 6 copies fetched on December 14, with the plain client, 4 of them read:

- from Splashtop, 1: its guide *Silent install EXE: how to find and use the right switches*, dated November 6, 2026;
- from NC State, 1: its *Silent Installer Tips* for packaging applications;
- from the PowerShell Gallery, 1: `Get-DefaultReturnCode.ps1` in the IntuneGraph module, version 0.0.3;
- from Patch My PC, 1: its *Manage Return Codes* page;
- from jrsoftware.org, 1, not read: *Setup Command Line Parameters* reset the connection, as it had in an earlier wave,
  and was not tried again;
- from Flexera, 1, not read: AdminStudio's *Specifying Return Codes* answered 403 and was not tried again, nor at any
  copy of Flexera's documentation hosted elsewhere.

Searches found the pages read. NSIS's own site was not asked again: it had refused, and its wiki is on the same site.

**What held.**

- Splashtop's guide says that Inno Setup's `/SILENT` hides the wizard but still shows a progress window, that
  `/VERYSILENT` hides everything, and that `/SUPPRESSMSGBOXES` suppresses message boxes and `/NORESTART` prevents
  automatic restarts. For NSIS it says *NSIS options are case-sensitive, so the S must be uppercase*, and its table says
  *Case-sensitive: /s does not work*.
- NC State's page lists `/S` under *Command Line Options (these are case sensitive)*, as *Silent install and uninstall
  (must be upper case)*. For Inno Setup it gives `/VERYSILENT /SP- /SUPPRESSMSGBOXES`, with `/NORESTART` to keep the
  installer from restarting the computer.
- The Gallery's function says it gets *the default returncodes for a Win32 Application in Microsoft Intune*, and returns
  0 and 1707 as `success`, 3010 as `softReboot`, 1641 as `hardReboot` and 1618 as `retry`. Patch My PC's page lists the
  same five codes with the same types as *commonly used by default*.

**What changed.** No visible text: each anchor's fact holds at the pages read, which now are its source. The Inno Setup
anchor gives each switch as Splashtop's guide does. It drops the clause that a very silent setup needing a restart
reboots without asking unless `/NORESTART` is given: only jrsoftware.org's page says that, it could not be read, and the
card does not state it. The NSIS anchor says an installer's author can override the switch, in Splashtop's word, where
it said disable. The return-codes anchor drops its note that Microsoft's page was not found listing the defaults, which
had been read in November. All three are checked 2026-12. No topic was stamped.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave took 70 bytes from the data, and the page has 168 bytes left. All 250 spans and 2,046 of the
2,056 anchors carry a December check. Of the 10 checked in November, 7 cite other sites. Next come the two anchors in
`military` on the card *The Programs That Expire With the Uniform, and the Ones That Do Not*. They quoted Military
OneSource, the services' SkillBridge pages, DANTES, the College Board, ACE, OPM, VA.gov and the CFPB from search
results. Three cite Learn and wait, as §233 says.

## 251. What shipped — the two-hundred-and-forty-sixth wave, SkillBridge's approvers corrected and the Group Policy anchor read at Microsoft's pages

Recorded below as *Session — the two-hundred-and-forty-sixth wave, the transition programs card and the Group Policy
anchor*. §250's queue put the two anchors in `military` next, on the card *The Programs That Expire With the Uniform,
and the Ones That Do Not*. They had quoted Military OneSource, the services' SkillBridge pages, DANTES, the College
Board, ACE, OPM, VA.gov and the CFPB from search results. The Group Policy anchor in `infra`, on the card *The Stack
Drawn Twice*, was taken with them. It had quoted an old TechNet page and the Learn module on GPO scope and inheritance
from search results.

**What was read.** 27 copies fetched on December 14 and 15, with the plain client, 17 of them read:

- from Military OneSource, 2: its pages on SkillBridge and on DANTES's education advancement exams;
- from the Bureau of Land Management and the Department of the Interior, 1 each: their pages for SkillBridge interns;
- from Military Times, 1: its report of April 3, 2026 on the Department of the Air Force's new SkillBridge policy;
- from the College Board, 2: CLEP's military retest policy and its page on registering under DANTES;
- from Prometric, 1: its DSST funding guide, a PDF;
- from ACE, 1: its page on military and ACE transcripts;
- from VA Careers, 1: *What to know about new federal resume requirements*;
- from VA.gov, 2: its purchase loan page and its funding fee page;
- from Microsoft, 5: TechNet's *Group Policy Inheritance*, which leads now to Learn's previous versions, dated 2009;
  Learn's *Managing inheritance of Group Policy* of the same set; Learn's *Group Policy scope* and *Group Policy
  processing*, both of 2025; and the Learn module's unit *Implement Group Policy Object scope and inheritance*;
- not read, 10: SkillBridge's own overview and FAQ, which the plain client gets as an empty page without their script;
  af.mil's release, the Navy's SkillBridge page, dantes.mil's DSST page, USAJOBS's page-limit answer and GAO's 2024
  SkillBridge report, each answering 403; OPM's guidance on the two-page limit, served empty; and a DANTES help article
  and a reposted release, each 404. None was tried again.

**What held.**

- Military OneSource gives SkillBridge's industry training, apprenticeships or internships *during the last 180 days of
  military service*. BLM's page says the unit commander is the *first O-4/Field Grade commander in chain of command*.
  The Interior's page says that during SkillBridge *Service members continue to receive military compensation*.
- Military OneSource's exams page says CLEP's fees are DANTES-funded *for the first attempt on all titles only*, and
  DSST's the same. The College Board says DANTES *will only provide funding once for each CLEP exam subject*, and that a
  retake waits three months and is self-paid. Prometric's guide says the candidate who fails a first attempt pays *all
  retest and administration fees*.
- ACE says *The Army, Marine Corps, Navy, and Coast Guard use the JST*, and that the Air Force's transcripts come from
  the Community College of the Air Force or Air University.
- VA Careers says that from September 27, 2025 federal agencies accept resumes of two pages at most, under the Merit
  Hiring Plan, and that USAJOBS stops taking longer ones. A resume that does not comply can remove an applicant from
  consideration.
- VA.gov gives a purchase loan *No down payment as long as the sales price isn't higher than the home's appraised
  value*, a Certificate of Eligibility first, and a funding fee that a Veteran receiving compensation for a
  service-connected disability does not pay.
- TechNet's page says *Enforcing a GPO link works by moving that GPO to the end of the processing order*, that an
  enforced link takes precedence over GPOs linked to child containers, and that blocking inheritance stops every parent
  GPO *except for GPOs that are marked as Enforced*. The module says an enforced GPO *takes the highest level of
  precedence*, and that *An enforced link applies to child containers even when those containers are set to Block
  Inheritance*. Learn's current *Group Policy scope* puts it without the order: an enforced link's settings override
  conflicting non-enforced ones *regardless of their position in the processing order*. The card calls the end of the
  order the older documentation's description, and holds.

**What changed.** Military Times reports the Department of the Air Force's policy in force since March 31, 2026. It
sorts airmen and guardians into categories by rank, each with a maximum number of days and an approver. The first field
grade commander approves only the junior categories. From E-6 and O-4 in the Air Force, and from E-6 and O-1 in the
Space Force, the approver is the first O-6 commander, and the Space Force's top category, E-9 and O-5 and above, goes to
the first general officer. The card's catch gave every service member the first commander at O-4 or above. Now it says
*Approval by the first commander at O-4 or above, at O-6 or above for many Air Force and Space Force ranks, and each
service sets its own limits by rank*. The first anchor's fact says the same, where it had only noted that the Air
Force's policy changed. Both anchors name the sites read, and the Group Policy anchor names the two Microsoft pages it
quotes. All three are checked 2026-12. The topic, *Transitioning Out — The Timeline, and What to Start When*, is stamped
2026-12.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave took 21 bytes from the data, and the page grew by 12: the stamped topic's id joined the
changelog's three for `military` in place of a shorter one. 156 bytes are left. All 250 spans and 2,049 of the 2,056
anchors carry a December check. Of the 7 checked in November, 4 cite other sites, and each of their primary pages
refused or is out of reach: J-7's page at jcs.mil, Boyd's two PDFs, the nine-line's soldier's manual and IdFix's
repository. Next come the J-7 and Boyd anchors in `military`, read at other sites that publish the same facts. Three
cite Learn and wait, as §233 says.

## 252. What shipped — the two-hundred-and-forty-seventh wave, the J-7 anchor read at Wikipedia and Boyd's sketch left waiting

Recorded below as *Session — the two-hundred-and-forty-seventh wave, the J-7 and Boyd anchors*. §251's queue put the J-7
and Boyd anchors in `military` next, to be read at other sites that publish the same facts. The J-7 anchor, on the card
*What Each Number Owns* in *Staff Functions 1–9*, had quoted jcs.mil's J7 page from search results after jcs.mil refused
the fetch with 403. The Boyd anchor, on the card *Two Lines Across the Loop: the Shortcut Experience Buys, and the Reset
You Can Force*, had quoted the Marine Corps University's digitized Boyd collection and Air University Press's errata
page from search results, after both PDFs refused.

**What was read.** 9 copies fetched on December 15, with the plain client, 4 of them read:

- from Wikipedia, 2: *Joint Chiefs of Staff*, where the address *Joint Staff* leads, and *OODA loop*. The first answered
  429, too many requests, and was read when tried once more eight minutes later;
- from Wikimedia Commons, 2: the page of the file *OODA.Boyd.svg* and the drawing itself;
- not read, 5: that first try at Wikipedia; danford.net's copy of *The Essence of Winning and Losing*, its connection
  reset over HTTPS and answering 503 over HTTP; and two DTIC PDFs of Boyd's briefings, each answering 403. None was
  tried again.

**What held.** Wikipedia's article lists the Joint Staff's directorates, and among them *J7 – Joint Force Development*:
*The J-7 is responsible for the six functions of joint force development: Doctrine, Education, Concept Development &
Experimentation, Training, Exercises, and Lessons Learned.* The card says *the joint staff's J7 is joint force
development*, and holds. The anchor's fact names the six functions now. It had given jcs.mil's mission, that J-7
supports the Chairman by training, educating, developing, designing and adapting the joint force. No page read gives
that clause, and the fact drops it. The anchor names the article and is checked 2026-12.

**What waited.** Commons describes its drawing, made by Patrick Edwin Moran in 2008, as the *Full diagram originally
drawn by John Boyd for his briefings*. It has *Implicit guidance & control* twice: from Orient back to Observe, and from
Orient over Decide to Act. Neither page names the briefing. Wikipedia's article lists *The Essence of Winning and
Losing*, dated June 28, 1995, only in its bibliography, as *A supposed five-slide set by Boyd*. The card puts the sketch
in that briefing, of 1995, and no page read this wave ties the two. The briefing's own copies at the Marine Corps
University, Air University, danford.net and DTIC refused or were down. The anchor stays checked 2026-11.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave took 20 bytes from the data, and 176 are left. All 250 spans and 2,050 of the 2,056 anchors
carry a December check. Of the 6 checked in November, 3 cite other sites: Boyd's sketch, the nine-line's training
material and IdFix's repository. Next comes the nine-line anchor in `military`, and Boyd's with it. While this wave's
gates ran, an edition of *The Essence of Winning and Losing* turned up on the site of Chet Richards, who worked with
Boyd on the briefing. Three anchors cite Learn and wait, as §233 says.

## 253. What shipped — the two-hundred-and-forty-eighth wave, the nine-line read in the Army's combat lifesaver subcourse and Boyd's sketch in an edition of his briefing

Recorded below as *Session — the two-hundred-and-forty-eighth wave, the nine-line and Boyd anchors*. §252's queue put
the nine-line anchor in `military` next, and Boyd's with it. The nine-line anchor, on the card *The 9-Line MEDEVAC
Request: What the Aircraft Needs First Goes First*, had quoted Army and Air Force training material and the Ranger Medic
Handbook from search results. Boyd's, on the card *Two Lines Across the Loop: the Shortcut Experience Buys, and the
Reset You Can Force*, had quoted the Marine Corps University's and Air University's copies of the briefing from search
results.

**What was read.** 13 copies fetched on December 15, with the plain client, 10 of them read:

- from Integrated Publishing's reproduction of the Army's combat lifesaver subcourse IS0871, 6: the subcourse's index
  and the five pages of lesson 8, *Requesting Medical Evacuation*, that give the request and its nine lines;
- from the site of Chet Richards, who worked with Boyd on the briefing, 4: his list of articles; *The Essence of Winning
  and Losing* as he and Chuck Spinney edited it in 2012; his article *Boyd's OODA Loop*, from the journal Necesse, March
  2020; and his *The Essence of Winning and Losing — Deconstructed* of March 2025, all three PDFs;
- not read, 3: Army Study Guide's nine-line page and the Norwegian Defence University College's record of the Necesse
  article, each failing at the proxy with 502; and a United Nations event's PDF, which led to a sign-in page. None was
  tried again.

Richards's site is not a copy of the hosts that refused. It publishes his and Spinney's own edition, which renders the
version that stood for years on the defunct site belisarius.com.

**What held.**

- Lesson 8 says the request is standardized and *transmitted in sequence (line 1, then line 2, and so forth)*. Its
  lines, in order: the pickup site's location, as an eight-digit grid; radio frequency, call sign and suffix; number of
  casualties by precedence; special equipment required; number of casualties by type, on a litter or ambulatory;
  security of the pickup site; the method of marking it; casualty nationality and status; and nuclear, biological and
  chemical contamination. The card's nine rows hold.
- *Lines 1 through 5 must be transmitted before the evacuation mission begins. The remainder should be transmitted at
  the same time if possible, but can be transmitted to the ground or air ambulance en route.* The card's split, five
  lines to launch and four to follow en route, holds.
- The marking methods include *Signal lamp, flashlight, or vehicle lights* beside panels and smoke, and line 8 tells the
  controlling unit *whether guards are needed*. The card's examples and reasons for those rows hold.
- Richards and Spinney's edition has *The OODA "Loop" Sketch* as its third slide, with *Implicit Guidance & Control*
  running from the Orient block over Decision to Action, and a second from Orient back to Observations. Its note says
  *Boyd's first edition carried the date "28 June 1995," and the last appeared sometime in January 1996*. The Necesse
  article cites the sketch from that briefing's page 3 and says the link bypasses *the explicit Decision block*. The
  card's sketch, in his 1995 briefing, with a line from Orient straight to Act past Decide, holds.

**What changed.** The table's ninth row gave the terrain that replaces contamination in peacetime, and its sixth row
gave only wartime's security. Lesson 8 says that in peacetime *line 6 gives the number and type of wound, injury, or
illness*, and the sixth row says so now. The third row said precedence *decides what is sent*, where the lesson says the
controlling unit uses it *to prioritize missions when more than one request is received*. It says *which sets which
mission goes first* now. The nine-line anchor's fact adds the two peacetime lines and the subcourse's *before the
mission begins*, and names the subcourse. Boyd's names the edition and the article, and gives both of the briefing's
dates. Both are checked 2026-12. The topic, *Military Communication Standards — Clear, Concise, Correct*, is stamped
2026-12. The OODA topic's text did not change, and it keeps its stamp.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The data grew by 27 bytes, and the page by 63: the stamped topic's id joined the changelog's three for
`military` in place of a shorter one. 113 bytes are left. All 250 spans and 2,052 of the 2,056 anchors carry a December
check. Of the 4 checked in November, 1 cites another site, IdFix's repository, which is outside this session's
repository scope. Three cite Learn and wait, as §233 says: the Intune agents anchor, the Configuration Manager anchor
and the file systems anchor, which waits on its macOS and kernel pages. Next comes the file systems anchor in `hw`, its
macOS and kernel pages read at Apple, Eclectic Light and kernel.org while this wave's gates ran.

## 254. What shipped — the two-hundred-and-forty-ninth wave, the file systems anchor read at Apple, Eclectic Light, kernel.org and Learn

Recorded below as *Session — the two-hundred-and-forty-ninth wave, the file systems anchor*. §253's queue put the file
systems anchor in `hw` next, on the card *Six File Systems, and the Question Each One Answers Badly*. It had read
Learn's Windows and GPT FAQ and quoted Eclectic Light, Setapp, kernel.org and Learn's Dev Drive page from search
results. §233 had left it waiting on its macOS and kernel pages.

**What was read.** 10 copies fetched on December 15, with the plain client, all 10 read:

- from Microsoft Learn, 6: *How FAT Works*, of Windows Server 2003's documentation; *Supported File Systems* and *FAT32
  File System*, of the older Win32 documentation; *File System Functionality Comparison*; the *Windows and GPT FAQ*; and
  *Set up a Dev Drive on Windows 11*, updated November 12, 2026;
- from Apple, 2: the Disk Utility guide's *File system formats available in Disk Utility on Mac*, and its newsroom's
  release of June 5, 2017, *macOS High Sierra delivers advanced technologies for storage, video and graphics*;
- from Eclectic Light, 1: *Which disk format?*, of September 27, 2024;
- from kernel.org, 1: the kernel documentation's *NTFS3*.

Setapp's page was not fetched: Apple's and Eclectic Light's pages cover what it had been quoted for.

**What held.**

- *How FAT Works* says *The largest possible file for a FAT32 volume is 4 GB minus 1 byte*, and *Supported File Systems*
  gives FAT32's file size as *2^32 - 1 bytes*. The comparison table rounds it to 4 GiB. The card's *4 GB, less one byte*
  holds.
- Eclectic Light says *macOS also supports some other formats like NTFS for reading only*, and covers ExFAT among the
  formats Disk Utility creates, the one to use for flash drives shared with other systems. Apple's guide gives MS-DOS
  (FAT) and ExFAT as *File systems that are compatible with Windows*.
- Apple's guide calls APFS *The file system used by macOS 10.13 or later*, and its release of 2017 says *macOS High
  Sierra offers an all-new file system*, APFS. The card's *macOS since High Sierra* holds.
- kernel.org says *NTFS3 is fully functional NTFS Read-Write driver*. Learn says *Dev Drive builds on ReFS technology*,
  and the GPT FAQ speaks of *The ESP FAT file system*, the EFI system partition's.

**What changed.** Nothing on the card. The anchor names the pages read and is checked 2026-12. The topic's text did not
change, and it keeps its stamp.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave added 17 bytes to the data, and 96 are left. All 250 spans and 2,053 of the 2,056 anchors carry
a December check. Of the 3 checked in November, 1 cites another site, IdFix's repository, which is outside this
session's repository scope. Two cite Learn, in `endpoint`, and come next. The Configuration Manager anchor's *since
October 2022* came from search results. Read while this wave's gates ran, Learn's *What's new in version 2303* says the
product took the name Microsoft Configuration Manager with version 2303, and Microsoft's post of October 12, 2022 said
that on-premises management would be called Microsoft Configuration Manager. The Intune agents anchor's pages lead to
the agents overview, updated December 1, 2026, which lists only the Vulnerability Remediation Agent.

## 255. What shipped — the two-hundred-and-fiftieth wave, the Configuration Manager anchor read at Microsoft's post of 2022, and the Intune agents anchor left waiting

Recorded below as *Session — the two-hundred-and-fiftieth wave, the two Learn anchors in endpoint*. §254's queue put the
two November anchors that cite Learn next. The Configuration Manager anchor, on the card *Configuration Manager
(ConfigMgr, SCCM) — What It Is & Where It Fits*, had read the FAQ and the servicing page in November and taken *since
October 2022* from search results. The Intune agents anchor, on the card *Of the Four Intune Agents Microsoft
Documented, Three Retired in 2026*, had read the four agents' own pages in November.

**What was read.** 12 copies fetched on December 15, with the plain client, 11 of them read:

- from Microsoft Learn, 9: the *Microsoft Configuration Manager FAQ*, updated August 31, 2026; *Updates and servicing
  for Configuration Manager*, updated October 22, 2026; *What's new in version 2303 of Configuration Manager current
  branch*; the addresses of the three retired agents' pages, each leading now to *Security Copilot agents in Intune
  overview*, updated December 1, 2026; *Vulnerability Remediation Agent in Microsoft Intune*; and *What's new in
  Microsoft Intune* with its archive of earlier months;
- from Microsoft's Tech Community, 1: the Intune blog's *Introducing the Microsoft Intune product family*, of October
  12, 2022;
- from Wikipedia, 1: *Microsoft Configuration Manager*;
- not read, 1: the Device Offboarding Agent's *Get started* page, which answered 404.

**What held.**

- The FAQ says *Configuration Manager is part of the Microsoft Intune family of products*, and gives the full brand name
  on first reference, *Configuration Manager* for general use and *ConfigMgr* only where that does not fit.
- The servicing table lists 2203, 2207 and 2211 in 2022, then a March and a September version each year from 2303 to
  2609. 2609 became available on September 28, 2026 and 2509 on November 12, 2025, and each version's support ends 18
  months after it became available.
- The post of October 12, 2022 says *The name Microsoft Endpoint Manager will no longer be used. Going forward, we'll
  refer to cloud management as Microsoft Intune and on-premises management as Microsoft Configuration Manager*, and that
  Configuration Manager *will remain a key part of that family*. The card's *Since October 2022 Microsoft has called it
  Microsoft Configuration Manager, one of the Intune family* holds. Learn's page for version 2303 says the product
  itself took the name with that version, *Microsoft Endpoint Configuration Manager is now Microsoft Configuration
  Manager*, and Wikipedia gives 2303 as released in April 2023.

**What was corrected in this file.** §254's queue said the post of October 12, 2022 *announced only the Intune product
family*. That was read from its opening paragraph's first sentence, and the paragraph goes on to name Microsoft
Configuration Manager. §254 says so now.

**What changed.** Nothing on the card. The Configuration Manager anchor's fact adds the post's sentence, and its source
names the post in place of search results. It is checked 2026-12.

**What waited.** The agents overview lists one agent under *Available agents*, the Vulnerability Remediation Agent,
which the card says. The What's new archive still describes the three others as they were introduced: the Change Review
Agent *evaluates Multi Admin Approval requests for Windows PowerShell scripts*, the Device Offboarding Agent *identifies
stale or misaligned devices across Intune and Microsoft Entra ID* and *requires admin approval before offboarding*, and
the Policy Configuration Agent *analyzes uploaded documents or industry benchmarks* and shows matching settings from the
settings catalog. No Microsoft page read gives the dates the card states, April 30, June 1 and August 31, 2026, nor the
STIGs. Those were on the agents' own pages, read in November, which lead to the overview now. The anchor stays checked
2026-11.

**What the census caught.** No visible text changed and no query was added: the census stays at 2,463 of 2,485.

**The queue.** The wave added 39 bytes to the data, and 57 are left. All 250 spans and 2,054 of the 2,056 anchors carry
a December check. Searched for and read while this wave's `make check` ran, two pages on other sites give the Intune
agents anchor's dates. Abderrazak Elbouchikhi's status page at zakitpro, updated October 19, 2026, gives all three, and
Jannik Reinhard's page gives the Device Offboarding Agent's two and names STIG and NIST among the documents its author
builds baselines from with the Policy Configuration Agent. That anchor comes next. IdFix's documentation site on GitHub
Pages and Learn's page both answered 404, so IdFix's anchor still waits on its README, which is outside this session's
repository scope. The DAC addition and MAI-Transcribe-2.5 still wait on the page budget, which is the owner's decision.
After the agents anchor, the next work is whatever a census reports.

## 256. What shipped — the two-hundred-and-fifty-first wave, the Intune agents anchor read at zakitpro and Jannik Reinhard's page

Recorded below as *Session — the two-hundred-and-fifty-first wave, the Intune agents anchor*. §255's queue put it next.
The anchor, on the card *Of the Four Intune Agents Microsoft Documented, Three Retired in 2026*, had read the four
agents' own pages in November. Three of those addresses lead to *Security Copilot agents in Intune overview* now, and
the Device Offboarding Agent's *Get started* page answers 404.

**What was read.** 16 copies fetched on December 15, with the plain client, 11 of them read:

- from Microsoft Learn, 3: the two Estonian-locale addresses of the Device Offboarding Agent's pages that a search
  returned, both leading to the agents overview, and *In development for Microsoft Intune*, updated November 30, 2026;
- from Microsoft's Tech Community, 3: the Intune blog's *What's new in Microsoft Intune* posts for June, August and
  October, of July 6, August 27 and October 29, 2026;
- from other sites, 5: zakitpro's *Security Copilot agents in Intune: status, setup and SCUs*, by Abderrazak
  Elbouchikhi, published May 16 and updated October 19, 2026; Jannik Reinhard's *Security Copilot Agents in Intune: What
  You Get in 2026*, undated; EndpointWeekly's deep dive into the four agents, of June 27, 2026; ittrip's *Security
  Copilot in Intune: Key Updates, Impact, and Admin Checklist*, undated; and Daily Intune News's week of August 17,
  2026;
- not read, 5: SoftwareOne's post of June 30, 2026, which answered 429; Wintive's admin guide, which answered 410; and
  two pages of IdFix's documentation site on GitHub Pages and Learn's IdFix page, all 404.

Two of §255's copies, read the same day, are cited too: Learn's What's new archive, updated November 15, 2026, and
*Vulnerability Remediation Agent in Microsoft Intune*, updated May 28, 2026.

**What held.**

- zakitpro's page says *As of October 2026, only one of the four Security Copilot agents Microsoft shipped in the Intune
  admin center is still available: the Vulnerability Remediation Agent, which is in public preview*. Its table gives the
  Device Offboarding Agent as *Retired June 1, 2026 (setup blocked from April 30)* and the other two as *Retired August
  31, 2026*, and it says Microsoft removed both from the Intune admin center on that date.
- Reinhard's page says of the Device Offboarding Agent *New setup ended on April 30, 2026, and the agent was removed
  from the admin center on June 1, 2026*, and ittrip's checklist gives the same two dates. Reinhard's table, written
  while the Policy Configuration Agent was still available, says it *Turns documents or plain-language requirements into
  a settings catalog policy*, for use *When I build a baseline from CIS, STIG, NIST, or internal security documents*.
- The archive says the Change Review Agent *evaluates Multi Admin Approval requests for Windows PowerShell scripts*, the
  Device Offboarding Agent *identifies stale or misaligned devices across Intune and Microsoft Entra ID* and *requires
  admin approval before offboarding any devices*, and the Policy Configuration Agent *analyzes uploaded documents or
  industry benchmarks* and shows relevant settings from the settings catalog. The Vulnerability Remediation Agent's page
  says it is in public preview.
- The card's three dates and its table's rows hold. Its verdict says the retirement pages *told customers to plan
  alternatives or go back to the tools they had used before*. For the Device Offboarding Agent that holds: Reinhard's
  page and ittrip's checklist pass on Microsoft's advice to move offboarding workflows back to Intune's usual device
  lifecycle options.

**What changed.** The anchor's fact is rewritten from those pages, and its source names them in place of the four
agents' own pages. It now says the Policy Configuration Agent matched uploaded documents or industry benchmarks to
settings catalog settings, as the archive says, and that Reinhard used it for baselines from CIS, STIG and NIST
documents. It had said *benchmarks such as STIGs and NIST guidance*, which only the retired page said. The anchor is 17
bytes shorter and checked 2026-12. On the card, the table's third column, headed *In November 2026*, is headed *In
December 2026*, the month its rows were read again, at the same length. The topic was already stamped 2026-12.

**What waited.** IdFix's anchor. Its README is in a repository outside this session's repository scope, and its
documentation site and Learn's page answered 404.

**What the census caught.** The card's new wording moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave took 17 bytes from the data, and 74 are left. All 250 spans and 2,055 of the 2,056 anchors carry
a December check, and the one in November is IdFix's. Run after this wave's gates, `make census` reports nothing to
read: no thin topic, no unread duplicate pair, no deep orphan and no unexplained question. `check_volatility.py
--expiry` lists 88 sentences, 76 of them states such as previews; the other 12 are dated and still right, or are
examples and idioms. The DAC addition and MAI-Transcribe-2.5 still wait on the page budget, which is the owner's
decision. The next work is the method of §220 and §227 run again for December: the 1,709 anchors that cite Learn quote
1,344 titles with a date, and the pages Learn has published again since they were read are the ones to read again.

## 257. What shipped — the two-hundred-and-fifty-second wave, the December sweep of the titles Learn anchors quote

Recorded below as *Session — the two-hundred-and-fifty-second wave, the December sweep*. §256's queue named it: the
method of §220 and §227 run again for December. The 1,709 anchors that cite Learn quote 1,344 titles with a date, and
the pages Learn had published again since they were read were the ones to read again.

**How the pages were found.** 1,284 of the 1,344 titles took their addresses from the saved copies and the maps of
earlier waves. Of the other 60, Learn's search API, asked about each but zakitpro's title, quoted and then unquoted,
matched 28 by title. The tables of contents of Fabric's areas, Power BI's *connect-data* and Site Recovery gave 27 more.
Five titles have no Learn address: four are Microsoft Support pages, and one is zakitpro's page, read in §256.

**What was read.** 1,364 fetches on December 15, with the plain client, of 1,335 addresses for 1,339 titles, every one
answering 200. Each title fell into one of four groups:

- 31 pages whose footer is later than the date their anchors cite, with ms.date later too or the footer in December, so
  the page may have changed after its December read;
- 230 whose footer is later but from before December, with ms.date unchanged: published again before they were read in
  December;
- 181 with no footer or with a heading other than the cited title, 109 of them training units, which have no footer;
- 897 whose footer is the date their anchors cite.

The sweep saved the page's text whenever the footer was later than the date cited, the footer was missing or the heading
differed: 441 copies, each compared line by line with the page's newest earlier copy.

**What changed on Learn, and what the site says now.**

- *Agents in Microsoft Foundry*, updated December 11. Toolboxes list MCP servers and OpenAPI tools where the page had
  said custom functions, and function calling runs in your own code and can't be put in a toolbox. A hosted agent can
  come as a .zip file of source that Foundry runs on a managed Python or .NET runtime, where the page had said Foundry
  builds the image. The card's passage on hosted agents and two anchors say so now.
- *How to configure network isolation for Microsoft Foundry*, updated December 14. A standard setup keeps *supported
  Agent Service data* in the customer's tenant, where the page had said all agent data, and some capabilities, such as
  hosted-agent session storage, store data their own way. The card had said everything the Agent Service stores at rest
  stays in the tenant; its passage and anchor say supported agent data now.
- *Defender for Servers*, updated December 14. Plans 1 and 2 include Defender for Endpoint's Plan 2 capabilities, the
  page speaks of server operating systems where it had said machines, and since the November 2026 billing policy update
  Windows workstation systems, Azure Virtual Desktop's included, aren't automatically onboarded through Defender for
  Servers. The card says servers and *the Defender for Endpoint it includes* now, where it said machines and an
  integration.
- *Manage scheduled prompts for Microsoft Copilot*, updated December 14. Power Platform scheduled prompts retire on
  January 25, 2027, not December 31, 2026. The card's title, its table's last row, its verdict and its anchor say
  January 25, 2027.
- *Microsoft Copilot enhanced personalization control*, the page's title still, updated December 11 and rewritten around
  Work IQ: the control governs consent to generate memory, Memory in Work IQ and personalized recommendations are
  disabled with it, and Work IQ MCP policies govern agents' access to memory. Its anchor is rewritten from the new text.
- *Study guide for Exam AZ-120*, updated December 11: skills measured as of January 12, 2027, *RISE with SAP* where it
  said *SAP RISE*, and a *Microsoft Marketplace* image where it said Azure Marketplace. The five anchors' skill lists
  hold but for that image, which one anchor now names as the guide does.
- *What is Azure Document Intelligence in Foundry?*, updated December 10, says Foundry where it said Foundry Tools, in
  its title too, and its anchor quotes the new title.
- Pages that added what the cards don't claim, so their anchors are re-dated only: *Choose a model for Copilot Cowork*
  (December 15) adds Mistral Large 4, from Mistral as an independent processor and never picked by Auto, and the card's
  list says it *can include* such models; *Connect agents to Model Context Protocol servers* (December 11) says a
  toolbox doesn't enforce a tool's require_approval, and the card's approval sentence is about the MCP tool; *Build
  queries with cloud security explorer* (December 14) rules out querying across tenants through Azure Lighthouse; *Embed
  Power BI reports and org apps in SharePoint Online*, so titled now (December 9), adds org apps; *Fabric domains*
  (November 30) adds subdomains' contributors and default domain, and limits of 10,000 domains and subdomains; *Manage
  agent registry in Microsoft 365 admin center* (December 14) adds a note on runtime protection for local agents; the
  two semantic model sharing pages (December 11) say a model can't be shared with a service principal through the Share
  dialog; *TLS encryption with Azure Front Door* (December 15) moves certificate renewal to another page; *What are
  hosted agents?* (December 13) says private networking needs a region that offers it; *What are paginated reports in
  Power BI?* (December 8, 2026) adds security considerations; and *Enroll devices in Microsoft Intune with Samsung Knox
  Mobile Enrollment* (December 14) changed wording only.
- Two pages with no earlier copy were read whole and hold: *What is workspace monitoring (preview)?*, updated December
  2, and the SQL operator's page, updated December 7, whose heading is *Use a SQL operator to process streaming events*
  now; its anchor quotes the page's title, *Process events using a SQL operator*.
- Nine pages had new dates and the same text: the three FSLogix pages (December 10), the three Fabric Warehouse pages on
  views, procedures and inline table-valued functions (December 1), *Passkeys by default and retirement of
  Microsoft-provided SMS and voice authentication* (December 7), *Turn on OneLake availability for an eventhouse*
  (December 3) and *Use the local browser with Copilot Cowork* (December 2). Their anchors are re-dated.

46 anchors changed, every one to its page's footer, and the page is 6 bytes smaller.

**What changed without a new date.** Of the 230 pages published before December, 194 compared unchanged, 34 had no
earlier copy, and two had changed with their footers left alone: *Inventory for scheduled prompts* and *Microsoft 365
environment for scheduled prompts*, footers November 11, now give January 25, 2027 too, and the inventory says scheduled
tasks leave it from January 26, 2027, not January 1. Of the 72 pages in the third group that aren't training units, 70
compared unchanged, a Learn show's episode has no earlier copy, and *What is Azure Content Understanding in Foundry?*
had changed its heading and first paragraph with its footer still October 29, 2026. The card's sentence on the inventory
and the anchor behind it say January 26, 2027 now, both anchors are dated to their footers, and the three Content
Understanding anchors quote the new title. A page's notes can come from a shared file, so a footer doesn't always move
when a page's text does.

**What held.** The page the sweep took for *Parameters* is Data Factory's; the anchor quotes Power Query's page of that
title, whose footer is still April 8, 2026. The 34 pages published before December with no earlier copy are all among
the 55 that the search API and the tables of contents found, and their anchors were read in December.

**What waited.** The 109 training units: the plain client's text of a unit holds no unit text, so they were compared by
ms.date alone, which matches the date every anchor cites. The 897 pages whose footers match were not saved, and a change
made without a new date can hide in them as in the three above. The four Microsoft Support pages. IdFix's anchor, as in
§256.

**What the census caught.** The corrected sentences moved nothing, and no query was added: the census stays at 2,463 of
2,485.

**The queue.** The wave took 6 bytes from the data, and 80 are left. All 250 spans and 2,055 of the 2,056 anchors carry
a December check, and the one in November is IdFix's. Run after this wave's gates, `make census` reports nothing to
read: no thin topic, no unread duplicate pair, no deep orphan and no unexplained question. `check_volatility.py
--expiry` lists 88 sentences, 76 of them states such as previews; the other 12 are dated and still right, or are
examples and idioms. The DAC addition and MAI-Transcribe-2.5 still wait on the page budget, which is the owner's
decision. The next work is the 897 pages whose footers match the dates their anchors cite: each fetched again and saved,
and compared with its newest earlier copy for a change made without a new date. The training units wait on a reader that
keeps a unit's text.

## 258. What shipped — the two-hundred-and-fifty-third wave, the December comparison of the pages whose footers match, and the training units

Recorded below as *Session — the two-hundred-and-fifty-third wave, the pages whose footers match*. §257's queue named
it: the 897 pages whose footers match the dates their anchors cite, each fetched again, saved and compared with its
newest earlier copy for a change made without a new date; and the training units, which waited on a reader that keeps a
unit's text.

**What was read.** 1,023 fetches on December 15, with the plain client, every one answering 200: the 897 pages, then 126
more as the comparison turned them up. Of the 897, 894 footers are the date their anchors cite. The other three pages
were the wrong ones, each a page that shares its title with the one the anchor means: Azure DevOps's *Data protection
overview* for Blob Storage's, the style guide's entry *Double encryption* for Azure security's, and Fabric's
*Statistics* for SQL Server's, which one of that title's two anchors cites. The right three give their anchors' dates
and compare unchanged. The sweep named each copy after its address, cut at 90 characters, so two copies were overwritten
by pages whose addresses begin the same way: *App Control for Business* by *App Control for Business and AppLocker
Overview*, and *Microsoft Defender SmartScreen* by *Available Microsoft Defender SmartScreen settings*, both in the
sweep themselves. The sweep now ends a cut name with a hash of the whole address, and the two were fetched again.

**What compared unchanged.** 872 pages, line by line against their newest earlier copies, the footer line aside. The
line diff flagged eight more whose earlier copies the two-hundred-and-twenty-ninth wave saved whole, the page's frame
around its text: every line of the new copy is in the earlier one, and only the frame is missing from the new one, so
they are unchanged too.

**What changed without a new date.** Four pages:

- *Auditing for Azure SQL Database*, footer October 8, 2026, adds a note that audit records can hold sensitive data:
  with action groups such as BATCH_COMPLETED_GROUP, part of the default, the statement field can carry the text of
  batches, queries and procedure calls, with their literal and parameter values;
- *Microsoft Purview classifiers overview*, footer September 30, 2026, drops its known issue, a failed training that the
  new Classifiers experience keeps showing as training;
- *Support matrix for Azure VM disaster recovery between Azure regions*, footer November 23, 2026, drops its notes that
  the Mobility service extension needs the SHA-2 updates on Windows 7 and Windows Server 2008 R2, and adds that the
  Mobility Service agent must be at version 9.68.7972.1 or later before an in-place upgrade from Windows Server 2016 or
  later, or from Windows 10 to Windows 11;
- *What is Azure AI Content Safety?*, footer November 6, 2026, moves its note on the six preview capabilities that
  retire on April 30, 2027 from the top of the page to its deprecation notice, word for word.

None of the four touches what the site says. The six anchors that cite them still hold; the site says nothing of the
classifier issue, the SHA-2 notes or the Mobility Service agent; and the retirement date is in the Content Safety anchor
and in the guardrails anchor already.

**What had no earlier copy.** 13 pages, all among the 55 addresses §257 found with the search API and the tables of
contents, with no earlier copy at those addresses. Each was read whole against its anchors, 21 in all, and every clause
holds: Fabric's job scheduler and Monitor hub, Real-Time Intelligence's eventstreams, data policies, update policies,
materialized views and medallion architecture, Power BI's semantic model modes, composite model guidance and Premium,
and the monitoring of Fabric Data Warehouse and of Dataflow Gen2 refreshes.

**Anchors behind another on their page.** The sweep compares a page's footer with the latest date its anchors cite, so
an anchor that gives an earlier date than another quoting the same title is never flagged. Eight titles are quoted with
two dates. *Statistics* is one of the three pages above. Two more are two pages with one title: *Alert policies in the
Microsoft Defender portal* is Defender XDR's page, footer August 3, 2026, and Defender for Office 365's, footer August
24, and *Restrict access to Power BI model objects* is a unit in two modules. *Get more done with Copilot Cowork* is a
module whose units carry two dates. The other four were behind: *Microsoft Copilot overview* gave November 30 for a page
published again on December 10, the Purview page on Data Loss Prevention for Copilot gave November 9 for December 9, and
*Management groups* and *Monitor virtual machines in Azure* gave their `ms.date`, December 19, 2025 and May 26, 2026,
where the footers say December 3 and June 2, 2026. Each of the four was read against the current page, every clause
holds, and each anchor now gives the footer.

**What §257's sweep missed.** Its titles had to be six characters long, so the Kusto page *bin()* was never fetched: its
footer, May 15, 2025, is later than the `ms.date` its anchor gives, August 11, 2024, and the anchor's sentence holds and
now gives the footer. And the Learn show §257 counted among the pages with no footer was the sweep's guess for *Elastic
jobs in Azure SQL Database*; the page itself gives its anchor's date, October 8, 2026, and compares unchanged.

**The training units.** The sweep's reader took only a page's main element, and a unit keeps its text in a section
outside it. learn.py has read that section since the two-hundred-and-third wave, and the sweep now does the same. 118
units were fetched: the 108 §257 compared by `ms.date`, the nine units of the Cowork module and the second *Restrict
access to Power BI model objects*. Every unit's `ms.date` is a date its anchors cite, and every unit compares unchanged
with the newest earlier copy that kept its text.

**What waited.** The four Microsoft Support pages. IdFix's anchor, as in §256.

**What the census caught.** The five dates sit inside comments and moved nothing, and no query was added: the census
stays at 2,463 of 2,485.

**The queue.** The wave changed five dates and no byte, and 80 bytes are left. All 250 spans and 2,055 of the 2,056
anchors carry a December check, and the one in November is IdFix's. With §257, every Learn page and training unit the
December anchors quote has now been fetched in December and compared or read, but for the four Microsoft Support pages.
Run after this wave's gates, `make census` reports nothing to read: no thin topic, no unread duplicate pair, no deep
orphan and no unexplained question. `check_volatility.py --expiry` lists the same 88 sentences. The DAC addition and
MAI-Transcribe-2.5 still wait on the page budget, which is the owner's decision. The next work is §222's rule carried
through: 380 anchors on 269 pages still give the page's `ms.date` where its footer, from before December, is later. 235
of those pages have a copy saved in December before §257's sweep; each that compares unchanged with it was read at its
footer's version, and its anchors can give the footer. The other 34 are read whole. A footer newer than an anchor's date
will then mean the page was published after its read.

## 259. What shipped — the two-hundred-and-fifty-fourth wave, the anchors that gave `ms.date`, re-dated to their footers

Recorded below as *Session — the two-hundred-and-fifty-fourth wave, the anchors re-dated to their footers*. §258's queue
named it: §222's rule carried through. 380 anchors on 269 pages gave the page's `ms.date` where its footer, from before
December, is later: 284 in cloud, 89 in m365, six in endpoint and one in infra.

**Why the footer.** An anchor gives the date of its page's footer, *Last updated on*, and §222 left the anchors that
give `ms.date` to take the footer when they are next read. A footer dates the version Learn serves until the page is
published again, and each of the 269 footers is from before December, when the anchors were read. So each read was of
the footer's version, unless the page changed without a new date, and the comparison below looks for that.

**The 235 pages with a December copy.** Each was saved in December before §257's sweep, and each compares unchanged,
line by line with the footer line aside, with the copy §257 fetched on December 15. Their 342 anchors now give the
footer.

**The 34 with no earlier copy.** All are among the 55 pages §257 found with the search API and the tables of contents,
and all sit in cloud's cards on Fabric, Power BI and Kusto. Each was read whole, as fetched on December 15, against its
anchors, 38 in all, and every clause holds: Real-Time Intelligence, its eventhouses, Activator and the Real-Time hub's
alerts; Spark's monitoring, its advisor and Structured Streaming, with its triggers and real-time mode; the Monitor hub,
its job alerts and capacities page, and workspace monitoring with its logs; Data Factory's pipeline alerts, monitoring
and troubleshooting; Power BI's storage modes, Direct Lake, DirectQuery, scheduled refresh, refresh troubleshooting and
large semantic models; the Capacity Metrics app; the Warehouse's troubleshooting; a Fabric decision guide; and Kusto's
window functions.

**How far the dates moved.** From one day, as for *Auto date/time guidance in Power BI Desktop*, December 11 to 12,
2025, to five years: *Virtual machine size flexibility with Reserved VM Instances* gave April 6, 2021 for a footer of
April 13, 2026, and *Windows Update error code list by component* September 18, 2018 for August 29, 2023.

**Where the Learn anchors stand.** A rescan of every Learn anchor finds none whose date is earlier than its page's
footer, once the five titles that two pages share are read at the page the anchor means, as §257 and §258 did. A footer
newer than an anchor's date now means the page was published after its read.

**What the edit was.** Each date took the place of one as long, inside a comment, so no visible text moved, no topic was
stamped and the page kept its size, 12,582,832 bytes, with 80 left.

**The four Microsoft Support pages.** §257's sweep of Learn left them, and they were fetched again on December 15 with
the plain client: *Windows recovery environment*, *Device Encryption in Windows*, *How to use Remote Desktop* and
*Restore items in the recycle bin that were deleted from SharePoint or Teams*. A Support page has no footer, and each
one's metadata date is the date its anchor gives. Each compares unchanged, line by line, with the copy saved on December
14, so the four anchors that cite them, two in endpoint and two in m365, stand as they are.

**What waited.** IdFix's anchor, as in §256.

**What the census caught.** The 380 dates sit inside comments and moved nothing, and no query was added: the census
stays at 2,463 of 2,485.

**The queue.** The wave changed 380 dates and no byte, and 80 bytes are left. All 250 spans and 2,055 of the 2,056
anchors carry a December check, and the one in November is IdFix's. Every Learn anchor that quotes a page with a footer
gives that footer, and every Learn and Microsoft Support page the December anchors quote has been fetched in December
and compared or read. Run after this wave's gates, `make census` reports nothing to read: no thin topic, no unread
duplicate pair, no deep orphan and no unexplained question. `check_volatility.py --expiry` lists the same 88 sentences.
41 of the 43 renames in `data/renames.json` were last checked in November, the next pass of §6's V6. The next work is
the owner's, asked for on December 15: 32-bit and 64-bit Windows with the names it goes by, x86, x64 and ARM64, and
dependencies beside supersedence. Both need room the page does not have, and the DAC addition and MAI-Transcribe-2.5
wait on the same budget, which is the owner's decision.

## 260. What shipped — the two-hundred-and-fifty-fifth wave, 32-bit and 64-bit Windows, and dependencies beside supersedence

Recorded below as *Session — the two-hundred-and-fifty-fifth wave, two packaging topics and a 16.0 MB ceiling*. §259's
queue named the owner's two requests of December 15, 2026, added here as written:

```
Add in 32-bit vs. 64-bit and 32x and 64x and 84x idea
Dependencies vs. supersedence
```

Both are new `endpoint` topics, placed at the end of the domain after *App Deployment Error Codes — Intune and MECM Side
by Side, by What Raised Them*: *32-bit vs 64-bit Windows — x86, x64, ARM64 &amp; What WOW64 Redirects*, under *Packaging
• Architecture*, and *Dependencies vs Supersedence — What Installs First, and What Gets Replaced*, under *Packaging •
Relationships*. Until now *MSI, EXE &amp; .intunewin — What Each Package Is, and How It Installs*, under *Packaging •
Formats*, carried the domain's only Packaging badge. Each topic has three cards, with 18 anchors in all on 15 sources:
13 Learn pages, one Microsoft Support FAQ, and Wikipedia's *x86* and *x86-64* articles.

**How "84x" was read.** No architecture is named 32x, 64x or 84x. Windows has two names here, x86 for 32-bit and x64 for
64-bit, so the request's three were read as slips for those two, with 84x standing for x86. That label misleads because
its 86 names Intel's 8086 family and not a bit count. The first card explains it, and its verdict says the three are
slips for x86 and x64. That verdict is the only place the site writes the three, and a search for *84x*, *32x* or *64x*
on the built page returns this topic and nothing else. The census asks for the names as they are written, *x86 vs x64*
and *what does x86 mean*.

**The budget.** At §259 the page had 80 bytes left under its 12.0 MB ceiling, and the plan leaves raising the ceiling to
the owner. Asked on December 15, the owner chose 16.0 MB, the stop `page_budget.py` had already priced, over a 13.0 MB
step and over trimming content to fit. The file's new section says why that stop holds fewer topics than the old
estimate said. A topic is 7.2 KB as built, not about 4.9 KB, so 16.0 MB is ~570 more topics. At the ceiling that costs
~5.3 s of throttled load, ~53 ms of search and ~65 MB of heap. It prices the lever not pulled as well: the fact anchors
are 1.3 MB of the built page, 10.8% of it, and no check reads them from index.html. `gzip_kb` is re-derived at the
page's 3.612x, to 4,750 KB, and `content_elements` moves with the ceiling to 350,000. The two topics, their links and
their path steps cost 27,357 bytes. The page is 12,610,189 bytes, with 4,167,027 left, ~568 topics.

| Card | What it says | Read at |
|---|---|---|
| The names | x86 for Intel's 8086 family, whose 80386 of 1985 was its first 32-bit processor. The 64-bit extension AMD announced in 1999 and first sold in its Opteron in 2003, called AMD64, x86-64 and Intel 64, and x64 by Microsoft. A 64-bit Windows runs x86 programs, and a 32-bit Windows can't run 64-bit code at all. A table of x86, x64, ARM64 and Linux's x32 ABI, with where Windows shows each. The verdict: x86 means 32-bit and x64 means 64-bit, whoever made the processor, and 32x, 64x and 84x are slips for the two | Wikipedia's *x86* and *x86-64*; *WOW64 Implementation Details* |
| What WOW64 does | WOW64, built in on x64 and ARM64. No process loads a DLL of the other bitness, and 16-bit programs fail with ERROR_BAD_EXE_FORMAT. Memory: 4 GB for a 32-bit Windows 10 against 2 TB for 64-bit Pro, and 2 GB or 4 GB of address space for a 32-bit process against 128 TB. The three redirections, in a table: System32 to SysWOW64, with the folders left alone and Sysnative; HKLM\SOFTWARE to Wow6432Node, with the shared keys and `reg query /reg:64`; and Program Files to Program Files (x86), with %ProgramW6432%. The verdict: System32 is the 64-bit folder | *Running 32-bit Applications*; *File System Redirector*; *Registry Redirector*; *Registry Keys Affected by Windows Installations That Include Windows on Windows (WOW) Support For Multiple Processor Architectures*; *reg query*; *Memory Limits for Windows and Windows Server Releases* |
| Packaging and support | Intune's architecture requirement and the detection rule's 32-bit option, which MECM's clauses share. 32-bit PowerShell from an install command, and the Sysnative path Microsoft gives. Settings &gt; System &gt; About. Windows 11 is 64-bit only, and 32-bit to 64-bit takes a clean install. A command block that reads the architecture both ways and a 32-bit uninstall key. Three traps, in a table, Windows on Arm's emulation among them. The verdict: find out which build an app is before writing its detection rule | *Add, Assign, and Monitor a Win32 App in Microsoft Intune*; *Create applications in Configuration Manager*; Support's *32-bit and 64-bit Windows: Frequently asked questions*; *How emulation works on Arm* |
| Two relationships | A dependency installs first, and supersedence updates or replaces. Both tools call the prerequisite the dependent app. A table on assignment, failure, size (Intune's 100 and 10, MECM's five) and uninstall. The verdict: dependencies are pulled in, and supersedence has to be pushed | *Add, Assign, and Monitor a Win32 App in Microsoft Intune*; *Add Win32 app supersedence*; *Create applications in Configuration Manager*; *Revise and supersede applications in Configuration Manager* |
| Update or replace | Intune's *Uninstall previous version* and MECM's Uninstall box, with Microsoft's line between a new version and a different application. MECM's rule that devices and users don't mix once the box is checked. Intune's four cases, in a table. The verdict: let the installer decide, and a chain ends at one app | *Add, Assign, and Monitor a Win32 App in Microsoft Intune*; *Add Win32 app supersedence*; *Revise and supersede applications in Configuration Manager* |
| When they meet | Supersedence enforced before a dependency, or a conflict reported. The deletion lock, and the Relate permission with the two built-in roles that hold it. MECM's runtime moved through a dependency group. Intune's three examples, in a table. The verdict: superseding an app leaves its dependencies behind, and a superseded update in WSUS is another thing | *Add Win32 app supersedence*; *Add, Assign, and Monitor a Win32 App in Microsoft Intune*; *Revise and supersede applications in Configuration Manager*; *Windows Server Update Services (WSUS) maintenance guide for Configuration Manager* |

**Where they sit.** Each topic links to five others, both ways. The first links to the MSI topic, the error codes topic,
`cs`'s *Instruction Sets — x86-64, ARM64, RISC-V &amp; Why the Shift Is Happening*, *Install Contexts — System vs User*,
and the second topic. The second links to *Win32 App Packaging — .intunewin End to End*, the MSI topic, *Microsoft
Configuration Manager (MECM)*, *MECM Deployment &amp; Content Troubleshooting*, and the first. Both follow the MSI topic
in the path *Endpoint Engineering with Intune*, and the second also follows it in *Running MECM (ConfigMgr)*. That makes
143 paths, 3,101 steps and 1,660 of 1,720 topics, and 1,660 topics in related links, 6,804 links with no one-way link.

**What the census caught.** The twelve queries were written before the draft and measured a site without the topics, 0
of 12: two zeros, *syswow64 vs system32*, a word the site had never written, and *x86 vs x64*, whose words were on the
site but in no card together, and ten that found other cards. *wow6432node* reached one, the MSI topic's trap row, which
names the key and not why it exists. After the build all twelve are answered, and the census reads 2,475 of 2,497, 0
unexplained. The word screen caught three words before the splice: *misremembered* would have taken *i cannot remember
any of this* to 58 results, *already* would have taken *port already in use* past 60, and *runtimes* would have added a
card to *date time group*. They became *slips for*, *first* and *both versions of the runtime*. The draft screen of the
second topic widened two older queries, *blast radius incident graph* from 11 results to 56 and *entra verified id* from
9 to 14, through *graph* and *ID*. *Graph* became *across the whole relationship* and the application ID's wording came
out, and the census found both queries as they were. Ten older queries gained cards, seven by one and three by two, *i
cannot install software*, *what is an intunewin file* and *windows app client*. Each is still answered, and the queries
past 60 are the same 14.

**The queue.** Under the new ceiling the page has 4,167,027 bytes left, ~568 topics, so the work that waited on bytes
can go ahead. Two items come first. One is the DAC addition: *Data-tier applications (DAC) overview* warns that a
.bacpac or .dacpac holds its data compressed but not encrypted. The other is MAI-Transcribe-2.5, with 65 languages,
beside the MAI-Transcribe-2 the speech card names. All 250 spans and 2,073 of the 2,074 anchors carry a December check,
and the one in November is IdFix's, which still waits as in §256. 41 of the 43 renames in `data/renames.json` were last
checked in November, the next pass of §6's V6.

## 261. What shipped — the two-hundred-and-fifty-sixth wave, the two additions that waited for bytes

Recorded below as *Session — the two-hundred-and-fifty-sixth wave, the DAC warning and MAI-Transcribe-2.5*. §260's queue
named them. They had waited for bytes since §228 and §231, and the new ceiling has room for both.

**The DAC warning.** *Data-tier applications (DAC) overview*, with a footer of December 10, 2026, now carries a note
marked Important: "Protect your .bacpac and .dacpac files by securing them appropriately. The data contained in these
files is compressed but not encrypted." It was read at the copy §258's comparison saved on December 15. The BACPAC card
in *Azure Migration — Cloud Adoption Framework Strategies, Azure Catalyst, Database Migration &amp; Data Box*, in
`cloud`, said a BACPAC is not a backup and said nothing about protecting the file. Its description now ends: *Neither
file protects what it carries: the data in a .bacpac, and in a .dacpac extracted with its data, is compressed but not
encrypted, and Microsoft says to secure both.* The card's anchor on the overview carries the clause. The note's next
sentence, that signing is optional, stays out, because the card says nothing about signing.

**MAI-Transcribe-2.5.** *MAI-Transcribe in Azure Speech* was fetched again on December 15 with the plain client. Its
footer is still December 3, and word for word it matches the copy of §231's wave; the only difference is an *In this
article* heading the newer extractor keeps. It says that MAI-Transcribe-2 supports 60 languages and MAI-Transcribe-2.5
supports 65. The speech card in *Azure Speech &amp; Translator — Real-Time, Fast and Batch Transcription, Custom Speech,
Neural Voices and SSML, Speech Translation, Voice Live* named MAI-Transcribe-2 as the alternative model whose
availability Microsoft says to check first. Its dated span now adds *A second model of its family, MAI-Transcribe-2.5,
covers 65 languages to its 60*, and a new anchor cites the page. The first wording said the Microsoft AI team built the
family, and the acronym pass expanded *AI* inside the team's name, so the sentence names the family instead.

**What the edit was.** Two sentences and one anchor, 861 bytes on the page. The two topics are stamped December; the
speech topic moves from November. The page is 12,611,050 bytes, with 4,166,166 left, ~568 topics.

**What the census caught.** No query was added. The census already reaches both topics by their own words: *bacpac*,
*dacpac* and *export bacpac* reach the migration topic, and fourteen queries reach the speech topic. The two sentences
moved no count, and the census stays at 2,475 of 2,497, 0 unexplained.

**The queue.** Nothing waits on bytes now, with 4,166,166 left. All 250 spans and 2,074 of the 2,075 anchors carry a
December check, and the one in November is IdFix's, which waits as in §256. The next work is §6's V6: 41 of the 43
renames in `data/renames.json` were last checked in November, and each one's current name is read again at its owner's
pages.

## 262. What shipped — the two-hundred-and-fifty-seventh wave, the renames read again and the names the guard could not see

Recorded below as *Session — the two-hundred-and-fifty-seventh wave, the renames read again*. §261's queue named it.
§6's V6, the wave §10 added, reads each current name in `data/renames.json` again at its owner's pages. 41 of the 43
entries had last been checked in November. The other two, Copilot Workspaces and Microsoft Copilot, already carried a
December check.

**What was read.** 36 pages were fetched on December 16 with the plain client, and 35 answered: 22 on Microsoft Learn, 7
of Google's, and one each from Meta, GitHub, Elastic, Tenable, AWS and HashiCorp. Some pages answer for several entries;
Configuration Manager's introduction answers for three. X's about page answered 403 and was not asked again. Wikipedia's
*X (social network)* stood in: "Twitter was rebranded to X on July 23, 2023". Every current name holds. Each page still
uses the entry's `new` as its product's name, and most give the old name as history. App Control for Business was
"previously called Windows Defender Application Control". Azure Catalyst is "formerly Azure Migrate". The Purview
portal's page calls the compliance portal "the retired Microsoft Purview compliance portal". Meta's Workplace page says
"Workplace has closed as of May 2026", the month the entry's `closed` gives. Google's word list still recommends
*allowlist* and *blocklist*, and GitHub "names the default branch main in any new repository". AWS's user guide says
"QuickSight continues as AWS Quick Sight, a feature within Quick", which the AWS Quick card already says. Four pages had
moved: the Microsoft 365 overview to `/microsoft-365/tenant/`, Intune's overview to `/intune/fundamentals/`, GitHub's
article on branches to `/pull-requests/reference/branches`, and workplace.com to Meta's end-of-life page. The site links
to none of the four old addresses. All 43 entries now carry a December check.

**The allowed phrases had aged too.** An `allow` phrase claims that the old name is still correct inside it, and four
lists were read at the same pages. Cloud Functions' kept *Cloud Functions (1st gen)*. Google's *Compare Cloud Run
functions*, last updated December 14, no longer says it: "Cloud Run functions (1st gen), formerly known as Cloud
Functions (1st gen), is the original version of functions". The card in *Cloud Run in Operation — Revisions, Traffic
Splitting, Eventarc &amp; Cloud Run Functions* already says *The original generation is now called Cloud Run functions
(1st gen)*. Azure AD's kept *Azure AD DS* and *Azure AD Domain Services*, and Entra's page lists Azure AD Domain
Services among the names that changed, to Microsoft Entra Domain Services, which is the only name the site uses. All
three phrases came out. *Azure AD B2C* stays, because the same page says "Azure Active Directory B2C isn't being
renamed". *Azure AD Connect* stays as well, because its own entry reports it with the right advice. The Cloud Functions
API names stay, since the comparison page still names both, and Chronicle's and Azure Migrate's phrases stay too: Google
SecOps still names the *Chronicle API*, and the Catalyst overview names *Azure Migrate Classic*. The Office 365, Twitter
and Basic Authentication phrases were not read this wave.

**The names the guard could not see.** `check_renames.py` matched a name of two words with a space, and the source wraps
lines wherever they end, so a name split across two lines was never matched. With every run of whitespace read as one
space, the site holds 88 mentions of old names, not the 79 the check had seen. Of the 9 it had missed, 6 were explained
and 3 were not, all three behind a green check:

- *AWS-Native IaC — CloudFormation &amp; CDK*, in `cloud`, gave Deployment Manager and Config Controller as GCP's
  equivalents. Google's *Deployment Manager deprecation*, last updated December 10, says Deployment Manager "reached end
  of support on March 31, 2026" and tells its users to migrate to Infrastructure Manager. The verdict now names
  Infrastructure Manager, *which runs Terraform for you and replaced Deployment Manager*, and Config Controller, read
  the same day at its overview as current and updated December 10. A new anchor cites the three pages. *Cloud Rosetta
  Stone — AWS ↔ GCP ↔ Azure* already listed *Infrastructure Manager (managed Terraform)* in its table.
- *Securing a Power BI Semantic Model — Model Permissions, Row-Level Security, Dynamic Rules, Role Membership,
  Object-Level Security &amp; Sensitivity Labels*, in `cloud`, asked for *the organization's Azure Information
  Protection P1 or P2 licensing*. That use was not wrong. *Enable sensitivity labels in Fabric and Power BI* says "An
  Azure Information Protection Premium P1 or Premium P2 license is required", and the license is still sold under that
  name. The sentence now gives the license's exact name and adds *a license that keeps the product's old name*,
  and the registry allows *Azure Information Protection Premium*.
- *C# &amp; .NET — Microsoft's Cross-Platform Stack*, in `script`, listed *cloud functions* among what .NET covers,
  meaning serverless functions in general. It says *serverless functions* now.

The fix is three small changes in the checker. `flatten()` turns each run of whitespace into one space, or into the line
breaks it held, so a finding still reports its line. Patterns join a name's words with any whitespace. The windows that
test for an allowed phrase, the new name or a word of history are read as one line. The self-test has five fixtures
more, 24 in all, and the last one checks the reported line.

**Five changes the site does not name.** The pages record four more renames and a deprecation. The Azure Catalyst
overview calls its agent "the Azure Catalyst agent (formerly Azure Copilot Migration Agent)". The Purview portal's page
says "Data Estate Insights is renamed to Reports" and "Classification is renamed to Classifiers". Google SecOps lists
"NetApp Console (formerly BlueXP) audit logs". Exchange Online's page on basic authentication says "Outlook Anywhere
(formerly known as RPC over HTTP) has been deprecated in Exchange Online in favor of MAPI over HTTP". No topic uses any
of the old names, and *classification* appears only as the general practice in `grc`. So nothing was registered: §10
gives the registry a rename in the commit of the card that records it, and no card records these. *Classification* could
not be registered anyway, because it is an ordinary word.

**One date the registry keeps.** Entra's page says "Office 365 was renamed Microsoft 365 in 2022". The entry gives April
2020. No gate reads `since`, the site states neither date, and no page read this wave gives the month, so the entry
keeps April 2020 until one does.

**A finding for the owner.** Reading the Cloud Run functions card turned up *On 21 August 2024*. The site's prose writes
103 full dates with the day first and 8 with the month first. The 103 are in 12 domains, 35 of them in `cloud`.
CONTRIBUTING.md says the site is written in American English and enforces the spelling; it says nothing on the order of
a date, and American usage puts the month first. Two of the 103 would need care: a date-time group example in
`military`, and the date of Eisenhower's remarks in `quotes`. Nothing was changed. Whether the dates follow the spelling
is the owner's decision.

**What the edit was.** Two sentences rewritten, one word changed and one anchor added, 766 bytes on the page; the
registry and the checker changed outside it. The IaC and .NET topics are stamped December, moving from September, and
the Power BI topic already carried December. The page is 12,611,816 bytes, with 4,165,400 left, ~568 topics.

**What the census caught.** No query was added. Two counts moved by one: *what does business premium include* returns 27
topics, with *Premium* now in the licensing sentence, and *infrastructure manager terraform* returns 12, with the IaC
verdict. Neither moved its first card or came near 60, and the census stays at 2,475 of 2,497, 0 unexplained.

**The queue.** All 250 spans and 2,075 of the 2,076 anchors carry a December check, and the one in November is IdFix's,
which waits as in §256. All 43 renames carry one now. Run after this wave's gates, `make census` reports nothing to
read: no unread duplicate pair, no deep orphan and no unexplained question. `check_volatility.py --expiry` lists the
same 88 sentences. The other checkers that match phrases, `check_volatility.py`, `lint_content.py` and
`check_contradictions.py`, already read each run of whitespace as one space, so `check_renames.py` was the only one with
the blind spot. The order of the site's dates waits on the owner. The next work is V6's other half, which this wave did
only for the names its pages happened to give: reading the site for old names the registry does not hold. The fiftieth
wave's census of 330 candidates was never kept as a file, so this one starts by writing its list into one, where the
next pass can run it again.

## 263. What shipped — the two-hundred-and-fifty-eighth wave, the old names the registry did not hold

Recorded below as *Session — the two-hundred-and-fifty-eighth wave, the old names the registry did not hold*. §262's
queue named it: V6's other half, reading the site for old names `data/renames.json` does not hold. The fiftieth wave ran
a census of 330 such names and kept no list, so this wave wrote its list first. `tools/rename_candidates.json` holds 557
candidates in nine groups: Microsoft, Google, AWS, other vendors, exams and certifications, versions past support,
standards and frameworks, the military, and terms. Each gives the name that replaced it, or null for a product with no
successor. `tools/rename_census.py` matches the list with the guard's own rule, in 6 seconds, and reports; it never
fails. The list was written from memory, so its current names are guesses until each is read at its owner's page, and a
hit is a lead rather than a finding. AI model version names were left out of it.

**What the census found in the guard.** The census reuses `check_renames.py`'s functions, and running 557 names through
them showed five faults, each one shared by the guard:

- A name with punctuation at either end could never match. `\b` needs a word character beside it, so *CASP+* and *.NET
  Core* fell through. The pattern now uses lookarounds.
- A current name inside the old one excused it by itself: *.NET* inside *.NET Core*. The current name now counts only
  where it reaches outside the match. That still excuses an old name that begins its current one, *Amazon SageMaker*
  inside *Amazon SageMaker AI*.
- 75 of the registry's 87 findings reported the wrong line. A removed tag dropped the line breaks it held, and an anchor
  runs over several lines. Removed tags now keep them.
- Names were matched across table cells. *CCNA* ending one row and *Security* starting the next read as *CCNA Security*.
  A block tag now leaves a bar.
- `findings_in` gained a `flags` argument, because the census matches a candidate in its own case: Bard the product is
  read and a bard is not.

The self-test has ten fixtures more, 34 in all. The registry's scan found nothing new to correct, which is the check
that the faults had hidden no use.

**Ten names were wrong.** 557 candidates found 48 names on the site, in 106 mentions, with 85 unexplained in 62 topics.
Most were true sentences. Ten were not, and each was read at its owner's page before the edit:

- *PowerShell — Windows (and Cross-Platform) Scripting*, in `shortcut`, said *PowerShell Core (PS 7+) runs on Linux and
  Mac*. Learn's *Differences between Windows PowerShell 5.1 and PowerShell 7.x*, updated April 8, 2026, says PowerShell
  "became an open source project built on .NET Core 2.0" with 6.0, and *about_PowerShell_Editions*, updated September
  29, 2025, names two editions, Desktop and Core, which `$PSEdition` reports. Neither page calls the product PowerShell
  Core. The card now says PowerShell 7, and says where *Core* comes from.
- *SIEM &amp; Log Analysis – Blue Team Fundamentals*, in `sec`, listed *Elastic SIEM (ELK)*. Elastic's product page is
  titled *Elastic Security: Agentic SIEM, EDR, XDR, and automation*. The list says Elastic Security now.
- *OWASP ZAP — The Open-Source Web Scanner*, in `redteam`, and two lists in `sec` and `threat`. ZAP's post of August 1,
  2023 says it was leaving OWASP for the Linux Foundation's new Software Security Project, and "From now on 'OWASP ZAP'
  will be known as just 'ZAP'". Its post of September 24, 2024 says Checkmarx would employ its three project leaders and
  "ZAP will now be known as 'ZAP by Checkmarx'", open source and under Apache v2. The topic is *ZAP by Checkmarx — The
  Open-Source Web Scanner* now. Its old slug is recorded as an alias, and `related.json` and `paths.json` name the new
  one.
- *Professional Ethics — The Responsibility That Comes With Access*, in `career`, named *(ISC)²*. ISC2's ethics page
  writes its name ISC2.
- `career` named DoD 8570 three times. CompTIA's post of December 13, 2024 says the DoD 8140.03 manual "superseded the
  previous DoD 8570.01 Manual" in February 2023, that 8140 lets workers "choose between certification and training
  options", and that Security+ was one of the first certifications approved, mapping to 20 work roles. The verdict had
  said 8570 decided *whether your CV is legally allowed to reach the hiring manager*. It now says what 8140 does.
  public.cyber.mil and dodcio.defense.gov answered 403 and were not asked again.
- *Getting Started in Ethical Hacking — The Right Way*, in `pentest`, said *Kali Linux (by Offensive Security)*. Kali's
  *What is Kali Linux?* says Kali is "formerly known as BackTrack Linux" and "part of OffSec's Community Projects". The
  same sentence said Kali *runs as root by default*. *Kali's Default Credentials* says "Kali changed to a non-root user
  policy by default since the release of 2020.1", which Kali's post of December 31, 2019 announced. Both are corrected.
- The acronym dictionary expanded OSCP as *Offensive Security Certified Professional*. OffSec's PEN-200 page says
  "OffSec Certified Professional (OSCP)". `make acronyms` carried the change to six expansions on four pages and to the
  acronym page.
- Two `pentest` tables named CrackMapExec. The census saw one, because the other was in lower case and the candidate is
  matched in its own case. Kali's netexec page says "NetExec is the continuation of CrackMapExec, which was maintained
  by mpgn over the years, but discontinued upon mpgn's retirement". Both say NetExec now.
- *Threat Hunting — Proactively Finding What Slipped Through*, in `threat`, listed *AlienVault OTX*. LevelBlue's *About
  OTX* names it "LevelBlue Labs Open Threat Exchange (OTX)", otx.alienvault.com is titled *LevelBlue - Open Threat
  Exchange*, and OTX's user agreement is still with AlienVault, Inc. cybersecurity.att.com answered 403. LevelBlue's
  documentation answered with a login page, and its Markdown copy of the same page answered in full.
- *Teams Rooms &amp; Devices*, in `m365`, gave Amazon Chime among the services a room joins over SIP, as Learn's
  *Third-party meetings on Teams Rooms* still does. AWS's Chime page says "On February 20, 2026, AWS ended support for
  the Amazon Chime service". The card keeps Learn's list and says both, with a span on *still on Learn's list*.

**Two names were registered.** *OWASP ZAP*, with ZAP by Checkmarx as its current name, since August 2023, and *DoD
8570*, with DoD 8140, since February 2023. Each has a page that states the change and its month. Six were not
registered. Learn's pages describe the Core edition and never say *PowerShell Core* was renamed. No page read gives
Elastic SIEM's change. *Offensive Security*, *AlienVault* and *(ISC)²* have no page read with a month. CrackMapExec was
continued under a new name rather than renamed. The guard reads 89 mentions now: 37 in allowed phrases, 52 explained, 0
unexplained.

**The rest were read.** The other 65 unexplained mentions, in 22 candidates, are right as written: Windows 10 in 21
sentences about Windows 10, Windows Server 2016 in 8 sentences about that version, CentOS in lists of the RHEL family,
Python 2.7 in sqlmap's documented versions, a druid's first grade named Bard, and man-in-the-middle in 5 places, where
the site keeps the common term. Each of those candidates carries `read`, the month and its count, and the census lists
it again only when the count moves. Four candidates gained allowed phrases instead: Group Policy's *Configure Windows
Defender SmartScreen*, three Azure role names that keep *Cognitive Services*, the *Microsoft 365 app launcher* and *app
connector*, and the *X-Forefront-Antispam-Report* header. *Amazon SageMaker*'s current name became *SageMaker AI*, which
the site writes. After the edits the census reads 555 candidates, two now being the registry's: 43 names on the site in
99 mentions, 65 unexplained in 47 topics, all read and unchanged, and 0 to read. `make census` runs it as its fifth
report.

**What the edit was.** Ten names corrected in 13 topics on seven pages, and one expansion in the dictionary, with ten
anchors and one span: 5,630 bytes on the page. The registry, the checker, the census and its list changed outside it.
All 13 topics are stamped December. The page is 12,617,446 bytes, with 4,159,770 left, ~567 topics.

**What the census caught.** Ten queries were added before the edits, in three groups, and opened at 3 of 10. Six found
nothing, because *levelblue*, *checkmarx*, *netexec*, *8140* and *psedition* were not on the site and *isc2* was on it
once, outside the ethics card. *owasp zap* found other cards, because the slug it asks for did not exist yet. After the
edits all ten find their topic, and the census reads 2,485 of 2,507, 0 unexplained. The probe check caught one query the
first edit had broken, *dod 8570 security+*, which the *Reader questions answered* row records.

**The queue.** All 251 spans and 2,085 of the 2,086 anchors carry a December check, and the one in November is IdFix's,
which waits as in §256. All 45 renames carry one. `make census` has a fifth report, the old-name census, and it reports
0 to read; when a wave adds or removes a mention of a candidate, the census lists that candidate again with both counts.
Three leads turned up while reading and were not read: whether ISACA still expands its name as the dictionary does,
*Information Systems Audit and Control Association*; whether Google's IT Support certificate is *free on Coursera*, as
`career`'s entry-level table says; and whether *IBM QRadar*, in `sec`'s list of common SIEMs, is still IBM's to sell.
Each needs its owner's page before any edit, and they are the next wave. The order of the site's dates still waits on
the owner.

## 264. What shipped — the two-hundred-and-fifty-ninth wave, §263's three leads

Recorded below as *Session — the two-hundred-and-fifty-ninth wave, §263's three leads*. §263's queue named three leads
that turned up while reading and were not read: ISACA's expansion in the acronym dictionary, *free on Coursera* for
Google's IT Support certificate, and IBM QRadar in `sec`'s list of common SIEMs. Each was read at its owner's page
before any edit. Two were wrong and one was right, and the list QRadar sits in had two more errors in its `ops` copy.

**ISACA's name.** The dictionary expanded ISACA as *Information Systems Audit and Control Association*, and `make
acronyms` put that in brackets beside its first use in two topics: the COBIT row of *Policies, Standards, Procedures
&amp; Guidelines — The Security Document Hierarchy and Who Owns It* in `grc`, and the codes of ethics card in
*Professional Ethics — The Responsibility That Comes With Access* in `career`. ISACA's About page, its *Who We Are* page
and its newsroom never expand the name. *History of ISACA* says: "Previously known as the Information Systems Audit and
Control Association®, ISACA now goes only by its acronym to reflect the broad range of IT governance professionals we
serve." An ISACA Now post of November 18, 2021 calls ISACA "an acronym, formerly standing for the Information Systems
Audit and Control Association". The entry's expansion is *formerly the Information Systems Audit and Control
Association* now, with a note that ISACA goes only by its acronym, so both topics read *ISACA (formerly the Information
Systems Audit and Control Association)*. Each has an anchor. The `grc` one also cites *ISACA - Who We Are*, which calls
COBIT ISACA's "globally recognized framework". The `career` one also cites ISACA's *Code of Professional Ethics*, which
ISACA "sets forth" for its members and certification holders. The name was not registered, because no page read gives
the month it changed.

**Why the census did not find it.** The guard and the census both strip the expansions `make acronyms` writes, and both
skip the acronym page, because the dictionary records old expansions on purpose. So an old name in an expansion is
invisible to them in every topic it reaches. The census list gained ISACA's old name anyway, beside ISC2's spellings, so
that a census that reads expansions will count it. A prototype that keeps each expansion in its sentence found 19 more
mentions of a registered name, all of them *MECM (Microsoft Endpoint Configuration Manager)*. It also found 37 mentions
of three candidates: 31 of *Google Cloud Platform* as GCP's expansion, 5 of *man-in-the-middle* as MITM's, beside the 5
already read in prose, and one of Apple's *Volume Purchase Program* as VPP's. None of them was read in this wave, and
they are the next one.

**Google's certificate.** *Certification Roadmap – Charting a Path Through the Alphabet Soup*, in `career`, listed the
*Google IT Support Professional Cert* as *Free on Coursera; project-based, beginner-friendly, includes a portfolio*.
Google's page for it says "In the U.S. and Canada, the subscription cost is $49 USD per month after an initial 7-day
free trial period", that the certificate is "completely self-paced", and that elsewhere "your cost may be lower".
Coursera's page for it says "Financial aid available". Neither page says it includes a portfolio. Google's says
"Hands-on activities" and "No experience or degree required". The row now gives Google's name for it, *Google IT Support
Certificate*, and reads *self-paced, hands-on, no experience or degree needed; on Coursera it costs $49 a month in the
US and Canada after a 7-day free trial, financial aid available*. The price has a span, and an anchor cites both pages.

**QRadar is IBM's.** IBM's product page presents "IBM® QRadar® SIEM" and books live demos with IBM's experts. `sec`'s
list was right, and it gained an anchor saying so. The same list in `ops`, *SIEM &amp; Log Analysis — Finding Signals in
the Noise*, gained the same anchor and two corrections. It said *Elastic/SIEM*, the name the
two-hundred-and-fifty-eighth wave corrected in `sec`; the census missed it because a slash stood where its candidate has
a space. It also said *LogRhythm* alone. Exabeam's *LogRhythm SIEM* page lists LogRhythm SIEM as the self-hosted
platform in Exabeam's portfolio. The list now says *Elastic Security (Elastic's SIEM)* and *LogRhythm SIEM (sold by
Exabeam)*, with the Elastic anchor from `sec` and a new one citing Exabeam. *Elastic/SIEM* joined the census list as a
spelling of Elastic SIEM, the way *(ISC)2* sits beside *(ISC)²*.

**What the edit was.** Four corrections and one confirmation in 5 topics on four pages: ISACA's expansion, through the
dictionary, in two topics; the certificate's price; and Elastic and LogRhythm in `ops`. With seven anchors and one span
they came to 2,470 bytes on the page. The census list gained two candidates outside it. All 5 topics are stamped
December. The page is 12,619,916 bytes, with 4,157,300 left, ~567 topics.

**What the census caught.** Six queries were added before the edits, in three groups, and opened at 4 of 6. *google it
support certificate cost* and *google it support coursera free trial* found nothing, because the row said neither *cost*
nor *trial*. After the edits all six find their topic, and the census reads 2,491 of 2,513, 0 unexplained. The first
rebuild moved *api management self-hosted gateway* from 10 cards to 3, with the `ops` SIEM card first, because the
LogRhythm entry said *self-hosted*. It says *sold by Exabeam* now, and the query is back to 10. The *Reader questions
answered* row records the two queries that moved for good.

**The queue.** All 252 spans and 2,092 of the 2,093 anchors carry a December check. The one in November is IdFix's,
which waits as in §256. All 45 renames carry one. The next wave is the expansions. `rename_census.py` should read each
expansion in its sentence, as the prototype did, and then the 19 *MECM* expansions, the 31 *GCP* ones and the one for
*VPP* need reading, each at its owner's page. The guard needs the same change, and the 19 MECM expansions would fail it
the day it reads them, so they come first. Two more leads turned up in the roadmap card's specialty table and were not
read: *TensorFlow Cert*, a certificate Google may no longer offer, and *AWS ML Specialty*, an exam AWS may have retired.
The order of the site's dates still waits on the owner.

## 265. What shipped — the two-hundred-and-sixtieth wave, the expansions

Recorded below as *Session — the two-hundred-and-sixtieth wave, the expansions*. §264 found that the guard and the
census strip the expansions `make acronyms` writes, so an old name in an expansion is invisible to both in every topic
it reaches. This wave made both of them read the expansions, then read what they found, each name at its owner's page,
with the Apple renames that reading turned up.

**The tools.** `check_renames.py`'s `prose()` removed each expansion along with the code blocks, so the guard never saw
a name the dictionary wrote. It reads every file two ways now:
- **Expansions removed, as before.** This catches a name the annotator split. The annotator writes its expansion
  straight after the acronym, so a name like *RDP Shortpath* only closes up once the expansion is gone.
- **Expansions kept in place.** From this reading it takes only a name that lies inside an expansion.

The first version kept the expansions in a single reading. It lost four mentions it had read until then, each split by
an expansion: RDP Shortpath, RDP properties, and OWASP ZAP twice. Two readings keep them. `rename_census.py` takes the
same two readings. The acronym page is still skipped, because the dictionary records old expansions on purpose.

The self-test gained eight fixtures and has 42:
- an expansion is read where it stands;
- one naming the current product passes;
- one inside a code block goes with the block;
- a name, or an allowed phrase, that an expansion splits reads as before;
- an expansion is counted once;
- a history word outside it explains it;
- it reports its own line.

The guard reads 91 mentions now. One is inside an expansion: SCCM's, beside *formerly*.

**MECM.** The first time the guard read the expansions it failed on 19 mentions. Every one was *MECM (Microsoft Endpoint
Configuration Manager)*: 14 in `endpoint`, 2 in `eng`, and one each in `blueteam`, `cloud` and `hw`. Six were topic
titles. The registry has held that name since it was made, with Microsoft Configuration Manager as the current name from
October 2022, the change the Configuration Manager topic's anchor cites from Microsoft's FAQ and the Intune blog. That
topic keeps *MECM* because most admins still use it, and the topic says so. The dictionary now expands MECM as
*Microsoft Configuration Manager*, with a note on its letters like *CCM*'s: they are the initials of the name Microsoft
used from 2019 until October 2022. All 19 now read *MECM (Microsoft Configuration Manager)*, and the guard reads 0
unexplained. No page was fetched for this. The anchor read in the two-hundred-and-fiftieth wave and checked in December
covers it.

**Apple Business.** Apple's guide for Apple Business Manager opens with "Apple Business Manager is now Apple Business".
Apple's newsroom post of March 24, 2026, *Introducing Apple Business — a new all-in-one platform for businesses of all
sizes*, says what changed:
- From April 14, Apple Business would be "available as a free service" to "new and existing users of Apple Business
  Connect, Apple Business Essentials, and Apple Business Manager".
- Those three "will no longer be available once Apple Business launches".
- Apple Business has built-in mobile device management and Managed Apple Accounts.

The Apple Business User Guide's *Enrollment methods for built-in device management*, published April 14, 2026, still
calls the zero-touch method Automated Device Enrollment: for new or erased devices, and supervised. Its contents list
apps and books with content tokens, and a way to link an external device management service. Apple's *Manage and use
your Apple Account* says "Apple ID is now Apple Account."

The site named Apple Business Manager as current in these places:
- The Apple fleet topic in `endpoint`: its title, its first card's title and text, and its table. The table also said
  *Apple ID* and *Managed Apple IDs*.
- The enrollment table in the Intune topic.
- The endpoint engineer row in `eng`.

What changed:
- **The topic.** It is *Apple Fleet Management — Apple Business, ADE, Jamf vs Intune &amp; FileVault Escrow* now. Its
  slug moved, with an alias, in `related.json` and `paths.json`.
- **The card.** It names Apple Business and says it was called Apple Business Manager until April 2026. That month Apple
  merged it with Business Essentials and Business Connect into one free service with an MDM of its own, and Intune, Jamf
  or another MDM still links to it.
- **The table.** It says *Apps and books (VPP)*, *Apple Account* and *Managed Apple Accounts*.
- **The anchor.** One anchor cites the Apple pages. It also cites Learn's *Manage Apple Volume-Purchased Apps*, which
  still puts the token under *Apple VPP tokens*.
- **The registry.** The rename is registered with *since* 2026-04, because Apple's post gives the month.
- **The dictionary.** ABM keeps its expansion, with a note that Apple Business replaced it in April 2026. No topic uses
  ABM now.
- **The census list.** *Apple ID* joined it, with Apple's other two names. Apple ID is not registered, because Apple's
  page gives no month.

**A claim the enrollment page corrected.** The card's verdict said a Mac bought retail "can be enrolled and cannot be
supervised in the same way". The enrollment page says Account-driven Device Enrollment, for organization-owned devices
already in use, supervises a Mac, though not an iPhone, iPad or Apple Vision Pro. It also says that enrollment's
organizational data is removed when its enrollment profile is. The verdict says that now and keeps its point: the person
holding the device can remove that enrollment.

**The candidates.** Reading expansions, the census counted 44 mentions it had never seen, in five candidates:
- **Google Cloud Platform: 33, as GCP's expansion, 31 of them unexplained.** Google's *Google Cloud Platform Terms Of
  Service*, dated December 4, 2026, still uses the name and says *GCP Services*. So the expansion is Google's own name.
  The candidate is read at 31, with that note.
- **Volume Purchase Program: 2, as VPP's expansion.** One is the Intune topic's apps row, and one is the Apple table's
  new mention of Intune's token. Learn's page, updated November 30, 2026, still says *Apple VPP tokens*. The candidate
  is read at 2.
- **Man-in-the-middle: 5, as MITM's expansion,** beside the 5 already read in prose. The expansion is what the letters
  stand for. The candidate is read at 10.
- **Two that pass the census's own rules:** ISACA's former name, written as former since §264, and *Container Registry*
  inside *Elastic Container Registry*, ECR's expansion, which the candidate's allow list names.

**What the edit was.** Two dictionary entries, three topics on two pages, and the 19 places MECM's entry reaches on five
pages came to 2,389 bytes on the page. The three edited topics are stamped December. The topics whose only change was a
generated expansion keep their stamps. The registry gained one rename and the census list three names. The page is
12,622,305 bytes, with 4,154,911 left, ~566 topics.

**What the census caught.** Four queries were added to the service desk group before the edits. They opened at 1 of 4:
the three Apple queries wanted the slug the topic took from its new title, so until then they found other cards. After
the edits all four find their topic, and the census reads 2,495 of 2,517, 0 unexplained. *microsoft configuration
manager* now finds the 32 cards that name MECM, because the search treats a typed expansion as its acronym. The *Reader
questions answered* row records that, and the two queries that moved for good.

**The queue.** All 252 spans and 2,093 of the 2,094 anchors carry a December check. IdFix's waits, as in §256. All 46
renames carry one. The guard and the census now read every expansion, and the census has 0 to read. Two leads from §264
wait, both in the roadmap card's specialty table: *TensorFlow Cert* and *AWS ML Specialty*, each to be read at its
owner's page. The order of the site's dates still waits on the owner.

## 266. What shipped — the two-hundred-and-sixty-first wave, two retired exams

Recorded below as *Session — the two-hundred-and-sixty-first wave, two retired exams*. §265 left two leads in the
certification roadmap's specialty table, *AWS ML Specialty* and *TensorFlow Cert*, each to be read at its owner's page.
Both exams are gone. This wave names two that are still offered in their place, and the card now says why.

**What the owners say.**
- **AWS retired the Machine Learning – Specialty.** Its page says "This certification is being retired. The last day to
  take this exam is March 31, 2026", and that holders "will still have an active certification for 3 years from the date
  it was earned." The post that announced it, *AWS expands AI certification portfolio and updates security
  certification* (October 14, 2025, edited March 17, 2026), points holders to four certifications: AI Practitioner,
  Machine Learning Engineer – Associate, Data Engineer – Associate and the new Generative AI Developer – Professional.
- **Google closed the TensorFlow exam.** *Receive the TensorFlow Developer Certificate* says "While we evaluate the next
  step in our certificate program, we have closed the TensorFlow Certificate exam." Credentials "are valid for 3 years
  from the date that you passed the exam."
- **AWS's associate exam is changing version.** Its page and the post *Certification updates from AWS Training and
  Certification: September 2026* say MLA-C02 adds generative AI, agentic AI and foundation model and LLM work, and keeps
  the same domains. Its beta has been delivered in English only since September 29, 2026, the day after MLA-C01's last
  English sitting. General availability in all languages begins January 14, 2027, when MLA-C01 retires.
- **Google Cloud's exam is open.** *Professional Machine Learning Engineer* is a 2-hour exam of 50 to 60 multiple choice
  questions in English or Japanese, costs $200 plus tax, and is valid for 2 years, with no prerequisites.

**What changed.** One card, *Tier 2 — Picking a Specialty Track*, in the career topic *Certification Roadmap – Charting
a Path Through the Alphabet Soup*:
- **The row.** The *ai domain* row named *AWS ML Specialty, TensorFlow Cert*. It names *AWS ML Engineer Associate* and
  *Google Cloud Professional ML Engineer* now.
- **The text.** The card says both exams are gone, and that anyone who passed either keeps the credential for three
  years from the day they passed. It says the AWS exam the row names instead is moving to MLA-C02, offered in English
  only as a beta until January 14, 2027, so a study guide should be written for that version.
- **Two spans and one anchor.** One span dates Google's closure, which lasts until Google decides what comes next. The
  other dates the beta, which ends in January. The anchor cites all six pages.
- **The table's columns.** The header put the second arrow two columns left of most rows, and two rows put it one column
  left. The continuation line sat one column right of the column it continues. All of them line up now, and so does the
  new continuation line.
- **The census list.** *Machine Learning Specialty*, *ML Specialty*, *TensorFlow Developer Certificate* and *TensorFlow
  Cert* joined it as retired names. The site names only the third, once, in the new text beside *closed*, which explains
  it. None is registered, because the registry holds renames and these exams were retired, not renamed.

**Found on the way.** The September post also moves two exams the site never names to new versions: Solutions Architect
– Professional to SAP-C03 from November 17, 2026, and Developer – Associate to DVA-C03 from December 1, 2026. The
October 2025 post moved Security – Specialty to SCS-C03, and the site does not name that exam either. The site's six
mentions of SAA-C03, the Solutions Architect – Associate exam, carry December checks, and neither post mentions that
exam.

`check_volatility.py --expiry` lists 89 sentences, one more than the 88 §262 counted. The new one is the Apple card's
*was called Apple Business Manager until April 2026*, written by the two-hundred-and-sixtieth wave. The tool reports an
*until* in a year already reached, by design, and this one is history, the kind of report its docstring expects a person
to dismiss. This wave's sentences add none.

**What the edit was.** One card on one page came to 2,509 bytes on the page: the new text, its anchor and the realigned
table. The roadmap topic is stamped December. The census list gained four names, and the registry none. The page is
12,624,814 bytes, with 4,152,402 left, ~566 topics.

**What the census caught.** Four queries were added to the job-seeker group before the edit. They opened at 0 of 4: the
row said *Cert* and *ML*, and no card on the site named either replacement. After the edit all four find the roadmap
topic, and the census reads 2,499 of 2,521, 0 unexplained. Two older queries gained the topic and still find the card
they want. The *Reader questions answered* row records both.

**The queue.** All 254 spans and 2,094 of the 2,095 anchors carry a December check. IdFix's waits, as in §256. All 46
renames carry one, and the old-name census has 0 to read. §265's two leads are read. The roadmap topic's other
certifications have no anchor: the specialty table's fifteen beside the ai row, and the entry-level table's four beside
Google's certificate. Each wants its owner's page, and they are the next wave. Cisco's site refuses this client, so CCNA
will be read elsewhere or left unread, and said so. The order of the site's dates still waits on the owner.

## 267. What shipped — the two-hundred-and-sixty-second wave, the roadmap's other certifications, and review moved to twice a year

Recorded below as *Session — the two-hundred-and-sixty-second wave, the roadmap's other certifications*. §266 left the
roadmap topic's other certifications without an anchor: the specialty table's fifteen beside the ai row, and the
entry-level table's four beside Google's certificate. This wave read each at its owner's page, wherever the owner
answered. Every certification read is still offered under the name the site gives it. Two names were cut short, and the
pentest topic's OSCP row was missing the OSCP+ a pass now earns.

**The owner's decision, made as the wave closed.** On December 28, 2026 the owner asked for review only twice a year.
This is the last review wave until the next pass, which is due in June 2027, six months after December's, when every
dated claim on the site but IdFix's carried a December check. Phase 11 §6 and the session-start checklist now say so.
The waves between passes add content, and the queue below is the content the exam paths already named.

**What the owners say.**
- **Juniper's pages are HPE's now.** *Junos, Associate (JNCIA-Junos) Certification Overview* sits on HPE Juniper
  Networking's training site. Exam JN0-106 is 90 minutes and 65 multiple-choice questions, and the certification is
  valid for three years.
- **Security Blue Team's site redirects to Centri.** *Blue Team Level 1 (BTL1)* is one 24-hour practical incident
  response exam. The site names neither organization, and the row's *Blue Team Level 1* is the name the page uses.
- **CySA+ is changing version.** *Cybersecurity Analyst+ (CySA+) Certification* says V4 is the new version, and CompTIA
  set V3's English retirement for December 22, 2026. The site's CySA+ path already names CS0-004 and that date.
- **OSCP now earns OSCP+ as well.** *PEN-200: Penetration Testing with Kali Linux* says the exam is 24 hours, proctored
  by an OffSec employee over a private VPN, and a pass earns both. OSCP+ expires three years from issuance and is kept
  by a recertification exam, another qualifying OffSec exam (OSEP, OSWA, OSED or OSEE) or OffSec's CPE program. OSCP has
  no expiration date.
- **The rest answer to the names the table gives.** INE Security's eJPT is valid for three years. Red Hat's RHCSA is
  earned by passing the performance-based EX200. The Linux Foundation's LFCS and CKA are each a 2-hour performance-based
  exam, the CKA's on Kubernetes v1.37. AWS's Solutions Architect – Associate is 130 minutes and 65 questions, valid for
  3 years. Microsoft's Azure Administrator Associate is exam AZ-104, renewed every 12 months. ISACA's CISA and CRISC and
  PECB's ISO/IEC 27001 Lead Auditor answered under those names.
- **The entry-level four.** CompTIA's A+ is two exams, Core 1 and Core 2. Network+ V9, N10-009, launched June 20, 2024,
  with its retirement estimated in 2027. Security+ V8 is the version CompTIA recommends, and V7 remains available until
  it retires. AWS Certified Cloud Practitioner is a 90-minute exam of 65 questions at 100 USD, valid for 3 years.

**What was not read.** TCM Security's PNPT page, Mirantis's Docker Certified Associate page and Zero-Point Security's
Red Team Ops page answered 403 and were not retried. Cisco's site refuses this client, so CCNA was not read either, and
the Tier 2 anchor says PNPT and CCNA were not read. Docker and CRTO sit on other cards, *Once You Pick a Direction*'s
DevOps row and `eng`'s red-team study order, and no anchor claims them.

**What changed.** Two cards in the roadmap topic, *Certification Roadmap – Charting a Path Through the Alphabet Soup*,
and one in `pentest`:
- **Tier 1.** A second anchor beside Google's, for the four.
- **Tier 2.** A second anchor beside the ML one, for the thirteen read. *Juniper JNCIA* became *Juniper JNCIA-Junos*,
  and *Certified Kubernetes Admin (CKA)* became *Certified Kubernetes Administrator (CKA)*, the Linux Foundation's name.
  The table's widest line is 89 characters.
- **Industry-Recognized Pentest Certs**, in *Getting Started in Ethical Hacking — The Right Way*. The OSCP row's exam is
  a *24-hr proctored practical exam*, and its focus says a pass also earns OSCP+, which lapses after three years unless
  renewed, while OSCP itself does not expire. The anchor follows the verdict.

**Found on the way.** The same pages support claims on cards that have no anchor of their own: *Once You Pick a
Direction* in career's *Certifications — The Roadmap (and How to Actually Study)*, whose rows name AWS Solutions
Architect, AZ-104, Google ACE, CySA+, GCIH, BTL1, eJPT, OSCP, CISA, CISM, Terraform Associate and CKA; `eng`'s *A Study
Order for the Big Tracks*, in *Cert Roadmaps — Choosing a Path*; and the pentest table's other rows. They wait for the
June pass, with CISSP, PenTest+, CEH and GPEN, whose pages this wave did not fetch.

`check_volatility.py --expiry` lists 89 sentences, as §266 counted. This wave's prose adds none.

**What the edit was.** Three cards on two pages came to 3,247 bytes on the page: three anchors, two names given in full
and the OSCP row. Two topics are stamped December. The census list and the registry are unchanged. The page is
12,628,061 bytes, with 4,149,155 left, ~565 topics.

**What the census caught.** Three queries were added to the job-seeker group before any edit. They opened at 1 of 3:
*jncia junos* found nothing, *does oscp expire* found another card, and *certified kubernetes administrator* already
found the roadmap topic through CKA's expansion. After the edits all three find their topics, and the census reads 2,502
of 2,524, 0 unexplained. One older query, *why do certificates expire*, gained the pentest topic and still finds the
card it wants. The *Reader questions answered* row records both.

**The queue.** Review waits for June 2027, as Phase 11 §6 now says. The queue as first written was the content the exam
paths had named, twenty-three gaps in AB-100, AB-410, AB-620 and AB-731, about seventeen topics. The owner set it aside
the same day: the site is meant as a wealth of knowledge, not a set of guides to one certification at a time, and what
matters is the knowledge behind the exams. Content ideas §6 now says so. The queue is a map of what each field rests on,
drawn by subject and checked against the site, filled most basic first. The first holes were measured while the decision
was recorded. ARP is in the networking pages only as a table entry and a command comment, and no card says how an
address becomes a MAC address, what the cache holds or why a gratuitous reply matters. A hash function's security
properties are absent: *preimage* appears nowhere and *collision resistance* once, against SHA-256 in six domains. RFCs
are cited in 17 topics across 12 domains, and how an internet standard comes to exist, the IETF and the words MUST and
SHOULD, is explained nowhere. Low-code application platforms are governed on the site and never built on: Dataverse
appears 4 times, canvas apps twice and Power Fx not at all. ARP goes first, because it is the most basic. The order of
the site's dates still waits on the owner.

## 268. What shipped — the two-hundred-and-sixty-third wave, ARP, the first topic planned by subject

Recorded below as *Session — the two-hundred-and-sixty-third wave, ARP*. §267 recorded the owner's direction of December
28, 2026: the site is meant as a wealth of knowledge, planned by subject, and not as a guide to one certification at a
time. It measured four holes and put ARP first, because it is the most basic. The networking pages named ARP in one
table entry and one command comment, and no card said how an IPv4 address becomes a MAC address, what the cache holds or
why a gratuitous reply matters. This wave wrote that topic.

**What the sources say.**
- **RFC 826, November 1982,** defines the exchange and the rule the topic turns on: a receiver that already holds an
  entry for the sender's IP address overwrites the MAC before it looks at the operation, and the target adds the sender
  if it had no entry. IANA's *IEEE 802 Numbers*, updated November 3, 2024, gives ARP's EtherType as 0x0806 beside IPv4's
  0x0800, and *Address Resolution Protocol (ARP) Parameters*, updated May 19, 2023, gives hardware type 1 for Ethernet
  and operations 1 and 2 for a request and a reply.
- **RFC 1122, 1989,** made a way to flush out-of-date entries a requirement, and recommends limiting requests for one
  address to one a second. RFC 826 had left aging out of its scope.
- **Microsoft Learn's *Description of Address Resolution Protocol (ARP) caching behavior in TCP/IP implementations*,**
  updated February 12, 2026, says Windows since Vista runs IPv4's cache with Neighbor Discovery's states, Reachable
  lasting a random 15 to 45 seconds around a base of 30. Learn's *arp* page, updated August 15, 2025, says a static
  entry added with `arp -s` lasts until the TCP/IP stack restarts, and *Get-NetNeighbor* gives the PowerShell view.
- **Linux's arp(7),** man-pages 6.20 of February 8, 2026, and **ip-neighbour(8)** give the same states on Linux: 5
  seconds for proof from the layers above, up to 3 unicast probes, then a broadcast, and 3 packets held for each
  unresolved address.
- **RFC 4861** defines IPv6's Neighbor Discovery: a Neighbor Solicitation to a solicited-node multicast address, a
  unicast Neighbor Advertisement, and a hop limit of 255 that a message from beyond the link cannot arrive with.
- **RFC 5227, 2008,** calls a gratuitous ARP an ARP Announcement and adds the ARP Probe, whose sender IP is all zeros:
  three probes 1 to 2 seconds apart, then two announcements 2 seconds apart. It gives the reason: a lone gratuitous ARP
  detects nothing, and the machine that already holds the address records an error while the two reset each other's TCP
  connections.
- **RFC 9568, VRRP version 3,** has the router that becomes active send a gratuitous ARP for each shared address, with
  the virtual MAC 00-00-5E-00-01 followed by the group number. **RFC 1027** describes proxy ARP, a router answering for
  hosts on other networks.
- **Juniper's *Understanding and Using Dynamic ARP Inspection (DAI)*** says the switch checks the ARP messages arriving
  on untrusted ports against the DHCP snooping database and drops any with no matching IP-MAC entry, that access ports
  are untrusted and trunk ports trusted by default, and that DAI is off until it is configured for a VLAN. The topic's
  remark that a device with a fixed address is missing from that table follows from where the table comes from, DHCP's
  leases, and no anchor claims it.

**What was not read.** HPE Aruba Networking's Dynamic ARP Inspection page answered 403 and was not retried. Juniper's
page carries the claim alone.

**What changed.** One new topic in `net`, *ARP — How an IP Address Finds a MAC Address*, badged *NET • Foundation* and
placed between *Switching &amp; VLANs* and *Routing Protocols 101*, which is where a reader working down the networking
pages needs it:
- **Concept.** The next-hop decision, the four steps of resolving the gateway, a table of what ARP asks for on and off
  the subnet, and why ARP never crosses a router.
- **The Packet.** EtherType 0x0806, the 28-byte message field by field, the rule that a listener merges before it reads
  the operation, and IPv6's Neighbor Discovery in ARP's place.
- **The Cache.** RFC 1122's requirements, the neighbor states on Windows and Linux with a table of what each does to
  traffic, the commands that read and clear the cache, and why Stale is not a fault.
- **Trust.** Announcements, probes and VRRP's virtual MAC, a table of what the cache shows when something is wrong, and
  spoofing, with Dynamic ARP Inspection and TLS as the defenses.

It carries 14 fact anchors, all checked in December. It links both ways to five topics, *Switching &amp; VLANs*, *IPv6*,
the switch port configuration topic, *Bettercap* and the systematic troubleshooting topic, and it is the Network
Foundations path's step between switching and routing, which makes the path 23 steps.

**Found on the way.** The *Reader questions answered* row said *the 11 wide results are verdicts too* while the census
counts 14. All 14 carry a verdict, which is what 0 unexplained means, and the row says 14 now. `--check-plan` reads the
row's headline and its zeros sentence where they stand, and not this sentence.

**What the edit was.** One topic of four cards, its five links and its path step came to 24,711 bytes on the page. The
census list grew by 11 queries, and the registry is unchanged. The page is 12,652,772 bytes, with 4,124,444 left, ~561
topics.

**What the census caught.** Eleven queries were added to the learner group before the card was written, each naming the
slug of a topic that did not exist yet. They opened at 0 of 11: *gratuitous arp*, *stale arp entry* and *arp probe*
found nothing, and the other eight found other cards. After the splice all eleven find the topic, and the census reads
2,513 of 2,535, 0 unexplained. The draft went through `screen_draft.py` first, which flagged three older queries near
the line: *how long to keep logs* and *i cannot remember any of this* through *keep* and *remembers*, both reworded out,
and *what is a default gateway*, which is the topic's own subject. The draft census found one widening, *where are
copilot prompts stored* from 8 to 21 through *stored*, and the cache's verb became *cached*. After the splice the census
found eight older queries that had gained the topic through words it did not need, *laptop*, *directly*, *rule*,
*listener*, *queue* and *using*, and three rounds of rewording, a census after each, took them out. Two remain: *what is
a subnet mask* and *what is a default gateway* gained the topic, which says both, and still find the cards they want.
The *Reader questions answered* row records both.

**The queue.** Review waits for June 2027. The queue is §267's, by subject and most basic first. Next is a hash
function's security properties, preimage, second-preimage and collision resistance, and why a password is stored with a
slow, salted function and not with SHA-256 alone: the site names SHA-256 in six domains and never says what it promises.
Then how an internet standard comes to exist: the IETF, the RFC series and its kinds, and what MUST and SHOULD mean,
since RFCs are cited in 17 topics and explained in none. Then low-code application platforms as a builder meets them,
from Dataverse's tables to canvas apps and Power Fx. After those, the map itself: each field's fundamentals listed and
checked against the site, so that the next holes are measured and not guessed. Each topic is read at its primary sources
and gets its census queries first. The order of the site's dates still waits on the owner.

## 269. What shipped — the two-hundred-and-sixty-fourth wave, hash functions, and four errors in the password cards

Recorded below as *Session — the two-hundred-and-sixty-fourth wave, hash functions*. §268's queue put a hash function's
security properties next: the site named SHA-256 in six domains and never said what it promises. This wave wrote that
topic, and reading the cards beside it found four errors in what the site already said about password hashing.

**What the sources say.**
- **NIST's *Hash Functions* project page,** updated September 16, 2026, lists the approved algorithms, FIPS 180-4's
  SHA-1 and six SHA-2 functions and FIPS 202's four SHA-3 functions and two extendable-output functions. It defines the
  three properties an approved hash function is expected to have and gives each function's strength: against collisions
  half the output size, against preimages the whole of it, and SHA-1 under 80 bits against collisions. It says NIST
  deprecated SHA-1 in 2011 and disallowed it for digital signatures at the end of 2013.
- **NIST's *NIST Retires SHA-1 Cryptographic Algorithm*,** released December 15, 2022 and updated April 8, 2026, says
  SHA-1 should be phased out by December 31, 2030, and that by then NIST plans to publish FIPS 180-5 without it.
- **RFC 6151, March 2011,** says MD5 is no longer acceptable where collision resistance is required. It cites a
  collision found in about a minute on a notebook PC and collisions applied to X.509 certificates, still accepts MD5
  used inline solely to protect against errors, and gives the best preimage attack as 2^123.4.
- **Google's *Announcing the first SHA1 collision*,** February 23, 2017, gives the two PDFs and the cost:
  9,223,372,036,854,775,808 SHA-1 computations, 6,500 years of CPU and 110 years of GPU computation. ***SHA-1 is a
  Shambles*** gives the first chosen-prefix collision, two months on 900 rented GTX 1060 GPUs, shown with two PGP keys
  whose certifications collide, CVE-2019-14855, which GnuPG 2.2.18 answered.
- **Git's *hash-function-transition*** says Git 2.13.0 moved to a hardened SHA-1 that the 2017 attack does not break,
  and that the project picked SHA-256 as its successor in late 2018.
- **RFC 2104, February 1997,** defines HMAC as H(K XOR opad, H(K XOR ipad, text)). **Team Keccak's *Keccak strengths***
  says SHA-3 has no length-extension weakness and can be keyed by putting the key in front of the message, and NIST's
  page lists SP 800-185's KMAC. **Python's *hmac* documentation** gives `compare_digest`, which avoids content-based
  short-circuiting.
- **Microsoft Learn's *Get-FileHash*,** a cmdlet reference with no footer and an `ms.date` of 2022-12-12, gives SHA256
  as the default, lists SHA1, SHA256, SHA384, SHA512 and MD5, and keeps MD5 and SHA1 to simple change validation.
  Learn's *certutil*, updated 2025-05-01, gives `-hashfile`, and man7.org's sha256sum(1) gives `-c`.
- **OWASP's *Password Storage Cheat Sheet*** gives the parameters to start from: Argon2id with 19 MiB, 2 iterations and
  a parallelism of 1; scrypt at 2^17; bcrypt for legacy systems at a work factor of 10 or more with a 72-byte limit; and
  PBKDF2-HMAC-SHA256 at 600,000 iterations where FIPS-140 compliance is required. It calls SHA-2 a fast algorithm and
  says password hashing should be slow. **RFC 9106,** September 2021, titles Argon2 a memory-hard function, and **RFC
  7914,** August 2016, says scrypt rests on memory-hard functions.

**What was not read.** gnu.org reset both connections, for coreutils' manual pages on the SHA-2 utilities and md5sum,
and was not retried; man7.org's sha256sum(1) carries the claim. shattered.io now serves an unrelated site, so Google's
post carries the 2017 figures. NIST SP 800-107, SP 800-63B and RFC 6194 were fetched and are not cited.

**What changed.** One new topic in `sec`, *Hash Functions — What a Digest Promises, and What Breaks*, badged *SEC •
Foundation* and placed after *Cryptography Fundamentals*:
- **Concept.** The three properties in NIST's terms, a table of five uses and the property each rests on, and why
  collision resistance is worth half the digest.
- **What Broke.** MD5's and SHA-1's collisions from 2004 to the 2019 chosen-prefix collision, a table of five functions
  and where each stands, and why an MD5 checksum still catches accidents.
- **Keys.** Why a digest is not a signature, length extension, HMAC's construction, KMAC and constant-time comparison.
- **In Practice.** Get-FileHash, certutil and sha256sum, and a table of what a match proves, by where the digest came
  from.

It carries 7 fact anchors, all checked in December. It links both ways to five topics, *Passwords &amp; Hashing*, the
birthday paradox topic, *Cryptography Fundamentals*, *Code Signing &amp; the Key That Cannot Leak* and *Encryption
Fundamentals*, and the Cryptography, End to End path takes it between *Encryption Fundamentals* and *Passwords &amp;
Hashing*, which makes the path 19 steps.

**Four errors corrected.**
- *Passwords &amp; Hashing*'s code block printed a SHA-256 digest for `hunter3` that is not one: `7a20f6f8…f1a2b3`,
  whose second half runs c2d3e4f5a6b7c8d9e0f1a2b3. `sha256sum` gives `fb8c2e2b…21cfa57a`, and the card prints that now.
  The digest beside it, for `hunter2`, was right.
- The same card called bcrypt, scrypt and Argon2 all deliberately slow *and memory-hard*. RFC 9106 and RFC 7914 make the
  memory-hard claim for Argon2 and scrypt, and nothing read makes it for bcrypt. The card now says scrypt and Argon2 are
  memory-hard as well as slow, says most libraries generate and store the salt, and gives OWASP's parameters under a new
  anchor.
- `redteam`'s cracking table said the same of all three, and now says what the card says.
- *Cryptography Algorithm Reference* listed password hashing among SHA-256's and SHA-3's uses, the fast hash OWASP says
  not to use. The row lists HMAC in its place.

**What the edit was.** One topic of four cards, its five links, its path step and the four corrections came to 20,073
bytes on the page. The census list grew by 15 queries, and the registry is unchanged. The page is 12,672,845 bytes, with
4,104,371 left, ~558 topics.

**What the census caught.** Fifteen queries were added to the learner group before the card was written, twelve naming
the slug of a topic that did not exist yet and three naming *Passwords &amp; Hashing*. They opened at 0 of 15: *preimage
resistance*, *second preimage*, *sha-3 vs sha-2*, *get-filehash sha256*, *bcrypt 72 bytes* and *pbkdf2 iterations* found
nothing, and the other nine found other cards. After the splice all fifteen find their topic, and the census reads 2,528
of 2,550, 0 unexplained. The draft went through `screen_draft.py` first, which flagged three older queries holding every
word: *is the attacker still in* and *what is a hash*, both already past 60, and *port already in use* through
*already*, reworded out. The draft census found two widenings. *where are copilot prompts stored* went from 8 to 21: the
draft quoted the passwords topic's title, *How Logins Are Stored Safely*, as a cross-reference, one more topic holding
*stored* tipped the relaxation into dropping it, and the cross-reference went; the related links still join the two
topics. *blast radius incident graph* went from 11 to 56 when the relaxation dropped *graph*. A word longer than four
letters matches inside other words, and the draft's first sentence said *cryptographic*; it names SHA-256 now, and the
census after the splice shows the query unmoved. After the splice nine older queries gained one of the edited topics
through words they did not need: four *researcher* queries through *Researchers*, *block microsoft publisher* through
*publisher*, *late collisions* through *late 2018*, *how do i see what changed on this server* through *changed*,
*custom log table* through the passwords card's new *custom hardware*, and *we cannot prove who had access last year*
through *had*. That last one took a second round. The first reworded *last*, which was not the cause, and a one-query
run in the built page showed that the search had relaxed the query to *prove*, *had* and *year*. Two remain, both
already past 60: *what is a hash*, the topic's own subject, and *is the attacker still in*. The *Reader questions
answered* row records both.

**The queue.** Review waits for June 2027. The queue is §268's, by subject and most basic first. Next is how an internet
standard comes to exist: the IETF, the RFC series and its kinds, and what MUST and SHOULD mean, since the site cites
RFCs throughout, this topic among them, and explains the series nowhere. Then low-code application platforms as a
builder meets them, from Dataverse's tables to canvas apps and Power Fx. After those, the map itself: each field's
fundamentals listed and checked against the site, so that the next holes are measured and not guessed. Each topic is
read at its primary sources and gets its census queries first. One tool is worth writing on the way: `query_probe.mjs`
has no mode that runs one query and prints the words its relaxation kept, and a scratch script did that in under a
minute where a full census takes five. The order of the site's dates still waits on the owner.

## 270. What shipped — the two-hundred-and-sixty-fifth wave, internet standards, and two acronym entries

Recorded below as *Session — the two-hundred-and-sixty-fifth wave, internet standards*. §269's queue put how an internet
standard comes to exist next: the site cited RFCs by number in ten domains and explained the series nowhere. This wave
wrote that topic, and the annotator's first pass over it found two entries in the acronym registry that were wrong for
it, one of them wrong everywhere.

**What the sources say.**
- **RFC 2026, October 1996, BCP 9,** the standards process. The RFC series began in 1969 with the ARPANET. An
  Internet-Draft has no formal status, is removed after six months unchanged unless the IESG has recommended it for
  publication, and should be neither cited nor claimed as complied with. An Internet Standard gets an STD number and
  keeps its RFC number. The IESG announces a Last Call to the whole IETF, takes comments from anyone for at least two
  weeks, four when the work did not come from a working group, and makes the final decision.
- **RFC 6410, October 2011,** cuts the standards track to two levels, Proposed Standard and Internet Standard, and
  leaves Draft Standard to the documents that already held it. **RFC 1796, April 1995,** calls the belief that
  publication as an RFC brings recognition "a regrettably well spread misconception".
- **RFC 2119, March 1997,** and **RFC 8174, May 2017,** together BCP 14. RFC 2119 defines MUST, SHOULD and MAY and their
  synonyms and says the keywords belong only where interoperation requires them or harm must be limited. RFC 8174 says
  only capitals carry the meaning, says normative text does not need the keywords, and gives the boilerplate the card
  quotes.
- **RFC 7282, June 2014,** on consensus and humming: lack of disagreement matters more than agreement, rough consensus
  is reached when every issue is addressed though not necessarily accommodated, and the credo comes from Dave Clark's
  1992 plenary. **RFC 9280, June 2022,** added the Editorial Stream as a fifth stream. Its info page says it is obsolete
  now, replaced by **RFC 9920, February 2026,** which keeps the stream.
- **The IETF's *Introduction to the IETF* and *About RFCs*.** The IETF was founded in 1986, has no membership, takes
  part as individuals, makes voluntary standards and decides on mailing lists by rough consensus. The series predates it
  and holds more than 9,000 documents. Only the IETF's own stream of the five publishes standards. *About RFCs* gives
  the statuses and their meanings, obsoleting and updating, errata as Reported and then Verified, Rejected or Held for
  Document Update, and a rule that is no longer the RFCs' own: that a published RFC never changes except to repair a
  rendering. **The RFC Editor's *Frequently Asked Questions*,** updated November 10, 2026, says a status can change
  after publication, the info page gives a Standards Track RFC's level, and the RFC Production Center does the editing.
- **The RFC Editor's info pages,** read December 28, for each example's status. RFC 8446, TLS 1.3, and RFC 9000, QUIC,
  are Proposed Standards. RFC 9293, TCP, STD 7, and RFC 826, ARP, STD 37, are Internet Standards. RFC 1918 is BCP 5, RFC
  2324 Informational, RFC 1149 Experimental and RFC 6101, SSL 3.0, Historic. RFC 793 lists four updating RFCs, 47 errata
  reports and RFC 9293 as its replacement. RFC 9293's first page and its references, which cite RFC 793 as STD 7, were
  read in the plain text.
- **RFC 9720, January 2025,** lets the RFC Production Center, the name it gives the body that publishes RFCs, reissue an
  RFC's files, weighing the risk of changing what the text means against keeping the series consistent, and keep every
  earlier version. RFC 9920 replaces RFC 9280's sentence that a published RFC is not changed with one saying an RFC may
  be reissued, its meaning preserved to the greatest extent possible.
- **RFC 9110, June 2022, STD 97,** reserves 418 because RFC 2324's April 1 status code was deployed as a joke too often
  to be reused. **RFC 9413, June 2023,** the IAB's Informational RFC on the robustness principle, says leniency defers
  interoperability problems and can amplify their cost, and that virtuous intolerance makes faults receive attention.
- **IEEE 802's committee page, WHATWG's FAQ and IANA's *About*,** for the table of who writes which rules: Ethernet,
  bridging and wireless LANs; Living Standards, continuously updated and never complete; and the public registries that
  give a protocol's codes one meaning everywhere.

**What was not read.** The IETF's *Internet-Drafts* page answered 404, and RFC 2026 carries the rules for drafts. RFC
7841, the RFC Editor's *About* page, standards list and errata search, and the W3C's *About us* were fetched and are not
cited.

**What changed.** One new topic in `net`, *Internet Standards — Who Writes the RFCs, and What MUST Means*, badged *NET •
Foundation* and placed after *Networking for Absolute Beginners*:
- **Concept.** The RFC series and the IETF, and a table of who writes which rules: IEEE 802 for the link, the IETF from
  IP up, WHATWG for HTML, IANA for the registries.
- **Status.** Why publication as an RFC makes nothing a standard, the five streams, the two-level track, and the six
  statuses with an example of each.
- **Keywords.** MUST, SHOULD and MAY in RFC 2119's words, RFC 8174's capitals and its boilerplate, and what each keyword
  asks of an implementation.
- **Process.** From Internet-Draft to RFC in five steps, rough consensus, humming and Clark's line.
- **In Practice.** Obsoleting, updating, errata and status changes; TCP's move from RFC 793 to RFC 9293 under the same
  STD 7; RFC 9293's header, annotated; the April 1 RFCs and 418; RFC 9413 against the robustness principle; and what to
  read before relying on an RFC.

It carries 10 fact anchors, all checked in December. It links both ways to six topics, *TCP vs UDP — Transport Layer*,
*ARP — How an IP Address Finds a MAC Address*, *Cabling, Connectors &amp; Ethernet Standards*, *Wireless Networking —
802.11 Standards &amp; Security*, *HTTP — The Protocol That Runs the Web* and *The Named Laws*, and Network Foundations
takes it after *TCP vs UDP*, which makes the path 24 steps.

**What the record caught.** Writing this record, the info page for RFC 9280 was read as well, since the topic cited it,
and it said what the topic's last card tells a reader to check for: a newer RFC had replaced it. RFC 9720 and RFC 9920
had also replaced the rule the topic gave from the IETF's *About RFCs*, that a published RFC never changes except to
repair a rendering. The last card now gives the current rule and says the IETF's page still gives the older one, the
status card's anchor names RFC 9920 beside RFC 9280, and the last of the five steps names the RFC Production Center
where it said the RFC Editor's production staff.

**Two acronym entries corrected.**
- The registry expanded QUIC as *Quick UDP Internet Connections*, and the annotator printed that four times in three
  domains: `net`'s *HTTP — The Protocol That Runs the Web* and *HTTP/2, HTTP/3 &amp; QUIC — Modern Web Transport*,
  `cloud`'s *Elastic Load Balancing* topic and `infra`'s *SMB over QUIC* card. RFC 9000, which defines QUIC, says it "is
  a name, not an acronym". The entry now says so, explains its letters as `check_acronyms.py` requires, and is marked
  never to be expanded inline, so the four expansions are gone and the new topic got none.
- BCP had one meaning, *Business Continuity Plan*, and the annotator printed it inside the new topic, where BCP is the
  RFC series' Best Current Practice. The entry holds both meanings now and expands BCP as Best Current Practice in
  `net`, where nothing else uses it. The first version named only `net`, and the census caught what that cost. The
  search maps a phrase back to an acronym with two meanings only in the domains that name the phrase's meaning, so
  *business continuity plan* went from 9 topics to 6. Naming Business Continuity Plan for `cloud`, `eng`, `grc` and
  `ops`, the four domains that use it, brought them back.

**What the edit was.** One topic of five cards, its six links, its path step, the registry's two corrected entries and
the four expansions they removed came to 29,921 bytes on the page. The census list grew by 16 queries. The page is
12,702,766 bytes, with 4,074,450 left, ~553 topics.

**What the census caught.** Sixteen queries were added to the learner group before the card was written, each naming the
slug of a topic that did not exist yet. They opened at 0 of 16: *rfc 2119*, *must vs should*, *rfc errata*, *obsoleted
rfc*, *april fools rfc* and *418 teapot* found nothing, and the other ten found other cards. After the splice all
sixteen find the topic, and the census reads 2,544 of 2,566, 0 unexplained. *must vs should* was the hard one. Both
words are stop words, so nothing was left to search for until the card's title said *MUST vs SHOULD*, which the widened
search's first stage matches as a phrase. The draft went through `screen_draft.py` first. It flagged four older queries
holding every word, *port already in use*, *how do i prove it is not the network*, *date time group* and *how does dns
work*, through *already*, *approved*, *sometimes* and *networks*, and the draft was reworded until it flagged none. The
draft census found one narrowing: *reject agent submission* went from 10 topics to 3, through the Independent
Submissions Editor and Clark's *reject*, and the sentence names the Independent Stream now. After the splice, fifteen
older queries gained the topic through words they did not need, from *room* and *nobody* to *47* and *cut off*, and the
words were changed; a run of all fifteen in one browser showed each back at its old count, and the full census agreed.
The registry's second meaning for BCP moved one more, *business continuity plan*, from 9 topics to 6, until the four
domains that use Business Continuity Plan were named in its `byDomain`. The correction the record caught moved nothing.
Four queries gain the topic for good, each through what it is about: *postel's law*, *what is arp*, *mac address for an
ip* and *update a published app*. The *Reader questions answered* row records all four.

**The queue.** Review waits for June 2027. The queue is §268's, by subject and most basic first. Next is low-code
application platforms as a builder meets them, from Dataverse's tables to canvas apps and Power Fx. After that, the map
itself: each field's fundamentals listed and checked against the site, so that the next holes are measured and not
guessed. Each topic is read at its primary sources and gets its census queries first, and the info page of every RFC a
card cites is read before the record, not only those it gives as examples. A small pass is due on the way: the domain
files hold about twenty British spellings, among them *neighbour*, *behaviour* and *colour*, and each is to be read in
place first, since some may sit in quotations, code or names. One tool is still worth writing: `query_probe.mjs` has no
mode that runs a few queries and prints the words its relaxation kept. A scratch script ran this wave's fifteen movers
in one browser in about a minute. The order of the site's dates still waits on the owner.

## 271. What shipped — the two-hundred-and-sixty-sixth wave, Power Apps, and AB-410's gaps narrowed

Recorded below as *Session — the two-hundred-and-sixty-sixth wave, Power Apps*. §270's queue put low-code application
platforms next, as a builder meets them: the site governed Power Platform and never built on it, and its cards named
Dataverse twice, canvas apps once and Power Fx not at all. This wave wrote that topic. The AB-410 path, which had named
the missing pieces as gaps, reads it now, and its blurb names narrower gaps.

**What the sources say.** Each is a Microsoft Learn page, dated by its footer.
- ***What is Power Apps?*, November 24, 2026; *What are canvas apps?*, April 16, 2026; and *What are model-driven apps
  in Power Apps?*, January 9, 2026.** Power Apps is a suite of apps, services and connectors with a data platform
  underneath, and an app's data lives in Dataverse or in many online and on-premises sources. There are two types of
  app. A canvas app starts from a blank surface and connects to hundreds of sources. A model-driven app can't be made
  without a data model in Dataverse, and Learn compares the two on nine rows, from the data platform to accessibility.
  Power Apps Studio, the canvas designer, is meant to feel like building a slide deck in PowerPoint, and playing an app
  needs a license.
- ***Power Apps code apps overview*, December 8, 2026.** Developers build web apps in a code-first IDE with React, Vue
  and other frameworks and call more than 1,500 connectors from JavaScript. An admin turns code apps on per environment,
  and end users need Power Apps Premium or one of four other rights.
- ***What is Microsoft Dataverse?*, December 2, 2026; *Types of tables*, August 31, 2026; and *Types of columns*,
  September 14, 2026.** Data sits in tables of rows and columns. The renames of November 2020 turned entity into table,
  field and attribute into column, record into row, option set and picklist into choice and Two Options into Yes/No, and
  never reached the web services' message names. A business rule holds in every app. Tables are standard, activity,
  virtual or elastic; a custom table's ownership is by organization, by user or team, or filtered, and can't be changed
  once the table exists; and an activity table can only be owned by a user or team. A new lookup column creates a
  many-to-one relationship.
- ***Microsoft Dataverse table relationships*, September 14, 2026.** There are only two types, one-to-many and
  many-to-many, the second through an intersect table; six cascade behaviors; and the warning that anyone who can read a
  row holding a lookup can read the related row's primary name.
- ***Security roles and privileges for Dataverse*, December 9, 2025, and *Ownership-based security in Microsoft
  Dataverse*, November 2, 2026.** Eight table privileges at five access levels, roles whose privileges add up, one root
  business unit per database, and App Opener and Basic User as the roles to copy.
- ***Microsoft Power Fx overview*, August 6, 2026; *Get started with formulas in canvas apps*, October 8, 2026;
  *Understand variables in canvas apps*, August 27, 2025; *Patch function*, May 4, 2026; and *Work with formula
  columns*, January 9, 2026.** A general-purpose, strongly typed, declarative and functional language in an Excel-like
  formula bar, recalculating like a spreadsheet; behavior formulas and the functions that work only there; "In general,
  avoid using variables"; three kinds of variable and their scopes; and Patch with LookUp and with Defaults.
- ***Query limitations: Delegation and query limits*, October 7, 2026, and *Connect to SharePoint from a canvas app*,
  October 16, 2026.** A query that can't be delegated works on the first 500 records, the Data row limit runs from 1 to
  10,000, and a limit of 1 is the one to test with. The warning, a yellow triangle and a blue, wavy line under the
  formula, appears only for sources that delegate, and record 501 is never found. The page lists what can be delegated
  and what can't, and SharePoint keeps its own list: And and Or delegate but Not doesn't, an ID column delegates only =,
  and IsBlank doesn't where = Blank() does.

**What was not read.** Microsoft's Power Fx repository on GitHub answered 403 and was not tried again. *Tables in
Dataverse*, the Set, UpdateContext and Collect function pages, and *Overview of connectors for canvas apps* were fetched
and are not cited.

**What changed.** One new topic in `m365`, *Power Apps — Dataverse Tables, Canvas vs Model-Driven Apps, and Power Fx*,
badged *Power Apps • Foundations* and placed before *Power Platform Governance*:
- **Concept.** Canvas, model-driven and code apps, and where an app's data can live, with Learn's comparison table and
  when each kind fits.
- **Dataverse.** Tables, their four types and three kinds of ownership, the business rule, and a table of the names
  Microsoft replaced in 2020.
- **Relationships.** One-to-many and many-to-many, lookup columns, cascade behaviors and the primary-name leak, then
  security roles, their access levels, and why privileges only add up.
- **Power Fx.** Formulas that recalculate, behavior formulas, three kinds of variable, Patch with LookUp and Defaults,
  and why a formula comes before a variable.
- **In Practice.** Delegation: the first 500 records, the Data row limit and why to test at 1, the warning and when it
  is absent, what can be delegated, and SharePoint's exceptions.

It carries 22 fact anchors, all checked in December. It links both ways to six topics, *Power Platform Governance*,
*Power Automate &amp; Logic Apps*, *Designing a Schema From Requirements*, *The Relational Model — Keys &amp;
Integrity*, *Database Security — Least Privilege &amp; RLS* and *Forms, Bookings, Lists &amp; Whiteboard*.

**AB-410's path.** The path takes the topic after *Designing a Schema From Requirements*, which makes it 10 steps. Its
blurb had said the site holds no Dataverse table, app, cloud flow or AI Hub prompt as it is built, and that it names
Dataverse twice and canvas apps once. The blurb says now what the new topic covers, between the schema topic and
accessibility, and three of its seven gaps are narrower: Dataverse's data model keeps the data workspace, a table's
properties, prompt columns, row summaries, public views and main forms; model-driven apps keep everything a maker
builds, since the topic names forms, views, charts and dashboards only as what such an app is made of; and canvas apps
keep an app made from data, named formulas, user-defined functions, component libraries, error handling and Monitor.
Business and process logic gains the topic's sentences on business rules and formula columns as a nearest. All seven
groups are still gaps, and the *for* line names the Power Apps topic among those the path reads.

**What the edit was.** One topic of five cards, its six links, its path step and the six edits to AB-410's blurb came to
31,227 bytes on the page. The census list grew by 16 queries. The page is 12,733,993 bytes, with 4,043,223 left, ~547
topics.

**What the census caught.** Sixteen queries were added to the learner group before the card was written, each naming the
slug of a topic that did not exist yet. They opened at 0 of 16: *set vs updatecontext* and *onselect* found nothing, and
the other fourteen found other cards. After the splice all sixteen find the topic, and the census reads 2,560 of 2,582,
0 unexplained. The draft went through `screen_draft.py` first. It flagged nine older queries holding every word, among
them *do while loop* and *port already in use*, each at 60 and one card from crossing, through *while* and *loop* and
through *supports*, *reports* and *already*, and *date time group*, whose note says *wide by two*, through *sometimes*,
which holds *times*, and *GroupBy*. The draft was reworded until it flagged only the two queries that were wide already
and whose notes state no count. A first draft census then found 24 older queries gaining the topic as one card more, one
narrowed and one widened. *where are copilot prompts stored* went from 8 topics to 21: one more card holding *stored*
took that word to four times as many cards as the query's rarest word, the ratio at which the search drops a word, so
the answer widened without the topic in it. The probe counts the one-card-more queries without listing them, so a
scratch script listed every census query whose words the draft held, by the screen's own rules, and found the words that
carried them. Twenty-five were reworded, *build*, *editor*, *calls* and *errors* among them. After rewording, a second
draft census found 8 gaining it, the same one narrowed and none widened. After the splice the census found nine older
queries moved, and three, *how long are dlp alerts kept*, *word excel and powerpoint agents* and *nobody writes
documentation*, came back once *kept*, *belongs*, *PowerPoint*, *documentation* and *writes* were reworded; a run of
them in one browser showed each at its old count, and the full census agreed. Six move for good: three gain the topic
through words it needs, two were wide already, and *vm applications gallery* narrowed from 10 topics to 4, because one
more card holding *gallery* kept the relaxation from dropping *vm*. The *Reader questions answered* row records all six.

**The queue.** Review waits for June 2027. The queue is §268's, by subject and most basic first, and its last planned
topic is written. Next is the map itself: each field's fundamentals listed and checked against the site, so that the
next holes are measured and not guessed. Each topic the map finds is read at its primary sources and gets its census
queries first. AB-410's gaps are narrower now, and what remains of them, such as building a model-driven app or a cloud
flow screen by screen, is exam material more than foundations, so it waits for the map to rank it. A small pass is due
on the way: the domain files hold about twenty British spellings, among them *neighbour*, *behaviour* and *colour*, and
each is to be read in place first, since some may sit in quotations, code or names. Two tools are still worth writing:
`query_probe.mjs` has no mode that runs a few queries and prints the words its relaxation kept, and none that lists the
queries a draft joins as one card more. This wave's scratch scripts did both. The order of the site's dates still waits
on the owner.

## 272. What shipped — the two-hundred-and-sixty-seventh wave, the British spellings the spelling gate could not see

Recorded below as *Session — the two-hundred-and-sixty-seventh wave, American spellings*. §271's queue named a small
pass over about twenty British spellings, each to be read in place first. Read in place, they came to 54 edits in 21
domain files, and most of them sat where `check_spelling.py` does not look. That gate has held the site's prose to
American English since the seventy-third wave. It reads prose only, by design: no `<pre>`, no `<code>`, no attributes
and no comments. The edits fell into three groups.

**What changed.**
- **Code blocks and the comments inside them, 32 edits.** For example *authorised*, *analyse* and *visualise* in command
  comments, *behaviour* in a Python class comment and in the CBT loop diagram, and *OPTIMISATION* in the calculus steps.
  Also *Defence* as a table header, *Signalling* in the VoIP sketch (padded so its columns still line up), and *labour*
  in the outage-cost formula. One `aria-label`, *Labelled diagrams*, is an attribute and was outside the gate too. So
  were the `colour=red` crawl URL and the `--grey-100` design token, both inside `<code>`.
- **Topic markers, 16 edits.** The `<!-- ── TOPIC: … -->` comment that opens a topic still read *BEHAVIOURAL*,
  *CATALOGUE*, *LICENCES*, *PROGRAMME*, *SANITISATION* and ten more. The titles readers see were already American, so no
  slug moved. Where a word got shorter, the marker gained a box-drawing character to keep its width.
- **Prose the gate missed, 6 edits.** These are *labeller*, *neighbourhood* in three cards, *unmodellable* and
  *defenceless*. Each was a hole in the gate, not an exception to it. The `-our` rule's suffix list stopped short of
  *-hood*. The dictionary of irregulars had *labelled* but not the agent noun *labeller*, *modelled* but not
  *modellable*, and *defence* but not *defenceless*, because its trailing word boundary stops the match at a suffix. The
  infra cell now says *can't be modeled*, not the rarer *unmodelable*.

**What was kept, and why.** Names keep their spelling: *Fibre Channel*, *EndeavourOS*, *Spectre*, Google's *Amphitheatre
Parkway* in a geocoding example, the `ip-neighbour(8)` man page and the Linux kernel's *neighbour table*. So do code
identifiers such as `aria-labelledby`, and the regex examples `colou?r` and `gr[ae]y`, which exist to match both
spellings. The ASCII standard's name for ENQ, *Enquiry*, stays, as the gate's allow list already says. Fact anchors also
keep their British words. An anchor records its source's words: the Python documentation's *short circuiting behaviour*
is a quotation, and so is the IETF's *engineering judgement*.

**The gate, taught what it missed.** `check_spelling.py`'s `-our` rule now takes *-hood* and *-hoods*. The dictionary
gains eleven entries: *labeller*, *labellers*, *modeller*, *modellers*, *modellable*, *traveller*, *travellers*,
*counsellor*, *counsellors*, *defenceless* and *jewellery*, which brings it from 104 to 115. The self-test grows from
199 fixtures to 213. Three of the new fixtures are written out: *neighbourhood*, *Neighbourhoods* and the prefixed
*unmodellable*. The rest come from the dictionary itself, which the self-test already runs through the whole pipeline.
Run over the committed files from before this wave, the extended gate reports exactly the six prose words above and
nothing else.

**No review dates moved.** A spelling is not a review. So `stamp_freshness.py --touched` was not run, and the commit
that changed the spellings, 7597eed, is listed in `.git-blame-ignore-revs`, the file for *commits that reformatted
markup without changing what a card says*. Once listed, a later `--check` or `--only` won't date those topics forward to
December either. `--verify`, the build's gate, reads no git, and it passes.

**What the edit was.** The page is 12,733,993 bytes, as before: the spellings took 14 characters out, and the four
markers that gained box-drawing characters put 14 bytes back, since each of those is three bytes in UTF-8. The page has
4,043,223 bytes left, about 547 topics.

**What the census caught.** The census ran on the built page after the edits and reads 2,560 of 2,582, 0 unexplained, as
before. Two queries moved, and both are still answered. *fence agent managed identity* and *linux fence agent role* went
from 4 topics to 10. The cause is that *defence* holds *fence*. The search matches a word of five letters or more inside
longer words, so the two cards that spelled it the British way were carrying the query's rarest word. With them gone, 10
cards hold *fence*, and 10 is exactly the search's `NARROW` line: the widest a one-word relaxation may be and still
count as an answer. Both queries now relax to *fence* alone, where before they kept *fence* and *agent*. The SAP
high-availability topic they want is still among the ten, and the row's six numbers did not change.

**The queue.** Next is the vocabulary no spelling rule covers: *maths* in 43 places, among them two titles whose slugs
move and the *Applied Maths* badge on 23 topics; *fortnight* in 36; and *postcode* in 7. A spelling has one American
form, and the gate can rewrite it. A word choice has to be rewritten as a sentence: *a fortnight* becomes *two weeks* or
*every two weeks*, depending on what the sentence needs. So that wave rewrites by hand and teaches the gate to report
those words without fixing them. After it comes the knowledge map. Review waits for June 2027, and the order of the
site's dates still waits on the owner.

## 273. What shipped — the two-hundred-and-sixty-eighth wave, the British words no spelling rule covers

Recorded below as *Session — the two-hundred-and-sixty-eighth wave, British word choices*. §272's queue named three
British words with no spelling to fix: *maths*, *fortnight* and *postcode*. A spelling rule swaps one form for another.
These have no one American form to swap in, so each of the 92 was read in its sentence and rewritten by hand.

**What changed.**
- ***Maths*, 49 times, now *math*.** The *Applied Maths* badge on 23 topics in Computer Science. Four topic titles: the
  clock-arithmetic topic, anomaly detection, cold outreach and green IT. Two learning paths, *The Math Under the Job*
  and *The Math Behind Machine Learning*. Four card titles in cs. Ten passages of prose in six domains, the cryptography
  path's blurb, the calculus path's line on who it is for, and two domain intros. One more sat in a topic marker
  comment. Two of the four titles moved their slugs: `cs/modular-arithmetic-the-clock-math-behind-hashing-checksums-c`
  and `cs/anomaly-detection-math-z-scores-mad-seasonality`. Eight links in `related.json`, four path steps and two
  census expectations moved with them. `fix_topic_names.py --aliases-only` recorded both moves, so old links still land.
  The other two titles keep their slugs, because a slug stops at sixty characters, before the word. The infra card that
  names the green IT topic was changed to match its new title. The two path ids, `the-maths-under-the-job` and
  `the-maths-behind-machine-learning`, stay. An id is never shown to a reader, and nothing a reader saves is filed under
  one. Only the path list, the print pack and the study decks select a path by it, so renaming them would be churn.
- ***Fortnight*, 36 times, now whatever the sentence meant.** Most became *two weeks*. A repeating one became *every two
  weeks*: an hour of therapy, one weakness picked to work on, a ten-minute pass over the near misses people posted.
  *Saving up criticism for a fortnightly slot* became *for a slot every two weeks*, and *fortnightly slices* became
  *two-week slices*. Two were looser than the word: the novelty effect and a threat indicator's useful life are each *a
  week or two*. One was wrong as well as British. The calendar card's table said two countries' clocks disagree *for a
  fortnight twice a year*. But the US and Europe change their clocks two or three weeks apart in March and one week
  apart in the fall. The row now says *for a week or more, twice a year*.
- ***Postcode*, 7 times, now one of two words.** It became *ZIP code* in the five places about re-identification and
  data minimization. That is the unit the research used: Latanya Sweeney's finding that ZIP code, birth date and sex
  single out most people was measured on US census data, by ZIP code. In the truncation table it became *first three
  digits of a ZIP code*, the cut HIPAA's Safe Harbor method allows where the three-digit area holds more than 20,000
  people. In the two cells about form validation it became *postal code*. Those cells say formats differ by country and
  some places have none, and *ZIP code* would name only the US one.

**The gate, taught the words.** `check_spelling.py` now has a `VOCABULARY` list: *maths*, *fortnight*, *fortnights*,
*fortnightly*, *postcode* and *postcodes*, each with what American English says instead. The report names each one and
fails the build like a spelling. `--fix` leaves every one in place for a person, the same deal the contrast rule already
makes. Its count of replacements no longer counts what it left alone, which it had done for contrasts too. The self-test
grows from 213 fixtures to 224, among them *aftermaths*, which holds *maths* and must not be reported. Run over the
files as they stood before this wave, the gate reports 91: 48 *maths*, 36 *fortnight* and 7 *postcode*. The 92nd edit
was the topic marker comment, which the gate doesn't read. `--fix` rewrote none of them. `CONTRIBUTING.md`'s spelling
section says so in a paragraph of its own.

**No review dates moved.** As with §272, this was word choice, not review. The commit, 0f99a6d, is listed in
`.git-blame-ignore-revs`, and `stamp_freshness.py --touched` was not run. The calendar row is the one edit that
corrected a claim, and a review of that topic is in the queue below.

**What the edit was.** The page is 12,734,158 bytes, 165 more than before. The rewording itself took 56 bytes out: 49
*maths* lost a letter each, and the longer *every two weeks*, *postal code* and *first three digits of a ZIP code* gave
some back. The two slug aliases the build now ships put about 220 bytes in. The page has 4,043,058 bytes left, about 547
topics.

**What the census caught.** The census ran on the built page after the edits and reads 2,560 of 2,582, 0 unexplained, as
before. Three rows moved, and all three are still answered. *the same alert fires every night at the same time* went
from 15 topics to 11: *fortnight* holds *night*, and the search matches a word of five letters or more inside longer
words, so all 36 had been carrying it. It is §272's *defence* and *fence* again. *we have no logs from before last week*
went from 20 to 21, because *two weeks* gives *week* one more card. *hamming code* follows its card to the new slug.
Probed outside the census: *maths* finds 73 topics, *applied maths* 26, *anomaly detection maths* its topic, and *clock
maths* the clock-arithmetic card among six. *fortnight* and *postcode* now find nothing, since no card holds either
word. Neither is a question this site answers, and the search bridges dialects by rule, not by a list of words.

**The queue.** Three claims this pass read in place carry no source, and their sources were read while the gates ran,
for the next wave to cite. The calendar card says a call between two countries is an hour out *for two or three weeks a
year*. Between the US and Europe it is three or four. 15 U.S.C. 260a moves US clocks at 2 a.m. on the second Sunday of
March and the first Sunday of November. Directive 2000/84/EC moves every EU member state at 1:00 GMT on the last Sundays
of March and October. So the two are out of step for two or three weeks in March and exactly one in the fall. The ZIP
code row's finding is Sweeney's 2000 working paper: 87% of the US population, 216 million of 248 million, were likely
unique on 5-digit ZIP, gender and date of birth. The truncation row's cut is 45 CFR 164.514(b)(2)(i)(B). eCFR's text,
current to December 29, links an amendment published November 19, 2026, which federalregister.gov would not serve to a
script and govinfo.gov did. It is HHS's final rule modifying the HIPAA Privacy Rule, effective January 19, 2027, with
compliance by July 19, 2027. Its one change to 164.514 adds (h)(2)(v), against unreasonable identity checks on people
exercising their rights, and Safe Harbor is untouched. No card states anything else the rule changes, so the rule itself
is a lead for a later topic, not a correction. hhs.gov answered 403 and is not to be retried. After that comes the
knowledge map. Review waits for June 2027, and the order of the site's dates still waits on the owner.

## 274. What shipped — the two-hundred-and-sixty-ninth wave, three claims cited and one corrected

Recorded below as *Session — the two-hundred-and-sixty-ninth wave, three claims cited*. §273's word-choice pass read
three claims in place that carry no source, and read their sources while its gates ran. This wave cites all three,
corrects the one that was wrong, and reviews the three topics they sit in.

**What changed.**
- **The calendar card's weeks.** *Calendar Time Zones — Why the Invite Lands an Hour Out*, in m365, said that when two
  countries change their clocks on different weekends, a call between them is an hour out *for two or three weeks a
  year*. Between the US and the EU it is three or four. US clocks move at 2 a.m. local time on the second Sunday of
  March and the first Sunday of November, under 15 U.S.C. 260a as Pub. L. 109-58 amended it in 2005. Every EU member
  state moves at 1:00 GMT on the last Sundays of March and October, under Directive 2000/84/EC. The spring gap depends
  on how many Sundays March has: three weeks in 2025, 2026 and 2030, two in 2027 to 2029. The fall gap is always one
  week, because the first Sunday of November is always the Sunday after the last Sunday of October. The card now says
  *for part of the year*, then *three or four weeks a year* between the US and the EU, and gives the four dates. Two
  anchors cite the law and the directive.
- **The truncation row.** The minimization table in *Privacy Engineering vs Compliance*, in grc, has a column headed
  *What it removes*. Its *Truncate on arrival* row said *Last octet of an address, first three digits of a ZIP code*.
  Read under that header it states the rule backwards. Safe Harbor keeps a ZIP code's first three digits and removes the
  rest, and keeps even those only where the three-digit area holds more than 20,000 people; a smaller area's digits
  become 000. The cell now reads *An IP address's last octet; all but the first three digits of a ZIP code*. Its anchor
  cites 45 CFR 164.514(b)(2)(i)(B) at eCFR, current to December 29, 2026.
- **The quasi-identifier row.** *Tokenization & Format-Preserving Encryption*, in grc, says ZIP code, birth date and sex
  identify most individuals without a name. The row now cites the finding at its source: Latanya Sweeney's *Simple
  Demographics Often Identify People Uniquely*, Carnegie Mellon's Data Privacy Working Paper 3 of 2000. It puts the
  share at 87% of the US population, 216 million of 248 million, likely unique on 5-digit ZIP, gender and date of birth.

**The amendment that did not touch the rule.** eCFR's text of 164.514 links an amendment published November 19, 2026:
HHS's final rule modifying the HIPAA Privacy Rule, FR 2026-23429, effective January 19, 2027, with compliance by July
19, 2027. Read as govinfo.gov's PDF, its one change to the section adds (h)(2)(v), against unreasonable identity checks
on people exercising their rights. Safe Harbor is untouched, and the anchor says so. No card states anything else the
rule changes, so the rule stays a lead for a later topic.

**Three review dates moved.** This was review, not rewording, so `stamp_freshness.py --touched` stamped the three topics
2026-12, and the commit is not in `.git-blame-ignore-revs`.

**What the edit was.** The page is 12,736,158 bytes, 2,000 more than before. The four anchors ship in the build and take
1,690 of them. The calendar card's new sentence and the longer truncation cell take the other 310. The page has
4,041,058 bytes left, about 547 topics.

**What the census caught.** The census ran on the built page after the edits and reads 2,560 of 2,582, 0 unexplained, as
before. One row moved and is still answered. *eu single reporting platform* went from 4 topics to 5, because the
calendar card now says *EU* twice. A word of four letters or fewer matches only whole words, so the card had not matched
before. Probed outside the census, the query keeps *eu* and *reporting*, and the calendar topic is the fifth hit. No
census question asks about clock changes, ZIP codes or Safe Harbor, and none was added. Each change is a correction or a
citation inside a card that readers already reach.

**The queue.** The knowledge map's first pass ran while the gates did. A script lists 180 concepts that nine fields rest
on, most basic first: networking 31, security 31, computer science 26, operating systems 20, hardware 18, web 16, data
14, cloud 12 and programming 12. For each concept it finds the topic and card titles that name it and counts the topics
that mention it. It flagged 29 that no title names and fewer than 15 topics mention. Read in place, 26 of them are
taught under titles its patterns miss: *CIA (Confidentiality, Integrity, Availability) Triad* has an expansion in the
middle of the phrase, *Defense-in-Depth* is hyphenated, and floating point lives in *Number Representation — Two's
Complement, IEEE-754*. Three are holes. A fourth passed the screen only because the exfiltration topic's title names
ICMP, and a title that names a term is not a topic that teaches it. So the screen narrows the reading and does not
replace it. The four holes, most basic first: **Ethernet frames and MAC addresses**: no card lays out a frame's fields
or what a MAC address's bits mean, though the ARP topic uses both. **ICMP**: many cards name it, and none explains Echo,
Destination Unreachable or Time Exceeded, or the IP TTL that traceroute counts on. **User Account Control**: no card
explains it, and the UAC that a sec card and a net card name is Active Directory's userAccountControl attribute.
**Finite state machines**: five topics mention one, and none explains it. Each will be read at its standard or its
vendor's documentation and written as a topic, starting with Ethernet frames. HHS's Privacy Rule amendment stays a lead.
Review waits for June 2027, and the order of the site's dates still waits on the owner.

## 275. What shipped — the two-hundred-and-seventieth wave, Ethernet frames and MAC addresses

Recorded below as *Session — the two-hundred-and-seventieth wave, Ethernet frames and MAC addresses*. §274's knowledge
map named four holes, most basic first. This wave fills the first with a topic in `net`, *Ethernet Frames & MAC
Addresses — Reading the First 14 Bytes*, placed before the ARP topic that leans on it.

**What it teaches, in five cards.**
- **The frame.** Destination, source and type make the 14-byte header; the payload runs from 46 to 1,500 bytes, and a
  4-byte FCS closes the frame. The minimum frame size is 64 bytes and the maximum 1,518, both counting the FCS, and the
  card works the padding through on an ARP request: 42 bytes of content, 18 of padding and 4 of FCS. RFC 894 says IPv4's
  padding belongs neither to the packet nor to its total length field, which is why the protocol inside carries its own
  length, and RFC 1812 is why a frame lasts one link. A hex dump of the ARP request uses the documentation addresses RFC
  9542 and RFC 5737 set aside, and the verdict explains why a capture shows 60 and 1,514 bytes, not 64 and 1,518.
- **The type field.** An EtherType at 0x0600 and above, a length at 1,500 and below with an 802.2 LLC header after it,
  and why the first form is called DIX or Ethernet II. A table gives nine rows of EtherTypes from IANA's copy of the
  IEEE's list, and a tenth for lengths. The verdict is RFC 9542's rule that a device can't safely read past an EtherType
  it doesn't know, which is what lets a tag be inserted.
- **The VLAN tag.** TPID 0x8100, then a 3-bit priority, the drop eligible indicator that replaced the canonical format
  indicator, and a 12-bit VLAN ID. 0 and 4095 are reserved, so 4,094 VLANs are usable, and Linux refuses 4095 both in
  `vlan.c` and in `vlan_netlink.c`. The largest frame grew from 1,518 bytes to 1,522. The verdict covers QinQ's 0x88A8
  outer tag and VXLAN's 24-bit segment ID.
- **The address.** The I/G and U/L bits, read from the second hex digit. The original MA-L blocks, plus MA-M and MA-S
  since January 1, 2014. A vendor lookup on a locally administered address names a company with no authority over it.
  Broadcast and multicast: 01-00-5E plus the low 23 bits, so 32 IPv4 groups share each MAC address, and 33-33 plus 32
  bits for IPv6.
- **Randomized addresses.** Android's per-network address since Android 10, Apple's Off, Fixed and Rotating since iOS 18
  and macOS Sequoia 15, and Windows 10 in RFC 9724's tests. A table, from RFC 9797, lists what a changing address
  breaks: DHCP reservations and scopes, MAC filters, 802.1X, NAC policies, guest portals and support tickets.

**Sources.** Fourteen anchors cite 21 documents from 8 publishers:
- **rfc-editor.org:** RFC 894, 1112, 1812, 2464, 5737, 7348, 9542, 9724 and 9797.
- **iana.org:** the IEEE 802 Numbers registry.
- **The IEEE Registration Authority:** its 2017 guidelines for EUI, OUI and CID.
- **git.kernel.org:** Linux's `if_ether.h`, `if_vlan.h`, `vlan.c` and `vlan_netlink.c`.
- **wiki.wireshark.org:** the Ethernet, VLAN and STP pages.
- **en.wikipedia.org:** the IEEE 802.1Q article, read for the reserved VLAN IDs, because IEEE 802.1Q itself isn't free
  to read. Linux's refusal of VLAN 4095 is the second source for that row.
- **support.apple.com:** 102509.
- **source.android.com:** *MAC randomization behavior*.

**Links and the path.** The topic links to seven neighbors in `related.json`, and all seven link back: ARP, Switching &
VLANs, Cabling and Packet Analysis from the splice, and Switch Port Configuration, MTU and 802.1X once
`suggest_related.py --check` found those three one-way. The *Network Foundations* path places it after Cabling and
before Switching & VLANs, so a reader meets the frame before the switch that forwards it and the ARP that addresses it.

**Left out, each for want of a source read.**
- **Jumbo frames.** The Wireshark wiki gives their size only with a question mark, so they stay with the MTU topic's
  mention.
- **A tagged frame's minimum size.** Linux's VLAN header gives a tagged frame a minimum of 64 bytes before the FCS, and
  the Wireshark wiki gives a frame's minimum as 64 bytes with it and says nothing of tagged frames, so the card states
  neither.
- **The preamble's layout.** The wiki gives 8 bytes and no breakdown.
- **42-byte outbound captures.** No page read says why a sending host's capture can show one.
- **Cisco's dotted MAC notation.** cisco.com refuses this session's fetches.
- **Windows's name for its setting.** No Microsoft page was read.

**What the edit was.** The page is 12,768,758 bytes, 32,600 more than before. The fourteen anchors ship in the build and
take 12,706 of them. The page has 4,008,458 bytes left, about 542 topics at the current average.

**What the census caught.** Sixteen queries went into the census before the card was written, each wanting a topic that
did not exist yet. Probed before the splice, they stood at 0 of 16: five found nothing and eleven found other cards. The
census then ran twice on the built page, after the splice and again after six sentences were reworded, and both runs
read 2,576 of 2,598, 0 unexplained: the sixteen new queries are the sixteen added to both sides. The first run showed
the topic joining six rows it has nothing to say to, *laptop won't turn on* and *setting up a new laptop* through
*laptops*, *why is the wifi slow in one room* through *room*, *first 500 records* through *records*, *nobody writes
documentation* through *writes* and *update a published app* through *published*. Those sentences were reworded, and the
second run shows all six back at their earlier counts. The rows the topic still joins are named in the *Reader questions
answered* row, each with the word that brings it there.

**The queue.** **ICMP** is next, §274's second hole, and its reading began while the gates ran: RFC 792, 791, 1122,
1812, 4443, 4890, 6633 and 6918, IANA's ICMP registry, last updated 2026-10-29, Linux's `ping`, `tracepath` and
`traceroute` pages and its `ip-sysctl` document, and Learn's `ping` and `tracert` pages, both last updated November 1,
2024. **User Account Control** and **finite state machines** follow. HHS's Privacy Rule amendment stays a lead. Review
waits for June 2027, and the order of the site's dates still waits on the owner.

## 276. What shipped — the two-hundred-and-seventy-first wave, ICMP

Recorded below as *Session — the two-hundred-and-seventy-first wave, ICMP*. §274's knowledge map named four holes, most
basic first. This wave fills the second with a topic in `net`, *ICMP — What Ping and Traceroute Send, and What Comes
Back*, placed after Routing Protocols 101 and before Firewalls, so a reader meets the routers that send its errors
before the firewalls that filter them.

**What it teaches, in five cards.**
- **The message.** ICMP rides in IP as protocol 1, with a type, a code and a checksum, and an error carries the failed
  packet's IP header and at least 8 bytes behind it, which is where TCP and UDP keep their ports. A table gives the IPv4
  types a reader meets, from IANA's registry, last updated 2026-10-29, with Source Quench deprecated by RFC 6633 and
  fifteen more types by RFC 6918. The verdict answers *what port does ping use*: none, since ICMP has no ports, and ping
  tells its replies apart by an identifier and a sequence number. RFC 1122's list of packets that must never draw an
  ICMP error is there, with the broadcast storms it was written against. ICMPv6 follows: next header 58, errors below
  128, Packet Too Big as its own type, and neighbor discovery on types 133 to 136, which RFC 4890 says a node can't do
  without.
- **Ping.** RFC 1122's MUSTs for an echo server, how the identifier and sequence number pair replies with requests, and
  the defaults of Linux's `ping`, 56 bytes every second, and of Windows's, four requests of 32 bytes with a 4-second
  wait. A table reads the three results ping can print and what each leaves unsaid. A TTL in a reply counts routers only
  when the reply's starting value is known, which for Linux is 64. The verdict is that a reply proves a path and silence
  proves nothing alone.
- **Traceroute.** RFC 791 and RFC 1812 on the TTL, Time Exceeded code 0, and how rising TTLs make each router report
  itself. Linux sends UDP probes from port 33434 and ends at a Port Unreachable; Windows's `tracert` sends ICMP echo and
  ends at the Echo Reply; both stop at 30 hops. A sketch in `tracert`'s layout, with documentation addresses, reads a
  trace line by line. The verdict: a row of asterisks is a router that didn't answer, not a break in the path, with
  Learn's own sample, RFC 1812's rate limits, Linux's default of 1,000 milliseconds between responses to one target, and
  RFC 1812's rule that a router's error comes from the interface it leaves by.
- **Destination Unreachable.** RFC 792 splits the codes between the routers that send 0, 1, 4 and 5 and the destination
  that sends 2 and 3, so a Port Unreachable is good news about the network. A table gives six codes, who sends each and
  what Linux `traceroute` prints. The verdict is code 13: RFC 1812 asks a filtering router to say so, in place of codes
  9 and 10, and a router may also stay silent, which is the difference between a reject and a drop. Code 4 links to the
  MTU topic.
- **Filtering.** RFC 4890's list of what a firewall must not drop, a starting policy message by message for IPv4 and
  IPv6, and a green verdict: allow the errors, limit their rate, and decide about echo on purpose. RFC 4443 requires
  every IPv6 node to rate-limit its errors and recommends a token bucket. An echo's data is whatever the sender puts
  there, which links to the exfiltration topic.

**Sources.** Sixteen anchors cite 14 documents from 5 publishers:
- **rfc-editor.org:** RFC 791, 792, 1122, 1812, 4443, 4890, 6633 and 6918.
- **iana.org:** the ICMP Parameters registry, last updated 2026-10-29.
- **man7.org:** `ping(8)` and `traceroute(8)`.
- **learn.microsoft.com:** the Windows Commands pages for `ping` and `tracert`, both last updated November 1, 2024.
- **git.kernel.org:** Linux's `Documentation/networking/ip-sysctl.rst`, for `ip_default_ttl`, `icmp_echo_ignore_all`,
  `icmp_ratelimit` and `icmp_ratemask`.

**Links and the path.** The topic links to seven neighbors in `related.json`: Routing Protocols, Network
Troubleshooting, MTU, ARP, Firewall Policy Design, IPv6 and Data Exfiltration Channels, and all seven link back. The
*Network Foundations* path places it after Routing Protocols and before DHCP.

**Left out, each read and not needed by a reader question.**
- **Path MTU discovery's mechanics.** RFC 1191 and RFC 8201 were read; the topic names the message they depend on and
  links to the MTU topic for the rest.
- **RFC 4884's multi-part messages**, which let an error carry more of the original packet and extension objects.
- **`tracepath`.** Its manual was read; `traceroute` and `tracert` carry the card.

**What the edit was.** The page is 12,802,605 bytes, 33,847 more than before. The sixteen anchors ship in the build and
take 15,497 of them. The page has 3,974,611 bytes left, about 536 topics at the current average.

**What the census caught.** Sixteen queries went into the census before the card was written, each wanting a topic that
did not exist yet. Probed before the splice, they stood at 0 of 16: five found nothing and eleven found other cards. The
screen flagged three census rows with every word in the draft, *do while loop* at 60 and two in the fifties, and four
phrases were reworded before the splice. The census then ran four times on the built page, and every run read 2,592 of
2,614, 0 unexplained: the sixteen new queries are the sixteen added to both sides. The first run showed the topic
joining rows it has nothing to say to: *email sending limit exceeded* through *sending*, *nobody reads the
documentation* and *we have a process and nobody follows it* through *nobody*, *on call* through *calls*, *my function
returns none* through *returns* and *function*, *connection security rule* through *connection*, *we have no idea what
is on our network* through *idea* and *nobody writes documentation* through *write*. Two *in practice* phrases were
reworded too, and *ai act prohibited practices* kept the topic anyway, since its relaxation keeps only *prohibited*,
which is code 13's name. The second run found *which cert should i do first* still there. No card word is *cert*: the
search drops an apostrophe between two letters, so the sketch's *tracert's* became *tracerts*, and the plural *certs*,
longer than four letters, matches inside a word. The third run found the rewording, *laid out*, had brought in *i got
laid off*, and the fourth shows every row back at its earlier count. The rows the topic still joins are named in the
*Reader questions answered* row, each with the word that brings it there, and so are the four the relaxation moved
without it.

**The queue.** **User Account Control** is next, §274's third hole, and its reading began while the census ran: Learn's
*User Account Control*, last updated May 27, 2026, *How User Account Control works*, April 23, 2026, *User Account
Control settings and configuration*, May 14, 2026, *Administrator protection*, November 20, 2026, and *Mandatory
Integrity Control*, July 8, 2025. The site has no UAC topic: the word appears only in the acronym list and twice for
Active Directory's `userAccountControl` attribute. **Finite state machines** follow. HHS's Privacy Rule amendment stays
a lead. Review waits for June 2027, and the order of the site's dates still waits on the owner.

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

## Session — the two-hundred-and-twenty-fourth wave, 65 pages read and one card corrected

§228's queue. *Content ideas* §229 is the table.

### Read first

The December copies of the 46 pages §227's search found no page for, fetched at their addresses or found by their own
words; the pages of the nine titles quoted with no date and the three with no footer; the seven pages cited beside them;
*Configure Microsoft Entra Connect for an existing tenant*, for the sync matching card; *App Control for Business*, for
the App Control card; and KB5073381, for the RC4 row.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed; the README's count of content elements fell by two, the emphasis and the DHCP expansion the
migration card lost, and now reads 175,895. The social card did not change. The page grew by 277 bytes, and 1,628 bytes
are left. The *Content ideas* row of the contents table points to §185 to §229 now. plan.md is 7,807 lines.

```
2 commits · 1 topic corrected, 0 added · 56 anchors dated to their pages, 55 checked in December · 0 anchors added · 0 spans
65 Learn pages and 1 support article read · 25 headings put in place of titles · 1 wrong page replaced · 2 anchors rewritten whole · 1 card's text corrected
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 277 bytes, 1,628 left, ~1 topic
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-fifth wave, 48 pages fetched and one card corrected

§229's queue. *Content ideas* §230 is the table.

### Read first

The December copies of the pages the 26 anchors describe, fetched at the addresses their descriptions point to; the
Microsoft pages that take the place of search results and other sites on the editions, GPT and permissions cards;
*Deploy Windows Enterprise licenses*, for the grace period; and the eleven addresses of the admin consoles card,
requested from this container on December 14.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 964 bytes, and 664 bytes are left. The *Content ideas* row of the contents table points to §185 to §230
now. plan.md is 7,919 lines.

```
2 commits · 1 topic corrected, 0 added · 23 anchors given their pages' headings, all checked in December · 8 spans checked in December · 0 anchors added
48 pages fetched, 36 cited (33 Learn, 3 Support) · 11 addresses requested · 1 card's text corrected · 1 anchor's claim corrected · 3 anchors wait on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 964 bytes, 664 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-sixth wave, 72 pages read and every card left with a November span cites Learn

§230's queue, after the archive. *Content ideas* §231 is the table.

### Read first

The December copies of the 53 Learn and Support pages the 45 cards' anchors and spans rest on; 19 pages on other sites,
among them Regulation S-K Item 106 through the eCFR's API and four pages on psychiatry.org; and five searches, for the
pricing post and its FAQ, NPR's report, the DSM-5-TR release and the Form 8-K guidance.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 232 bytes, and 432 bytes are left. The *Content ideas* row of the contents table points to §220 to §231
here now. plan.md is 3,630 lines.

```
3 commits · 0 topics corrected, 0 added · 33 anchors checked in December, 22 put in the standard form · 49 spans checked in December · 0 anchors added
53 Learn and Support pages read · 19 pages on other sites · 1 page refused (403) · 1 regulation read through an API · 3 anchors wait on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 232 bytes, 432 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-seventh wave, 65 pages read and every span on the site checked in December

§231's queue. *Content ideas* §232 is the table.

### Read first

The December copies of the 61 Learn pages the 42 cards' November anchors cite, and of three more: the deployment plan
page, the SC-100 study guide and the threat intelligence entity pages article; one page fetched from a wrong address and
set aside; and the December copies, fetched in earlier waves, of seven pages behind the cards' December anchors.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 127 bytes, and 305 bytes are left. The *Content ideas* row of the contents table points to §220 to §232
here now. plan.md is 3,713 lines.

```
2 commits · 0 topics corrected, 0 added · 63 anchors checked in December, 3 put in the standard form, 1 re-dated, 1 re-headed, 1 given a second page · 45 spans checked in December · 0 anchors added
65 Learn pages fetched, 1 from a wrong address · 7 earlier December copies read again · 0 pages on other sites · 3 anchors wait on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 127 bytes, 305 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-eighth wave, 232 Learn anchors checked in December and the file policies' second date

§232's queue. *Content ideas* §233 is the table.

### Read first

The December copies of the 227 Learn pages the 171 cards' November anchors cite, found by heading, by title bar or by
Learn's search; four copies set aside because each came from a page that shares its heading with the cited one; the
Intune agents overview; seven pages for the anchors left to a person; and the December 14 copy of the Copilot settings
page, fetched in wave 226.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 187 bytes, and 118 bytes are left. The *Content ideas* row of the contents table points to §220 to §233
here now. plan.md is 3,799 lines.

```
2 commits · 1 topic corrected, 0 added · 232 anchors checked in December, 35 put in the standard form, 31 re-headed, 2 re-dated, 3 given a second page by its heading · 0 spans changed · 0 anchors added
239 Learn page copies fetched, 4 set aside · 1 earlier December copy read again · 0 pages on other sites · 5 anchors wait, 3 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 187 bytes, 118 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-twenty-ninth wave, 83 AWS anchors checked in December and the EBS card's io2

§233's queue, first batch. *Content ideas* §234 is the table.

### Read first

The December 14 copies of the 92 pages the 83 AWS anchors cite, matched through the tables of contents of 58 guides
because AWS's documentation search could not be reached; three AWS Config pages, the Compute Optimizer opt-in page and
the AWS News Blog post of December 2, 2025, for clauses the first copies did not hold.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page shrank by 46 bytes, and 164 bytes are left. The *Content ideas* row of the contents table points to §220 to
§234 here now. plan.md is 3,882 lines.

```
2 commits · 1 topic corrected, 0 added · 83 anchors checked in December, 1 re-headed, 1 left with one of its two pages · 0 spans changed · 0 anchors added
97 page copies fetched from AWS's sites, and 58 tables of contents · 0 Learn pages · 181 anchors wait, 178 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: -46 bytes, 164 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirtieth wave, 40 Google Cloud anchors checked in December

§234's queue, second batch. *Content ideas* §235 is the table.

### Read first

The December 14 copies of the 40 pages the 40 Google Cloud anchors cite: 37 pages of Google Cloud's documentation, now
served from docs.cloud.google.com, the regional disks page found through its guide's navigation, the Google Cloud Blog
post that renamed Cloud Functions and the Google Cloud Community post about Google Security Operations; and one copy set
aside, from a neighbor page in the same guide.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 5 bytes, and 159 bytes are left. The *Content ideas* row of the contents table points to §220 to §235
here now. plan.md is 3,954 lines.

```
2 commits · 0 topics corrected, 0 added · 40 anchors checked in December, 9 re-headed, 1 given its whole heading, 1 re-dated, 1 given its post's own date · 0 spans changed · 0 anchors added
41 page copies fetched from Google's sites, 1 set aside · 0 Learn pages · 141 anchors wait, 138 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +5 bytes, 159 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-first wave, 31 kubernetes.io and csvistool anchors checked in December

§235's queue, third batch. *Content ideas* §236 is the table.

### Read first

The December 14 copies of the 11 Kubernetes documentation pages and the Kubernetes blog post the 13 `devops` anchors
cite, csvistool.com's front page, and the bundle it loads, `static/js/main.318c57ca.js`.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 3 bytes, and 156 bytes are left. The *Content ideas* row of the contents table points to §220 to §236
here now. plan.md is 4,017 lines.

```
2 commits · 0 topics corrected, 0 added · 31 anchors checked in December, 1 re-dated · 0 spans changed · 0 anchors added
14 copies fetched from kubernetes.io and csvistool.com · 0 Learn pages · 110 anchors wait, 107 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +3 bytes, 156 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-second wave, 20 anchors checked in December and NIST's draft SI RMF 2.0 named

§236's queue, fourth batch. *Content ideas* §237 is the table.

### Read first

The December 14 copies of NIST's framework page, headed *SI Risk Management Framework* now, and of the draft it
announces, NIST SP 2400-101 ipd; then the other NIST, CIS, CompTIA and GIAC pages and PDFs the 20 anchors cite.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page grew by 62 bytes, and 94 bytes are left. The *Content ideas* row of the contents table points to §220 to §237
here now. plan.md is 4,100 lines.

```
3 commits · 2 topics corrected, 0 added · 20 anchors checked in December, 2 rewritten · 25 topics stamped 2026-12
22 copies fetched from NIST, CIS, CompTIA and GIAC · 0 Learn pages · 90 anchors wait, 87 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +62 bytes, 94 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-third wave, 19 OWASP, MITRE ATT&CK and SANS anchors checked in December

§237's queue, first batch. *Content ideas* §238 is the table.

### Read first

The December 14 copies of OWASP's two Gen AI lists for 2026 and their twenty entry pages, then the Top 10:2025's pages,
ATT&CK's tactic, matrix and version pages, and SANS's release and poster page for DAIR.

### What the gates found

A restart of the session's worker stopped the first gate run in the mobile suite, after check, test, search, a11y and
resilience had passed; the four suites left were run again on the same tree. No query was added and the census did not
move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or anchor was added or removed, and the README's
count of content elements did not change. The social card did not change. The page did not grow, and 94 bytes are left.
The *Content ideas* row of the contents table points to §220 to §238 here now. plan.md is 4,170 lines.

```
2 commits · 0 topics corrected, 0 added · 19 anchors checked in December, 1 quoted title re-cased · 0 topics stamped
51 copies fetched from OWASP, MITRE ATT&CK and SANS · 0 Learn pages · 71 anchors wait, 68 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +0 bytes, 94 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-fourth wave, 23 anchors checked in December and two cards corrected

§238's queue, first batch. *Content ideas* §239 is the table.

### Read first

The December 14 copies of NIST SP 800-53 Rev. 5's PDF and CSRC's list of Release 5.2.0's changes, CompTIA's CAS-005
objectives and its two pages on performance-based questions, and the European Commission's AI Act page; then the other
pages the 23 anchors cite.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers gate moved no row, since no span or
anchor was added or removed, and the README's count of content elements did not change. The social card did not change.
The page shrank by 107 bytes, and 201 bytes are left. The *Content ideas* row of the contents table points to §220 to
§239 here now. plan.md is 4,253 lines.

```
2 commits · 2 topics corrected, 0 added · 23 anchors checked in December, 9 with new sources or dates · 1 topic stamped 2026-12
40 copies fetched, 3 sites gave no page · 2 query runs · 48 anchors wait, 45 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: -107 bytes, 201 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-fifth wave, the quotes read again and Hopper's phrase given its 1976 source

§239's queue, first item. *Content ideas* §240 is the table.

### Read first

Quote Investigator's post on Hopper's *most dangerous phrase*, then Wikiquote's Grace Hopper page and its *Disputed*
section; then the other pages the four anchors cite.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The first run stopped at the plan-numbers check: the
README still gave 175,895 content elements, and the Misattributed row's five going and one `<em>` coming made them
175,891. The README says so now, and the second run passed. The social card did not change. The page shrank by 202
bytes, and 403 bytes are left. The *Content ideas* row of the contents table points to §220 to §240 here now. plan.md is
4,324 lines.

```
2 commits · 2 topics corrected, 0 added · 4 anchors checked in December, 2 with new sources · 2 topics stamped 2026-12
20 copies fetched, 2 pages not read · 1 scan read as images · 44 anchors wait, 41 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: -202 bytes, 403 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-sixth wave, six anchors read at their own pages, the pyramid's hash layer dated and DET0382's sources named

§240's queue, first item. *Content ideas* §241 is the table.

### Read first

SP 800-38D's section 8.3 and the first pre-draft call for its Rev. 1; then the ATT&CK pages, DET0382's log sources last;
then the Sysmon pages, KB 929833, and Bianco's post with its update note and diagram.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The first run was stopped by hand while make check ran,
to take in DET0382's correction, and the second run, on both corrections, passed. The social card did not change. The
page grew by 127 bytes, and 276 bytes are left. The *Content ideas* row of the contents table points to §220 to §241
here now. plan.md is 4,405 lines.

```
2 commits · 2 topics corrected, 0 added · 6 anchors checked in December, 6 with new sources · 2 topics stamped 2026-12
18 copies fetched, 2 pages not read · 1 diagram read as an image · 38 anchors wait, 35 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +127 bytes, 276 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-seventh wave, the cryptography and Linux anchors read at their own pages

§241's queue, first item. *Content ideas* §242 is the table.

### Read first

EFF's DES Cracker FAQ, for the hours; CERT/CC's note on ROBOT, unpacked, for its date; then the Springer records, the
man pages, and libvirt's network XML page with its release notes.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The page grew by 28 bytes, and 248 bytes are left. The *Content ideas* row of the contents
table points to §220 to §242 here now. plan.md is 4,473 lines.

```
2 commits · 0 topics corrected, 0 added · 5 anchors checked in December, 5 with new sources · 0 topics stamped 2026-12
16 copies fetched, 0 pages not read · 1 copy unpacked before reading · 33 anchors wait, 30 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +28 bytes, 248 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-eighth wave, the mind, Epicurus and XLOOKUP anchors read at their own pages

§242's queue, the first item whose pages answered. *Content ideas* §243 is the table.

### Read first

The NHS and NIMH pages, for the two-week line; the COBRA paper through NCBI's E-utilities once PubMed's own pages asked
for a browser; then MIT's Letter, Wikipedia's *Principal Doctrines* and Microsoft's XLOOKUP and formula-error pages.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The page shrank by 69 bytes, and 317 bytes are left. The *Content ideas* row of the contents
table points to §220 to §243 here now. plan.md is 4,555 lines.

```
2 commits · 0 topics corrected, 0 added · 4 anchors checked in December, 4 with new sources · 0 topics stamped 2026-12
21 copies fetched, 5 pages not read · 1 PubMed record through the E-utilities · 29 anchors wait, 26 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: -69 bytes, 317 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-thirty-ninth wave, six anchors in ops, net, cs and hw read at their own pages

§243's queue, its next item. *Content ideas* §244 is the table.

### Read first

Article 23 as springlex.eu reproduces it, once EUR-Lex asked for a browser; the Federal Register's record through its
API and the PDF it links, once the rule's text page pointed to the API; then Wikipedia, Cornell's copies and Backblaze's
own posts.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The worker restarted while the census probe ran, the
last of the gates, and the probe passed when run again on its own. The plan-numbers check passed on the first run. The
social card did not change. The page shrank by 126 bytes, and 443 bytes are left. The *Content ideas* row of the
contents table points to §220 to §244 here now. plan.md is 4,641 lines.

```
2 commits · 0 topics corrected, 0 added · 6 anchors checked in December, 6 with new sources · 0 topics stamped 2026-12
20 copies fetched, 6 pages not read · 1 rule through the Federal Register's API · 23 anchors wait, 20 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: -126 bytes, 443 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fortieth wave, the ECC card corrected for DDR5, FM 5-0's 2024 edition named and the date-time group sourced

§244's queue, its next item. *Content ideas* §245 is the table.

### Read first

FM 5-0 and ATP 4-02.2 on armypubs.army.mil; then Wikipedia's date-time group article and the *Ranger Medic Handbook*'s
page; then, once army.mil and the Joint Base's card refused, armypubs's list of soldier training publications and its
record for the common-tasks manual.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The page grew by 171 bytes, and 272 bytes are left. The *Content ideas* row of the contents
table points to §220 to §245 here now. plan.md is 4,718 lines.

```
2 commits · 2 topics corrected, 0 added · 2 anchors checked in December, 2 with new sources · 2 topics stamped 2026-12
8 copies fetched, 2 pages not read · 2 manuals read as PDFs · 21 anchors wait, 18 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +171 bytes, 272 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-first wave, the five Cisco anchors in net and ops read at Wikipedia, Cisco's firewall documentation and two training sites

§245's queue, its next item. *Content ideas* §246 is the table.

### Read first

Wikipedia's three articles; then, once Cisco Community refused, Cisco's Secure Firewall page and the two training sites,
with Extreme Networks' table as a second source for LLDP's timers; then the CIS item and, once oreilly.com refused,
networklessons.com's syslog lesson.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The page shrank by 54 bytes, and 326 bytes are left. The *Content ideas* row of the contents
table points to §220 to §246 here now. plan.md is 4,790 lines.

```
2 commits · 0 topics corrected, 0 added · 5 anchors checked in December, 5 with new sources · 0 topics stamped 2026-12
11 copies fetched, 2 pages not read · 1 training page not cited · 16 anchors wait, 13 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: -54 bytes, 326 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-second wave, the malware-removal card corrected for CompTIA's 220-1202 objectives

§246's queue, its next item. *Content ideas* §247 is the table.

### Read first

Professor Messer's two pages; then CompTIA's three PDFs, the change summary first, and its Core 2 V15 page for the
version in force.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The page grew by 163 bytes, and 163 bytes are left. The *Content ideas* row of the contents
table points to §220 to §247 here now. plan.md is 4,855 lines.

```
2 commits · 1 topic corrected, 0 added · 1 anchor checked in December, 1 with new sources · 1 topic stamped 2026-12
6 copies fetched, 0 pages not read · 3 PDFs read · 15 anchors wait, 12 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +163 bytes, 163 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-third wave, the certification renewal card read again at each body's pages

§247's queue, its next item. *Content ideas* §248 is the table.

### Read first

CompTIA's eleven pages, the fees and the training and higher education pages first; then ISC2, GIAC, AWS, Google Cloud
and Microsoft Learn, each at the page the anchor names.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The gates were started once before the anchor's CompTIA source was renamed to the page
actually read, stopped by hand during the first gate, and run again from the start after it. The page grew by 28 bytes,
and 135 bytes are left. The *Content ideas* row of the contents table points to §220 to §248 here now. plan.md is 4,943
lines.

```
2 commits · 1 topic corrected, 0 added · 1 anchor checked in December, 1 with new sources · 0 topics stamped, 1 already 2026-12
16 copies fetched, 0 pages not read · 0 PDFs read · 14 anchors wait, 11 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +28 bytes, 135 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-fourth wave, the exercise card read at its two papers

§248's queue, its next item. *Content ideas* §249 is the table.

### Read first

Europe PMC's two records first, for the abstracts; then Cell Press's release, for the 2016 protocol, and the Frontiers
article, for the effect sizes.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-third wave's gates ran, and the card
was not edited until they had passed. The page grew by 37 bytes, and 98 bytes are left. The *Content ideas* row of the
contents table points to §220 to §249 here now. plan.md is 5,011 lines.

```
2 commits · 1 topic corrected, 0 added · 1 anchor checked in December, 1 with new sources · 1 topic stamped 2026-12
5 copies fetched, 1 page not read · 0 PDFs read · 13 anchors wait, 10 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +37 bytes, 98 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-fifth wave, the silent-install and return-code anchors read at four other pages

§249's queue, its next item, and the return-codes anchor after it. *Content ideas* §250 is the table.

### Read first

Splashtop's guide, for both installers' switches, and NC State's page, for the same switches in a second hand; then the
Gallery's function and Patch My PC's page, for Intune's five default codes.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-fourth wave's gates and its record's
`make check` ran, and the anchors were not edited until both had passed. The page shrank by 70 bytes, and 168 bytes are
left. The *Content ideas* row of the contents table points to §220 to §250 here now. plan.md is 5,089 lines.

```
2 commits · 0 topics corrected, 0 added · 3 anchors checked in December, 3 with new sources · 0 topics stamped
6 copies fetched, 2 pages not read · 0 PDFs read · 10 anchors wait, 7 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: −70 bytes, 168 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-sixth wave, the transition programs card and the Group Policy anchor

§250's queue, its next item, and the Group Policy anchor after it. *Content ideas* §251 is the table.

### Read first

Military Times's report, for the Air Force's and Space Force's categories; then BLM's page, for the first field grade
commander; then the exam, transcript, resume and loan pages, one per row; then TechNet's page and the Learn module for
the Group Policy anchor.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-fifth wave's gates ran, and the card
was not edited until that wave's record had passed `make check`. The Group Policy pages were fetched while that record's
`make check` ran. The data shrank by 21 bytes and the page grew by 12, the changelog's share, and 156 bytes are left.
The *Content ideas* row of the contents table points to §220 to §251 here now. plan.md is 5,187 lines.

```
2 commits · 1 topic corrected, 0 added · 3 anchors checked in December, 3 with new sources · 1 topic stamped 2026-12
27 copies fetched, 10 pages not read · 1 PDF read · 7 anchors wait, 4 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +12 bytes, 156 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-seventh wave, the J-7 and Boyd anchors

§251's queue, its next two items. *Content ideas* §252 is the table.

### Read first

Wikipedia's *Joint Chiefs of Staff*, for the J7 directorate and its six functions; then Commons's drawing and its file
page, and Wikipedia's *OODA loop*, for what they say of Boyd's sketch and of the briefing.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-sixth wave's gates and its record's
`make check` ran, and the anchor was not edited until both had passed. The page shrank by 20 bytes, and 176 bytes are
left. The *Content ideas* row of the contents table points to §220 to §252 here now. plan.md is 5,250 lines.

```
2 commits · 0 topics corrected, 0 added · 1 anchor checked in December, 1 with new sources · 0 topics stamped
9 copies fetched, 5 pages not read · 0 PDFs read · 6 anchors wait, 3 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: −20 bytes, 176 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-eighth wave, the nine-line and Boyd anchors

§252's queue, its next two items. *Content ideas* §253 is the table.

### Read first

Lesson 8's second page, for the order of transmission and the split after line 5; then its next three pages, for the
nine lines and the two that change in peacetime; then Richards and Spinney's edition, for the sketch and its dates, and
the Necesse article, for the link that bypasses the decision.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-seventh wave's gates and its
record's `make check` ran, and the card was not edited until both had passed. The data grew by 27 bytes and the page by
63, 36 of them the changelog's, and 113 bytes are left. The *Content ideas* row of the contents table points to §220 to
§253 here now. plan.md is 5,335 lines.

```
2 commits · 1 topic corrected, 0 added · 2 anchors checked in December, 2 with new sources · 1 topic stamped 2026-12
13 copies fetched, 3 pages not read · 3 PDFs read · 4 anchors wait, 1 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +63 bytes, 113 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-forty-ninth wave, the file systems anchor

§253's queue, its next item. *Content ideas* §254 is the table.

### Read first

*How FAT Works*, for FAT32's limit; then Eclectic Light's article and Apple's guide, for NTFS, exFAT and APFS on a Mac;
then Apple's release of 2017, for High Sierra; then kernel.org's NTFS3 page and Learn's Dev Drive page and GPT FAQ, one
clause each.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-eighth wave's gates ran, and the
anchor was not edited until that wave's record had passed `make check`. The page grew by 17 bytes, and 96 bytes are
left. The *Content ideas* row of the contents table points to §220 to §254 here now. plan.md is 5,404 lines.

```
2 commits · 0 topics corrected, 0 added · 1 anchor checked in December, 1 with new sources · 0 topics stamped
10 copies fetched, 0 pages not read · 0 PDFs read · 3 anchors wait, 1 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +17 bytes, 96 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fiftieth wave, the two Learn anchors in endpoint

§254's queue, its two items. *Content ideas* §255 is the table.

### Read first

The post of October 12, 2022, all of its opening paragraph, for the name; then the FAQ and the servicing table, for the
rest of the anchor; then the agents overview and the What's new archive, for what each still says of the four agents.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-forty-ninth wave's gates ran, and the
anchor was not edited until that wave's record had passed `make check`. The page grew by 39 bytes, and 57 bytes are
left. The *Content ideas* row of the contents table points to §220 to §255 here now. plan.md is 5,488 lines.

```
2 commits · 0 topics corrected, 0 added · 1 anchor checked in December, 1 with new sources · 0 topics stamped
12 copies fetched, 1 page not read · 0 PDFs read · 2 anchors wait, 1 of them on other sites
census 2,463 of 2,485, 0 unexplained · 0 queries · page: +39 bytes, 57 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-first wave, the Intune agents anchor

§255's queue, its first item. *Content ideas* §256 is the table.

### Read first

zakitpro's status page, for the three dates; then Reinhard's page, for the Device Offboarding Agent's two and for STIG
and NIST; then §255's copies of the What's new archive and the Vulnerability Remediation Agent's page, for what each
agent did.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The copies were fetched while the two-hundred-and-fiftieth wave's record ran `make check`,
and the anchor was not edited until that record had passed and been pushed. The page shrank by 17 bytes, and 74 bytes
are left. The *Content ideas* row of the contents table points to §220 to §256 here now. plan.md is 5,577 lines.

```
2 commits · 1 topic corrected, 0 added · 1 anchor checked in December, 1 with new sources · 0 topics stamped, 1 already 2026-12
16 copies fetched, 5 pages not read · 0 PDFs read · 1 anchor waits, on another site
census 2,463 of 2,485, 0 unexplained · 0 queries · page: −17 bytes, 74 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-second wave, the December sweep

§256's queue, its next work. *Content ideas* §257 is the table.

### Read first

The 31 pages whose footer moved after their December read, each against its newest earlier copy; then the 230 published
again before December, compared by machine, for changes made without a new date; then the two pages with no earlier
copy, read whole against their anchors.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The sweep ran while no gate or `make check` did, and the anchors were edited only after it
had finished. The page shrank by 6 bytes, and 80 bytes are left. The *Content ideas* row of the contents table points to
§220 to §257 here now. plan.md is 5,705 lines.

```
2 commits · 6 topics corrected, 0 added · 46 anchors re-dated to their footers, 0 with new sources · 2 topics stamped, 2 already 2026-12
1,364 copies fetched, 441 saved and compared · 0 PDFs read · 1 anchor waits, on another site
census 2,463 of 2,485, 0 unexplained · 0 queries · page: −6 bytes, 80 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-third wave, the pages whose footers match

§257's queue, its next work. *Content ideas* §258 is the table.

### Read first

The 897 pages whose footers matched, fetched again and saved, each against its newest earlier copy; then the 13 with no
earlier copy, read whole against their anchors; then the titles quoted with two dates, the title the sweep's pattern
missed, and the training units, with a reader that keeps a unit's text.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The sweeps ran while no gate or `make check` did, and the anchors were edited only after
they had finished. Each of the five dates took the place of one as long, so the page kept its size, and 80 bytes are
left. The *Content ideas* row of the contents table points to §220 to §258 here now. plan.md is 5,813 lines.

```
2 commits · 0 topics corrected, 0 added · 5 anchors re-dated to their footers, 0 with new sources · 0 topics stamped
1,023 copies fetched, 1,021 kept · 1,007 compared, 14 read whole against their anchors · 0 PDFs read · 1 anchor waits, on another site
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 0 bytes, 80 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-fourth wave, the anchors re-dated to their footers

§258's queue, its next work. *Content ideas* §259 is the table.

### Read first

The 34 pages with no copy saved before §257's sweep, read whole against their 38 anchors as fetched on December 15; then
the 380 anchors, each date set to its page's footer, a rescan of every Learn anchor against the footers, and the four
Microsoft Support pages fetched again.

### What the gates found

No query was added and the census did not move, 2,463 of 2,485. The plan-numbers check passed on the first run. The
social card did not change. The anchors were edited while no gate or `make check` ran. Each of the 380 dates took the
place of one as long, so the page kept its size, and 80 bytes are left. The *Content ideas* row of the contents table
points to §220 to §259 here now. plan.md is 5,893 lines.

```
2 commits · 0 topics corrected, 0 added · 380 anchors re-dated to their footers, 0 with new sources · 0 topics stamped
4 copies fetched, 4 kept · 239 compared, 34 read whole against their anchors · 0 PDFs read · 1 anchor waits, on another site
census 2,463 of 2,485, 0 unexplained · 0 queries · page: 0 bytes, 80 left, ~0 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-fifth wave, two packaging topics and a 16.0 MB ceiling

§259's queue: the owner's two requests of December 15. *Content ideas* §260 is the table.

### Read first

Fifteen sources, each read in full before the draft. Thirteen are Learn pages: WOW64's implementation, its file system
and registry redirectors, and the registry keys it shares; *reg query*; Windows memory limits; emulation on Arm;
Intune's Win32 apps and their supersedence; and Configuration Manager's applications, its revisions and supersedence,
and its WSUS maintenance guide. The other two are Microsoft Support's FAQ on 32-bit and 64-bit Windows and, for the
names' history, Wikipedia's *x86* and *x86-64* articles.

### The order, kept

The twelve queries went into the census before the draft and measured a site without the topics, 0 of 12. The draft was
run through the word screen whole, and through the draft screen one topic at a time, since that screen refuses a file
holding two. Three words from the first screen and two from the second came out before the splice. The census after the
build answered all twelve and moved ten older counts, seven by one and three by two.

### What the gates found

The linter passed the splice with its warnings at their ceilings. The acronym pass added seven expansions where each
acronym first appears in a topic, *AMD*, *ABI*, *DLL*, *RAM*, *MECM* in both topics, and *WSUS*, and each reads as
meant. The first `make check` failed only on the social card, which `make og` redrew, and the second on seven plan rows
and two README numbers, which the rows' edits put right. The first gate run stopped at the smoke test, 168 of 169. Its
see-also check follows the first related topic whose links cross a domain. related.json is sorted, and the new topic's
ID begins with 32, so that is now the new topic, and its first link is the MSI topic. That topic's name has an acronym
expansion just before a comma, and the check removed the expansion but not the space in front of it, so it read *MSI ,
EXE* against the link's *MSI, EXE*. The page's own `labelText()` takes that space with the span, and `plainLabel()`'s
docstring tells how 47 topic names once carried the stray space. The check, and the *start here* check beside it, which
had the same flaw, now do the same. Neither check was relaxed: each still compares the whole name. The second gate run
was green. The *Content ideas* row of the contents table points to §220 to §260 here now. plan.md is 6,004 lines.

```
2 commits · 2 topics, 6 cards · 18 anchors on 15 sources · paths 143, steps 3,098 -> 3,101 · topics 1,718 -> 1,720
12 census queries, 0 of 12 -> 12 of 12 · census 2,475 of 2,497, 0 unexplained · dated claims 2,306 -> 2,324
word screen: 3 words reworded; draft screens: 12 answered, 13 by one, 2 widened and put right, 0 crossed 60; census: 10 older counts moved, 7 by one and 3 by two
page budget 12.0 -> 16.0 MB, the owner's decision · page: 27,357 bytes for the topics, links and path steps; 4,167,027 left, ~568 topics
1 test corrected: the smoke test's two name comparisons take the space in front of an acronym expansion with it
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-sixth wave, the DAC warning and MAI-Transcribe-2.5

§260's queue: the two additions that waited for bytes. *Content ideas* §261 is the table.

### Read first

*Data-tier applications (DAC) overview*, at the copy §258's comparison saved on December 15, for its note on protecting
the files; then *MAI-Transcribe in Azure Speech*, fetched again on December 15 and compared word for word with the copy
of §231's wave.

### What the gates found

The linter passed both edits with its warnings at their ceilings. The acronym pass expanded *AI* in the first wording of
the speech sentence, inside *the Microsoft AI team*, and the reworded sentence names no team, so the pass added nothing.
`stamp_freshness.py --touched` stamped the two edited topics and left every other stamp as it was.
`check_plan_numbers.py` found one row drifted, *Dated claims*, which moved from 2,324 to 2,325. The census moved nothing
and the gates were green on the first run. The *Content ideas* row of the contents table points to §220 to §261 here
now. plan.md is 6,065 lines.

```
2 commits · 2 cards corrected, 2 sentences and 1 anchor added, 1 anchor extended · 2 topics stamped · topics 1,720
1 page fetched, 1 kept · 1 compared word for word, 1 read at December 15's copy · 1 anchor waits, on another site
census 2,475 of 2,497, 0 unexplained, 0 counts moved · 0 queries · dated claims 2,324 -> 2,325 · page: 861 bytes, 4,166,166 left, ~568 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-seventh wave, the renames read again

§261's queue: §6's V6, the 41 renames last checked in November. *Content ideas* §262 is the table.

### Read first

The owners' pages for the 41 entries, 36 of them fetched on December 16, and Wikipedia's *X (social network)* for the
one that refused. For the three uses the guard had missed: *Deployment Manager deprecation* and *Infrastructure Manager
overview* from the same fetch, *Config Controller overview* fetched the same day, and the December 15 copy of *Enable
sensitivity labels in Fabric and Power BI*.

### What the gates found

The first run of the gates was cut off by a restart of the worker. The second was stopped at its last stage, because the
checker's new reading had found three uses to correct and the page would change, and the third ran on the corrected tree
and was green. The linter passed the edits with its warnings at their ceilings, and `make acronyms` added nothing.
`stamp_freshness.py --touched` stamped the three edited topics; two moved from September, and the Power BI topic already
carried December. `check_plan_numbers.py` found one row drifted, *Dated claims*, which moved from 2,325 to 2,326. The
*Content ideas* row of the contents table points to §220 to §262 here now. plan.md is 6,189 lines.

```
2 commits · 1 checker fixed, 5 fixtures added · 3 cards corrected, 1 anchor added · 3 topics stamped · topics 1,720
38 pages fetched, 37 kept · 41 renames checked · 3 allowed phrases removed, 1 added · 0 renames registered
census 2,475 of 2,497, 0 unexplained, 2 counts moved · 0 queries · dated claims 2,325 -> 2,326 · page: 766 bytes, 4,165,400 left, ~568 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-eighth wave, the old names the registry did not hold

§262's queue: V6's other half, the old names `data/renames.json` does not hold. *Content ideas* §263 is the table.

### Read first

The owners' pages for the ten wrong names, fetched on December 16 with the plain client: Learn's *Differences between
Windows PowerShell 5.1 and PowerShell 7.x*, *about_PowerShell_Editions* and *PowerShell Support Lifecycle*; Elastic's
Security page; ZAP's home page, its blog's index and its posts of August 1, 2023 and September 24, 2024; ISC2's *Code of
Ethics*; Kali's *What is Kali Linux?* and *Kali's Default Credentials*, its post of December 31, 2019, and its netexec
and crackmapexec tool pages; OffSec's PEN-200 page; CompTIA's post on 8140, and its A+ and Security+ pages, which give
neither exam codes nor 8140; LevelBlue's *About OTX* and OTX user agreement, and otx.alienvault.com; and AWS's Chime
page. 27 pages were fetched and 24 answered. public.cyber.mil, dodcio.defense.gov and cybersecurity.att.com answered 403
and were not asked again, and one LevelBlue page answered with a login form. One search found LevelBlue's pages.

### What the gates found

The first run of the gates stopped at its last stage: the probe check found *dod 8570 security+* missing its card and
the *Reader questions answered* row behind. The verdict gained a sentence, the row was rewritten, and the second run, on
the corrected tree, was green. `check_renames.py --self-test` passes its 34 fixtures, and the guard reads 89 mentions, 0
unexplained. `make acronyms` refreshed the OSCP expansions and gave the retitled topic's *ZAP* and the new *OWASP* uses
their expansions. `stamp_freshness.py --touched` stamped the 13 edited topics. `check_plan_numbers.py` found four rows
drifted: *Dated claims* moved from 2,326 to 2,337, the mean card from 1,608 to 1,609 characters, the median topic from
4,057 to 4,062, and the room left from ~568 topics to ~567, and the probe check found a fifth, *Reader questions
answered*, which moved from 2,475 of 2,497 to 2,485 of 2,507. README's element count moved from 176,133 to 176,137. The
*Content ideas* row of the contents table points to §220 to §263 here now. plan.md is 6,331 lines.

```
2 commits · 1 checker fixed, 10 fixtures added · 1 census and its list of 557 names added · 13 topics stamped · topics 1,720
27 pages fetched, 24 answered · 10 names corrected · 10 anchors and 1 span added · 1 topic retitled · 2 renames registered
65 mentions read and marked · 4 candidates given allowed phrases · old-name census: 0 to read
census 2,485 of 2,507, 0 unexplained · 10 queries · dated claims 2,326 -> 2,337 · page: 5,630 bytes, 4,159,770 left, ~567 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-fifty-ninth wave, §263's three leads

§263's queue: ISACA's expansion, Google's IT Support certificate on Coursera, and IBM QRadar. *Content ideas* §264 is
the table.

### Read first

The owners' pages, fetched on December 16 with the plain client: ISACA's *About ISACA*, *ISACA - Who We Are*, *ISACA
Newsroom*, *History of ISACA* and *Code of Professional Ethics*, and its ISACA Now post of November 18, 2021; Google's
page for the IT Support Certificate and Coursera's page for the Google IT Support Professional Certificate; IBM's *IBM
QRadar SIEM*; and Exabeam's *LogRhythm SIEM*. 10 pages were fetched and all 10 answered. Two searches found ISACA's
history page and post, and Exabeam's page.

### What the gates found

The gates ran once, on the final tree, and were green. `check_acronyms.py` reads 1,204 meanings with 0 unexplained, the
guard reads 89 mentions with 0 unexplained, and the old-name census reports 0 to read. `make acronyms` carried ISACA's
new expansion to the two topics that use it and to the acronym page. `stamp_freshness.py --touched` stamped the 5 edited
topics. `check_plan_numbers.py` found one row drifted: *Dated claims* moved from 2,337 to 2,345. The probe check found a
second, *Reader questions answered*, which moved from 2,485 of 2,507 to 2,491 of 2,513. README's element count moved
from 176,137 to 176,142. The *Content ideas* row of the contents table points to §220 to §264 here now. plan.md is 6,430
lines.

```
2 commits · 1 dictionary entry corrected · 2 census candidates added · 5 topics stamped · topics 1,720
10 pages fetched, 10 answered · 3 leads read: 2 wrong, 1 right · 2 more names corrected in ops · 7 anchors and 1 span added
expansions found invisible to the guard and the census: 19 registered, 37 candidates, for the next wave
census 2,491 of 2,513, 0 unexplained · 6 queries · dated claims 2,337 -> 2,345 · page: 2,470 bytes, 4,157,300 left, ~567 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixtieth wave, the expansions

§264's queue: make the guard and the census read the expansions `make acronyms` writes, then read what they find.
*Content ideas* §265 is the table.

### Read first

The owners' pages, fetched on December 16 with the plain client:
- **Google:** *Google Cloud Platform Terms Of Service* and its Google Cloud overview.
- **Microsoft:** Learn's *Manage Apple Volume-Purchased Apps*.
- **Apple:** the welcome page of the *Apple Business Manager User Guide*; the newsroom post of March 24, 2026; *Manage
  and use your Apple Account*; the Apple Business User Guide's *Enrollment methods for built-in device management*; and
  *Intro to Apple Platform Deployment*.

9 pages were fetched and 8 answered. An older Apple support address for apps and books answered 404 and was not retried.
Four searches found the Apple pages.

### What the gates found

The gates ran on the final tree and were green. A first run was stopped by hand after `make check` passed, because the
two readings changed the guard under it. `check_acronyms.py` reads 1,204 meanings with 0 unexplained, the guard reads 91
mentions with 0 unexplained, and the old-name census reports 0 to read. `make acronyms` carried MECM's new expansion to
its 19 places and to the acronym page. `stamp_freshness.py --touched` stamped the 3 edited topics, and left alone the
topics whose only change was a generated expansion. `check_plan_numbers.py` found two rows drifted. *Dated claims* moved
from 2,345 to 2,346. *Page budget* moved from room for ~567 more topics to ~566. The probe check found a third: *Reader
questions answered* moved from 2,491 of 2,513 to 2,495 of 2,517. README's element count moved from 176,142 to 176,150.
The *Content ideas* row of the contents table points to §220 to §265 here now. plan.md is 6,572 lines.

```
2 commits · 2 dictionary entries changed · 1 rename registered · 3 census candidates added, 3 read · 3 topics stamped · topics 1,720
9 pages fetched, 8 answered · the guard and the census read expansions · 19 MECM expansions corrected · 1 topic retitled
1 anchor added · 1 claim corrected · guard: 42 fixtures, two readings · census: 44 mentions newly counted, 0 to read
census 2,495 of 2,517, 0 unexplained · 4 queries · dated claims 2,345 -> 2,346 · page: 2,389 bytes, 4,154,911 left, ~566 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-first wave, two retired exams

§265's queue: read *TensorFlow Cert* and *AWS ML Specialty* at their owners' pages. *Content ideas* §266 is the table.

### Read first

The owners' pages, fetched on December 16 with the plain client:
- **AWS:** *AWS Certified Machine Learning - Specialty*, *AWS Certified Machine Learning Engineer - Associate*, and two
  posts on its Training and Certification blog, *AWS expands AI certification portfolio and updates security
  certification* and *Certification updates from AWS Training and Certification: September 2026*.
- **TensorFlow:** *Receive the TensorFlow Developer Certificate*.
- **Google Cloud:** *Professional Machine Learning Engineer*.

6 pages were fetched and all 6 answered. Two searches found them.

### What the gates found

The gates ran on the final tree and were green. `check_acronyms.py` reads 1,204 meanings with 0 unexplained, the guard
reads 0 unexplained, and the old-name census reports 0 to read. `make acronyms` added AWS's and AI's expansions to the
card's new text, the first uses of each in the topic's prose. `stamp_freshness.py --touched` stamped the roadmap topic.
`check_plan_numbers.py` found two rows drifted. *Dated claims* moved from 2,346 to 2,349, for two spans and one anchor.
*Mean chars per concept card* moved from 1,315 to 1,316 excluding verdicts. The probe check found a third: *Reader
questions answered* moved from 2,495 of 2,517 to 2,499 of 2,521. README's element count moved from 176,150 to 176,154.
The *Content ideas* row of the contents table points to §220 to §266 here now. plan.md is 6,668 lines.

```
2 commits · 1 card corrected · 2 retired exams replaced · 4 census candidates added · 1 topic stamped · topics 1,720
6 pages fetched, 6 answered · 2 spans and 1 anchor added · the table's columns aligned
census 2,499 of 2,521, 0 unexplained · 4 queries · dated claims 2,346 -> 2,349 · page: 2,509 bytes, 4,152,402 left, ~566 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-second wave, the roadmap's other certifications

§266's queue: the roadmap topic's other certifications, each at its owner's page. *Content ideas* §267 is the table.

### Read first

The owners' pages, fetched on December 16 with the plain client:
- **The specialty table:** HPE Juniper Networking's *Junos, Associate (JNCIA-Junos) Certification Overview*; CompTIA's
  *Cybersecurity Analyst+ (CySA+) Certification*; Centri's *Blue Team Level 1 (BTL1)*; INE's *eJPT Certification*;
  OffSec's *PEN-200: Penetration Testing with Kali Linux*; Red Hat's *Red Hat Certified System Administrator*; the Linux
  Foundation's *Linux Foundation Certified System Administrator (LFCS)* and *Certified Kubernetes Administrator (CKA)*;
  AWS's *AWS Certified Solutions Architect - Associate*; Microsoft Learn's *Microsoft Certified: Azure Administrator
  Associate*; ISACA's CISA and CRISC pages; and PECB's *ISO/IEC 27001 Lead Auditor*.
- **The entry-level table:** CompTIA's *A+ Certification*, *Network+ (Plus) Certification* and *Security+ (Plus)
  Certification*, and AWS's *AWS Certified Cloud Practitioner*.
- **For other cards:** OffSec's *PEN-300: Evasion Techniques and Breaching Defenses*, ISACA's CISM page, AWS's *AWS
  Certified Security - Specialty*, Google Cloud's *Associate Cloud Engineer*, GIAC's *GIAC Certified Incident Handler
  (GCIH)* and HashiCorp's *Certifications*.

26 pages were fetched and 23 answered. The three that answered 403, TCM Security's, Mirantis's and Zero-Point
Security's, were not retried. One search found CompTIA's CySA+ page.

### What the gates found

The gates ran on the final tree and were green. `check_acronyms.py` reads 1,204 meanings with 0 unexplained, the guard
reads 0 unexplained, and the old-name census reports 0 to read. `make acronyms` changed nothing. `stamp_freshness.py
--touched` stamped two topics, the roadmap topic and `pentest`'s *Getting Started in Ethical Hacking — The Right Way*.
`check_plan_numbers.py` found two rows drifted: *Dated claims* moved from 2,349 to 2,352, for three anchors, and *Page
budget* from ~566 topics to ~565. The probe check found a third: *Reader questions answered* moved from 2,499 of 2,521
to 2,502 of 2,524. The first run of the gates stopped during `make probe-check`, before it reported; the wave's CySA+
anchor was then reworded to say CompTIA *set* V3's retirement for December 22, a date now past, and every gate ran again
on the final tree. The *Content ideas* row of the contents table points to §220 to §267 here now. plan.md is 6,802
lines.

```
2 commits · 3 cards anchored · 2 names given in full · 1 OSCP row corrected · 2 topics stamped · topics 1,720
26 pages fetched, 23 answered, 3 refused · PNPT and CCNA not read · review moved to twice a year
census 2,502 of 2,524, 0 unexplained · 3 queries · dated claims 2,349 -> 2,352 · page: 3,247 bytes, 4,149,155 left, ~565 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-third wave, ARP

§267's queue, by subject: ARP first. *Content ideas* §268 is the table.

### Read first

The primary sources, fetched on December 28 with the plain client:
- **The protocol:** RFC 826, *An Ethernet Address Resolution Protocol*; RFC 1122, *Requirements for Internet Hosts,
  Communication Layers*; RFC 1027 on proxy ARP; RFC 5227, *IPv4 Address Conflict Detection*; RFC 5494 on ARP's IANA
  registries; RFC 4861, *Neighbor Discovery for IP version 6 (IPv6)*; and RFC 9568, VRRP version 3.
- **The registries:** IANA's *IEEE 802 Numbers* and *Address Resolution Protocol (ARP) Parameters*.
- **The operating systems:** Microsoft Learn's *Description of Address Resolution Protocol (ARP) caching behavior in
  TCP/IP implementations*, *Get-NetNeighbor* and *arp*; man7.org's arp(7) and ip-neighbour(8).
- **The switch:** Juniper's *Understanding and Using Dynamic ARP Inspection (DAI)*.

16 pages were fetched and 15 answered. HPE Aruba Networking's DAI page answered 403 and was not retried. RFC 5494 was
fetched and is not cited, because IANA's registry page gives the numbers the topic uses.

### What the gates found

The gates ran on the final tree and were green: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers.
`check_acronyms.py` reads 1,204 meanings with 0 unexplained, and 0 uses of a renamed product are unexplained. `make
acronyms` expanded ARP, IP and MAC in the new title. `stamp_freshness.py --touched` found one edited topic, the new
one, already stamped December. `check_plan_numbers.py` found seven rows drifted and README's two counts. *Topics* moved
from 1,720 to 1,721, *Mean chars per concept card* from 1,609 to 1,610, *Depth tail*'s median from 4,062 to 4,064,
*Learning paths* to 3,102 steps over 1,661 of 1,721 topics, *Related links* to 1,661 topics and 6,814 links with a
mainland of 1,645, *Page budget* from ~565 topics to ~561, and *Dated claims* from 2,352 to 2,366, for 14 anchors.
README now says 1,721 topics and 176,335 content elements. The probe check found an eighth: *Reader questions answered*
moved from 2,502 of 2,524 to 2,513 of 2,535. The *Content ideas* row of the contents table points to §220 to §268 here
now. plan.md is 6,931 lines.

```
2 commits · 1 topic of 4 cards · 14 anchors · 5 topics linked both ways · 1 path step · topics 1,721
16 pages fetched, 15 answered, 1 refused · planned by subject, at the owner's direction
census 2,513 of 2,535, 0 unexplained · 11 queries, 0 of 11 -> 11 of 11 · dated claims 2,352 -> 2,366 · page: 24,711 bytes, 4,124,444 left, ~561 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-fourth wave, hash functions

§268's queue, by subject: hash functions next. *Content ideas* §269 is the table.

### Read first

The primary sources, fetched on December 28 with the plain client:
- **NIST:** the *Hash Functions* project page and *NIST Retires SHA-1 Cryptographic Algorithm*; SP 800-107 and SP
  800-63B, fetched and not cited.
- **The RFCs:** RFC 2104 on HMAC, RFC 6151 on MD5 and HMAC-MD5, RFC 7914 on scrypt and RFC 9106 on Argon2; RFC 6194 on
  SHA-1, fetched and not cited.
- **The attacks:** Google's *Announcing the first SHA1 collision*, *SHA-1 is a Shambles*, Git's
  *hash-function-transition* and Team Keccak's *Keccak strengths*.
- **The tools:** Microsoft Learn's *Get-FileHash* and *certutil*, Python's *hmac* documentation and man7.org's
  sha256sum(1).
- **Passwords:** OWASP's *Password Storage Cheat Sheet*.

21 pages were fetched and 19 answered. gnu.org reset both connections and was not retried. shattered.io answered with an
unrelated site.

### What the gates found

The gates ran on the final tree and were green: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers.
`check_acronyms.py` reads 1,204 meanings with 0 unexplained, and 0 uses of a renamed product are unexplained. `make
acronyms` expanded ten acronyms at their first use in the new topic, NIST, API, MD5, RFC, PDF, CPU, GPU, PGP, FIPS and
HMAC. `stamp_freshness.py --touched` stamped four topics December: the new one, *Passwords &amp; Hashing*, *Cryptography
Algorithm Reference* and `redteam`'s *Hashcat — GPU Password Cracking*. `make check` first stopped on the social card,
drawn at 1,721 topics, and `make og` drew it again. `check_plan_numbers.py` found seven rows drifted and README's two
counts. *Topics* moved from 1,721 to 1,722, *Mean chars per concept card* from 1,610 to 1,611, *Depth tail* from a 10th
percentile of 2,378 and a median of 4,064 to 2,382 and 4,066, *Learning paths* to 3,103 steps over 1,662 of 1,722
topics, *Related links* to 1,662 topics and 6,824 links with a mainland of 1,646, *Page budget* from ~561 topics to
~558, and *Dated claims* from 2,366 to 2,374, for 8 anchors. README now says 1,722 topics and 176,478 content elements.
The probe check found an eighth: *Reader questions answered* moved from 2,513 of 2,535 to 2,528 of 2,550. The *Content
ideas* row of the contents table points to §220 to §269 here now. plan.md is 7,074 lines.

```
2 commits · 1 topic of 4 cards · 8 anchors · 4 errors corrected · 5 topics linked both ways · 1 path step
21 pages fetched, 19 answered · planned by subject, at the owner's direction
census 2,528 of 2,550, 0 unexplained · 15 queries, 0 of 15 -> 15 of 15 · page: 20,073 bytes, 4,104,371 left, ~558 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-fifth wave, internet standards

§269's queue, by subject: how an internet standard comes to exist next. *Content ideas* §270 is the table.

### Read first

The primary sources, fetched on December 28 with the plain client:
- **The process:** RFC 2026, RFC 6410, RFC 1796, RFC 7282, RFC 9280, RFC 9720 and RFC 9920; RFC 7841, fetched and not
  cited.
- **The keywords:** RFC 2119 and RFC 8174.
- **The IETF:** *Introduction to the IETF* and *About RFCs*.
- **The RFC Editor:** the *Frequently Asked Questions*, the info pages of thirteen RFCs, 793, 826, 1149, 1918, 2119,
  2324, 6101, 8446, 9000, 9280, 9293, 9720 and 9920, and RFC 9293 in HTML and plain text; the *About* page, the
  standards list and the errata search, fetched and not cited.
- **The examples:** RFC 9110 on 418, RFC 9413 on the robustness principle, RFC 1149, RFC 2324, and RFC 9000's terms, for
  QUIC's name.
- **Who writes which rules:** IEEE 802's committee page, WHATWG's FAQ and IANA's *About*; the W3C's *About us*, fetched
  and not cited.

41 pages were fetched and 40 answered. The IETF's *Internet-Drafts* page answered 404. Six of the 41 were fetched while
this record was written: RFC 9000, to read the sentence the QUIC entry rests on, and five more once RFC 9280's info page
turned out to say it had been replaced.

### What the gates found

The gates ran on the final tree and were green: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers.
A first run was stopped after `make check` passed, when the record turned up RFC 9920, and run again once the topic was
corrected. `check_acronyms.py` reads 1,205 meanings, 29 of them explaining their letters where there had been 28, with 0
unexplained, and 0 uses of a renamed product are unexplained. `make acronyms` expanded thirteen acronyms at their first
use in the new topic, RFC, IETF, TCP, DNS, DHCP, HTTP, IEEE, VLAN, ARP, TLS, HTML, IANA and SSL, and took QUIC's
expansion out of four topics in three domains. `stamp_freshness.py --touched` stamped one topic December, the new one:
the four that lost QUIC's expansion changed only in the annotator's markup, which the stamper ignores. The social card
was drawn again before `make check` ran. `check_plan_numbers.py` found six rows drifted and README's two counts.
*Topics* moved from 1,722 to 1,723, *Mean chars per concept card* from 1,611 to 1,612, *Learning paths* to 3,104 steps
over 1,663 of 1,723 topics, *Related links* to 1,663 topics and 6,836 links with a mainland of 1,647, *Page budget* from
~558 topics to ~553, and *Dated claims* from 2,374 to 2,384, for 10 anchors. README now says 1,723 topics and 176,720
content elements. The probe check found a seventh: *Reader questions answered* moved from 2,528 of 2,550 to 2,544 of
2,566. The *Content ideas* row of the contents table points to §220 to §270 here now. plan.md is 7,241 lines.

```
2 commits · 1 topic of 5 cards · 10 anchors · 2 acronym entries corrected · 6 topics linked both ways · 1 path step
41 pages fetched, 40 answered · planned by subject, at the owner's direction
census 2,544 of 2,566, 0 unexplained · 16 queries, 0 of 16 -> 16 of 16 · page: 29,921 bytes, 4,074,450 left, ~553 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-sixth wave, Power Apps

§270's queue, by subject: low-code application platforms as a builder meets them. *Content ideas* §271 is the table.

### Read first

The primary sources, fetched on December 31 with the plain client, all of them Microsoft Learn but one:
- **The platform:** *What is Power Apps?*, *What are canvas apps?*, *What are model-driven apps in Power Apps?* and
  *Power Apps code apps overview*.
- **Dataverse:** *What is Microsoft Dataverse?*, *Types of tables*, *Types of columns*, *Microsoft Dataverse table
  relationships* and *Work with formula columns*; *Tables in Dataverse*, fetched and not cited.
- **Security:** *Security roles and privileges for Dataverse* and *Ownership-based security in Microsoft Dataverse*.
- **Power Fx:** *Microsoft Power Fx overview*, *Get started with formulas in canvas apps*, *Understand variables in
  canvas apps* and *Patch function*; the Set, UpdateContext and Collect function pages, fetched and not cited.
- **Delegation and data:** *Query limitations: Delegation and query limits* and *Connect to SharePoint from a canvas
  app*; *Overview of connectors for canvas apps*, fetched and not cited.
- **Not Learn:** Microsoft's Power Fx repository on GitHub, which answered 403.

23 pages were fetched and 22 answered. Each anchor gives its page's footer date.

### What the gates found

The gates ran on the final tree and were green: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers.
`check_acronyms.py` reads 1,205 meanings, 29 of them explaining their letters, with 0 unexplained, and 0 uses of a
renamed product are unexplained. `check_gates.py` finds the same 48 gates in `make all` and the workflow. `make
acronyms` expanded two acronyms at their first use in the new topic, DLP and SQL. `stamp_freshness.py --touched` stamped
one topic December, the new one. The social card was drawn again before `make check` ran. `check_plan_numbers.py` found
six rows drifted and README's two counts. *Topics* moved from 1,723 to 1,724, *Mean chars per concept card* from 1,612
to 1,614, *Learning paths* to 3,105 steps over 1,664 of 1,724 topics, *Related links* to 1,664 topics and 6,848 links
with a mainland of 1,648, *Page budget* from ~553 topics to ~547, and *Dated claims* from 2,384 to 2,406, for 22
anchors. README now says 1,724 topics and 176,920 content elements. A seventh, *Reader questions
answered*, moved from 2,544 of 2,566 to 2,560 of 2,582, and the probe check agreed. The *Content ideas* row of the contents table points to §220 to
§271 here now. plan.md is 7,392 lines.

```
2 commits · 1 topic of 5 cards · 22 anchors · 6 topics linked both ways · 1 path step · AB-410's blurb narrowed
23 pages fetched, 22 answered · planned by subject, at the owner's direction
census 2,560 of 2,582, 0 unexplained · 16 queries, 0 of 16 -> 16 of 16 · page: 31,227 bytes, 4,043,223 left, ~547 topics
48 gates green · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-seventh wave, American spellings

§271's queue: the small spelling pass, each word read in place before it was changed. *Content ideas* §272 is the table.

### Read first

No page was fetched. The sources were the site's own files:
- **The domain files**, swept for British forms with the gate's three rules and its dictionary, and with a wider list of
  irregulars the dictionary did not hold. Every hit was read in its line before it was changed or kept.
- **`tools/check_spelling.py`**, to learn why its gate had passed a site that still held these words. It reads prose
  only, and six of the words were prose all the same.
- **`tools/stamp_freshness.py` and `.git-blame-ignore-revs`**, to keep a spelling change from posing as a review.

### What the gates found

The first run stopped at `make check`. `CALCULUS-CHEAT-SHEET.md` is generated from the math domain by
`gen_cheatsheet.py`, and the calculus steps' *OPTIMISATION* and *optimise* had left it out of date. It was written
again, and the second run was green: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of 64
resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers
unchanged. `check_spelling.py` passed its 213 fixtures and found 0 British spellings across 38 files.
`check_plan_numbers.py` found no row drifted and README's counts unchanged. The *Content ideas* row of the contents
table points to §220 to §272 here now. plan.md is 7,484 lines.

```
2 commits · 54 spellings in 21 files · 16 topic markers · 6 prose words the gate missed · 0 stamps moved
the gate: -hood, 11 dictionary entries, 213 fixtures · the calculus cheat sheet regenerated
census 2,560 of 2,582, 0 unexplained · 2 queries widened from 4 to 10, both still answered · page: 12,733,993 bytes, unchanged, 4,043,223 left, ~547 topics
48 gates green on the second run · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-eighth wave, British word choices

§272's queue: the vocabulary no spelling rule covers, rewritten by hand, and a gate that reports it without fixing it.
*Content ideas* §273 is the table.

### Read first

No page was fetched. The sources were the site's own files:
- **The 92 occurrences**, each read in its sentence before it was rewritten. A *fortnight* that repeats became *every
  two weeks*, a stretch of time became *two weeks*, and a loose one became *a week or two*. A *postcode* became *ZIP
  code* or *postal code*, depending on whether the example was American or a form for any country.
- **`script.js`'s `plurals` and `dialectForms`**, to learn what a British reader's own word finds now. *Maths* still
  reaches the math topics, because the plural rule tries *math*. Nothing bridges *fortnight* or *postcode*, by the same
  reasoning that bridges only the `-ise`/`-ize` family.
- **`script.js`'s path code and its storage keys**, to settle whether a path id could move. It is never shown, and
  nothing a reader keeps is filed under it.
- **`tools/check_spelling.py`**, to add the words as findings its fix leaves alone.

### What the gates found

The gates were green on the first run: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of 64
resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers
unchanged. `check_spelling.py` passed its 224 fixtures and found 0 British spellings or word choices across 38 files.
`check_plan_numbers.py` found no row drifted and README's counts unchanged. The *Content ideas* row of the contents
table points to §220 to §273 here now. plan.md is 7,590 lines.

```
2 commits · 92 word choices in 21 files · 49 maths, 36 fortnight, 7 postcode · 2 slugs moved, 170 aliases
the gate: VOCABULARY of 6 words, reported and never fixed · 224 fixtures · CONTRIBUTING.md says so
census 2,560 of 2,582, 0 unexplained · 3 rows moved, all answered · maths finds 73 through the plural rule · page: 12,734,158 bytes, +165, 4,043,058 left, ~547 topics
48 gates green on the first run · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3
```

## Session — the two-hundred-and-sixty-ninth wave, three claims cited

§273's queue: three claims with no source, each now cited, and the one that was wrong corrected. *Content ideas* §274 is
the table.

### Read first

- **15 U.S.C. 260a**, at the Legal Information Institute, for the US dates and the 2005 change.
- **Directive 2000/84/EC**, at EUR-Lex, for the EU dates.
- **45 CFR 164.514**, through eCFR's API, current to December 29, 2026, for Safe Harbor's ZIP code rule.
- **FR 2026-23429**, HHS's final rule of November 19, 2026, read as govinfo.gov's PDF, to learn whether it changed
  164.514(b). Its eighth amendatory instruction adds only (h)(2)(v). hhs.gov answered 403, and federalregister.gov
  answered a script with its unblock page, so neither was retried.
- **Sweeney's 2000 working paper**, read as its PDF, for the 87%.
- **The three cards**, each read in place, and a calendar count of the spring and fall gaps for 2025 to 2030.

### What the gates found

The browser suites were green on the first run: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers
unchanged. `make check` stopped at `check_plan_numbers.py`, which found two numbers this wave had moved itself. The
dated-claims row said 2,152 anchors and 2,406 claims, now 2,156 and 2,410, and README said 176,920 content elements, now
176,921. With both updated it found no row drifted, and the two self-tests after it passed. With the record in, `make
check` ran again in full and passed. The *Content ideas* row of the contents table points to §220 to §274 here now.
plan.md is 7,686 lines.

```
2 commits · 3 claims in 2 files · 1 corrected · 4 anchors from 4 sources · 3 topics stamped 2026-12
census 2,560 of 2,582, 0 unexplained · 1 row moved, still answered · page: 12,736,158 bytes, +2,000, 4,041,058 left, ~547 topics
knowledge map: 180 concepts in 9 fields · 29 flagged · 26 taught under other titles · 4 holes
browser suites green on the first run · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3 · check: 2 counts this wave moved, then green
```

## Session — the two-hundred-and-seventieth wave, Ethernet frames and MAC addresses

§274's first hole: the Ethernet frame and the MAC address, now a topic in `net`. *Content ideas* §275 is the table.

### Read first

- **RFC 9542**, BCP 141 of April 2024, for EtherTypes, LLC lengths, the MA-L, MA-M and MA-S prefixes, the Local bit and
  the documentation addresses.
- **RFC 894, 1112, 2464, 5737 and 1812**, for padding, IPv4 and IPv6 multicast mapping, TEST-NET-1 and what a router
  does to a frame.
- **RFC 7348, 9724 and 9797**, for the 4,094-VLAN limit, observed randomization behavior and what a changing address
  breaks.
- **IANA's IEEE 802 Numbers**, last updated 2024-11-03, and **the IEEE RA's guidelines** of 2017-08-03, read as their
  PDF.
- **Linux's headers and VLAN code**, for the header lengths, the tag's masks and the refusal of VLAN 4095.
- **The Wireshark wiki's Ethernet, VLAN and STP pages**, and **Wikipedia's IEEE 802.1Q article**, read through
  `action=raw`. A lookup of the article's revision through Wikipedia's API answered with a rate limit and wasn't asked
  again. The wiki has no *Spanning_Tree_Protocol* page; its *STP* page was read.
- **Apple Support 102509**, published December 5, 2025, and **AOSP's *MAC randomization behavior***.

### What the gates found

The browser suites were green on the first run: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers
in its headline. Before them, `check_plan_numbers.py` found the eight numbers a new topic moves: topics, mean card
length, the depth tail's median, path steps, related links, the mainland, page headroom and dated claims, with README's
topic and element counts, and each was set to the tool's value. `suggest_related.py --check` found three of the topic's
seven links one-way, and Switch Port Configuration, MTU and 802.1X now link back. `make check` then stopped twice. The
share image still said 1,724 topics, and `make og` redrew it. The lint found *MDM* in `net` with no decision between
Mobile Device Management and Master Data Management, so `acronyms.json` gives `net` the first, which the card means.
That decision changed 8 bytes of the page, and with it `make check` passed in full. The browser suites were not run
again for those 8 bytes. With the record in, `make check` ran again in full and passed. The *Content ideas* row of the
contents table points to §220 to §275 here now. plan.md is 7,801 lines.

```
2 commits · 1 topic of 5 cards in net · 14 anchors citing 21 documents · 7 related links, all two-way · 1 path step
census 2,576 of 2,598, 0 unexplained · 16 new queries 0 → 16 · 6 incidental rows reworded away · page: 12,768,758 bytes, +32,600, 4,008,458 left, ~542 topics
browser suites green on the first run · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3 · check: share image redrawn, MDM given its net decision, then green
```

## Session — the two-hundred-and-seventy-first wave, ICMP

§274's second hole: ICMP, now a topic in `net`. *Content ideas* §276 is the table.

### Read first

- **RFC 792 and RFC 791**, for ICMP's messages and codes, and the TTL as RFC 791 defined it.
- **RFC 1122 and RFC 1812**, the host and router requirements: the echo server's MUSTs, the packets that never draw an
  error, rate limits, code 13 and the address an error comes from.
- **RFC 4443 and RFC 4890**, for ICMPv6 and what a firewall must not drop.
- **RFC 6633 and RFC 6918**, which deprecate Source Quench and fifteen more types.
- **RFC 1191, 4884 and 8201**, read and left out.
- **IANA's ICMP Parameters**, last updated 2026-10-29.
- **Linux's `ping(8)`, `traceroute(8)` and `tracepath(8)` at man7.org**, and **`ip-sysctl.rst` at git.kernel.org**, for
  the defaults.
- **Learn's `ping` and `tracert` pages**, both last updated November 1, 2024.

### What the gates found

The browser suites were green on the first run: 169 smoke checks, 59 search checks, 33 of 33 accessibility scans, 64 of
64 resilience checks, 16 of 16 mobile checks and 3 of 3 backup checks, and the probe check found the row's six numbers
in its headline. Before them, `check_plan_numbers.py` found the seven rows a new topic moves: topics, mean card length,
the depth tail's median, the learning paths, related links, page headroom and dated claims, with README's topic and
element counts. `orphan_report.py --islands` gave the mainland, 1,650 topics, and each number was set to the tool's
value. `suggest_related.py --check` found no one-way links, because all seven of the topic's links were written both
ways. The build's acronym pass had expanded *SYNs* in the traceroute card as *Synchronize*, and the phrase became *TCP
SYN segments*, so the expansion now sits on the singular it names. `make check` stopped once, on the share image, which
still said 1,725 topics; `make og` redrew it, and `make check` then passed in full. With the record in, `make check` ran
again in full and passed. The *Content ideas* row of the contents table points to §220 to §276 here now. plan.md is
7,920 lines.

```
2 commits · 1 topic of 5 cards in net · 16 anchors citing 14 documents · 7 related links out, 7 back · 1 path step
census 2,592 of 2,614, 0 unexplained · 16 new queries 0 → 16 · 4 runs on the built page · 9 incidental rows and 1 brought in by a rewording, all reworded away · page: 12,802,605 bytes, +33,847, 3,974,611 left, ~536 topics
browser suites green on the first run · smoke 169 · search 59 · axe 33/33 · resilience 64/64 · mobile 16/16 · backup 3/3 · check: share image redrawn, then green
```
