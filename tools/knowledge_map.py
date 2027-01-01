#!/usr/bin/env python3
"""
knowledge_map.py — what each field rests on, most basic first, checked against the site.

The site is meant to be a wealth of knowledge arranged by subject, most basic first, and
not a shelf of exam guides. This map is how that is checked. It lists the concepts nine
fields rest on, in two layers: the first 181 a reader needs, and the 179 they meet next.

For each concept it looks for a topic name or a card title that names it. A title that
names a term is not always a topic that teaches it: an exfiltration topic's title names
ICMP, a focus topic's says "Interrupt-Driven", and a post-quantum card names the Digital
Signature Algorithm. So every concept also carries what reading it in place found:

  taught   a title names it, and the titles were read;
  home     no title names it, and reading found the topic that teaches it;
  hole     reading found no card that teaches it. The holes are the queue: a whole topic, or a
           card in a topic that is named, most basic first.

--check fails when the map and the site disagree: a concept no title names that has no
home and is not a hole (read it in place, then record which), a home topic that is gone
(renamed or retired: read again), a hole whose card's topic is gone, or a hole a title
now names (read the topic, and drop the hole if it teaches the concept).

Titles are matched with acronym expansions removed, so "TCP vs UDP — Transport Layer" is
what a pattern or a home sees. A pattern with two capitals in a row is case-sensitive, so
an acronym does not match an ordinary word; anything else ignores case.

Usage:
    python3 tools/knowledge_map.py                 # both layers, every field
    python3 tools/knowledge_map.py --layer 2 net   # one layer, the fields named
    python3 tools/knowledge_map.py --holes         # only the queue
    python3 tools/knowledge_map.py --thin 3        # concepts three titles or fewer name, with the titles
    python3 tools/knowledge_map.py --check
    python3 tools/knowledge_map.py --self-test
"""

import glob
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"acronym", "quotes", "shortcut"}


class C:
    """A concept: its name, the title patterns that name it, and what reading it found."""

    def __init__(self, name, *patterns, home=None, hole=None, exclude=()):
        assert not (home and hole), name
        self.name, self.home, self.hole = name, home, hole
        flags = lambda p: 0 if re.search(r"[A-Z]{2,}", p) else re.I
        self.rx = [re.compile(p, flags(p)) for p in patterns]
        self.ex = [re.compile(p, flags(p)) for p in exclude]

    def names(self, title):
        return any(r.search(title) for r in self.rx) and not any(r.search(title) for r in self.ex)


TOPIC_RE = re.compile(r'<div class="topic"[^>]*>(.*?)(?=<div class="topic"[^>]*>|\Z)', re.S)
# A topic name can hold the build's acronym expansions, one span deep; the badge comes before it or after.
NAME_RE = re.compile(r'<span class="topic-name">((?:[^<]|<(?!/?span\b)|<span[^>]*>[^<]*</span>)*)</span>', re.S)
# Card titles are a div or an h4.
CTITLE_RE = re.compile(r'<(div|h4) class="concept-title">(.*?)</\1>', re.S)


def clean(s):
    s = re.sub(r'<span class="acro-exp">.*?</span>', "", s, flags=re.S)
    s = html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<!--.*?-->", " ", s, flags=re.S)))
    return re.sub(r"\s+,", ",", re.sub(r"\s+", " ", s)).strip()


def load(paths):
    """[(domain, topic name, [topic name and card titles])] for every topic in the files."""
    topics = []
    for f in paths:
        dom = Path(f).stem
        if dom in SKIP:
            continue
        for m in TOPIC_RE.finditer(Path(f).read_text(encoding="utf-8")):
            n = NAME_RE.search(m.group(1))
            if not n:
                continue
            name = clean(n.group(1))
            topics.append((dom, name, [name] + [clean(t) for _, t in CTITLE_RE.findall(m.group(1))]))
    return topics


def judge(c, topics):
    """(status, titles naming it, problem or None)."""
    titled = [f"{d}: {t}" if t == n else f"{d}: {n} › {t}"
              for d, n, ts in topics for t in ts if c.names(t)]
    if c.hole:
        card = re.match(r"a card in (.+)", c.hole)
        if card and not any(n.startswith(card.group(1)) for _, n, _ in topics):
            return "hole", titled, f"the topic its card would go in, {card.group(1)!r}, is gone: name the topic it goes in now"
        if titled:
            return "hole", titled, (f"recorded as a hole, and a title now names it ({titled[0]}): read the topic, "
                                    "and drop the hole if it teaches the concept")
        return "hole", titled, None
    if c.home:
        if not any(n.startswith(c.home) for _, n, _ in topics):
            return "home", titled, f"its home topic, {c.home!r}, is gone: read the site again for the concept"
        return "home", titled, None
    if not titled:
        return "none", titled, "no title names it and no home is recorded: read it in place, then record a home or a hole"
    return "taught", titled, None


# ── The first layer: what each field rests on, most basic first ─────────────────────

