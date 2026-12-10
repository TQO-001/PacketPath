# Cisco CCNA 200-301 v2.0 — objective coverage map

**Official source:** Cisco's "Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0" exam topics PDF. This map has been checked line-by-line against that PDF; every 1.1–5.6 sub-objective is covered somewhere in the course.

Cisco's published weights are:

| Official domain | Weight | Course lessons |
|---|---:|---|
| 1.0 Network Infrastructure and Connectivity | 25% | 02–13 |
| 2.0 Switching and Network Access | 25% | 06, 14–21 |
| 3.0 IP Routing | 20% | 22–26 |
| 4.0 Network Services and Security | 20% | 27–34 |
| 5.0 AI, and Network Operations and Management | 10% | 35–39 |

## Objective-by-objective mapping

| Cisco objective | Covered in | What to demonstrate |
|---|---|---|
| 1.1 Diagnose copper/fibre interface and cable issues | 07 | Read interface counters; identify speed, duplex, cable/optic and signal problems. |
| 1.2 Hypervisors, VMs and containers | 08 | Explain virtual adapters, virtual switches and container networking. |
| 1.3 IPv4 configuration, assignment and subnetting | 02, 03, 09 | Calculate a subnet and diagnose host addressing/reachability. |
| 1.4 IPv6 configuration, assignment and prefix sizing; unicast and modified EUI-64 | 04, 10 | Read IPv6 addresses/prefixes and troubleshoot assignment. |
| 1.5 Wireless principles: bands/channels, RF, security, interference | 11 | Explain band/channel trade-offs, RF characteristics and common interference. |
| 1.6 Wired/wireless client connectivity on Windows, macOS and Linux | 09, 13 | Use host tools and packet captures in a layered workflow. |
| 1.7 DHCPv4 client, server and relay on IOS devices | 12 | Explain DORA; configure/verify a lab pool and relay. |
| 2.1 Switch-to-switch and switch-to-router connectivity; L2/L3 interfaces, 802.1Q, LACP, SVI | 06, 15–17 | Configure/interpret access, trunk, routed port, SVI and port-channel interfaces. |
| 2.2 Edge-host port attributes: VLAN, PoE, port channel, LACP; desktop, printer, IoT, AP, VoIP, virtual host and appliance | 14, 17 | Match edge-port configuration to endpoint role and verify. |
| 2.3 Validate documentation using CDP and LLDP | 18 | Compare discovered local/remote port details with a network diagram. |
| 2.4 Troubleshoot L2/L3 and device operations using show/logs/ping/extended ping/traceroute/packet captures | 13, 21 | Explain symptom, scope, evidence, hypothesis and verification. |
| 2.5 Rapid PVST+: root/port roles, states, PortFast, root/loop/BPDU guard | 19, 20 | Interpret spanning-tree output and apply protection in a lab. |
| 3.1 Interpret routing table: protocol, prefix/mask, AD, metric, default | 22 | Select the next hop using longest prefix match and route selection. |
| 3.2 IPv4/IPv6 static routes: default, network, host, floating | 23 | Configure and troubleshoot route types and backup preference. |
| 3.3 Single-area OSPFv2/OSPFv3: neighbours, point-to-point, broadcast DR/BDR, router ID | 24, 25 | Configure and interpret neighbour and route state. |
| 3.4 Interpret HSRP and VRRP operational status | 26 | Identify group, virtual IP and active/standby or master/backup status. |
| 4.1 Local usernames and AAA client using TACACS+/RADIUS | 27 | Configure local SSH access and explain central AAA. |
| 4.2 Secure device file transfer using SFTP/SCP | 28 | Explain and verify a controlled secure transfer. |
| 4.3 NAT/PAT on IOS XE | 29 | Inspect inside/outside roles, translations and PAT operation. |
| 4.4 Diagnose DNS A, AAAA, CNAME, MX, NS and PTR records | 30 | Query and interpret the required record type. |
| 4.5 IPsec remote-access and site-to-site VPNs; protocols and modes | 34 | Compare use cases and tunnel/transport mode. |
| 4.6 IPv4 ACLs: standard, extended, numbered, named | 31 | Apply first-match logic, wildcard masks and direction. |
| 4.7 Layer 2 security: DHCP snooping, DAI, storm control, RA Guard, port security | 32, 33 | Explain feature purpose, trust boundary and typical fault evidence. |
| 5.1 Agentic AI in network operations | 39 | Explain safe, bounded tool use and human validation. |
| 5.2 Select a generative AI prompt using data classification, format, persona and instructions | 39 | Write a safe, specific and verifiable operations prompt. |
| 5.3 Device/cloud/controller/automation management and IaC | 35 | Compare management approaches and desired-state workflows. |
| 5.4 SNMP in network operations | 36 | Explain manager, agent, MIB, OID, polling and traps. |
| 5.5 Use Ansible to execute commands | 38 | Run a read-only command playbook against lab devices. |
| 5.6 Interpret syslog content, severity and facilities | 37 | Read and correlate log messages. |

## Companion material (not a separate exam domain)

- Lesson 01 establishes foundations used throughout the course.
- Lesson 42 provides a Python networking companion: standard-library IP tools, text parsing and safe automation concepts.
- Lesson 40 is an integrated practical capstone; Lesson 41 is the exam-readiness review.

## Practice material

- [Lab workbook](../workbooks/INDEX.md) — one hands-on Packet Tracer lab per lesson, with a topology, addressing table, verification steps and a troubleshooting challenge.
- [Practice question bank](../practice-exams/INDEX.md) — 238 questions organised by domain, plus two non-overlapping 60-question timed mock exams (`MOCK-EXAM-A.md`, `MOCK-EXAM-B.md`) with separate answer keys.


## Jeremy’s IT Lab pairing

[Jeremy’s IT Lab alignment guide](JEREMYS_IT_LAB_ALIGNMENT.md) — cross-reference all 42 PacketPath lessons and workbooks to Jeremy’s course days and labs, including where the match is partial or missing.
