# CCNA 200-301 v2.0 — Lesson 26: First-Hop Redundancy: HSRP and VRRP

> **Lesson 26** · Beginner · IP Routing  
> **Learning approach:** Practical learning, from beginner to exam-ready.

A default gateway can become a single point of failure. First-hop redundancy protocols provide a virtual gateway shared by multiple routers.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why First-Hop Redundancy: HSRP and VRRP matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding First-Hop Redundancy: HSRP and VRRP

HSRP is Cisco-developed; VRRP is an open standard. Multiple Layer 3 devices participate in a group and present a virtual IP address to hosts. One device forwards as the active/master router while another is ready to take over. Hosts continue using the virtual gateway rather than changing their configured gateway when a failover occurs. The v2.0 objective asks you to interpret operational status, so recognise roles, group and virtual IP from output.

![HSRP virtual IP](../diagrams/hsrp-vip.svg)

*Two routers share a virtual gateway IP; one active, one standby.*

## 2. Let's work through an example

Hosts in VLAN 10 use `192.168.10.1` as their gateway. Two routers have physical addresses `.2` and `.3` and share the virtual gateway `.1`. If the active device fails, the standby can take over.

![HSRP vs VRRP](../diagrams/hsrp-vrrp.svg)

*Comparison of HSRP and VRRP terminology and standards.*

## 3. First-hop redundancy

Hosts normally have one default gateway. If that gateway fails, hosts may lose access to other networks even when another router is available. First Hop Redundancy Protocols provide a virtual default gateway shared by multiple routers.

**HSRP** is Cisco's Hot Standby Router Protocol. It commonly has an active router forwarding traffic and a standby router ready to take over. Hosts use a virtual IP address and associated virtual MAC address.

**VRRP** is an open standard for router redundancy. It uses a master router and backup routers. The exact terminology and election behaviour differ from HSRP.

The CCNA objective expects you to interpret operational status. Be able to identify which router is active/master, standby/backup, the virtual IP and whether the group is healthy.

Useful commands include:

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

Command availability depends on platform and feature support.

## 4. Cisco CLI / useful commands

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 26 — First-Hop Redundancy: HSRP and VRRP

Now let's put the idea into practice.

Use Packet Tracer or a lab image that supports HSRP. Configure a simple group between two routers, verify active/standby status and simulate a controlled failure in the lab.

## 6. What can go wrong?

If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 26

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is the purpose of HSRP/VRRP?

<details><summary>Reveal answer and explanation</summary>

Provides a resilient virtual default gateway through router redundancy.

</details>

### Question 2

What is the main purpose of First-Hop Redundancy: HSRP and VRRP?

<details><summary>Reveal answer and explanation</summary>

Interpret HSRP and VRRP status and explain how a virtual default gateway improves resilience.

</details>

### Question 3

Which commands or configuration evidence help you verify First-Hop Redundancy: HSRP and VRRP?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

</details>

### Question 4

A fault occurs while working with First-Hop Redundancy: HSRP and VRRP. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **First-Hop Redundancy: HSRP and VRRP**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can compare FHRP snapshots against expected active/standby roles and report an unexpected role change.

## Recommended video

**Jeremy’s IT Lab — First Hop Redundancy Protocols**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=HSRP+VRRP+first+hop+redundancy+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **First-Hop Redundancy: HSRP and VRRP**.

A default gateway can become a single point of failure. First-hop redundancy protocols provide a virtual gateway shared by multiple routers.

The core idea is this: HSRP is Cisco-developed; VRRP is an open standard. Multiple Layer 3 devices participate in a group and present a virtual IP address to hosts. One device forwards as the active/master router while another is ready to take over. Hosts continue using the virtual gateway rather than changing their configured gateway when a failover occurs. The v2.0 objective asks you to interpret operational status, so recognise roles, group and virtual IP from output.

[DEMO — show the diagram and worked example]

Let's make that practical. Hosts in VLAN 10 use 192.168.10.1 as their gateway. Two routers have physical addresses .2 and .3 and share the virtual gateway .1. If the active device fails, the standby can take over.

For the lab, I'll follow this exercise: Use Packet Tracer or a lab image that supports HSRP. Configure a simple group between two routers, verify active/standby status and simulate a controlled failure in the lab. If something fails, I'll gather evidence before making changes: If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Interpret HSRP and VRRP status and explain how a virtual default gateway improves resilience. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 26 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 29
- **Related lecture(s):** First Hop Redundancy Protocols
- **Related lab(s):** Configuring HSRP
- **Alignment:** Partial match

Jeremy’s Day 29 lab is an HSRP match. The published outline does not list a separate VRRP lab, so use PacketPath WB-26 for VRRP comparison and operational-state interpretation.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