LAYER1 = {
 "net": [
  C('Binary and hexadecimal for addresses',
    r"\bhexadecimal\b", r"\bbinary (?:and|to) hex", home='How Computers Think — Bits & Binary'),
  C('OSI and TCP/IP layer models', r"\bOSI\b", r"\bTCP/IP model\b"),
  C('Ethernet frames and MAC addresses', r"\bEthernet frame", r"\bMAC address"),
  C('Hubs, switches and routers; collision and broadcast domains',
    r"\bcollision domain", r"\bbroadcast domain", home='Routing, VLANs & Network Devices'),
  C('Unicast, broadcast, multicast and anycast', r"\bunicast\b", r"\bmulticast\b", hole='a topic in net'),
  C('IPv4 addressing and subnet masks', r"\bsubnet mask", r"\bIPv4 address", r"\bIP Addresses\b"),
  C('CIDR and subnetting', r"\bCIDR\b", r"\bsubnetting\b"),
  C('Private ranges, NAT and PAT', r"\bRFC ?1918\b", r"\bport address translation\b", r"\bNAT\b"),
  C('IPv6 addressing, link-local and SLAAC',
    r"\bSLAAC\b", r"\blink-local\b", r"\bIPv6 address", home="IPv6 — The Internet's Upgrade"),
  C('Neighbor Discovery (NDP)',
    r"\bNeighbor Discovery\b", r"\bNDP\b", home='ARP — How an IP Address Finds a MAC Address'),
  C('Default gateway and the routing table', r"\bdefault gateway\b", r"\brouting table\b"),
  C('Longest prefix match', r"\blongest[- ]prefix\b"),
  C('Distance vector vs link state; OSPF and BGP',
    r"\bdistance[- ]vector\b", r"\blink[- ]state\b", r"\bOSPF\b",
    home='Routing Protocols — How Routers Find the Best Path'),
  C('TCP vs UDP and ports', r"\bUDP\b", r"\bwell-known ports?\b", r"\bephemeral port"),
  C('The TCP three-way handshake', r"\bthree-way handshake\b", r"\bSYN-ACK\b", home='TCP vs UDP — Transport Layer'),
  C('TCP windowing and congestion control', r"\bcongestion control\b", r"\bsliding window\b", r"\breceive window\b"),
  C('DNS resolution, record types and TTL', r"\bDNS\b"),
  C('DHCP and DORA', r"\bDHCP\b", r"\bDORA\b"),
  C('VLANs and 802.1Q trunking', r"\bVLAN", r"\b802\.1Q\b"),
  C('Spanning Tree Protocol', r"\bspanning tree\b", r"\bSTP\b"),
  C('Wi-Fi standards, channels and WPA2/WPA3', r"\b802\.11", r"\bWPA3\b"),
  C('MTU, fragmentation and PMTUD', r"\bMTU\b", r"\bfragmentation\b"),
  C('ICMP, ping and traceroute', r"\bICMP\b", r"\btraceroute\b"),
  C('Latency, bandwidth, throughput and jitter', r"\bjitter\b", r"\bthroughput\b"),
  C('QoS and DSCP', r"\bQoS\b", r"\bDSCP\b"),
  C('Stateful vs stateless firewalls and ACLs', r"\bstateful\b", r"\baccess control list"),
  C('VPNs: IPsec and TLS VPN', r"\bIPsec\b", r"\bsite-to-site\b"),
  C('Load balancing at layer 4 and layer 7', r"\bload balanc", r"\blayer[- ]7\b"),
  C('Copper and fiber cabling',
    r"\btwisted pair\b", r"\bsingle-mode\b", r"\bmultimode\b", home='Cabling, Connectors & Ethernet Standards'),
  C('NTP and time synchronization', r"\bNTP\b", r"\bstratum\b"),
  C('SNMP, syslog and NetFlow', r"\bSNMP\b", r"\bNetFlow\b"),
 ],
 "sec": [
  C('The CIA triad', r"\bCIA triad\b", r"\bconfidentiality, integrity(?:,)? and availability\b", r"\bCIA [Tt]riad\b"),
  C('Authentication factors and MFA', r"\bauthentication factors?\b", r"\bsomething you (?:know|have|are)\b"),
  C('Authorization models: DAC, MAC, RBAC, ABAC', r"\bRBAC\b", r"\bABAC\b", r"\bmandatory access control\b"),
  C('Least privilege and separation of duties', r"\bleast privilege\b", r"\bseparation of duties\b"),
  C('Symmetric vs asymmetric encryption', r"\bsymmetric\b", r"\basymmetric\b", r"\bpublic[- ]key cryptography\b"),
  C('Block cipher modes and AES', r"\bblock cipher\b", r"\bGCM\b", r"\bAES\b"),
  C('Key exchange and Diffie-Hellman', r"\bDiffie[- ]Hellman\b", r"\bkey exchange\b"),
  C('Digital signatures',
    r"\bdigital signatures?\b", r"\bsigning and verifying\b", exclude=[r"Digital Signature Algorithm"],
    hole='a topic in sec'),
  C('PKI, certificates and chains of trust',
    r"\bcertificate chain\b", r"\bchain of trust\b", r"\bcertificate authorit"),
  C('The TLS handshake', r"\bTLS handshake\b", r"\bClientHello\b", r"\bTLS\b.{0,30}\b[Hh]andshake\b"),
  C('Threat, vulnerability, risk and exploit', r"\bthreat, vulnerability\b", r"\bvulnerability (?:is|means)\b"),
  C('Malware types: virus, worm, trojan, ransomware', r"\bworm\b", r"\btrojan\b", r"\bransomware\b"),
  C('Denial of service', r"\bDDoS\b", r"\bdenial[- ]of[- ]service\b"),
  C('Man-in-the-middle',
    r"\bman[- ]in[- ]the[- ]middle\b", r"\bon-path attack", r"\badversary[- ]in[- ]the[- ]middle\b"),
  C('SQL injection', r"\bSQL injection\b", home='The Injection Family — One Bug Class, Six Costumes'),
  C('Cross-site scripting and CSRF', r"\bcross-site scripting\b", r"\bXSS\b", r"\bCSRF\b"),
  C('Buffer overflows and memory safety', r"\bbuffer overflow", r"\bmemory safety\b", r"\buse-after-free\b"),
  C('Social engineering and phishing', r"\bsocial engineering\b", r"\bphishing\b"),
  C('Defense in depth', r"\bdefense in depth\b", r"\bDefen[cs]e-in-Depth\b"),
  C('Zero trust', r"\bzero trust\b"),
  C('CVE and CVSS', r"\bCVSS\b", r"\bCVE\b"),
  C('Patch management', r"\bpatch management\b", r"\bpatch Tuesday\b", home='Patch & Config Management as a Control'),
  C('Logging and SIEM', r"\bSIEM\b"),
  C('Incident response lifecycle', r"\bincident response\b", r"\bcontainment\b"),
  C('Frameworks: NIST CSF, ISO 27001, CIS Controls', r"\bISO(?:/IEC)? 27001\b", r"\bCIS Controls\b", r"\bCSF\b"),
  C('Federation: SAML, OAuth and OpenID Connect', r"\bSAML\b", r"\bOAuth\b", r"\bOpenID Connect\b"),
  C('Kerberos and NTLM', r"\bKerberos\b", r"\bNTLM\b"),
  C('IDS vs IPS', r"\bIDS\b", r"\bIPS\b", r"\bintrusion (?:detection|prevention)\b"),
  C('Backups and the 3-2-1 rule', r"\b3-2-1\b", r"\bimmutable backup"),
  C('Encryption at rest and in transit', r"\bat rest\b", r"\bin transit\b"),
  C('Randomness, entropy and CSPRNGs', r"\bCSPRNG\b", r"\bentropy\b"),
 ],
 "cs": [
  C("Binary, hexadecimal and two's complement", r"\btwo's complement\b", r"\bhexadecimal\b"),
  C('Character encoding: ASCII, Unicode, UTF-8', r"\bUTF-8\b", r"\bUnicode\b", r"\bASCII\b"),
  C('Boolean logic and logic gates', r"\blogic gates?\b", r"\bBoolean algebra\b", r"\btruth table"),
  C('Floating point (IEEE 754)', r"\bIEEE 754\b", r"\bfloating[- ]point\b", r"\bIEEE-754\b"),
  C('Arrays and linked lists', r"\blinked list", r"\barray"),
  C('Stacks and queues', r"\bstack\b", r"\bqueue\b"),
  C('Hash tables', r"\bhash table", r"\bhash map"),
  C('Trees and binary search trees', r"\bbinary search tree", r"\bB-tree"),
  C('Graphs, BFS and DFS', r"\bbreadth-first\b", r"\bdepth-first\b", r"\bBFS\b", r"\bGraphs —"),
  C('Heaps and priority queues', r"\bpriority queue", r"\bheap\b"),
  C('Searching: linear and binary search', r"\bbinary search\b"),
  C('Sorting algorithms', r"\bmerge sort\b", r"\bquicksort\b", r"\binsertion sort\b", r"\bSorting & Searching\b"),
  C('Big-O notation', r"\bBig[- ]O\b", r"\bO\(n log n\)", r"\bO\(n\)"),
  C('Recursion', r"\brecursion\b", r"\brecursive\b"),
  C('Dynamic programming', r"\bdynamic programming\b", r"\bmemoization\b"),
  C('Shortest paths: Dijkstra',
    r"\bDijkstra\b", home='Graphs — Representation, Traversal & the Four Algorithms Worth Knowing'),
  C('Compilers and interpreters', r"\bcompiler\b", r"\binterpreter\b", r"\bbytecode\b"),
  C('Stack vs heap memory', r"\bthe heap\b", r"\bstack frame", r"\bcall stack\b"),
  C('Processes and threads', r"\bthreads?\b", r"\bprocess vs thread\b"),
  C('Race conditions, locks and deadlock', r"\brace condition", r"\bdeadlock", r"\bmutex"),
  C('Regular expressions', r"\bregular expression", r"\bregex\b"),
  C('Finite state machines', r"\bstate machine", r"\bfinite automat"),
  C('Caching and locality', r"\blocality\b", r"\bcache hit\b", r"\bLRU\b"),
  C('The CAP theorem and consistency models', r"\bCAP [Tt]heorem\b"),
  C('Computability and the halting problem', r"\bhalting problem\b", r"\bTuring machine\b"),
  C('Information theory and entropy', r"\bShannon\b", r"\binformation theory\b", r"\bEntropy & Randomness\b"),
 ],
 "hw": [
  C('CPU: cores, clock speed and the pipeline', r"\bclock speed\b", r"\bpipelin", r"\bcores?\b"),
  C('CPU caches: L1, L2, L3',
    r"\bL1\b", r"\bL2\b", r"\bL3 cache\b",
    home='Caches & the Memory Hierarchy — The Numbers Every Engineer Should Know'),
  C('RAM: DDR generations and channels',
    r"\bDDR[345]\b", r"\bdual-channel\b", home='Memory Deep — Channels, Ranks, Timings, ECC & Diagnosing Bad RAM'),
  C('Virtual memory, paging and swap', r"\bvirtual memory\b", r"\bpage fault", r"\bpaging\b"),
  C('HDD vs SSD, SATA and NVMe', r"\bNVMe\b", r"\bSATA\b", r"\bSSD\b"),
  C('RAID levels', r"\bRAID ?[0156]\b", r"\bRAID 10\b", r"\bRAID [Ll]evels\b"),
  C('Motherboards, chipsets and PCIe lanes', r"\bPCIe\b", r"\bchipset\b"),
  C('BIOS, UEFI and Secure Boot', r"\bUEFI\b", r"\bSecure Boot\b"),
  C('TPM', r"\bTPM\b", home='Hardware Root of Trust — What a Verified Boot Chain Actually Proves'),
  C('The boot process', r"\bboot process\b", r"\bbootloader\b", r"\bPOST\b"),
  C('Power supplies and wattage', r"\bpower supply\b", r"\bPSU\b"),
  C('GPUs', r"\bGPU"),
  C('Ports and cables: USB, Thunderbolt, HDMI, DisplayPort', r"\bUSB-C\b", r"\bThunderbolt\b", r"\bDisplayPort\b"),
  C('Interrupts and I/O',
    r"\bhardware interrupts?\b", r"\bIRQs?\b", r"\binterrupt handlers?\b", r"\bDMA\b",
    hole='a topic on kernel mode, system calls and interrupts'),
  C('Endianness', r"\bendian"),
  C('Virtualization extensions',
    r"\bVT-x\b", r"\bAMD-V\b", home='Virtualization Fundamentals — Hypervisors, Overcommit & the Noisy Neighbor'),
  C('Printers', r"\bprinter"),
  C('Mobile device hardware', r"\bsmartphones?\b", r"\btablets?\b", r"\bLaptops\b"),
 ],
 "os": [
  C('Kernel and user space; system calls',
    r"\bkernel mode\b", r"\buser mode\b", r"\bkernel space\b", r"\buser space\b", r"\bprivilege rings?\b",
    hole='a topic on kernel mode, system calls and interrupts'),
  C('Processes, PIDs and signals', r"\bSIGTERM\b", r"\bSIGKILL\b", r"\bPID\b"),
  C('CPU scheduling', r"\bscheduler\b", r"\bcontext switch"),
  C('Unix file permissions and ownership',
    r"\bchmod\b", r"\bchown\b", r"\bumask\b", r"\bLinux (?:File )?Permissions\b"),
  C('Users, groups and sudo', r"\bsudo\b", r"\b/etc/passwd\b"),
  C('The Linux filesystem hierarchy', r"\bFilesystem Hierarchy\b", r"\b/etc\b", r"\b/var\b"),
  C('Package managers', r"\bapt\b", r"\bdnf\b", r"\bpackage manager"),
  C('Shells, environment variables and PATH', r"\$PATH\b", r"\benvironment variable", r"\bBash Environment\b"),
  C('Pipes and redirection', r"\bpipes?\b", r"\bredirection\b", r"\bstdin\b", r"\bstdout\b"),
  C('Services and systemd', r"\bsystemd\b", r"\bsystemctl\b"),
  C('Linux boot: GRUB and init', r"\bGRUB\b", r"\binitramfs\b"),
  C('Logs: journald and syslog', r"\bjournalctl\b", r"\bjournald\b", r"\bsyslog\b"),
  C('Scheduled jobs: cron', r"\bcron\b", r"\bcrontab\b"),
  C('SSH and keys', r"\bSSH\b", r"\bssh-keygen\b", r"\bauthorized_keys\b"),
  C('Windows registry',
    r"\bWindows [Rr]egistry\b", r"\bregistry hives?\b", r"\bHKLM\b", r"\bregedit\b", hole='a topic in endpoint'),
  C('Windows services',
    r"\bWindows [Ss]ervices\b", r"\bservices\.msc\b", r"\bstartup types?\b",
    hole='a topic in endpoint, with scheduled tasks'),
  C('The Windows event log', r"\bWindows Event Logs?\b", r"\bEvent Viewer\b"),
  C('NTFS permissions and inheritance', r"\bNTFS permission", r"\bACE\b", r"\binheritance\b"),
  C('UAC', r"\bUAC\b", r"\bUser Account Control\b"),
  C('Group Policy', r"\bGroup Policy\b", r"\bGPO\b"),
  C('Swap and the page file', r"\bswap\b", r"\bpagefile\b", r"\bpage file\b"),
 ],
 "data": [
  C('The relational model: tables, rows, keys', r"\bprimary key\b", r"\bforeign key\b", r"\bThe Relational Model\b"),
  C('SQL SELECT, WHERE and ORDER BY', r"\bSELECT\b", r"\bWHERE\b", r"\bQuery Reference\b", r"\bCRUD\b"),
  C('Joins', r"\bLEFT JOIN\b", r"\bINNER JOIN\b", r"\bjoins?\b"),
  C('GROUP BY and aggregates', r"\bGROUP BY\b", r"\baggregate"),
  C('Normalization: 1NF to 3NF', r"\bnormalization\b", r"\b3NF\b", r"\bthird normal form\b"),
  C('Indexes', r"\bindex(?:es)?\b", r"\bclustered index"),
  C('Transactions and ACID', r"\bACID\b", r"\btransactions?\b"),
  C('Isolation levels', r"\bisolation level", r"\bREAD COMMITTED\b", r"\bserializable\b"),
  C('NoSQL families', r"\bNoSQL\b", r"\bdocument database", r"\bkey-value\b"),
  C('Replication and sharding', r"\breplication\b", r"\bsharding\b"),
  C('Backup and point-in-time recovery', r"\bpoint-in-time\b", r"\btransaction log\b"),
  C('OLTP vs OLAP and the star schema', r"\bOLAP\b", r"\bstar schema\b"),
  C('ETL and ELT', r"\bETL\b", r"\bELT\b"),
  C('Data types and NULL', r"\bNULL\b", r"\bVARCHAR\b"),
 ],
 "web": [
  C('HTTP methods and status codes', r"\bstatus codes?\b", r"\bGET\b.*\bPOST\b", r"\b404\b"),
  C('HTTP headers', r"\bheaders?\b", r"\bContent-Type\b"),
  C('URLs and percent-encoding', r"\bpercent-encod", r"\bquery string", r"\bpercent[- ]encoding\b"),
  C('Cookies and sessions', r"\bcookies?\b", r"\bsession\b"),
  C('HTML, CSS and the DOM', r"\bDOM\b", r"\bCSS\b"),
  C('JavaScript in the browser', r"\bJavaScript\b", r"\bevent loop\b"),
  C('Same-origin policy and CORS', r"\bsame-origin\b", r"\bCORS\b"),
  C('REST APIs and JSON', r"\bREST\b", r"\bJSON\b"),
  C('HTTP caching and CDNs', r"\bCache-Control\b", r"\bCDN\b"),
  C('HTTPS and HSTS', r"\bHSTS\b", r"\bHTTPS\b"),
  C('Web servers and reverse proxies', r"\breverse proxy\b", r"\bnginx\b"),
  C('Sessions vs tokens; JWT', r"\bJWT\b", r"\bbearer token"),
  C('OWASP Top 10', r"\bOWASP Top 10\b"),
  C('Web accessibility', r"\bWCAG\b", r"\baccessib"),
  C('Web performance', r"\bCore Web Vitals\b", r"\bLCP\b"),
  C('HTTP/2 and HTTP/3', r"\bHTTP/2\b", r"\bHTTP/3\b", r"\bQUIC\b"),
 ],
 "cloud": [
  C('IaaS, PaaS and SaaS', r"\bIaaS\b", r"\bPaaS\b", r"\bSaaS\b"),
  C('The shared responsibility model', r"\bshared responsibility\b"),
  C('Regions and availability zones', r"\bavailability zones?\b", r"\bregion"),
  C('Hypervisors: type 1 and type 2', r"\bhypervisor", r"\btype[- ]1\b", r"\btype[- ]2\b"),
  C('Containers vs virtual machines', r"\bcontainers?\b", r"\bDocker\b"),
  C('Elasticity and autoscaling', r"\bautoscal", r"\belasticity\b"),
  C('Object, block and file storage', r"\bobject storage\b", r"\bblock storage\b", r"\bBlock, File & Object\b"),
  C('Virtual networks, subnets and security groups', r"\bVPC\b", r"\bVNet\b", r"\bsecurity groups?\b"),
  C('Serverless', r"\bserverless\b", r"\bFunctions\b"),
  C('CapEx vs OpEx and pricing models', r"\bCapEx\b", r"\bOpEx\b", r"\breserved instance"),
  C('Infrastructure as code', r"\binfrastructure as code\b", r"\bTerraform\b", r"\bBicep\b"),
  C('High availability vs disaster recovery; RPO and RTO', r"\bRPO\b", r"\bRTO\b"),
 ],
 "prog": [
  C('Variables, types and operators', r"\bvariables?\b", r"\bdata types?\b"),
  C('Control flow: if, loops', r"\bfor loop\b", r"\bwhile loop\b", r"\bif statement", r"\bControl Flow\b"),
  C('Functions, parameters and scope', r"\bscope\b", r"\bparameters?\b"),
  C('Lists, dictionaries and sets', r"\bdictionar", r"\blists?\b"),
  C('Object-oriented programming', r"\binheritance\b", r"\bpolymorphism\b", r"\bencapsulation\b"),
  C('Errors and exceptions', r"\bexceptions?\b", r"\btry\b"),
  C('File input and output',
    r"\bfile I/O\b", r"\bopen\(\b", r"\bWorking with Files\b", r"\bReading & Writing Files\b"),
  C('Modules and packages', r"\bimport\b", r"\bpip\b"),
  C('Unit testing', r"\bunit tests?\b", r"\bpytest\b"),
  C('Version control with Git', r"\bgit\b", r"\bcommit\b", r"\bbranch"),
  C('Debugging', r"\bdebugg", r"\bbreakpoint"),
  C('Calling HTTP APIs from code', r"\brequests\b", r"\bcurl\b"),
 ],
}


