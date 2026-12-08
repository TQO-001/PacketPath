# Lesson 40 — Integrated Lab: Small Enterprise Network

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Integrated Practice  
> **Exam domain:** Integrated Practice  
> **Weight:** Capstone  
> **Level:** Beginner-first  
> **Tags:** VLANs, trunks, SVIs, DHCP, routing, ACLs, STP, documentation

## Where this fits

This capstone combines several individual skills into one network. The goal is to explain and verify the design, not simply paste commands until the topology turns green.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Integrated Lab: Small Enterprise Network in plain language.
- Describe the core behaviour: Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments, trunks, routing and protection features. Build the design in Packet Tracer or an approved lab. Split the work into stages and verify after each one.

## 2. Visualise it

![Integrated Lab: Small Enterprise Network diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A sample design: VLAN 10 Users (`192.168.10.0/24`), VLAN 20 Servers (`192.168.20.0/24`), VLAN 99 Management (`192.168.99.0/24`), an SVI gateway for each, and a trunk between access and distribution switches. Keep this as a lab example only.

## 4. Cisco CLI / useful commands

Verification sequence
```text
show vlan brief
show interfaces trunk
show spanning-tree
show etherchannel summary
show ip interface brief
show ip route
show ip dhcp binding
show access-lists
show logging
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build the topology in phases: addressing plan; VLANs/access ports; trunks; STP; SVIs/routing; DHCP; ACL; management; documentation. After each phase, test the expected traffic and record evidence.

## 6. Troubleshooting

Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use Python to generate a VLAN/IP/port inventory from your own structured CSV. The script should produce documentation only; do not configure devices in the capstone.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Integrated Lab: Small Enterprise Network?**

<details><summary>Reveal answer</summary>

Build, document and troubleshoot an integrated small network using evidence and a staged verification process.

</details>

**2. Which commands or configuration evidence help you verify Integrated Lab: Small Enterprise Network?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Verification sequence
```text
show vlan brief
show interfaces trunk
show spanning-tree
show etherchannel summary
show ip interface brief
show ip route
show ip dhcp binding
show access-lists
show logging
```

</details>

**3. A fault occurs while working with Integrated Lab: Small Enterprise Network. What should you investigate first?**

<details><summary>Reveal answer</summary>

Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — CCNA Mega Lab**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+small+enterprise+network+mega+lab>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Integrated Lab: Small Enterprise Network**.

This capstone combines several individual skills into one network. The goal is to explain and verify the design, not simply paste commands until the topology turns green.

The core idea is this: Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments, trunks, routing and protection features. Build the design in Packet Tracer or an approved lab. Split the work into stages and verify after each one.

[DEMO — show the diagram and worked example]

Let's make that practical. A sample design: VLAN 10 Users (192.168.10.0/24), VLAN 20 Servers (192.168.20.0/24), VLAN 99 Management (192.168.99.0/24), an SVI gateway for each, and a trunk between access and distribution switches. Keep this as a lab example only.

For the lab, I'll follow this exercise: Build the topology in phases: addressing plan; VLANs/access ports; trunks; STP; SVIs/routing; DHCP; ACL; management; documentation. After each phase, test the expected traffic and record evidence. If something fails, I'll gather evidence before making changes: Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Build, document and troubleshoot an integrated small network using evidence and a staged verification process. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
