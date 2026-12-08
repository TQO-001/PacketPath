# Lesson 31 — IPv4 ACLs: Standard, Extended, Numbered and Named

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** ACL, standard, extended, numbered, named, wildcard mask

## Where this fits

An access control list matches traffic and applies permit or deny actions. The order and placement matter.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv4 ACLs: Standard, Extended, Numbered and Named in plain language.
- Describe the core behaviour: ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and destination addresses, protocol and port numbers. ACLs may be numbered or named. Wildcard masks identify which address bits must match; they are not the same as subnet masks. Place an ACL where it filters the intended traffic without blocking unrelated flows.

## 2. Visualise it

![IPv4 ACLs: Standard, Extended, Numbered and Named diagram](../diagrams/acl-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A named extended ACL can permit HTTPS from one user subnet to a server subnet, then deny other traffic to that server while allowing unrelated network traffic. Order the specific permit before broader deny statements.

## 4. Cisco CLI / useful commands

```text
show access-lists
show ip interface
show running-config | section access-list
configure terminal
ip access-list extended WEB-FILTER
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443
 deny ip any host 192.168.20.10
 permit ip any any
```
Lab example only; adapt policy deliberately.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer, create two LANs and a server. Configure an extended ACL to allow one specific application and block another. Verify permitted and denied flows and inspect ACL hit counts.

## 6. Troubleshooting

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (`in`/`out`). An ACL can be correct but applied in the wrong place or direction.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can generate ACL documentation from a structured policy file, but the first exercise is to read and explain a manually written ACL. Never push generated ACLs to production without human review.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv4 ACLs: Standard, Extended, Numbered and Named?**

<details><summary>Reveal answer</summary>

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny.

</details>

**2. Which commands or configuration evidence help you verify IPv4 ACLs: Standard, Extended, Numbered and Named?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show access-lists
show ip interface
show running-config | section access-list
configure terminal
ip access-list extended WEB-FILTER
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443
 deny ip any host 192.168.20.10
 permit ip any any
```
Lab example only; adapt policy deliberately.

</details>

**3. A fault occurs while working with IPv4 ACLs: Standard, Extended, Numbered and Named. What should you investigate first?**

<details><summary>Reveal answer</summary>

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (in/out). An ACL can be correct but applied in the wrong place or direction.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Access Control Lists**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+standard+extended+ACL+numbered+named+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv4 ACLs: Standard, Extended, Numbered and Named**.

An access control list matches traffic and applies permit or deny actions. The order and placement matter.

The core idea is this: ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and destination addresses, protocol and port numbers. ACLs may be numbered or named. Wildcard masks identify which address bits must match; they are not the same as subnet masks. Place an ACL where it filters the intended traffic without blocking unrelated flows.

[DEMO — show the diagram and worked example]

Let's make that practical. A named extended ACL can permit HTTPS from one user subnet to a server subnet, then deny other traffic to that server while allowing unrelated network traffic. Order the specific permit before broader deny statements.

For the lab, I'll follow this exercise: In Packet Tracer, create two LANs and a server. Configure an extended ACL to allow one specific application and block another. Verify permitted and denied flows and inspect ACL hit counts. If something fails, I'll gather evidence before making changes: Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (in/out). An ACL can be correct but applied in the wrong place or direction.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
