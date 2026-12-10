# CCNA 200-301 v2.0 — Lesson 24: OSPFv2: Single-Area Routing for IPv4

> **Lesson 24** · Beginner · IP Routing  
> **Learning approach:** Practical learning, from beginner to exam-ready.

OSPF dynamically advertises routes and builds a topology database. For the CCNA, concentrate on single-area operation and neighbour formation.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why OSPFv2: Single-Area Routing for IPv4 matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding OSPFv2: Single-Area Routing for IPv4

OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the OSPF router. Single-area CCNA labs commonly use area 0. On broadcast segments, OSPF elects a Designated Router and Backup Designated Router to reduce adjacency overhead. Point-to-point links do not use DR/BDR election. Neighbour formation depends on compatible area, timers, network type, authentication settings (where used), subnet and other parameters.

![OSPF neighbour formation](../diagrams/ospf-neighbor.svg)

*Hello, 2-Way, ExStart, Exchange, Loading, Full.*

## 2. Let's work through an example

Two routers connected on a point-to-point link can become neighbours in area 0. On a shared Ethernet segment with multiple routers, DR/BDR election applies.

## 3. What is OSPF?

Open Shortest Path First (OSPF) is a link-state interior gateway routing protocol. Routers running OSPF exchange information about their links, build a topology database and calculate best paths using the SPF algorithm. OSPF uses cost as its routing metric.

The CCNA v2.0 objective focuses on single-area OSPFv2 for IPv4 and OSPFv3 for IPv6, including neighbour relationships, point-to-point and broadcast networks, DR/BDR selection and router IDs.

## 4. Areas and router IDs

An OSPF domain is divided into areas. Area 0 is the backbone. In a single-area lab, all participating interfaces are placed in the same area, commonly area 0.

A router ID is a 32-bit value written in dotted-decimal format (for example `1.1.1.1`). It identifies the router within OSPF; it does not have to be an address assigned to an interface, but it should be unique within the OSPF domain. Set it deliberately in a lab rather than relying on automatic selection.

## 5. OSPFv2 basic lab example

On a Cisco IOS router:

```text
router ospf 1
 router-id 1.1.1.1
 network 192.0.2.0 0.0.0.255 area 0
 network 203.0.113.0 0.0.0.3 area 0
```

The wildcard mask is the inverse of the subnet mask. `0.0.0.255` matches a `/24`. Alternatively, supported platforms can enable OSPF directly under interfaces.

On a second router, use a different router ID and the appropriate connected network statements. These examples are lab-only; do not paste them into production routers.

![OSPF DR and BDR](../diagrams/ospf-dr-bdr.svg)

*On a broadcast segment routers form full adjacencies with the DR and BDR.*

## 6. Neighbour adjacencies

OSPF routers discover neighbours using Hello packets. Neighbours must have compatible settings, such as area ID, subnet, timers, network type and other required parameters. Some settings differ by network type.

A neighbour relationship can progress through states. On broadcast and point-to-point networks, routers generally form full adjacencies according to OSPF design. A missing adjacency can result from area mismatch, authentication mismatch (not a focus in this objective), MTU issues, passive interfaces, IP/mask mistakes or a layer 1/2 fault.

## 7. Broadcast DR/BDR selection

On a broadcast multi-access network, OSPF elects a Designated Router (DR) and Backup Designated Router (BDR) to reduce the number of adjacencies. Router priority influences election; a priority of zero makes a router ineligible. If priorities tie, the highest router ID wins. Election is not necessarily preemptive when a higher-priority router later appears.

Point-to-point OSPF networks do not elect a DR/BDR.

## 8. Verification

```text
show ip ospf
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
show ipv6 ospf neighbor
show ipv6 route ospf
```

Look for expected neighbours, FULL state where appropriate, correct area, router ID and OSPF-learned routes.

## 9. Cisco CLI / useful commands

```text
router ospf 1
router-id 1.1.1.1
network 10.0.12.0 0.0.0.3 area 0
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 10. Practical Lab 24 — OSPFv2: Single-Area Routing for IPv4

Now let's put the idea into practice.

Build a three-router single-area topology. Configure router IDs and OSPF networks. Verify neighbours, learned routes and reachability. Compare point-to-point and broadcast network behaviour.

### Extended lab

Use two or three routers in one area. Configure interface IP addresses and OSPFv2, then inspect neighbours and routes. Use a shared Ethernet segment to observe DR/BDR behaviour. Use a point-to-point link to compare. If your simulator supports OSPFv3, configure IPv6 addresses and form an IPv6 OSPF adjacency. Change a lab area or network setting and observe the failure, then restore it.

## 11. What can go wrong?

No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 12. Knowledge check — Lesson 24

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Is OSPF link-state or distance-vector?

<details><summary>Reveal answer and explanation</summary>

Link-state.

</details>

### Question 2

What is the common backbone area ID?

<details><summary>Reveal answer and explanation</summary>

Area 0.

</details>

### Question 3

What uniquely identifies an OSPF router?

<details><summary>Reveal answer and explanation</summary>

Router ID.

</details>

### Question 4

What does a DR do on a broadcast network?

<details><summary>Reveal answer and explanation</summary>

Helps reduce adjacency and update overhead on a broadcast multi-access network.

</details>

### Question 5

Does a point-to-point network elect a DR/BDR?

<details><summary>Reveal answer and explanation</summary>

No.

</details>

### Question 6

Name two settings that can prevent neighbours from forming.

<details><summary>Reveal answer and explanation</summary>

Area mismatch, subnet mismatch, timers/network-type mismatch, passive interface, MTU or authentication mismatch.

</details>

## 13. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **OSPFv2: Single-Area Routing for IPv4**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can parse `show ip ospf neighbor` text or a prepared JSON snapshot and flag missing expected neighbours. Do not automate protocol changes.

## Recommended video

**Jeremy’s IT Lab — OSPF (Parts 1–3)**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=OSPF+single+area+OSPFv2+neighbors+DR+BDR+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

Static routes are manually maintained. Dynamic routing protocols let routers learn routes from one another. OSPF is a link-state protocol that builds a topology database and calculates paths using cost.

For CCNA, focus on single-area OSPFv2 and OSPFv3. Know the router ID, area, neighbour adjacency and how to read the routing table.

On a broadcast network, OSPF elects a DR and BDR to reduce adjacency overhead. A point-to-point link does not need that election. Router priority influences the election, with router ID used as a tie-breaker.

Verify using `show ip ospf neighbor`, `show ip route ospf` and the IPv6 equivalents. If neighbours fail, check the area, subnet, timers, interface state and other matching parameters. Next, we'll study first-hop redundancy and common network services.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 24 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 26–28
- **Related lecture(s):** OSPF (Parts 1–3)
- **Related lab(s):** Configuring OSPF (Parts 1–3)
- **Alignment:** Strong match

This is a direct match for single-area OSPFv2. Use PacketPath WB-24 for the v2.0 checklist: neighbour states, point-to-point and broadcast networks, DR/BDR and router IDs.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
