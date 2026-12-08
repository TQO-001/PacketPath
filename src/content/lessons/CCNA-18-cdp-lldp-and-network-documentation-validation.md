# Lesson 18 — CDP, LLDP and Network Documentation Validation

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** CDP, LLDP, neighbours, ports, documentation

## Where this fits

Network diagrams become trustworthy when they are checked against live neighbour information. CDP and LLDP help validate directly connected devices.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of CDP, LLDP and Network Documentation Validation in plain language.
- Describe the core behaviour: CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link information. Compare the reported local port, remote device ID, remote port and platform with the network diagram. Investigate mismatches instead of automatically rewriting the diagram.

## 2. Visualise it

![CDP, LLDP and Network Documentation Validation diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Your diagram says Switch A Gi1/0/24 connects to Switch B Gi1/0/48. CDP/LLDP output reports the neighbour on Gi1/0/23 and remote port Gi1/0/47. That is a documentation discrepancy to investigate, not permission to move cables.

## 4. Cisco CLI / useful commands

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Choose an approved lab pair of switches. Capture CDP and LLDP output and record local device/port, neighbour/port, platform and management address. Compare this with a simple diagram.

## 6. Troubleshooting

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is an excellent safe Python use case: parse approved neighbour outputs into Markdown tables and compare with your inventory. Start from saved command output rather than scanning the production network.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of CDP, LLDP and Network Documentation Validation?**

<details><summary>Reveal answer</summary>

Use CDP/LLDP output to validate a directly connected link and improve a network diagram.

</details>

**2. Which commands or configuration evidence help you verify CDP, LLDP and Network Documentation Validation?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

</details>

**3. A fault occurs while working with CDP, LLDP and Network Documentation Validation. What should you investigate first?**

<details><summary>Reveal answer</summary>

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist (selected automation concepts)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CDP+LLDP+network+discovery+Cisco+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **CDP, LLDP and Network Documentation Validation**.

Network diagrams become trustworthy when they are checked against live neighbour information. CDP and LLDP help validate directly connected devices.

The core idea is this: CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link information. Compare the reported local port, remote device ID, remote port and platform with the network diagram. Investigate mismatches instead of automatically rewriting the diagram.

[DEMO — show the diagram and worked example]

Let's make that practical. Your diagram says Switch A Gi1/0/24 connects to Switch B Gi1/0/48. CDP/LLDP output reports the neighbour on Gi1/0/23 and remote port Gi1/0/47. That is a documentation discrepancy to investigate, not permission to move cables.

For the lab, I'll follow this exercise: Choose an approved lab pair of switches. Capture CDP and LLDP output and record local device/port, neighbour/port, platform and management address. Compare this with a simple diagram. If something fails, I'll gather evidence before making changes: No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Use CDP/LLDP output to validate a directly connected link and improve a network diagram. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
