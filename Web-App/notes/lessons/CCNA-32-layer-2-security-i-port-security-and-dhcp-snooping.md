# CCNA 200-301 v2.0 — Lesson 32: Layer 2 Security I: Port Security and DHCP Snooping

> **Lesson 32** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Layer 2 security features protect access ports and DHCP services against common local-network abuse and misconfiguration.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Layer 2 Security I: Port Security and DHCP Snooping matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Layer 2 Security I: Port Security and DHCP Snooping

Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP messages on untrusted ports and builds a binding table; trusted uplinks are treated differently from untrusted edge ports. A wrong trust boundary can block valid DHCP or allow rogue server responses. These controls require accurate topology knowledge.

![Port security and DHCP snooping](../diagrams/port-security.svg)

*Trusted uplink; untrusted access ports with max MAC limit.*

## 2. Let's work through an example

A rogue DHCP server connected to an edge port should not be allowed to send Offer/Acknowledge messages to clients. DHCP snooping marks user-facing ports untrusted and only authorised paths trusted.

## 3. Why Layer 2 security matters

The access layer connects endpoints to the network. If an endpoint or unauthorised device can manipulate local network control traffic, it may disrupt connectivity or impersonate another device. Layer 2 protections reduce specific risks, but they must be designed and monitored. No single feature makes a network secure by itself.

## 4. Port security

Port security limits which source MAC addresses are permitted on a switch port. Depending on platform, it can use static entries, sticky learning or a maximum number of learned addresses. Violation behaviour may restrict, protect or shut down a port.

Lab example:

```text
interface gigabitEthernet 1/0/5
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
```

Sticky learning stores observed MAC addresses in the running configuration; save the configuration only if that is part of the approved lab exercise. Exact support and defaults vary.

Verification:

```text
show port-security
show port-security interface gigabitEthernet 1/0/5
show mac address-table
```

![Port security violation modes](../diagrams/port-security-violation.svg)

*What protect, restrict and shutdown do when a violation occurs.*

## 5. DHCP snooping

DHCP snooping helps protect against unauthorised DHCP servers. It classifies switch ports as trusted or untrusted. DHCP server messages are normally accepted only from trusted ports; client-facing ports are commonly untrusted. The switch can build a binding table containing IP-to-MAC, VLAN and port information.

Conceptual lab configuration:

```text
ip dhcp snooping
ip dhcp snooping vlan 10
interface gigabitEthernet 1/0/24
 ip dhcp snooping trust
```

Only mark the actual authorised DHCP-server-facing/uplink path as trusted according to the design. Trusting the wrong port can defeat the protection.

## 6. Operational thinking

Before enabling a Layer 2 security feature, identify which port is connected to which device, whether the endpoint uses DHCP or static addressing, whether the link is an uplink or edge port, and what the expected behaviour is. Keep a rollback plan and monitor logs and counters.

## 7. Cisco CLI / useful commands

```text
show port-security
show port-security interface gigabitEthernet 1/0/10
show ip dhcp snooping
show ip dhcp snooping binding
show logging
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 8. Practical Lab 32 — Layer 2 Security I: Port Security and DHCP Snooping

Now let's put the idea into practice.

Use a lab with one client, one legitimate DHCP server and a simulated rogue server. Configure DHCP snooping and inspect the binding table. Separately configure a port-security MAC limit on one lab edge port.

### Extended lab

In a simulator or isolated managed switch:

1. Configure port security on an endpoint port and verify learned MACs.
2. Enable DHCP snooping for a lab VLAN and designate only the lab DHCP-server-facing port as trusted.
3. Inspect the binding table.
4. Study DAI's relationship to the binding table.
5. Review a sample storm-control configuration and discuss its threshold behaviour.
6. Identify which lab ports should be protected by RA Guard.

Do not deliberately spoof addresses or create disruptive traffic on a real network. Use simulated events and approved test devices.

## 9. What can go wrong?

A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 10. Knowledge check — Lesson 32

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does port security limit?

<details><summary>Reveal answer and explanation</summary>

The source MAC addresses permitted on a switch port.

</details>

### Question 2

What is the purpose of DHCP snooping?

<details><summary>Reveal answer and explanation</summary>

Helps prevent unauthorised DHCP server messages.

</details>

### Question 3

Which ports are usually untrusted in DHCP snooping?

<details><summary>Reveal answer and explanation</summary>

Client-facing access ports.

</details>

### Question 4

What information can a DHCP snooping binding table contain?

<details><summary>Reveal answer and explanation</summary>

IP address, MAC address, VLAN and interface binding information.

</details>

## 11. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Layer 2 Security I: Port Security and DHCP Snooping**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can inspect saved port-security and DHCP-snooping outputs to produce a compliance report for a lab switch.

## Recommended video

**Jeremy’s IT Lab — Port Security / DHCP Snooping**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+port+security+DHCP+snooping+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

Layer 2 security focuses on protecting the access layer, where devices connect to switches.

Port security limits which MAC addresses a port can learn. DHCP snooping helps prevent rogue DHCP servers by distinguishing trusted from untrusted ports. Dynamic ARP Inspection can validate ARP messages against binding information. Storm control limits excessive broadcast, multicast or unknown-unicast traffic. RA Guard controls IPv6 Router Advertisements on protected ports.

These features depend on a correct understanding of the topology. If you accidentally trust an endpoint port or apply a threshold that is too aggressive, you can create the outage you're trying to prevent.

Always verify the port role, addressing method, dependencies and rollback plan. Next, we'll cover wireless networking, virtualisation and client troubleshooting.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 32 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 49–50
- **Related lecture(s):** Port Security; DHCP Snooping
- **Related lab(s):** Port Security (Day 49); DHCP Snooping (Day 50)
- **Alignment:** Strong match

Direct match for both features. PacketPath WB-32 puts them into one access-layer security scenario and adds a trust-boundary troubleshooting angle.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
