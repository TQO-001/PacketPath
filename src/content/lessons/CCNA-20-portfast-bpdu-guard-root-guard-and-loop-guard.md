# Lesson 20 — PortFast, BPDU Guard, Root Guard and Loop Guard

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** PortFast, BPDU Guard, root guard, loop guard

## Where this fits

STP protection features reduce the chance that an edge device or misbehaving link destabilises the Layer 2 topology.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of PortFast, BPDU Guard, Root Guard and Loop Guard in plain language.
- Describe the core behaviour: PortFast allows an edge port to transition quickly to forwarding; it belongs on suitable host-facing ports, not indiscriminately on switch-to-switch links. BPDU Guard protects an edge port by placing it into an error-disabled state if it….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

PortFast allows an edge port to transition quickly to forwarding; it belongs on suitable host-facing ports, not indiscriminately on switch-to-switch links. BPDU Guard protects an edge port by placing it into an error-disabled state if it receives a BPDU. Root Guard prevents a port from becoming a path to a superior root bridge. Loop Guard protects against a unidirectional failure that could otherwise cause an alternate/root port to become forwarding incorrectly. Use each feature for the failure mode it is designed to address.

## 2. Visualise it

![PortFast, BPDU Guard, Root Guard and Loop Guard diagram](../diagrams/stpfabric.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A user-facing port should not become a path to a new root bridge. PortFast with BPDU Guard is commonly used on access edges. A switch uplink may need different protection, such as root guard or loop guard depending on the topology.

## 4. Cisco CLI / useful commands

```text
show spanning-tree interface gigabitEthernet 1/0/10 detail
show errdisable recovery
show logging
configure terminal
interface gigabitEthernet 1/0/10
spanning-tree portfast
spanning-tree bpduguard enable
```
Use only on an appropriate lab edge port.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator, configure PortFast and BPDU Guard on a host-facing port. Attach a switch to that port and observe the protective response. Restore the lab and explain why the action occurred.

## 6. Troubleshooting

BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python log parser can identify STP/BPDU Guard messages from saved syslog output and group events by device and interface.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of PortFast, BPDU Guard, Root Guard and Loop Guard?**

<details><summary>Reveal answer</summary>

Choose the correct STP protection feature for an edge port, root-inconsistent risk or unidirectional link failure.

</details>

**2. Which commands or configuration evidence help you verify PortFast, BPDU Guard, Root Guard and Loop Guard?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show spanning-tree interface gigabitEthernet 1/0/10 detail
show errdisable recovery
show logging
configure terminal
interface gigabitEthernet 1/0/10
spanning-tree portfast
spanning-tree bpduguard enable
```
Use only on an appropriate lab edge port.

</details>

**3. A fault occurs while working with PortFast, BPDU Guard, Root Guard and Loop Guard. What should you investigate first?**

<details><summary>Reveal answer</summary>

BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — BPDU Guard / Root Guard / Loop Guard**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+STP+PortFast+BPDU+guard+root+guard+loop+guard>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **PortFast, BPDU Guard, Root Guard and Loop Guard**.

STP protection features reduce the chance that an edge device or misbehaving link destabilises the Layer 2 topology.

The core idea is this: PortFast allows an edge port to transition quickly to forwarding; it belongs on suitable host-facing ports, not indiscriminately on switch-to-switch links. BPDU Guard protects an edge port by placing it into an error-disabled state if it receives a BPDU. Root Guard prevents a port from becoming a path to a superior root bridge. Loop Guard protects against a unidirectional failure that could otherwise cause an alternate/root port to become forwarding incorrectly. Use each feature for the failure mode it is designed to address.

[DEMO — show the diagram and worked example]

Let's make that practical. A user-facing port should not become a path to a new root bridge. PortFast with BPDU Guard is commonly used on access edges. A switch uplink may need different protection, such as root guard or loop guard depending on the topology.

For the lab, I'll follow this exercise: In a simulator, configure PortFast and BPDU Guard on a host-facing port. Attach a switch to that port and observe the protective response. Restore the lab and explain why the action occurred. If something fails, I'll gather evidence before making changes: BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Choose the correct STP protection feature for an edge port, root-inconsistent risk or unidirectional link failure. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
