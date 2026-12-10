# CCNA 200-301 v2.0 — Lesson 30: DNS Records and Name-Resolution Troubleshooting

> **Lesson 30** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

DNS lets people and applications use names instead of remembering IP addresses. Different record types answer different questions.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why DNS Records and Name-Resolution Troubleshooting matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding DNS Records and Name-Resolution Troubleshooting

An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from an address to a name. Diagnose by asking which lookup the application needs and what response is returned. DNS failures can be caused by wrong records, stale cache, unreachable resolver, delegation problems or client configuration.

![DNS resolution](../diagrams/dns-resolution.svg)

*Client asks resolver which asks root, TLD and authoritative servers.*

## 2. Let's work through an example

A website loads by IPv4 address but not by hostname. Test the A/AAAA lookups and the client’s configured resolver. If the record is absent or points to an old address, fix the DNS data through the responsible administrator.

![DNS record types](../diagrams/dns-records.svg)

*Common DNS record types and what they hold.*

## 3. DNS and record types

DNS maps names to information such as IP addresses and mail servers. Common record types:

| Record | Purpose |
|---|---|
| A | Name to IPv4 address |
| AAAA | Name to IPv6 address |
| CNAME | Alias to another canonical name |
| MX | Mail exchanger for a domain |
| NS | Authoritative name server for a zone |
| PTR | Reverse lookup from address to name |

Useful client commands:

```cmd
nslookup example.com
nslookup -type=MX example.com
```

```bash
dig A example.com
dig AAAA example.com
dig MX example.com
dig -x 192.0.2.10
```

When name-based access fails, test IP reachability separately from DNS resolution. Check the configured DNS server, the record type/value, TTL/caching and whether the response is authoritative or cached.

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 30 — DNS Records and Name-Resolution Troubleshooting

Now let's put the idea into practice.

Use a public documentation domain or a local test zone. Query A, AAAA, MX and NS records. Explain which system consumes each answer. Compare a working and deliberately incorrect local lab record.

## 6. What can go wrong?

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 30

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does an A record contain?

<details><summary>Reveal answer and explanation</summary>

An IPv4 address for a name.

</details>

### Question 2

Which record identifies a mail exchanger?

<details><summary>Reveal answer and explanation</summary>

MX.

</details>

### Question 3

What is the main purpose of DNS Records and Name-Resolution Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Identify A, AAAA, CNAME, MX, NS and PTR records and diagnose common DNS resolution failures.

</details>

### Question 4

Which commands or configuration evidence help you verify DNS Records and Name-Resolution Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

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

### Question 5

A fault occurs while working with DNS Records and Name-Resolution Troubleshooting. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **DNS Records and Name-Resolution Troubleshooting**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can call `socket.getaddrinfo()` to test name resolution and display the returned IPv4/IPv6 addresses. Keep testing to ordinary public names or a local lab.

## Recommended video

**Jeremy’s IT Lab — DNS / Network Services CCNA**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=DNS+record+types+A+AAAA+CNAME+MX+NS+PTR+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 30 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 38
- **Related lecture(s):** DNS
- **Related lab(s):** DNS
- **Alignment:** Strong match

Jeremy’s DNS lab is a direct companion. Use PacketPath WB-30 to extend troubleshooting across A, AAAA, CNAME, MX, NS and PTR records.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
