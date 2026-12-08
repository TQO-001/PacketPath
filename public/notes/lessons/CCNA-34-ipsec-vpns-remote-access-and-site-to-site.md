# Lesson 34 — IPsec VPNs: Remote Access and Site-to-Site

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** IPsec, remote access, site-to-site, tunnel/transport

## Where this fits

IPsec protects IP communication across untrusted networks. Understand the use cases and the difference between tunnel and transport modes.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPsec VPNs: Remote Access and Site-to-Site in plain language.
- Describe the core behaviour: A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay protection. Tunnel mode encapsulates an entire original IP packet inside a new IP packet; transport mode protects the payload while retaining the original IP header. Real deployments combine IKE negotiation, cryptographic policy, keys/certificates and routing. The v2.0 objective asks you to describe protocols and transport modes, not build a full enterprise VPN from scratch.

## 2. Visualise it

![IPsec VPNs: Remote Access and Site-to-Site diagram](../diagrams/routing.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A branch router establishes an IPsec tunnel to headquarters so traffic between two private subnets is protected over an untrusted WAN. A remote user may instead connect through a remote-access VPN client.

## 4. Cisco CLI / useful commands

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Draw a site-to-site VPN and a remote-access VPN. Label the endpoints, protected traffic and whether the original packet is encapsulated. If a simulator supports IPsec, follow its guided lab with test networks only.

## 6. Troubleshooting

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can summarise saved VPN status output for a lab report. Do not store keys, PSKs or certificates in source control.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPsec VPNs: Remote Access and Site-to-Site?**

<details><summary>Reveal answer</summary>

Compare remote-access and site-to-site VPNs and explain IPsec tunnel versus transport mode.

</details>

**2. Which commands or configuration evidence help you verify IPsec VPNs: Remote Access and Site-to-Site?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

</details>

**3. A fault occurs while working with IPsec VPNs: Remote Access and Site-to-Site. What should you investigate first?**

<details><summary>Reveal answer</summary>

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — IPsec VPN fundamentals topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=IPsec+VPN+remote+access+site+to+site+transport+tunnel+mode>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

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


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
