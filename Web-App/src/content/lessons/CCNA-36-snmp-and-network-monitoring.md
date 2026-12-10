# CCNA 200-301 v2.0 — Lesson 36: SNMP and Network Monitoring

> **Lesson 36** · Beginner · AI and Network Operations and Management  
> **Learning approach:** Practical learning, from beginner to exam-ready.

SNMP lets a monitoring system collect structured information from network devices and receive event notifications.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why SNMP and Network Monitoring matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding SNMP and Network Monitoring

An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use community strings and do not provide strong encryption; SNMPv3 supports authentication and privacy features. Protect management access with ACLs, secure versions and management-plane separation. The CCNA v2.0 objective focuses on SNMP’s function in operations.

![SNMP](../diagrams/snmp.svg)

*Manager polls agents and receives traps.*

## 2. Let's work through an example

A monitoring system polls interface counters and device health data. It can track utilisation trends and detect interface errors. A trap may report an event such as an interface state change.

![SNMP versions](../diagrams/snmp-versions.svg)

*SNMP version security comparison.*

## 3. SNMP

Simple Network Management Protocol is used to monitor and sometimes manage network devices. Common concepts include:

- **Manager/NMS:** monitoring platform that queries or receives events.
- **Agent:** software on a managed device.
- **MIB:** Management Information Base describing managed objects.
- **OID:** Object Identifier for a particular value.
- **GET/GETNEXT/GETBULK:** request operations.
- **SET:** changes a value where permitted.
- **Trap/Inform:** event notifications from a device.

SNMPv1/v2c use community strings and do not provide the security properties of SNMPv3. SNMPv3 supports authentication and privacy options. Prefer secure, approved versions and restrict management access.

## 4. Cisco CLI / useful commands

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 36 — SNMP and Network Monitoring

Now let's put the idea into practice.

Sketch a monitoring manager and two agents. List five metrics you would monitor on a switch: interface state, errors, utilisation, CPU and memory. Explain what polling versus a trap does.

### Extended lab

1. Inspect `show logging` on an approved lab device.
2. Identify message severity numbers and meanings.
3. Review a sample SNMP diagram and identify manager, agent, MIB and OID.
4. Run a read-only Ansible playbook against a lab device or sample inventory.
5. Give an AI tool sanitised command output and ask for evidence-based troubleshooting hypotheses. Verify each claim yourself.
6. Record what data you excluded and how you validated the recommendation.

## 6. What can go wrong?

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 36

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does SNMP monitor or manage?

<details><summary>Reveal answer and explanation</summary>

Managed devices and their operational values/events.

</details>

### Question 2

What is an OID?

<details><summary>Reveal answer and explanation</summary>

Object Identifier for a managed object.

</details>

### Question 3

What is the main purpose of SNMP and Network Monitoring?

<details><summary>Reveal answer and explanation</summary>

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations.

</details>

### Question 4

Which commands or configuration evidence help you verify SNMP and Network Monitoring?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

</details>

### Question 5

A fault occurs while working with SNMP and Network Monitoring. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **SNMP and Network Monitoring**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can query a lab SNMP agent with a library later, but first learn manager/agent/MIB/OID and secure configuration principles.

## Recommended video

**Cisco CCNA v2.0 — SNMP network operations topic search**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=SNMP+manager+agent+MIB+OID+network+monitoring>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

Modern networks are too large to manage one device at a time forever. Network management can be device-based, cloud-based, controller-based or automation-based. Infrastructure as Code takes that further by describing desired state in files that can be reviewed and version controlled.

SNMP helps monitoring platforms collect device information and receive events. Syslog centralises messages. Remember severity levels: zero is the most severe, seven is debugging.

Ansible automates repeatable tasks, often using inventories and YAML playbooks. Start with read-only commands, review the result and keep credentials protected.

AI can help summarise logs or suggest troubleshooting steps, but it can hallucinate. Agentic systems that can take actions need even stronger permissions and approval boundaries. Never feed an unapproved system secrets or sensitive network data.

The rule is simple: AI can assist the engineer, but the engineer remains responsible for validation. Next, we'll bring the topics together in integrated labs and exam preparation.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 36 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 40
- **Related lecture(s):** SNMP
- **Related lab(s):** SNMP
- **Alignment:** Strong match

Direct match. Use Jeremy’s SNMP lab, then PacketPath WB-36 to distinguish manager, agent, MIB, OID, polling, traps and versions.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
