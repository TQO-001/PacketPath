# Lesson 36 — SNMP and Network Monitoring

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** SNMP manager, agent, MIB, OID, polling, traps

## Where this fits

SNMP lets a monitoring system collect structured information from network devices and receive event notifications.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of SNMP and Network Monitoring in plain language.
- Describe the core behaviour: An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use community strings and do not provide strong encryption; SNMPv3 supports authentication and privacy features. Protect management access with ACLs, secure versions and management-plane separation. The CCNA v2.0 objective focuses on SNMP’s function in operations.

## 2. Visualise it

![SNMP and Network Monitoring diagram](../diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A monitoring system polls interface counters and device health data. It can track utilisation trends and detect interface errors. A trap may report an event such as an interface state change.

## 4. Cisco CLI / useful commands

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Sketch a monitoring manager and two agents. List five metrics you would monitor on a switch: interface state, errors, utilisation, CPU and memory. Explain what polling versus a trap does.

## 6. Troubleshooting

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can query a lab SNMP agent with a library later, but first learn manager/agent/MIB/OID and secure configuration principles.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of SNMP and Network Monitoring?**

<details><summary>Reveal answer</summary>

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations.

</details>

**2. Which commands or configuration evidence help you verify SNMP and Network Monitoring?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

</details>

**3. A fault occurs while working with SNMP and Network Monitoring. What should you investigate first?**

<details><summary>Reveal answer</summary>

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — SNMP network operations topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=SNMP+manager+agent+MIB+OID+network+monitoring>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **SNMP and Network Monitoring**.

SNMP lets a monitoring system collect structured information from network devices and receive event notifications.

The core idea is this: An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use community strings and do not provide strong encryption; SNMPv3 supports authentication and privacy features. Protect management access with ACLs, secure versions and management-plane separation. The CCNA v2.0 objective focuses on SNMP’s function in operations.

[DEMO — show the diagram and worked example]

Let's make that practical. A monitoring system polls interface counters and device health data. It can track utilisation trends and detect interface errors. A trap may report an event such as an interface state change.

For the lab, I'll follow this exercise: Sketch a monitoring manager and two agents. List five metrics you would monitor on a switch: interface state, errors, utilisation, CPU and memory. Explain what polling versus a trap does. If something fails, I'll gather evidence before making changes: Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
