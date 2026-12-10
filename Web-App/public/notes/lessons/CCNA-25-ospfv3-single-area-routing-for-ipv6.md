# CCNA 200-301 v2.0 — Lesson 25: OSPFv3: Single-Area Routing for IPv6

> **Lesson 25** · Beginner · IP Routing  
> **Learning approach:** Practical learning, from beginner to exam-ready.

OSPFv3 brings OSPF routing to IPv6. The neighbour and topology ideas are familiar, but interface activation and address-family details differ from OSPFv2.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why OSPFv3: Single-Area Routing for IPv6 matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding OSPFv3: Single-Area Routing for IPv6

OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in dotted-decimal form, even though the routed prefixes are IPv6. For the v2.0 objective, understand single-area OSPFv3, neighbour adjacency and how to verify learned IPv6 routes.

![OSPF neighbour formation](../diagrams/ospf-neighbor.svg)

*Hello, 2-Way, ExStart, Exchange, Loading, Full.*

## 2. Let's work through an example

Two routers share an IPv6 `/64` transit link. Each has a unique OSPF router ID and participates in area 0. After adjacency forms, each learns the other router’s IPv6 LAN prefix.

![IPv6 address types](../diagrams/ipv6-types.svg)

*Global unicast 2000::/3, unique local fc00::/7, link-local fe80::/10, multicast ff00::/8.*

## 3. OSPFv3 for IPv6

OSPFv3 provides OSPF routing for IPv6. Modern IOS XE configurations commonly enable OSPFv3 on interfaces and associate the process with an area. Exact syntax varies by platform and software release. Recognise the protocol purpose, router ID, area and neighbour concepts, and verify with IPv6 routing and OSPFv3 commands.

## 4. Cisco CLI / useful commands

```text
ipv6 unicast-routing
interface gigabitEthernet 0/0
ipv6 address 2001:DB8:12::1/64
ospfv3 10 ipv6 area 0
router ospfv3 10
router-id 1.1.1.1
show ospfv3 neighbor
show ipv6 route ospf
```
Exact syntax can differ by IOS/IOS XE release.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 25 — OSPFv3: Single-Area Routing for IPv6

Now let's put the idea into practice.

In a supported simulator or lab image, configure two routers with IPv6 LAN and transit prefixes. Enable OSPFv3 in one area, verify neighbours and confirm the remote LAN route appears.

## 6. What can go wrong?

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 25

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is the main purpose of OSPFv3: Single-Area Routing for IPv6?

<details><summary>Reveal answer and explanation</summary>

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning.

</details>

### Question 2

Which commands or configuration evidence help you verify OSPFv3: Single-Area Routing for IPv6?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
ipv6 unicast-routing
interface gigabitEthernet 0/0
ipv6 address 2001:DB8:12::1/64
ospfv3 10 ipv6 area 0
router ospfv3 10
router-id 1.1.1.1
show ospfv3 neighbor
show ipv6 route ospf
```
Exact syntax can differ by IOS/IOS XE release.

</details>

### Question 3

A fault occurs while working with OSPFv3: Single-Area Routing for IPv6. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **OSPFv3: Single-Area Routing for IPv6**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python `ipaddress` can validate the IPv6 prefixes you intend to advertise and ensure they do not overlap unexpectedly.

## Recommended video

**Jeremy’s IT Lab — OSPFv3 IPv6 CCNA**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=OSPFv3+IPv6+single+area+Cisco+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **OSPFv3: Single-Area Routing for IPv6**.

OSPFv3 brings OSPF routing to IPv6. The neighbour and topology ideas are familiar, but interface activation and address-family details differ from OSPFv2.

The core idea is this: OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in dotted-decimal form, even though the routed prefixes are IPv6. For the v2.0 objective, understand single-area OSPFv3, neighbour adjacency and how to verify learned IPv6 routes.

[DEMO — show the diagram and worked example]

Let's make that practical. Two routers share an IPv6 /64 transit link. Each has a unique OSPF router ID and participates in area 0. After adjacency forms, each learns the other router’s IPv6 LAN prefix.

For the lab, I'll follow this exercise: In a supported simulator or lab image, configure two routers with IPv6 LAN and transit prefixes. Enable OSPFv3 in one area, verify neighbours and confirm the remote LAN route appears. If something fails, I'll gather evidence before making changes: Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 25 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 26–28
- **Related lecture(s):** OSPF (Parts 1–3)
- **Related lab(s):** No dedicated OSPFv3 lab is listed in the published course outline
- **Alignment:** Partial match / important gap

Jeremy’s published outline lists OSPF parts and labs but does not identify a separate OSPFv3 lab. Do not assume the OSPFv2 labs cover OSPFv3. Use PacketPath WB-25 as the primary OSPFv3 practice and verify platform support in your simulator.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
