# Lesson 14 — VLANs and Edge-Port Configuration

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** VLAN, access port, voice VLAN, PoE, IoT, endpoint types

## Where this fits

A VLAN creates a separate Layer 2 broadcast domain. Edge-port configuration places a connected endpoint into the intended network and supports the endpoint’s needs.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of VLANs and Edge-Port Configuration in plain language.
- Describe the core behaviour: Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet. Edge endpoints include desktops, printers, phones, standalone/controller-based APs, virtualised hosts and network appliances. Port settings must match the endpoint and design. A VLAN does not automatically create routing between networks; Layer 3 routing is still required.

## 2. Visualise it

![VLANs and Edge-Port Configuration diagram](../diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A phone connected to a switch may tag voice traffic while the attached PC sends untagged data. The switchport can place the untagged traffic in a data VLAN and voice traffic in a voice VLAN.

## 4. Cisco CLI / useful commands

```text
show vlan brief
show interfaces switchport
show power inline
configure terminal
interface gigabitEthernet 1/0/10
switchport mode access
switchport access vlan 10
switchport voice vlan 20
spanning-tree portfast
```
Use only in a lab; verify platform syntax.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Create VLAN 10 Users and VLAN 20 Voice in Packet Tracer. Configure one PC access port and one phone-plus-PC port. Verify VLAN assignment and endpoint connectivity. For PoE, inspect status only unless you are in an approved lab.

## 6. Troubleshooting

Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can build an endpoint inventory from a CSV: hostname, MAC, switch, port, VLAN, endpoint type and PoE requirement. That is a safe documentation project.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of VLANs and Edge-Port Configuration?**

<details><summary>Reveal answer</summary>

Configure basic edge ports and explain how VLAN, voice VLAN and PoE support different endpoint types.

</details>

**2. Which commands or configuration evidence help you verify VLANs and Edge-Port Configuration?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show vlan brief
show interfaces switchport
show power inline
configure terminal
interface gigabitEthernet 1/0/10
switchport mode access
switchport access vlan 10
switchport voice vlan 20
spanning-tree portfast
```
Use only in a lab; verify platform syntax.

</details>

**3. A fault occurs while working with VLANs and Edge-Port Configuration. What should you investigate first?**

<details><summary>Reveal answer</summary>

Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — VLANs / Switch Interfaces**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=VLANs+access+ports+voice+VLAN+PoE+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **VLANs and Edge-Port Configuration**.

A VLAN creates a separate Layer 2 broadcast domain. Edge-port configuration places a connected endpoint into the intended network and supports the endpoint’s needs.

The core idea is this: Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet. Edge endpoints include desktops, printers, phones, standalone/controller-based APs, virtualised hosts and network appliances. Port settings must match the endpoint and design. A VLAN does not automatically create routing between networks; Layer 3 routing is still required.

[DEMO — show the diagram and worked example]

Let's make that practical. A phone connected to a switch may tag voice traffic while the attached PC sends untagged data. The switchport can place the untagged traffic in a data VLAN and voice traffic in a voice VLAN.

For the lab, I'll follow this exercise: Create VLAN 10 Users and VLAN 20 Voice in Packet Tracer. Configure one PC access port and one phone-plus-PC port. Verify VLAN assignment and endpoint connectivity. For PoE, inspect status only unless you are in an approved lab. If something fails, I'll gather evidence before making changes: Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure basic edge ports and explain how VLAN, voice VLAN and PoE support different endpoint types. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
