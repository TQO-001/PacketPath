# Lesson 25 — OSPFv3: Single-Area Routing for IPv6

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** OSPFv3, IPv6, neighbours, link-local next-hop

## Where this fits

OSPFv3 brings OSPF routing to IPv6. The neighbour and topology ideas are familiar, but interface activation and address-family details differ from OSPFv2.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of OSPFv3: Single-Area Routing for IPv6 in plain language.
- Describe the core behaviour: OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in dotted-decimal form, even though the routed prefixes are IPv6. For the v2.0 objective, understand single-area OSPFv3, neighbour adjacency and how to verify learned IPv6 routes.

## 2. Visualise it

![OSPFv3: Single-Area Routing for IPv6 diagram](../diagrams/ospf-neighbor.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two routers share an IPv6 `/64` transit link. Each has a unique OSPF router ID and participates in area 0. After adjacency forms, each learns the other router’s IPv6 LAN prefix.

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

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a supported simulator or lab image, configure two routers with IPv6 LAN and transit prefixes. Enable OSPFv3 in one area, verify neighbours and confirm the remote LAN route appears.

## 6. Troubleshooting

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python `ipaddress` can validate the IPv6 prefixes you intend to advertise and ensure they do not overlap unexpectedly.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of OSPFv3: Single-Area Routing for IPv6?**

<details><summary>Reveal answer</summary>

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning.

</details>

**2. Which commands or configuration evidence help you verify OSPFv3: Single-Area Routing for IPv6?**

<details><summary>Reveal answer</summary>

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

**3. A fault occurs while working with OSPFv3: Single-Area Routing for IPv6. What should you investigate first?**

<details><summary>Reveal answer</summary>

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — OSPFv3 IPv6 CCNA**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=OSPFv3+IPv6+single+area+Cisco+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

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


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
