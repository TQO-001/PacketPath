# Lesson 19 — Spanning Tree and Rapid PVST+ Fundamentals

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** STP, root bridge, root port, designated port, rapid PVST+

## Where this fits

Redundant Layer 2 links can create loops. Spanning Tree keeps redundancy while preventing a forwarding loop.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Spanning Tree and Rapid PVST+ Fundamentals in plain language.
- Describe the core behaviour: A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root. Each segment has a designated port that forwards toward that segment; redundant paths can be placed into a non-forwarding/discarding role. Rapid PVST+ runs a spanning-tree instance per VLAN with faster convergence behaviour than classic STP. Know root bridge, root port, designated port and alternate port roles.

## 2. Visualise it

![Spanning Tree and Rapid PVST+ Fundamentals diagram](../diagrams/stpfabric.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

In a triangle of three switches, STP elects one root bridge and selects the best forwarding paths. One redundant link is not used for normal data forwarding, but it remains available if the active path fails.

## 4. Cisco CLI / useful commands

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a triangle of three switches in Packet Tracer. Observe the root bridge and port roles. Change bridge priority in the lab and observe root election changes.

## 6. Troubleshooting

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can compare saved `show spanning-tree` snapshots and alert when the root bridge changes unexpectedly. No automated topology change is needed.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Spanning Tree and Rapid PVST+ Fundamentals?**

<details><summary>Reveal answer</summary>

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+.

</details>

**2. Which commands or configuration evidence help you verify Spanning Tree and Rapid PVST+ Fundamentals?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

</details>

**3. A fault occurs while working with Spanning Tree and Rapid PVST+ Fundamentals. What should you investigate first?**

<details><summary>Reveal answer</summary>

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Spanning Tree Protocol / Rapid STP**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Rapid+PVST+spanning+tree+root+bridge+ports+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Spanning Tree and Rapid PVST+ Fundamentals**.

Redundant Layer 2 links can create loops. Spanning Tree keeps redundancy while preventing a forwarding loop.

The core idea is this: A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root. Each segment has a designated port that forwards toward that segment; redundant paths can be placed into a non-forwarding/discarding role. Rapid PVST+ runs a spanning-tree instance per VLAN with faster convergence behaviour than classic STP. Know root bridge, root port, designated port and alternate port roles.

[DEMO — show the diagram and worked example]

Let's make that practical. In a triangle of three switches, STP elects one root bridge and selects the best forwarding paths. One redundant link is not used for normal data forwarding, but it remains available if the active path fails.

For the lab, I'll follow this exercise: Build a triangle of three switches in Packet Tracer. Observe the root bridge and port roles. Change bridge priority in the lab and observe root election changes. If something fails, I'll gather evidence before making changes: Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
