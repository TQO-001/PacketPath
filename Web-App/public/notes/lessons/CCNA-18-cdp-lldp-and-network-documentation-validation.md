# CCNA 200-301 v2.0 — Lesson 18: CDP, LLDP and Network Documentation Validation

> **Lesson 18** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Network diagrams become trustworthy when they are checked against live neighbour information. CDP and LLDP help validate directly connected devices.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why CDP, LLDP and Network Documentation Validation matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding CDP, LLDP and Network Documentation Validation

CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link information. Compare the reported local port, remote device ID, remote port and platform with the network diagram. Investigate mismatches instead of automatically rewriting the diagram.

![CDP and LLDP neighbours](../diagrams/neighbour-discovery.svg)

*Switches advertise name and port to directly connected neighbours.*

## 2. Let's work through an example

Your diagram says Switch A Gi1/0/24 connects to Switch B Gi1/0/48. CDP/LLDP output reports the neighbour on Gi1/0/23 and remote port Gi1/0/47. That is a documentation discrepancy to investigate, not permission to move cables.

![CDP vs LLDP](../diagrams/cdp-lldp.svg)

*Comparison of CDP and LLDP.*

## 3. CDP and LLDP

CDP (Cisco Discovery Protocol) is Cisco's Layer 2 neighbour discovery protocol. LLDP (Link Layer Discovery Protocol) is an open standard. They advertise selected device and port information to directly connected neighbours.

Useful commands:

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
```

Use discovery output to validate switch names, local interfaces, neighbour interfaces and device capabilities. Discovery protocols are useful evidence, but they do not replace physical verification or a controlled documentation process. Consider security policies before enabling them on untrusted ports.

## 4. Cisco CLI / useful commands

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 18 — CDP, LLDP and Network Documentation Validation

Now let's put the idea into practice.

Choose an approved lab pair of switches. Capture CDP and LLDP output and record local device/port, neighbour/port, platform and management address. Compare this with a simple diagram.

## 6. What can go wrong?

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 18

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is the difference between CDP and LLDP?

<details><summary>Reveal answer and explanation</summary>

CDP is Cisco proprietary; LLDP is an open standard.

</details>

### Question 2

What is the main purpose of CDP, LLDP and Network Documentation Validation?

<details><summary>Reveal answer and explanation</summary>

Use CDP/LLDP output to validate a directly connected link and improve a network diagram.

</details>

### Question 3

Which commands or configuration evidence help you verify CDP, LLDP and Network Documentation Validation?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

</details>

### Question 4

A fault occurs while working with CDP, LLDP and Network Documentation Validation. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **CDP, LLDP and Network Documentation Validation**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

This is an excellent safe Python use case: parse approved neighbour outputs into Markdown tables and compare with your inventory. Start from saved command output rather than scanning the production network.

## Recommended video

**David Bombal — Python for Network Engineers playlist (selected automation concepts)**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=CDP+LLDP+network+discovery+Cisco+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 18 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 36
- **Related lecture(s):** CDP & LLDP
- **Related lab(s):** CDP & LLDP
- **Alignment:** Strong match

Use Jeremy’s lab to inspect neighbour discovery. Then use PacketPath WB-18 to validate real-looking port IDs and compare discovered links with a network diagram.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
