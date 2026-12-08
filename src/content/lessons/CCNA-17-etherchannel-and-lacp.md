# Lesson 17 — EtherChannel and LACP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** EtherChannel, LACP, port-channel, Layer 2/3 bundle

## Where this fits

EtherChannel bundles multiple physical links into one logical port-channel. LACP negotiates compatible links and helps prevent accidental, inconsistent bundling.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of EtherChannel and LACP in plain language.
- Describe the core behaviour: EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex, access or trunk mode, allowed VLANs, native VLAN, and Layer 3 settings as applicable. The port-channel is the logical interface; verify it rather than checking only the member links.

## 2. Visualise it

![EtherChannel and LACP diagram](../diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two switches have two physical links between them. LACP bundles them as `Port-channel 1`. Spanning Tree sees the logical bundle as one link rather than two independent paths. A flow is generally assigned to a member based on a hash, not split packet-by-packet.

## 4. Cisco CLI / useful commands

```text
show etherchannel summary
show lacp neighbor
show interfaces port-channel 1
configure terminal
interface range gigabitEthernet 1/0/1-2
channel-group 1 mode active
```
Check device/platform command syntax first.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer or supported lab switches, create a two-link LACP bundle. Verify both members are bundled and the logical port-channel is up. Change one member’s trunk allowed list in the simulator and observe how the bundle reacts.

## 6. Troubleshooting

A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect `show etherchannel summary`, confirm member states and make sure the port-channel configuration matches the physical interfaces.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A read-only Python script can compare port-channel summaries from two devices and flag member state differences. Keep the first version based on saved text output.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of EtherChannel and LACP?**

<details><summary>Reveal answer</summary>

Explain LACP and verify a Layer 2 or Layer 3 port-channel in a lab.

</details>

**2. Which commands or configuration evidence help you verify EtherChannel and LACP?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show etherchannel summary
show lacp neighbor
show interfaces port-channel 1
configure terminal
interface range gigabitEthernet 1/0/1-2
channel-group 1 mode active
```
Check device/platform command syntax first.

</details>

**3. A fault occurs while working with EtherChannel and LACP. What should you investigate first?**

<details><summary>Reveal answer</summary>

A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect show etherchannel summary, confirm member states and make sure the port-channel configuration matches the physical interfaces.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — EtherChannel**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=EtherChannel+LACP+CCNA+configuration>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **EtherChannel and LACP**.

EtherChannel bundles multiple physical links into one logical port-channel. LACP negotiates compatible links and helps prevent accidental, inconsistent bundling.

The core idea is this: EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex, access or trunk mode, allowed VLANs, native VLAN, and Layer 3 settings as applicable. The port-channel is the logical interface; verify it rather than checking only the member links.

[DEMO — show the diagram and worked example]

Let's make that practical. Two switches have two physical links between them. LACP bundles them as Port-channel 1. Spanning Tree sees the logical bundle as one link rather than two independent paths. A flow is generally assigned to a member based on a hash, not split packet-by-packet.

For the lab, I'll follow this exercise: In Packet Tracer or supported lab switches, create a two-link LACP bundle. Verify both members are bundled and the logical port-channel is up. Change one member’s trunk allowed list in the simulator and observe how the bundle reacts. If something fails, I'll gather evidence before making changes: A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect show etherchannel summary, confirm member states and make sure the port-channel configuration matches the physical interfaces.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain LACP and verify a Layer 2 or Layer 3 port-channel in a lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
