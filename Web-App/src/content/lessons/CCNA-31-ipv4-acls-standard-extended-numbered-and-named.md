# CCNA 200-301 v2.0 — Lesson 31: IPv4 ACLs: Standard, Extended, Numbered and Named

> **Lesson 31** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

An access control list matches traffic and applies permit or deny actions. The order and placement matter.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why IPv4 ACLs: Standard, Extended, Numbered and Named matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding IPv4 ACLs: Standard, Extended, Numbered and Named

ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and destination addresses, protocol and port numbers. ACLs may be numbered or named. Wildcard masks identify which address bits must match; they are not the same as subnet masks. Place an ACL where it filters the intended traffic without blocking unrelated flows.

![ACL evaluation](../diagrams/acl-flow.svg)

*ACL entries evaluated top-down with an implicit deny at the end.*

## 2. Let's work through an example

A named extended ACL can permit HTTPS from one user subnet to a server subnet, then deny other traffic to that server while allowing unrelated network traffic. Order the specific permit before broader deny statements.

## 3. Access control lists

An ACL is an ordered list of permit and deny statements used to match traffic. On Cisco IOS, ACLs include an implicit deny at the end: traffic not explicitly permitted is denied when the ACL is applied.

**Standard IPv4 ACLs** primarily match the source IPv4 address.

**Extended IPv4 ACLs** can match source and destination addresses, protocol and ports, among other fields.

ACLs may be numbered or named. Standard/extended describes what they match; numbered/named describes how they are identified.

## 4. Wildcard masks

Cisco ACLs commonly use wildcard masks. A zero bit means the corresponding address bit must match; a one bit means it can vary. For a `/24` network, the wildcard is `0.0.0.255`.

![Wildcard mask](../diagrams/wildcard.svg)

*Wildcard is the inverse of the subnet mask.*

## 5. Lab ACL examples

A named standard ACL permitting one source host:

```text
ip access-list standard MGMT-SOURCE
 permit host 192.0.2.10
 deny any
```

An extended ACL permitting web traffic from one lab subnet to one lab server:

```text
ip access-list extended WEB-TO-SERVER
 permit tcp 192.0.2.0 0.0.0.255 host 198.51.100.20 eq 443
 deny ip any any
```

ACL creation alone does not filter traffic; it must be applied to an interface or relevant feature. Direction matters: inbound is evaluated as traffic enters an interface; outbound is evaluated as it leaves. These examples are for an isolated lab only. An incorrectly applied ACL can interrupt connectivity.

## 6. Verify ACLs

```text
show access-lists
show ip interface
show running-config | section access-list
```

Review order, source/destination, protocol, ports, wildcard masks, implicit deny and interface/direction. Use a test matrix that documents expected permitted and denied flows before applying changes.

## 7. Cisco CLI / useful commands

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 8. Practical Lab 31 — IPv4 ACLs: Standard, Extended, Numbered and Named

Now let's put the idea into practice.

In Packet Tracer, create two LANs and a server. Configure an extended ACL to allow one specific application and block another. Verify permitted and denied flows and inspect ACL hit counts.

### Extended lab

1. Use an isolated router or simulator.
2. Create a standard ACL permitting one test source.
3. Create an extended ACL allowing one specific test service.
4. Apply an ACL in the lab and test both a permitted and denied flow.
5. Inspect ACL hit counters.
6. Review a sample AAA diagram and identify authentication, authorisation and accounting flows.
7. Practise copying a harmless lab text file using SFTP/SCP to an approved test server, if available.

## 9. What can go wrong?

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (`in`/`out`). An ACL can be correct but applied in the wrong place or direction.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 10. Knowledge check — Lesson 31

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does a standard ACL primarily match?

<details><summary>Reveal answer and explanation</summary>

Source IPv4 address.

</details>

### Question 2

What additional fields can an extended ACL match?

<details><summary>Reveal answer and explanation</summary>

Source/destination, protocol and ports, among other fields.

</details>

### Question 3

What happens to traffic not matched by an ACL entry in IOS?

<details><summary>Reveal answer and explanation</summary>

It reaches the implicit deny at the end.

</details>

### Question 4

What is the main purpose of IPv4 ACLs: Standard, Extended, Numbered and Named?

<details><summary>Reveal answer and explanation</summary>

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny.

</details>

### Question 5

Which commands or configuration evidence help you verify IPv4 ACLs: Standard, Extended, Numbered and Named?

<details><summary>Reveal answer and explanation</summary>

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

### Question 6

A fault occurs while working with IPv4 ACLs: Standard, Extended, Numbered and Named. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (in/out). An ACL can be correct but applied in the wrong place or direction.

</details>

## 11. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **IPv4 ACLs: Standard, Extended, Numbered and Named**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can generate ACL documentation from a structured policy file, but the first exercise is to read and explain a manually written ACL. Never push generated ACLs to production without human review.

## Recommended video

**Jeremy’s IT Lab — Access Control Lists**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+standard+extended+ACL+numbered+named+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

An ACL is an ordered list of rules that permits or denies traffic. A standard IPv4 ACL primarily checks the source address. An extended ACL can inspect source, destination, protocol and port. Order matters, and Cisco ACLs have an implicit deny at the end.

AAA stands for authentication, authorisation and accounting. Authentication checks identity, authorisation checks permissions, and accounting records activity. RADIUS and TACACS+ are centralised AAA protocols with different transport and feature characteristics.

For file transfers, SFTP and SCP use SSH to protect data in transit. Always verify the source and integrity of a software image before a device upgrade.

And a warning: ACLs and AAA can lock people out if configured carelessly. Practise in a lab, keep an approved fallback and follow change control. Next, we'll look at Layer 2 security features.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 31 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 34–35
- **Related lecture(s):** Standard ACLs; Extended ACLs
- **Related lab(s):** Standard ACLs (Day 34); Extended ACLs (Day 35)
- **Alignment:** Strong match

Direct match. Complete both JITL ACL labs, then use PacketPath WB-31 to reinforce numbered/named ACLs, wildcard masks, order, direction and implicit deny.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
