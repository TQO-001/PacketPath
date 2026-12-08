# Lesson 04 — Ethernet, MAC Addresses and ARP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Foundations  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** Ethernet, MAC, ARP, frames, encapsulation

## Where this fits

Ethernet frames carry data across a local link. A MAC address identifies a network interface on that link; ARP resolves an IPv4 next-hop address to a MAC address.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Ethernet, MAC Addresses and ARP in plain language.
- Describe the core behaviour: A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN (except the incoming port). ARP is different: an IPv4 host broadcasts a request asking which device owns an IPv4 address, and the owner normally replies with its MAC. ARP is scoped to the local broadcast domain. For a remote destination, a host resolves the default gateway’s MAC, not the remote server’s MAC.

## 2. Visualise it

![Ethernet, MAC Addresses and ARP diagram](../diagrams/arp-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

PC A `192.168.10.10/24` wants PC B `192.168.10.20`. A sends an ARP request in the VLAN. B replies with its MAC. A can now build an Ethernet frame addressed to B. If B were `192.168.20.20`, A would ARP for its gateway instead.

## 4. Cisco CLI / useful commands

```text
show mac address-table
show mac address-table dynamic
show ip arp
show interfaces switchport
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Connect two end hosts to the same Packet Tracer switch and same VLAN. Observe ARP after the first ping. Inspect the switch MAC table. Move one host to a different IP subnet (without changing VLAN) and explain why the IP decision changes.

## 6. Troubleshooting

An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use Python only to parse sample MAC/ARP text later. Focus on the distinction between Layer 2 forwarding and Layer 3 addressing.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Ethernet, MAC Addresses and ARP?**

<details><summary>Reveal answer</summary>

Know which address a switch uses, what ARP resolves, and why a remote host’s MAC is not used end-to-end.

</details>

**2. Which commands or configuration evidence help you verify Ethernet, MAC Addresses and ARP?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show mac address-table
show mac address-table dynamic
show ip arp
show interfaces switchport
```

</details>

**3. A fault occurs while working with Ethernet, MAC Addresses and ARP. What should you investigate first?**

<details><summary>Reveal answer</summary>

An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Ethernet LAN Switching**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Ethernet+and+ARP+explained+for+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Ethernet, MAC Addresses and ARP**.

Ethernet frames carry data across a local link. A MAC address identifies a network interface on that link; ARP resolves an IPv4 next-hop address to a MAC address.

The core idea is this: A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN (except the incoming port). ARP is different: an IPv4 host broadcasts a request asking which device owns an IPv4 address, and the owner normally replies with its MAC. ARP is scoped to the local broadcast domain. For a remote destination, a host resolves the default gateway’s MAC, not the remote server’s MAC.

[DEMO — show the diagram and worked example]

Let's make that practical. PC A 192.168.10.10/24 wants PC B 192.168.10.20. A sends an ARP request in the VLAN. B replies with its MAC. A can now build an Ethernet frame addressed to B. If B were 192.168.20.20, A would ARP for its gateway instead.

For the lab, I'll follow this exercise: Connect two end hosts to the same Packet Tracer switch and same VLAN. Observe ARP after the first ping. Inspect the switch MAC table. Move one host to a different IP subnet (without changing VLAN) and explain why the IP decision changes. If something fails, I'll gather evidence before making changes: An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Know which address a switch uses, what ARP resolves, and why a remote host’s MAC is not used end-to-end. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
