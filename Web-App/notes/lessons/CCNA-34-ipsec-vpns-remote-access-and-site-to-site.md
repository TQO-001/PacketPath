# CCNA 200-301 v2.0 — Lesson 34: IPsec VPNs: Remote Access and Site-to-Site

> **Lesson 34** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

IPsec protects IP communication across untrusted networks. Understand the use cases and the difference between tunnel and transport modes.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why IPsec VPNs: Remote Access and Site-to-Site matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding IPsec VPNs: Remote Access and Site-to-Site

A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay protection. Tunnel mode encapsulates an entire original IP packet inside a new IP packet; transport mode protects the payload while retaining the original IP header. Real deployments combine IKE negotiation, cryptographic policy, keys/certificates and routing. The v2.0 objective asks you to describe protocols and transport modes, not build a full enterprise VPN from scratch.

![IPsec site-to-site VPN](../diagrams/ipsec-tunnel.svg)

*Encrypted tunnel between two firewalls across the internet.*

## 2. Let's work through an example

A branch router establishes an IPsec tunnel to headquarters so traffic between two private subnets is protected over an untrusted WAN. A remote user may instead connect through a remote-access VPN client.

![IPsec modes](../diagrams/ipsec-modes.svg)

*Tunnel mode encrypts the whole original packet; transport mode protects the payload only.*

## 3. IPsec VPN overview

IPsec is a suite of protocols used to protect IP traffic. It can provide confidentiality, integrity, origin authentication and anti-replay protection depending on the selected algorithms and configuration.

- **Site-to-site VPN:** securely connects networks through VPN gateways.
- **Remote-access VPN:** connects an individual user's device to an organisation's network or services.
- **Tunnel mode:** protects the entire original IP packet by encapsulating it in a new packet; common for gateway-to-gateway VPNs.
- **Transport mode:** protects the payload of the original IP packet while retaining the original IP header; used in some host-to-host scenarios.

The CCNA objective asks you to describe the purpose and modes, not build a full production VPN. Real VPN design requires careful security, identity, routing and policy review.

## 4. Cisco CLI / useful commands

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 34 — IPsec VPNs: Remote Access and Site-to-Site

Now let's put the idea into practice.

Draw a site-to-site VPN and a remote-access VPN. Label the endpoints, protected traffic and whether the original packet is encapsulated. If a simulator supports IPsec, follow its guided lab with test networks only.

## 6. What can go wrong?

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 34

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is a site-to-site VPN?

<details><summary>Reveal answer and explanation</summary>

An encrypted/protected connection between networks through VPN gateways.

</details>

### Question 2

What is the main distinction between IPsec tunnel and transport modes?

<details><summary>Reveal answer and explanation</summary>

Tunnel mode encapsulates the original IP packet; transport mode protects the payload while retaining the original IP header.

</details>

### Question 3

What is the main purpose of IPsec VPNs: Remote Access and Site-to-Site?

<details><summary>Reveal answer and explanation</summary>

Compare remote-access and site-to-site VPNs and explain IPsec tunnel versus transport mode.

</details>

### Question 4

Which commands or configuration evidence help you verify IPsec VPNs: Remote Access and Site-to-Site?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

</details>

### Question 5

A fault occurs while working with IPsec VPNs: Remote Access and Site-to-Site. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **IPsec VPNs: Remote Access and Site-to-Site**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can summarise saved VPN status output for a lab report. Do not store keys, PSKs or certificates in source control.

## Recommended video

**Cisco CCNA v2.0 — IPsec VPN fundamentals topic search**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=IPsec+VPN+remote+access+site+to+site+transport+tunnel+mode>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPsec VPNs: Remote Access and Site-to-Site**.

IPsec protects IP communication across untrusted networks. Understand the use cases and the difference between tunnel and transport modes.

The core idea is this: A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay protection. Tunnel mode encapsulates an entire original IP packet inside a new IP packet; transport mode protects the payload while retaining the original IP header. Real deployments combine IKE negotiation, cryptographic policy, keys/certificates and routing. The v2.0 objective asks you to describe protocols and transport modes, not build a full enterprise VPN from scratch.

[DEMO — show the diagram and worked example]

Let's make that practical. A branch router establishes an IPsec tunnel to headquarters so traffic between two private subnets is protected over an untrusted WAN. A remote user may instead connect through a remote-access VPN client.

For the lab, I'll follow this exercise: Draw a site-to-site VPN and a remote-access VPN. Label the endpoints, protected traffic and whether the original packet is encapsulated. If a simulator supports IPsec, follow its guided lab with test networks only. If something fails, I'll gather evidence before making changes: Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Compare remote-access and site-to-site VPNs and explain IPsec tunnel versus transport mode. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 34 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 53 (adjacent topic)
- **Related lecture(s):** WAN Architectures / GRE Tunnels
- **Related lab(s):** GRE Tunnels (Day 53)
- **Alignment:** Partial match — not equivalent to IPsec

GRE tunnel practice is not an IPsec VPN lab. Use it only as WAN-tunnel background. PacketPath WB-34 is the primary resource for remote-access and site-to-site IPsec concepts and transport/tunnel modes.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
