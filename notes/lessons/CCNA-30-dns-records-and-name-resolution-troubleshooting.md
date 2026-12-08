# Lesson 30 — DNS Records and Name-Resolution Troubleshooting

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** A, AAAA, CNAME, MX, NS, PTR, DNS diagnosis

## Where this fits

DNS lets people and applications use names instead of remembering IP addresses. Different record types answer different questions.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of DNS Records and Name-Resolution Troubleshooting in plain language.
- Describe the core behaviour: An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from an address to a name. Diagnose by asking which lookup the application needs and what response is returned. DNS failures can be caused by wrong records, stale cache, unreachable resolver, delegation problems or client configuration.

## 2. Visualise it

![DNS Records and Name-Resolution Troubleshooting diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A website loads by IPv4 address but not by hostname. Test the A/AAAA lookups and the client’s configured resolver. If the record is absent or points to an old address, fix the DNS data through the responsible administrator.

## 4. Cisco CLI / useful commands

Windows
```powershell
nslookup example.com
nslookup -type=AAAA example.com
nslookup -type=MX example.com
```
Linux/macOS
```bash
dig A example.com
dig AAAA example.com
dig MX example.com
dig -x 192.0.2.10
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a public documentation domain or a local test zone. Query A, AAAA, MX and NS records. Explain which system consumes each answer. Compare a working and deliberately incorrect local lab record.

## 6. Troubleshooting

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can call `socket.getaddrinfo()` to test name resolution and display the returned IPv4/IPv6 addresses. Keep testing to ordinary public names or a local lab.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of DNS Records and Name-Resolution Troubleshooting?**

<details><summary>Reveal answer</summary>

Identify A, AAAA, CNAME, MX, NS and PTR records and diagnose common DNS resolution failures.

</details>

**2. Which commands or configuration evidence help you verify DNS Records and Name-Resolution Troubleshooting?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Windows
```powershell
nslookup example.com
nslookup -type=AAAA example.com
nslookup -type=MX example.com
```
Linux/macOS
```bash
dig A example.com
dig AAAA example.com
dig MX example.com
dig -x 192.0.2.10
```

</details>

**3. A fault occurs while working with DNS Records and Name-Resolution Troubleshooting. What should you investigate first?**

<details><summary>Reveal answer</summary>

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — DNS / Network Services CCNA**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=DNS+record+types+A+AAAA+CNAME+MX+NS+PTR+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **DNS Records and Name-Resolution Troubleshooting**.

DNS lets people and applications use names instead of remembering IP addresses. Different record types answer different questions.

The core idea is this: An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from an address to a name. Diagnose by asking which lookup the application needs and what response is returned. DNS failures can be caused by wrong records, stale cache, unreachable resolver, delegation problems or client configuration.

[DEMO — show the diagram and worked example]

Let's make that practical. A website loads by IPv4 address but not by hostname. Test the A/AAAA lookups and the client’s configured resolver. If the record is absent or points to an old address, fix the DNS data through the responsible administrator.

For the lab, I'll follow this exercise: Use a public documentation domain or a local test zone. Query A, AAAA, MX and NS records. Explain which system consumes each answer. Compare a working and deliberately incorrect local lab record. If something fails, I'll gather evidence before making changes: If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Identify A, AAAA, CNAME, MX, NS and PTR records and diagnose common DNS resolution failures. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
