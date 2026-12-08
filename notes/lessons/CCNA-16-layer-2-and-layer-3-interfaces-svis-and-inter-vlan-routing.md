# Lesson 16 — Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** routed port, SVI, router-on-a-stick, inter-VLAN routing

## Where this fits

VLANs separate Layer 2 broadcast domains. Layer 3 interfaces provide the routing boundary between them.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing in plain language.
- Describe the core behaviour: A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses no….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses `no switchport` and behaves as a Layer 3 interface. Router-on-a-stick uses a trunk to a router with subinterfaces, each associated with a VLAN. The exam objective includes Layer 2/Layer 3 physical interfaces and SVIs, so be able to distinguish them in configuration and output.

## 2. Visualise it

![Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing diagram](../diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

VLAN 10 uses `192.168.10.0/24` and VLAN 20 uses `192.168.20.0/24`. The Layer 3 switch has an SVI `192.168.10.1/24` and `192.168.20.1/24`. Hosts use the relevant SVI as their default gateway.

## 4. Cisco CLI / useful commands

```text
show ip interface brief
show vlan brief
show ip route connected
configure terminal
ip routing
interface vlan 10
ip address 192.168.10.1 255.255.255.0
no shutdown
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build two VLANs and two subnets in Packet Tracer. Configure SVI gateways on a multilayer switch (or use router-on-a-stick if your device model does not support Layer 3 switching). Test inter-VLAN reachability and inspect the routing table.

## 6. Troubleshooting

An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and `ip routing`. Verify hosts use the correct gateway.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can read a saved `show ip interface brief` output and produce a small interface inventory. Avoid automatic SVI configuration until you understand the design and rollback.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing?**

<details><summary>Reveal answer</summary>

Configure and verify Layer 2 and Layer 3 interfaces and explain the role of an SVI.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip interface brief
show vlan brief
show ip route connected
configure terminal
ip routing
interface vlan 10
ip address 192.168.10.1 255.255.255.0
no shutdown
```

</details>

**3. A fault occurs while working with Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing. What should you investigate first?**

<details><summary>Reveal answer</summary>

An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and ip routing. Verify hosts use the correct gateway.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Multilayer Switching / Inter-VLAN Routing**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=SVI+inter+VLAN+routing+routed+switch+ports+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing**.

VLANs separate Layer 2 broadcast domains. Layer 3 interfaces provide the routing boundary between them.

The core idea is this: A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses no switchport and behaves as a Layer 3 interface. Router-on-a-stick uses a trunk to a router with subinterfaces, each associated with a VLAN. The exam objective includes Layer 2/Layer 3 physical interfaces and SVIs, so be able to distinguish them in configuration and output.

[DEMO — show the diagram and worked example]

Let's make that practical. VLAN 10 uses 192.168.10.0/24 and VLAN 20 uses 192.168.20.0/24. The Layer 3 switch has an SVI 192.168.10.1/24 and 192.168.20.1/24. Hosts use the relevant SVI as their default gateway.

For the lab, I'll follow this exercise: Build two VLANs and two subnets in Packet Tracer. Configure SVI gateways on a multilayer switch (or use router-on-a-stick if your device model does not support Layer 3 switching). Test inter-VLAN reachability and inspect the routing table. If something fails, I'll gather evidence before making changes: An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and ip routing. Verify hosts use the correct gateway.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify Layer 2 and Layer 3 interfaces and explain the role of an SVI. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
