# Lesson 32 — Layer 2 Security I: Port Security and DHCP Snooping

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** port security, sticky MAC, DHCP snooping, trusted ports

## Where this fits

Layer 2 security features protect access ports and DHCP services against common local-network abuse and misconfiguration.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 Security I: Port Security and DHCP Snooping in plain language.
- Describe the core behaviour: Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP messages on untrusted ports and builds a binding table; trusted uplinks are treated differently from untrusted edge ports. A wrong trust boundary can block valid DHCP or allow rogue server responses. These controls require accurate topology knowledge.

## 2. Visualise it

![Layer 2 Security I: Port Security and DHCP Snooping diagram](../diagrams/acl-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A rogue DHCP server connected to an edge port should not be allowed to send Offer/Acknowledge messages to clients. DHCP snooping marks user-facing ports untrusted and only authorised paths trusted.

## 4. Cisco CLI / useful commands

```text
show port-security
show port-security interface gigabitEthernet 1/0/10
show ip dhcp snooping
show ip dhcp snooping binding
show logging
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a lab with one client, one legitimate DHCP server and a simulated rogue server. Configure DHCP snooping and inspect the binding table. Separately configure a port-security MAC limit on one lab edge port.

## 6. Troubleshooting

A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can inspect saved port-security and DHCP-snooping outputs to produce a compliance report for a lab switch.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 Security I: Port Security and DHCP Snooping?**

<details><summary>Reveal answer</summary>

Explain and verify port security and DHCP snooping in an isolated lab.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 Security I: Port Security and DHCP Snooping?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show port-security
show port-security interface gigabitEthernet 1/0/10
show ip dhcp snooping
show ip dhcp snooping binding
show logging
```

</details>

**3. A fault occurs while working with Layer 2 Security I: Port Security and DHCP Snooping. What should you investigate first?**

<details><summary>Reveal answer</summary>

A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Port Security / DHCP Snooping**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+port+security+DHCP+snooping+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 Security I: Port Security and DHCP Snooping**.

Layer 2 security features protect access ports and DHCP services against common local-network abuse and misconfiguration.

The core idea is this: Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP messages on untrusted ports and builds a binding table; trusted uplinks are treated differently from untrusted edge ports. A wrong trust boundary can block valid DHCP or allow rogue server responses. These controls require accurate topology knowledge.

[DEMO — show the diagram and worked example]

Let's make that practical. A rogue DHCP server connected to an edge port should not be allowed to send Offer/Acknowledge messages to clients. DHCP snooping marks user-facing ports untrusted and only authorised paths trusted.

For the lab, I'll follow this exercise: Use a lab with one client, one legitimate DHCP server and a simulated rogue server. Configure DHCP snooping and inspect the binding table. Separately configure a port-security MAC limit on one lab edge port. If something fails, I'll gather evidence before making changes: A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain and verify port security and DHCP snooping in an isolated lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
