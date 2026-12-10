# CCNA 200-301 v2.0 — Lesson 33: Layer 2 Security II: DAI, Storm Control and RA Guard

> **Lesson 33** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

These controls reduce risks from forged ARP information, excessive Layer 2 traffic and unauthorised IPv6 Router Advertisements.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Layer 2 Security II: DAI, Storm Control and RA Guard matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Layer 2 Security II: DAI, Storm Control and RA Guard

Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router Advertisement messages on ports where routers should not be present. Each feature depends on correct topology and trust classification. DAI often requires DHCP snooping bindings for dynamic hosts, so sequencing and exceptions matter.

![DAI, storm control, RA guard](../diagrams/dai-storm.svg)

*Inspect ARP, rate-limit broadcast storms, block rogue router advertisements.*

## 2. Let's work through an example

A user-facing port should not advertise itself as an IPv6 router. RA Guard can block rogue Router Advertisements on that edge. DAI can reject an ARP packet whose IP-to-MAC claim does not match trusted bindings.

## 3. Dynamic ARP Inspection

DAI validates ARP packets against trusted information, often the DHCP snooping binding database. It can help prevent forged ARP information from being accepted on untrusted ports. Static-IP environments may need additional trusted bindings or carefully planned exceptions.

Conceptual configuration:

```text
ip arp inspection vlan 10
```

The DAI trust model must align with the topology. Do not enable it on production VLANs without validating static devices and DHCP snooping dependencies.

## 4. Storm control

Storm control monitors traffic levels such as broadcast, multicast or unknown unicast on an interface and can suppress traffic when configured thresholds are exceeded. It helps limit the impact of excessive traffic, but incorrect thresholds may suppress legitimate traffic.

## 5. IPv6 RA Guard

Router Advertisement Guard (RA Guard) helps control which ports are allowed to send IPv6 Router Advertisement messages. It is typically used to prevent an unauthorised endpoint from acting as an IPv6 router on an access network. Platform syntax and support differ; know the purpose and verify implementation guidance for the specific switch.

## 6. Cisco CLI / useful commands

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 7. Practical Lab 33 — Layer 2 Security II: DAI, Storm Control and RA Guard

Now let's put the idea into practice.

In a simulator or supported lab, draw the trust boundaries first. Configure DHCP snooping and DAI on a small VLAN, then inspect status and logs. Treat RA Guard and storm control as feature-recognition and verification exercises if the simulator does not support them.

## 8. What can go wrong?

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 9. Knowledge check — Lesson 33

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does DAI validate?

<details><summary>Reveal answer and explanation</summary>

ARP packets, often against trusted DHCP snooping bindings.

</details>

### Question 2

What type of IPv6 message does RA Guard control?

<details><summary>Reveal answer and explanation</summary>

Router Advertisement messages.

</details>

### Question 3

What is the main purpose of Layer 2 Security II: DAI, Storm Control and RA Guard?

<details><summary>Reveal answer and explanation</summary>

Explain what DAI, storm control and RA Guard protect, and diagnose their common misconfiguration symptoms.

</details>

### Question 4

Which commands or configuration evidence help you verify Layer 2 Security II: DAI, Storm Control and RA Guard?

<details><summary>Reveal answer and explanation</summary>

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

### Question 5

A fault occurs while working with Layer 2 Security II: DAI, Storm Control and RA Guard. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

</details>

## 10. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Layer 2 Security II: DAI, Storm Control and RA Guard**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can group security-related syslog events by feature/interface using a prepared log file.

## Recommended video

**Cisco CCNA v2.0 — DAI, Storm Control and RA Guard topic search**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Dynamic+ARP+Inspection+storm+control+RA+Guard+Cisco>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 33 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 51
- **Related lecture(s):** Dynamic ARP Inspection
- **Related lab(s):** Dynamic ARP Inspection
- **Alignment:** Partial match

Jeremy’s DAI lab is a direct match for DAI. The published outline does not list dedicated Storm Control or RA Guard labs, so PacketPath WB-33 is essential for those v2.0 items.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