# ── The second layer: what a reader meets next, most basic first ─────────────────────

LAYER2 = {
 "net": [
  C('TCP sequence numbers, acknowledgments and retransmission',
    r"\bsequence numbers?\b", r"\bretransmi", home='TCP vs UDP — Transport Layer'),
  C('Sockets and the five-tuple',
    r"\bfive-tuple\b", r"\b5-tuple\b", r"\bsocket pair\b", home='Sockets — Networking from First Principles'),
  C('DNS hierarchy: root, TLD and authoritative servers',
    r"\broot (?:name )?servers?\b", r"\bTLDs?\b", home="DNS — The Internet's Phone Book"),
  C('Reverse DNS and PTR records',
    r"\bPTR records?\b", r"\breverse DNS\b", r"\breverse lookup", home='DNS Record Types'),
  C('DNSSEC', r"\bDNSSEC\b"),
  C('Autonomous systems and BGP path selection',
    r"\bautonomous systems?\b", r"\bAS path\b", r"\bASNs?\b", home='BGP — How the Internet Routes'),
  C('VLSM and address planning',
    r"\bVLSM\b", r"\bvariable[- ]length subnet", hole='a card in Subnetting — The Math That Scares Beginners'),
  C('IPv6 transition: dual stack, NAT64 and tunnels',
    r"\bdual[- ]stack\b", r"\bNAT64\b", r"\bDNS64\b", home="IPv6 — The Internet's Upgrade"),
  C('Multicast group management: IGMP and PIM',
    r"\bIGMP\b", r"\bPIM-SM\b", r"\bmulticast routing\b",
    hole='the topic on unicast, broadcast, multicast and anycast'),
  C('Link aggregation and LACP',
    r"\bLACP\b", r"\blink aggregation\b", r"\bport[- ]channel\b", hole='a card in Switch Port Configuration'),
  C('First-hop redundancy: VRRP and HSRP', r"\bVRRP\b", r"\bHSRP\b", r"\bfirst[- ]hop redundancy\b"),
  C('Power over Ethernet', r"\bPower over Ethernet\b", r"\bPoE\b"),
  C('Radio basics: dBm, SNR and interference',
    r"\bdBm\b", r"\bsignal[- ]to[- ]noise\b", r"\bSNR\b", home='RF Fundamentals & Site Surveys'),
  C('Packet capture: tcpdump, Wireshark and pcap', r"\btcpdump\b", r"\bWireshark\b", r"\bpcap\b"),
  C('Tunneling and encapsulation: GRE and VXLAN',
    r"\bGRE\b", r"\bVXLAN\b", home='MTU, Fragmentation & the Half-Loading Website'),
  C('MPLS and SD-WAN', r"\bMPLS\b", r"\bSD-WAN\b"),
  C('Equal-cost multipath',
    r"\bECMP\b", r"\bequal[- ]cost multi[- ]?path\b",
    hole='a card in Routing Protocols — How Routers Find the Best Path'),
  C('Bandwidth-delay product and TCP buffers',
    r"\bbandwidth[- ]delay product\b", r"\bBDP\b", home='TCP Congestion Control — Why a Fast Link Can Still Be Slow'),
  C('Head-of-line blocking', r"\bhead[- ]of[- ]line\b"),
  C('NAT traversal: STUN, TURN and ICE',
    r"\bSTUN\b", r"\bTURN server", r"\bNAT traversal\b", home='NAT & Port Forwarding'),
 ],
 "sec": [
  C('Message authentication codes and HMAC', r"\bHMAC\b", r"\bmessage authentication codes?\b"),
  C('Authenticated encryption and AEAD',
    r"\bAEAD\b", r"\bauthenticated encryption\b", home='Cryptography Algorithm Reference'),
  C('Forward secrecy', r"\bforward secrecy\b", r"\bPFS\b", home='Encryption Fundamentals — Symmetric vs Asymmetric'),
  C('Certificate revocation: CRL and OCSP', r"\bOCSP\b", r"\bCRLs?\b", r"\bcertificate revocation\b"),
  C('Certificate Transparency',
    r"\bCertificate Transparency\b", r"\bCT logs?\b", home='TLS — Handshake, Cipher Suites & Certificate Chain'),
  C('Side channels and timing attacks', r"\bside[- ]channels?\b", r"\btiming attacks?\b"),
  C('Passkeys, FIDO2 and WebAuthn', r"\bpasskeys?\b", r"\bFIDO2\b", r"\bWebAuthn\b"),
  C('Session hijacking and fixation',
    r"\bsession hijack", r"\bsession fixation\b", home='Password & Authentication Attack Types'),
  C('Server-side request forgery', r"\bSSRF\b", r"\bserver[- ]side request forgery\b"),
  C('Path traversal', r"\bpath traversal\b", r"\bdirectory traversal\b", home='Broken Access Control'),
  C('Command injection',
    r"\bcommand injection\b", r"\bOS command injection\b",
    home='Web Application Pentesting — Hacking the Web Safely'),
  C('Insecure deserialization', r"\bdeserializ"),
  C('Privilege escalation', r"\bprivilege escalation\b"),
  C('Lateral movement', r"\blateral movement\b"),
  C('Threat modeling and STRIDE', r"\bSTRIDE\b", r"\bthreat model"),
  C('Vulnerability scanning vs penetration testing', r"\bvulnerability scann", r"\bpenetration test"),
  C('SAST, DAST and the secure development lifecycle', r"\bSAST\b", r"\bDAST\b", r"\bsecure development lifecycle\b"),
  C('Secrets management', r"\bsecrets? management\b", r"\bsecrets? manager\b"),
  C('Email authentication: SPF, DKIM and DMARC', r"\bSPF\b", r"\bDKIM\b", r"\bDMARC\b"),
  C('Key management and HSMs', r"\bHSMs?\b", r"\bkey management\b", r"\bhardware security modules?\b"),
  C('Forensics: chain of custody and order of volatility', r"\bchain of custody\b", r"\border of volatility\b"),
  C('Software supply chain and SBOMs', r"\bSBOMs?\b", r"\bsoftware bill of materials\b", r"\bsupply[- ]chain attack"),
 ],
 "cs": [
  C('Bitwise operations and bit masks', r"\bbitwise\b", r"\bbit ?masks?\b"),
  C('Tries and prefix trees', r"\btrie\b", r"\bprefix trees?\b"),
  C('Balanced trees: AVL, red-black and B-trees', r"\bB-trees?\b", r"\bred-black\b", r"\bAVL\b"),
  C('Union-find', r"\bunion-find\b", r"\bdisjoint[- ]set\b"),
  C('Topological sort',
    r"\btopological (?:sort|order)",
    hole='a card in Graphs — Representation, Traversal & the Four Algorithms Worth Knowing'),
  C('Minimum spanning trees', r"\bminimum spanning tree", r"\bKruskal", r"\bPrim's\b"),
  C('Greedy algorithms', r"\bgreedy algorithms?\b", r"\bgreedy choice\b", r"\bGreedy,"),
  C('Hash collisions and load factor', r"\bload factor\b", r"\bhash collisions?\b", r"\bopen addressing\b"),
  C('Consistent hashing', r"\bconsistent hashing\b"),
  C('Semaphores, mutexes and condition variables',
    r"\bsemaphores?\b", r"\bmutex(?:es)?\b", r"\bcondition variables?\b"),
  C('Event loops and async I/O', r"\bevent loop\b", r"\basync(?:hronous)? I/O\b"),
  C('Context-free grammars and parsing', r"\bcontext-free\b", r"\bgrammars?\b", r"\bparse trees?\b"),
  C('Error detection: parity, checksums and CRC', r"\bCRC\b", r"\bchecksums?\b", r"\bparity bit"),
  C('Compression: Huffman and LZ', r"\bHuffman\b", r"\bLZ77\b", r"\bLZ4\b", r"\bDEFLATE\b", r"\bCompression —"),
  C('Consensus: Paxos and Raft', r"\bRaft\b", r"\bPaxos\b", r"\bconsensus algorithm"),
  C('Logical clocks: Lamport and vector clocks', r"\bLamport\b", r"\bvector clocks?\b", r"\blogical clocks?\b"),
  C('Idempotency', r"\bidempoten"),
  C("Queueing and Little's law", r"\bLittle's law\b", r"\bqueueing theory\b", r"\bqueuing theory\b"),
  C('Pure functions and immutability', r"\bpure functions?\b", r"\bimmutab"),
  C('Memory allocation and fragmentation',
    r"\bmalloc\b", r"\bheap fragmentation\b", r"\bmemory allocator",
    home='Memory Layout & Cache Locality — Why Arrays Beat Linked Lists'),
  C('Randomized algorithms and Monte Carlo', r"\brandomized algorithm", r"\bMonte Carlo\b", r"\bLas Vegas algorithm"),
  C('A* and Bellman-Ford',
    r"\bA\*", r"\bBellman-Ford\b", home='Graphs — Representation, Traversal & the Four Algorithms Worth Knowing'),
 ],
 "hw": [
  C('Transistors and logic families', r"\btransistors?\b", r"\bCMOS\b"),
  C('The memory hierarchy', r"\bmemory hierarchy\b"),
  C('SSD internals: NAND, wear leveling and TRIM',
    r"\bNAND flash\b", r"\bwear[- ]leveling\b", r"\bTRIM\b", hole='a topic in hw'),
  C('Thermal design and throttling', r"\bthermal throttl", r"\bTDP\b", r"\bthrottling\b"),
  C('Direct memory access',
    r"\bDMA\b", r"\bdirect memory access\b", hole='the topic on kernel mode, system calls and interrupts'),
  C('Buses and interconnects', r"\bsystem bus\b", r"\bfront-side bus\b", r"\bPCIe [Ll]anes\b"),
  C('Microcode and firmware updates', r"\bmicrocode\b", hole='a card in CPU & Cooling'),
  C('Network interface cards and offloads',
    r"\boffloads?\b", r"\bSR-IOV\b", r"\bRSS\b",
    hole='a card in Ethernet Frames & MAC Addresses — Reading the First 14 Bytes'),
  C('Displays: resolution, refresh rate and panels',
    r"\brefresh rate\b", r"\bIPS panel", r"\bOLED\b", r"\bDisplays —"),
  C('UPS and power protection',
    r"\bUPS\b", r"\buninterruptible power\b", r"\bsurge protect", home='The Rack, the Power & the Cooling'),
  C('Rack units and server form factors',
    r"\brack units?\b", r"\b[124]U\b", r"\bblade servers?\b", home='The Rack, the Power & the Cooling'),
  C('Cooling and airflow', r"\bcooling\b", r"\bheat ?sinks?\b"),
  C('ESD and safe handling', r"\bESD\b", r"\belectrostatic discharge\b", home='Static, Handling & the Bench'),
  C('POST and beep codes', r"\bPOST\b", r"\bbeep codes?\b", r"\bpower-on self[- ]test\b"),
  C('Batteries and charging', r"\blithium[- ]ion\b", r"\bbattery health\b", r"\bcharge cycles?\b", r"\bBatteries\b"),
  C('Systems on a chip and ARM', r"\bsystem on a chip\b", r"\bSoCs?\b"),
  C('Storage interfaces: SAS and U.2',
    r"\bSerial Attached SCSI\b", r"\bSAS (?:drives?|disks?|HBAs?)\b", r"\bU\.2\b",
    hole='a card in Storage Interfaces'),
  C('Clock speed, turbo and overclocking',
    r"\bturbo boost\b", r"\boverclock", r"\bboost clock", home='CPU & Cooling'),
 ],
 "os": [
  C('File descriptors', r"\bfile descriptors?\b", home='Input & Output — Talking to the User'),
  C('Context switches and process states', r"\bcontext switch", r"\bzombie process", r"\bprocess states?\b"),
  C('Page tables and the TLB', r"\bTLB\b", r"\bpage tables?\b", r"\btranslation lookaside\b"),
  C('Interprocess communication',
    r"\binter-?process communication\b", r"\bIPC\b", r"\bshared memory\b",
    home='Processes, Threads & Scheduling — What a Context Switch Costs'),
  C('setuid, setgid and the sticky bit', r"\bsetuid\b", r"\bsetgid\b", r"\bsticky bit\b"),
  C('POSIX ACLs',
    r"\bsetfacl\b", r"\bgetfacl\b", r"\bPOSIX ACLs?\b", home='Linux Permissions — Who Can Do What, In Depth'),
  C('SELinux and AppArmor', r"\bSELinux\b", r"\bAppArmor\b"),
  C('Namespaces and cgroups', r"\bcgroups?\b", r"\bLinux namespaces?\b"),
  C('Kernel modules and drivers', r"\bkernel modules?\b", r"\bmodprobe\b", r"\blsmod\b"),
  C('Mounting and fstab', r"\bfstab\b", r"\bmount points?\b", home='Storage Management — Disks, Partitions, LVM'),
  C('Logical volumes: LVM', r"\bLVM\b", r"\blogical volumes?\b"),
  C('Process priority: nice and renice',
    r"\brenice\b", r"\bnice value\b", r"\bniceness\b",
    hole='a card in Processes & Signals — Running Programs in Linux'),
  C('Resource limits: ulimit',
    r"\bulimit\b", r"\bRLIMIT", hole='a card in Processes & Signals — Running Programs in Linux'),
  C('The OOM killer',
    r"\bOOM killer\b", r"\boom-kill", r"\bOOM\b", home='Performance Debugging — When You Need to Go Deeper'),
  C('Windows boot: BCD and WinRE',
    r"\bBCD\b", r"\bWinRE\b", r"\bbcdedit\b", home='Windows Will Not Start — The Repair Ladder'),
  C('Windows Task Scheduler',
    r"\bschtasks\b", r"\bWindows Task Scheduler\b", r"\bTask Scheduler Library\b",
    hole='the topic on Windows services'),
  C('Time zones, UTC and the system clock', r"\btime ?zones?\b", r"\bhwclock\b", r"\btimedatectl\b"),
  C('Locales and character sets',
    r"\blocales?\b", r"\bLANG=", r"\bLC_ALL\b", r"\b[Ii]nternationali[sz]ation\b", r"\bi18n\b"),
  C('macOS: launchd and APFS', r"\blaunchd\b", r"\bAPFS\b"),
 ],
 "data": [
  C('Primary and foreign keys',
    r"\bforeign keys?\b", r"\bprimary keys?\b", home='The Relational Model — Keys & Integrity'),
  C('Constraints: NOT NULL, UNIQUE and CHECK',
    r"\bUNIQUE constraint", r"\bCHECK constraint", r"\bNOT NULL\b", home='The Relational Model — Keys & Integrity'),
  C('Views and stored procedures', r"\bstored procedures?\b", r"\bmaterialized views?\b", r"\bCREATE VIEW\b"),
  C('Query plans and EXPLAIN', r"\bquery plans?\b", r"\bexecution plans?\b", r"\bEXPLAIN\b"),
  C('Window functions', r"\bwindow functions?\b", r"\bOVER \(", r"\bPARTITION BY\b"),
  C('Common table expressions', r"\bcommon table expressions?\b", r"\bCTEs?\b", r"\bWITH RECURSIVE\b"),
  C('Subqueries', r"\bsubquer(?:y|ies)\b", r"\bcorrelated subquer"),
  C('Database locks and deadlocks', r"\brow[- ]level lock", r"\bdeadlocks?\b", r"\block escalation\b"),
  C('MVCC', r"\bMVCC\b", r"\bmulti-?version concurrency\b"),
  C('Write-ahead logging', r"\bwrite-ahead log", r"\bWAL\b", r"\btransaction log\b"),
  C('Columnar storage and Parquet', r"\bParquet\b", r"\bcolumnar\b", r"\bcolumn[- ]store\b"),
  C('Data lakes and lakehouses', r"\bdata lakes?\b", r"\blakehouses?\b"),
  C('Slowly changing dimensions',
    r"\bslowly changing dimensions?\b", r"\bSCD\b", home='Dimensional Modeling — Star & Snowflake Schemas'),
  C('Partitioning', r"\btable partitioning\b", r"\bpartition pruning\b", home='SQL Server Maintenance'),
  C('Entity-relationship modeling',
    r"\bentity[- ]relationship\b", r"\bER diagrams?\b", r"\bERDs?\b", home='Designing a Schema From Requirements'),
  C('Data quality', r"\bdata quality\b"),
  C('Data lineage', r"\bdata lineage\b", r"\blineage\b"),
  C('File formats: CSV, JSON and XML', r"\bCSV\b", r"\bXML\b"),
  C('Time series data', r"\btime[- ]series\b"),
 ],
 "web": [
  C('The critical rendering path', r"\bcritical rendering path\b", r"\breflow\b", r"\blayout shift"),
  C('Browser storage: localStorage and IndexedDB', r"\blocalStorage\b", r"\bIndexedDB\b", r"\bsessionStorage\b"),
  C('Service workers and progressive web apps', r"\bservice workers?\b", r"\bprogressive web apps?\b", r"\bPWAs?\b"),
  C('WebSockets and server-sent events', r"\bWebSockets?\b", r"\bserver-sent events\b"),
  C('Content Security Policy', r"\bContent Security Policy\b", r"\bContent-Security-Policy\b", r"\bCSP\b"),
  C('Cookie attributes: SameSite, HttpOnly and Secure',
    r"\bSameSite\b", r"\bHttpOnly\b", home='Sessions, Cookies & JWT'),
  C('GraphQL', r"\bGraphQL\b"),
  C('gRPC and protocol buffers', r"\bgRPC\b", r"\bprotocol buffers\b", r"\bprotobuf\b"),
  C('API pagination and rate limiting', r"\bpagination\b", r"\brate[- ]limit"),
  C('Webhooks', r"\bwebhooks?\b"),
  C('SEO basics', r"\bSEO\b", r"\bsearch engine optimi[sz]ation\b"),
  C('Responsive design and media queries', r"\bresponsive design\b", r"\bmedia quer(?:y|ies)\b"),
  C('Single-page apps and client-side routing',
    r"\bsingle-page app", r"\bSPAs?\b", r"\bclient-side routing\b",
    home='Meta-Frameworks — Next.js & Rendering Modes'),
  C('Server-side rendering and static sites', r"\bserver-side rendering\b", r"\bSSR\b", r"\bstatic site generat"),
  C('MIME types and content negotiation',
    r"\bMIME types?\b", r"\bcontent negotiation\b", r"\bContent-Type\b",
    hole='a card in HTTP — The Protocol That Runs the Web'),
  C('Output encoding and escaping',
    r"\boutput encoding\b", r"\bHTML[- ]escap", r"\bcontext(?:ual)?[- ]aware escaping\b",
    home='OWASP Top 10 — The Most Critical Web Security Risks'),
  C('Subresource integrity',
    r"\bsubresource integrity\b", r"\bSRI\b", hole='a card in Web Security Headers — Free Defense in a Few Lines'),
  C('Browser developer tools', r"\bDevTools\b", r"\bdeveloper tools\b"),
  C('Image formats: WebP and AVIF', r"\bWebP\b", r"\bAVIF\b", hole='a card in Web Performance — Core Web Vitals'),
 ],
 "cloud": [
  C('Cloud IAM: roles and policies',
    r"\bIAM roles?\b", r"\bIAM polic(?:y|ies)\b", r"\brole assignments?\b", r"\bIAM\b"),
  C('Managed identities and service accounts', r"\bmanaged identit(?:y|ies)\b", r"\bservice accounts?\b"),
  C('VPC peering and transit hubs',
    r"\bVPC peering\b", r"\bVNet peering\b", r"\btransit gateway\b",
    home='Hybrid Connectivity — VPN, Interconnect & Peering'),
  C('Private endpoints', r"\bprivate endpoints?\b", r"\bPrivateLink\b", r"\bPrivate Link\b"),
  C('Health checks and probes', r"\bhealth checks?\b", r"\bhealth probes?\b", r"\breadiness probe"),
  C('Kubernetes: pods, deployments and services', r"\bpods?\b", r"\bkubectl\b"),
  C('Container images and registries',
    r"\bcontainer registr(?:y|ies)\b", r"\bcontainer images?\b", r"\bDockerfile\b"),
  C('Storage tiers and lifecycle policies',
    r"\bstorage tiers?\b", r"\baccess tiers?\b", r"\bstorage class(?:es)?\b", r"\barchive tier\b",
    home='Object Storage — S3 & the Cloud Storage Model'),
  C('Managed databases', r"\bmanaged databases?\b", r"\bRDS\b", r"\bAzure SQL Database\b", r"\bCloud SQL\b"),
  C('Observability: metrics, logs and traces', r"\bobservability\b", r"\bdistributed tracing\b"),
  C('Reserved capacity and savings plans', r"\breserved instances?\b", r"\bsavings plans?\b", r"\bcommitted use\b"),
  C('Tagging for cost allocation',
    r"\bcost allocation tags?\b", r"\btagging strateg", r"\bTagging & Cost Allocation\b"),
  C('Failover and multi-region design', r"\bfailover\b", r"\bmulti-region\b"),
  C('Cloud key management: KMS and Key Vault', r"\bKMS\b", r"\bKey Vault\b"),
  C('Landing zones and account structure', r"\blanding zones?\b"),
  C('Cloud security posture management', r"\bCSPM\b", r"\bsecurity posture management\b"),
  C('Well-Architected frameworks', r"\bWell-Architected\b"),
  C('Cold starts in serverless', r"\bcold starts?\b", home='GCP Serverless & Containers'),
  C('Quotas and service limits', r"\bquotas?\b", r"\bservice limits?\b"),
  C('Edge computing', r"\bedge computing\b", r"\bedge locations?\b"),
 ],
 "prog": [
  C('Strings and immutability in code',
    r"\bstring immutab", r"\bimmutable strings?\b", home='Python — The Everything Language'),
  C('Iterators and generators', r"\bgenerators?\b", r"\biterators?\b", r"\byield\b"),
  C('Closures and higher-order functions', r"\bclosures?\b", r"\bhigher-order functions?\b"),
  C('Pointers and references', r"\bpointers?\b", r"\bpass by reference\b", r"\bnull pointer"),
  C('async and await', r"\basync\b", r"\bawait\b"),
  C('Serialization: JSON and YAML', r"\bYAML\b", r"\bserializ"),
  C('Dates, times and time zones in code', r"\bdatetime\b", r"\bISO 8601\b", r"\bepoch\b", r"\bDates & Times\b"),
  C('Command-line arguments', r"\bargparse\b", r"\bcommand-line arguments?\b", r"\bargv\b"),
  C('Logging in code', r"\blog levels?\b", r"\bstructured logging\b"),
  C('Linters and formatters', r"\blinters?\b", r"\bformatters?\b"),
  C('Refactoring', r"\brefactor"),
  C('SOLID principles', r"\bSOLID\b", r"\bsingle responsibility\b"),
  C('Dependencies and lockfiles', r"\block ?files?\b", r"\bsemantic versioning\b", r"\bsemver\b"),
  C('Continuous integration', r"\bcontinuous integration\b", r"\bCI/CD\b", r"\bCI pipeline"),
  C('Mocks and integration tests', r"\bmocks?\b", r"\bintegration tests?\b", r"\btest doubles?\b"),
  C('Virtual environments', r"\bvirtual environments?\b", r"\bvenv\b", r"\bvirtualenv\b"),
  C('Profiling',
    r"\bcProfile\b", r"\bflame graphs?\b", r"\bsampling profilers?\b", r"\bprofiling (?:code|python|a program)\b",
    hole='a topic in script.03-python'),
  C('Retries with backoff', r"\bexponential backoff\b", r"\bretr(?:y|ies) with backoff\b", r"\bRetry\b"),
  C('Code review', r"\bcode reviews?\b", r"\bpull requests?\b"),
  C('Docstrings and comments', r"\bdocstrings?\b", r"\bcode comments?\b", home='Clean Code & Naming'),
 ],
}


