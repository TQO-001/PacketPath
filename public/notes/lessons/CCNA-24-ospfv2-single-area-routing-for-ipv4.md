# Lesson 24 — OSPFv2: Single-Area Routing for IPv4

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** OSPFv2, area 0, router ID, neighbours, DR/BDR

## Where this fits

OSPF dynamically advertises routes and builds a topology database. For the CCNA, concentrate on single-area operation and neighbour formation.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of OSPFv2: Single-Area Routing for IPv4 in plain language.
- Describe the core behaviour: OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the OSPF router. Single-area CCNA labs commonly use area 0. On broadcast segments, OSPF elects a Designated Router and Backup Designated Router to reduce adjacency overhead. Point-to-point links do not use DR/BDR election. Neighbour formation depends on compatible area, timers, network type, authentication settings (where used), subnet and other parameters.

## 2. Visualise it

![OSPFv2: Single-Area Routing for IPv4 diagram](../diagrams/ospf-neighbor.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two routers connected on a point-to-point link can become neighbours in area 0. On a shared Ethernet segment with multiple routers, DR/BDR election applies.

## 4. Cisco CLI / useful commands

```text
router ospf 1
router-id 1.1.1.1
network 10.0.12.0 0.0.0.3 area 0
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a three-router single-area topology. Configure router IDs and OSPF networks. Verify neighbours, learned routes and reachability. Compare point-to-point and broadcast network behaviour.

## 6. Troubleshooting

No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can parse `show ip ospf neighbor` text or a prepared JSON snapshot and flag missing expected neighbours. Do not automate protocol changes.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of OSPFv2: Single-Area Routing for IPv4?**

<details><summary>Reveal answer</summary>

Configure single-area OSPFv2 and troubleshoot neighbour adjacency, router ID, point-to-point and DR/BDR behaviour.

</details>

**2. Which commands or configuration evidence help you verify OSPFv2: Single-Area Routing for IPv4?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
router ospf 1
router-id 1.1.1.1
network 10.0.12.0 0.0.0.3 area 0
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
```

</details>

**3. A fault occurs while working with OSPFv2: Single-Area Routing for IPv4. What should you investigate first?**

<details><summary>Reveal answer</summary>

No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — OSPF (Parts 1–3)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=OSPF+single+area+OSPFv2+neighbors+DR+BDR+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **OSPFv2: Single-Area Routing for IPv4**.

OSPF dynamically advertises routes and builds a topology database. For the CCNA, concentrate on single-area operation and neighbour formation.

The core idea is this: OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the OSPF router. Single-area CCNA labs commonly use area 0. On broadcast segments, OSPF elects a Designated Router and Backup Designated Router to reduce adjacency overhead. Point-to-point links do not use DR/BDR election. Neighbour formation depends on compatible area, timers, network type, authentication settings (where used), subnet and other parameters.

[DEMO — show the diagram and worked example]

Let's make that practical. Two routers connected on a point-to-point link can become neighbours in area 0. On a shared Ethernet segment with multiple routers, DR/BDR election applies.

For the lab, I'll follow this exercise: Build a three-router single-area topology. Configure router IDs and OSPF networks. Verify neighbours, learned routes and reachability. Compare point-to-point and broadcast network behaviour. If something fails, I'll gather evidence before making changes: No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure single-area OSPFv2 and troubleshoot neighbour adjacency, router ID, point-to-point and DR/BDR behaviour. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
