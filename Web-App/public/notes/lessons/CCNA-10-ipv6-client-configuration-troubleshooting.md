# CCNA 200-301 v2.0 — Lesson 10: IPv6 Client Configuration Troubleshooting

> **Lesson 10** · Beginner · Network Infrastructure  
> **Learning approach:** Practical learning, from beginner to exam-ready.

IPv6 addressing can be configured manually or automatically. Learn what a valid address and default route look like, and why a link-local address alone is not proof of global reachability.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why IPv6 Client Configuration Troubleshooting matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding IPv6 Client Configuration Troubleshooting

IPv6 hosts normally create a link-local address automatically. Router Advertisements can provide prefix and default-router information for SLAAC; DHCPv6 can provide additional or managed configuration. The exam objective specifically names unicast addressing and modified EUI-64, so understand how to recognise those forms and troubleshoot prefix and assignment problems. A `/64` is a common LAN prefix. Do not treat every IPv6 address as publicly reachable: unique-local and link-local addresses have different scopes.

![IPv6 SLAAC](../diagrams/slaac.svg)

*Router advertises prefix; host builds its address.*

## 2. Let's work through an example

A client has `FE80::...` but no global unicast address. It can communicate with neighbours on the local link but may not have the addressing or default-router information needed for routed IPv6 communication.

## 3. IPv6 neighbour discovery

IPv4 commonly uses ARP to discover a neighbour's MAC address. IPv6 uses Neighbor Discovery Protocol (NDP), carried by ICMPv6. NDP supports functions such as discovering neighbours, router discovery and address resolution. Do not block ICMPv6 indiscriminately: essential IPv6 functions depend on it.

![IPv6 address types](../diagrams/ipv6-types.svg)

*Global unicast 2000::/3, unique local fc00::/7, link-local fe80::/10, multicast ff00::/8.*

## 4. Practical investigation

Use your own computer or an approved lab endpoint. These commands inspect configuration; they do not change it.

**Windows:**

```cmd
ipconfig /all
ping -6 ::1
route print -6
```

**Linux:**

```bash
ip -6 address show
ip -6 route show
ping -6 ::1
```

**Cisco IOS/IOS XE:**

```text
show ipv6 interface brief
show ipv6 interface
show ipv6 route
show running-config | include ipv6
```

When troubleshooting, check whether the interface is up, whether it has a link-local address, whether the expected global/unique-local address is present, whether the prefix is correct, and whether a route exists.

## 5. Cisco CLI / useful commands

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 6. Practical Lab 10 — IPv6 Client Configuration Troubleshooting

Now let's put the idea into practice.

In a simulator, configure a `/64` IPv6 subnet on two router interfaces and one client. Verify global and link-local addresses, neighbour discovery and route presence.

## 7. What can go wrong?

Check link state, prefix length, Router Advertisements, default route and whether the destination is in scope. A link-local ping may require an interface identifier. Verify that the address was not mistyped or assigned from the wrong prefix.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 8. Knowledge check — Lesson 10

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What protocol provides IPv6 neighbour discovery?

<details><summary>Reveal answer and explanation</summary>

NDP, carried by ICMPv6.

</details>

### Question 2

What is the main purpose of IPv6 Client Configuration Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Identify IPv6 unicast scope, recognise modified EUI-64, and troubleshoot missing prefix/default-router information.

</details>

### Question 3

Which commands or configuration evidence help you verify IPv6 Client Configuration Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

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

### Question 4

A fault occurs while working with IPv6 Client Configuration Troubleshooting. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Check link state, prefix length, Router Advertisements, default route and whether the destination is in scope. A link-local ping may require an interface identifier. Verify that the address was not mistyped or assigned from the wrong prefix.

</details>

## 9. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **IPv6 Client Configuration Troubleshooting**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

The Python `ipaddress` module supports IPv6 networks and addresses too. Use `IPv6Address.is_link_local` and `IPv6Network` to classify lab examples.

## Recommended video

**Jeremy’s IT Lab — IPv6 Addressing**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=IPv6+SLAAC+link+local+EUI-64+troubleshooting>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 10 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 31–33
- **Related lecture(s):** IPv6 (Parts 1–3)
- **Related lab(s):** Configuring IPv6 (Parts 1–3)
- **Alignment:** Strong match

Use Jeremy’s IPv6 configuration labs for hands-on address setup. PacketPath WB-10 adds SLAAC/client-side troubleshooting and checks for link-local, prefix and default-router information.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