LAYERS = {1: LAYER1, 2: LAYER2}


def self_test():
    fake = [("net", "Subnetting & CIDR", ["Subnetting & CIDR", "Subnet Math"]),
            ("sec", "Post-Quantum Cryptography", ["Post-Quantum Cryptography", "ML-DSA, the Digital Signature Algorithm"]),
            ("productivity", "Focus Blocks", ["Focus Blocks", "An Interrupt-Driven Job"])]
    cases = [
        (C("CIDR", r"\bCIDR\b"), "taught", False),
        (C("cidr lower", r"\bcidr\b"), "taught", False),                      # no run of capitals: case ignored
        (C("Cidr upper", r"\bCIDR [Mm]ath\b"), "none", True),                 # capitals: case kept
        (C("Signatures", r"\bdigital signatures?\b", exclude=[r"Signature Algorithm"], hole="a topic"), "hole", False),
        (C("Signatures, no exclude", r"\bdigital signatures?\b", hole="a topic"), "hole", True),
        (C("Interrupts", r"\binterrupts?\b"), "taught", False),               # the trap the map exists to catch
        (C("Interrupts, read", r"\bhardware interrupts?\b", hole="a topic"), "hole", False),
        (C("Homed", r"\bnothing\b", home="Subnetting"), "home", False),
        (C("Home gone", r"\bnothing\b", home="Routing"), "home", True),
        (C("Untaught", r"\bnothing\b"), "none", True),
        (C("Card, topic there", r"\bnothing\b", hole="a card in Focus Blocks"), "hole", False),
        (C("Card, topic gone", r"\bnothing\b", hole="a card in Routing"), "hole", True),
    ]
    bad = 0
    for c, want, problem in cases:
        status, _, p = judge(c, fake)
        if status != want or bool(p) != problem:
            bad += 1
            print(f"FAIL {c.name}: got {status}, problem={bool(p)}; want {want}, problem={problem}")
    assert clean('TCP <span class="acro-exp">(Transmission Control Protocol)</span> vs UDP') == "TCP vs UDP"
    assert clean('MTU <span class="acro-exp">(x)</span> , Fragmentation') == "MTU, Fragmentation"
    page = ('<div class="topic"><div class="topic-header"><span class="topic-badge">B</span>'
            '<span class="topic-name">TCP <span class="acro-exp">(Transmission Control Protocol)</span> vs UDP</span></div>'
            '<div class="concept-title">One</div><h4 class="concept-title">Two</h4></div>')
    import tempfile
    with tempfile.TemporaryDirectory() as tmp:
        f = Path(tmp) / "net.html"
        f.write_text(page, encoding="utf-8")
        got = load([str(f)])
    if got != [("net", "TCP vs UDP", ["TCP vs UDP", "One", "Two"])]:
        bad += 1
        print(f"FAIL load: badge first, nested expansion, div and h4 titles: got {got}")
    names = [c.name for layer in LAYERS.values() for cs in layer.values() for c in cs]
    dup = {n for n in names if names.count(n) > 1}
    if dup:
        bad += 1
        print(f"FAIL concepts listed twice: {sorted(dup)}")
    print(f"knowledge_map self-test: {len(cases) + 4} checks, {bad} failure(s).")
    return 1 if bad else 0


