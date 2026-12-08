# Lesson 10 — IPv6 Client Configuration Troubleshooting

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** IPv6 unicast, SLAAC, link-local, EUI-64, prefix

## Where this fits

IPv6 addressing can be configured manually or automatically. Learn what a valid address and default route look like, and why a link-local address alone is not proof of global reachability.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv6 Client Configuration Troubleshooting in plain language.
- Describe the core behaviour: IPv6 hosts normally create a link-local address automatically. Router Advertisements can provide prefix and default-router information for SLAAC; DHCPv6 can provide additional or managed configuration. The exam objective specifically names….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

IPv6 hosts normally create a link-local address automatically. Router Advertisements can provide prefix and default-router information for SLAAC; DHCPv6 can provide additional or managed configuration. The exam objective specifically names unicast addressing and modified EUI-64, so understand how to recognise those forms and troubleshoot prefix and assignment problems. A `/64` is a common LAN prefix. Do not treat every IPv6 address as publicly reachable: unique-local and link-local addresses have different scopes.

## 2. Visualise it

![IPv6 Client Configuration Troubleshooting diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A client has `FE80::...` but no global unicast address. It can communicate with neighbours on the local link but may not have the addressing or default-router information needed for routed IPv6 communication.

## 4. Cisco CLI / useful commands

Windows
```powershell
ipconfig /all
route print -6
ping -6 <ipv6-address>
```
Cisco IOS
```text
show ipv6 interface brief
show ipv6 neighbors
show ipv6 route
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator, configure a `/64` IPv6 subnet on two router interfaces and one client. Verify global and link-local addresses, neighbour discovery and route presence.

## 6. Troubleshooting

Check link state, prefix length, Router Advertisements, default route and whether the destination is in scope. A link-local ping may require an interface identifier. Verify that the address was not mistyped or assigned from the wrong prefix.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

The Python `ipaddress` module supports IPv6 networks and addresses too. Use `IPv6Address.is_link_local` and `IPv6Network` to classify lab examples.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv6 Client Configuration Troubleshooting?**

<details><summary>Reveal answer</summary>

Identify IPv6 unicast scope, recognise modified EUI-64, and troubleshoot missing prefix/default-router information.

</details>

**2. Which commands or configuration evidence help you verify IPv6 Client Configuration Troubleshooting?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
route print -6
ping -6 <ipv6-address>
```
Cisco IOS
```text
show ipv6 interface brief
show ipv6 neighbors
show ipv6 route
```

</details>

**3. A fault occurs while working with IPv6 Client Configuration Troubleshooting. What should you investigate first?**

<details><summary>Reveal answer</summary>

Check link state, prefix length, Router Advertisements, default route and whether the destination is in scope. A link-local ping may require an interface identifier. Verify that the address was not mistyped or assigned from the wrong prefix.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — IPv6 Addressing**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=IPv6+SLAAC+link+local+EUI-64+troubleshooting>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv6 Client Configuration Troubleshooting**.

IPv6 addressing can be configured manually or automatically. Learn what a valid address and default route look like, and why a link-local address alone is not proof of global reachability.

The core idea is this: IPv6 hosts normally create a link-local address automatically. Router Advertisements can provide prefix and default-router information for SLAAC; DHCPv6 can provide additional or managed configuration. The exam objective specifically names unicast addressing and modified EUI-64, so understand how to recognise those forms and troubleshoot prefix and assignment problems. A /64 is a common LAN prefix. Do not treat every IPv6 address as publicly reachable: unique-local and link-local addresses have different scopes.

[DEMO — show the diagram and worked example]

Let's make that practical. A client has FE80::... but no global unicast address. It can communicate with neighbours on the local link but may not have the addressing or default-router information needed for routed IPv6 communication.

For the lab, I'll follow this exercise: In a simulator, configure a /64 IPv6 subnet on two router interfaces and one client. Verify global and link-local addresses, neighbour discovery and route presence. If something fails, I'll gather evidence before making changes: Check link state, prefix length, Router Advertisements, default route and whether the destination is in scope. A link-local ping may require an interface identifier. Verify that the address was not mistyped or assigned from the wrong prefix.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Identify IPv6 unicast scope, recognise modified EUI-64, and troubleshoot missing prefix/default-router information. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
