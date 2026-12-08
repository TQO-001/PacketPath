# Lesson 33 — Layer 2 Security II: DAI, Storm Control and RA Guard

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** Dynamic ARP Inspection, storm control, RA Guard

## Where this fits

These controls reduce risks from forged ARP information, excessive Layer 2 traffic and unauthorised IPv6 Router Advertisements.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 Security II: DAI, Storm Control and RA Guard in plain language.
- Describe the core behaviour: Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router Advertisement messages on ports where routers should not be present. Each feature depends on correct topology and trust classification. DAI often requires DHCP snooping bindings for dynamic hosts, so sequencing and exceptions matter.

## 2. Visualise it

![Layer 2 Security II: DAI, Storm Control and RA Guard diagram](../diagrams/acl-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A user-facing port should not advertise itself as an IPv6 router. RA Guard can block rogue Router Advertisements on that edge. DAI can reject an ARP packet whose IP-to-MAC claim does not match trusted bindings.

## 4. Cisco CLI / useful commands

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator or supported lab, draw the trust boundaries first. Configure DHCP snooping and DAI on a small VLAN, then inspect status and logs. Treat RA Guard and storm control as feature-recognition and verification exercises if the simulator does not support them.

## 6. Troubleshooting

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can group security-related syslog events by feature/interface using a prepared log file.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 Security II: DAI, Storm Control and RA Guard?**

<details><summary>Reveal answer</summary>

Explain what DAI, storm control and RA Guard protect, and diagnose their common misconfiguration symptoms.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 Security II: DAI, Storm Control and RA Guard?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

</details>

**3. A fault occurs while working with Layer 2 Security II: DAI, Storm Control and RA Guard. What should you investigate first?**

<details><summary>Reveal answer</summary>

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — DAI, Storm Control and RA Guard topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Dynamic+ARP+Inspection+storm+control+RA+Guard+Cisco>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 Security II: DAI, Storm Control and RA Guard**.

These controls reduce risks from forged ARP information, excessive Layer 2 traffic and unauthorised IPv6 Router Advertisements.

The core idea is this: Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router Advertisement messages on ports where routers should not be present. Each feature depends on correct topology and trust classification. DAI often requires DHCP snooping bindings for dynamic hosts, so sequencing and exceptions matter.

[DEMO — show the diagram and worked example]

Let's make that practical. A user-facing port should not advertise itself as an IPv6 router. RA Guard can block rogue Router Advertisements on that edge. DAI can reject an ARP packet whose IP-to-MAC claim does not match trusted bindings.

For the lab, I'll follow this exercise: In a simulator or supported lab, draw the trust boundaries first. Configure DHCP snooping and DAI on a small VLAN, then inspect status and logs. Treat RA Guard and storm control as feature-recognition and verification exercises if the simulator does not support them. If something fails, I'll gather evidence before making changes: DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain what DAI, storm control and RA Guard protect, and diagnose their common misconfiguration symptoms. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