def main(argv):
    if "--self-test" in argv:
        return self_test()
    layers = [1, 2]
    if "--layer" in argv:
        layers = [int(argv[argv.index("--layer") + 1])]
    thin = int(argv[argv.index("--thin") + 1]) if "--thin" in argv else None
    skip = {argv[i + 1] for i, a in enumerate(argv) if a in ("--layer", "--thin")}
    fields = [a for a in argv if not a.startswith("--") and a not in skip]
    topics = load(sorted(glob.glob(str(ROOT / "data" / "*.html"))))
    check, holes_only = "--check" in argv, "--holes" in argv
    problems, counts = [], {"taught": 0, "home": 0, "hole": 0, "none": 0}
    mark = {"taught": "  ", "home": "h ", "hole": "??", "none": "!!"}
    for n in layers:
        for field, concepts in LAYERS[n].items():
            if fields and field not in fields:
                continue
            shown = False
            for c in concepts:
                status, titled, problem = judge(c, topics)
                counts[status] += 1
                if problem:
                    problems.append(f"layer {n} {field}: {c.name}: {problem}")
                if check:
                    continue
                if thin is not None:
                    if status == "taught" and len(titled) <= thin:
                        print(f"layer {n} {field} | {c.name} ({len(titled)})")
                        for t in titled:
                            print(f"      {t[:150]}")
                    continue
                if holes_only and status != "hole":
                    continue
                if not shown:
                    print(f"\n== layer {n}: {field}")
                    shown = True
                where = {"taught": f"{len(titled)} title(s)", "home": f"taught in {c.home}",
                         "hole": f"hole: {c.hole}", "none": "not read yet"}[status]
                print(f"{mark[status]} {c.name:<60} {where}")
    total = sum(counts.values())
    if check:
        for p in problems:
            print(p)
        print(f"knowledge map: {total} concepts · {counts['taught']} named by titles · {counts['home']} taught under "
              f"other titles · {counts['hole']} holes · {len(problems)} problem(s).")
        return 1 if problems else 0
    if thin is None:
        print(f"\n{total} concepts · {counts['taught']} named by titles · {counts['home']} taught under other titles · "
              f"{counts['hole']} holes" + (f" · {counts['none']} not read yet" if counts["none"] else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
