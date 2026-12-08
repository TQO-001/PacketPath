# Lesson 29 — NAT and PAT on IOS XE

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** NAT, PAT, inside/outside, static, pool, overload

## Where this fits

NAT translates IP addressing between network realms. PAT allows many internal hosts to share an outside address by tracking transport ports.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of NAT and PAT on IOS XE in plain language.
- Describe the core behaviour: NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic from a pool or overload/PAT. NAT is not a security policy by itself: a firewall or ACL is still needed to control allowed traffic. Verify translations and statistics rather than assuming a configured rule works.

## 2. Visualise it

![NAT and PAT on IOS XE diagram](../diagrams/nat.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Inside host `10.10.10.20` connects to an internet service. The router translates its private source to an outside public address and records the transport mapping. Another host can share that public address through a different source port.

## 4. Cisco CLI / useful commands

```text
show ip nat translations
show ip nat statistics
show running-config | include ip nat
```
Example PAT pattern (lab only):
```text
access-list 1 permit 10.10.10.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a two-interface router lab with one inside private subnet and one outside test network. Configure PAT and test a connection from a client to a simulated remote host. Inspect translations.

## 6. Troubleshooting

No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can parse saved NAT translation output and summarise inside-local/inside-global mappings. Keep this read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of NAT and PAT on IOS XE?**

<details><summary>Reveal answer</summary>

Configure and verify NAT/PAT on an IOS XE lab router and explain why PAT uses transport ports.

</details>

**2. Which commands or configuration evidence help you verify NAT and PAT on IOS XE?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip nat translations
show ip nat statistics
show running-config | include ip nat
```
Example PAT pattern (lab only):
```text
access-list 1 permit 10.10.10.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
```

</details>

**3. A fault occurs while working with NAT and PAT on IOS XE. What should you investigate first?**

<details><summary>Reveal answer</summary>

No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — NAT**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+NAT+PAT+configuration+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **NAT and PAT on IOS XE**.

NAT translates IP addressing between network realms. PAT allows many internal hosts to share an outside address by tracking transport ports.

The core idea is this: NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic from a pool or overload/PAT. NAT is not a security policy by itself: a firewall or ACL is still needed to control allowed traffic. Verify translations and statistics rather than assuming a configured rule works.

[DEMO — show the diagram and worked example]

Let's make that practical. Inside host 10.10.10.20 connects to an internet service. The router translates its private source to an outside public address and records the transport mapping. Another host can share that public address through a different source port.

For the lab, I'll follow this exercise: Build a two-interface router lab with one inside private subnet and one outside test network. Configure PAT and test a connection from a client to a simulated remote host. Inspect translations. If something fails, I'll gather evidence before making changes: No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify NAT/PAT on an IOS XE lab router and explain why PAT uses transport ports. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
