# Lesson 15 — 802.1Q Trunking and Native VLANs

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** trunk, 802.1Q, native VLAN, allowed VLANs

## Where this fits

A trunk carries traffic for multiple VLANs between network devices. Understand tagging and verify that both ends agree.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of 802.1Q Trunking and Native VLANs in plain language.
- Describe the core behaviour: IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The native VLAN is sent untagged on a traditional 802.1Q trunk; native VLAN mismatch can cause confusing connectivity and security issues. Avoid dynamic trunk negotiation in production designs where explicit configuration is expected.

## 2. Visualise it

![802.1Q Trunking and Native VLANs diagram](../diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Switch A and Switch B both have VLANs 10 and 20. Their inter-switch link is a trunk carrying both VLANs. A host in VLAN 10 on one switch can communicate with a host in VLAN 10 on the other, while VLAN 20 remains a separate broadcast domain.

## 4. Cisco CLI / useful commands

```text
show interfaces trunk
show interfaces gigabitEthernet 1/0/24 switchport
configure terminal
interface gigabitEthernet 1/0/24
switchport mode trunk
switchport trunk allowed vlan 10,20
switchport trunk native vlan 99
```
Platform support and syntax vary; use lab switches.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Connect two switches in Packet Tracer. Create VLANs 10 and 20 on both, configure a trunk, allow both VLANs, and verify that same-VLAN hosts communicate across the link. Then deliberately mismatch the allowed list in the simulator and diagnose the failure.

## 6. Troubleshooting

If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python documentation script could compare two captured `show interfaces trunk` outputs and report mismatched native/allowed VLAN settings. Start with static text files, not live connections.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of 802.1Q Trunking and Native VLANs?**

<details><summary>Reveal answer</summary>

Configure and verify an 802.1Q trunk and explain native and allowed VLAN behaviour.

</details>

**2. Which commands or configuration evidence help you verify 802.1Q Trunking and Native VLANs?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces trunk
show interfaces gigabitEthernet 1/0/24 switchport
configure terminal
interface gigabitEthernet 1/0/24
switchport mode trunk
switchport trunk allowed vlan 10,20
switchport trunk native vlan 99
```
Platform support and syntax vary; use lab switches.

</details>

**3. A fault occurs while working with 802.1Q Trunking and Native VLANs. What should you investigate first?**

<details><summary>Reveal answer</summary>

If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — VLANs / Trunking**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=802.1Q+trunk+native+VLAN+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **802.1Q Trunking and Native VLANs**.

A trunk carries traffic for multiple VLANs between network devices. Understand tagging and verify that both ends agree.

The core idea is this: IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The native VLAN is sent untagged on a traditional 802.1Q trunk; native VLAN mismatch can cause confusing connectivity and security issues. Avoid dynamic trunk negotiation in production designs where explicit configuration is expected.

[DEMO — show the diagram and worked example]

Let's make that practical. Switch A and Switch B both have VLANs 10 and 20. Their inter-switch link is a trunk carrying both VLANs. A host in VLAN 10 on one switch can communicate with a host in VLAN 10 on the other, while VLAN 20 remains a separate broadcast domain.

For the lab, I'll follow this exercise: Connect two switches in Packet Tracer. Create VLANs 10 and 20 on both, configure a trunk, allow both VLANs, and verify that same-VLAN hosts communicate across the link. Then deliberately mismatch the allowed list in the simulator and diagnose the failure. If something fails, I'll gather evidence before making changes: If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify an 802.1Q trunk and explain native and allowed VLAN behaviour. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
