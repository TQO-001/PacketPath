# Lesson 23 — IPv4 and IPv6 Static Routing

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** static route, default, network, host, floating static

## Where this fits

Static routes are manually configured paths. They are predictable and useful for simple networks, defaults and backup paths.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv4 and IPv6 Static Routing in plain language.
- Describe the core behaviour: An IPv4 static route identifies a destination prefix and a next hop or exit interface. IPv6 static routing follows the same general principle with IPv6 prefixes and next hops. A network route reaches a subnet; a host route reaches one….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

An IPv4 static route identifies a destination prefix and a next hop or exit interface. IPv6 static routing follows the same general principle with IPv6 prefixes and next hops. A network route reaches a subnet; a host route reaches one address (`/32` for IPv4, `/128` for IPv6); a default route matches everything else. A floating static route uses a higher administrative distance so it is installed only when the preferred route is unavailable. Use a next hop that the router can resolve.

## 2. Visualise it

![IPv4 and IPv6 Static Routing diagram](../diagrams/routing.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Router A has a primary route to a remote site through Router B. A floating static route through Router C has a higher AD. If the primary route disappears, the backup can be installed.

## 4. Cisco CLI / useful commands

```text
ip route 192.168.20.0 255.255.255.0 10.0.12.2
ip route 0.0.0.0 0.0.0.0 10.0.12.2
ip route 192.168.20.10 255.255.255.255 10.0.12.2
ip route 192.168.20.0 255.255.255.0 10.0.13.2 200
show ip route static
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build two routers and two LANs. Configure a network route and a default route; then add a floating static route through a second path. Disconnect the primary lab path and verify route selection. Repeat with a simple IPv6 static route.

## 6. Troubleshooting

A route can be configured but not installed if its next hop cannot be resolved or the exit path is down. Verify both sides have return routes. Use the exact mask/prefix, not just the network’s first address.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can validate a route inventory and check that next-hop IPs are syntactically valid and belong to an expected transit subnet.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv4 and IPv6 Static Routing?**

<details><summary>Reveal answer</summary>

Configure and troubleshoot IPv4/IPv6 default, network, host and floating static routes.

</details>

**2. Which commands or configuration evidence help you verify IPv4 and IPv6 Static Routing?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
ip route 192.168.20.0 255.255.255.0 10.0.12.2
ip route 0.0.0.0 0.0.0.0 10.0.12.2
ip route 192.168.20.10 255.255.255.255 10.0.12.2
ip route 192.168.20.0 255.255.255.0 10.0.13.2 200
show ip route static
```

</details>

**3. A fault occurs while working with IPv4 and IPv6 Static Routing. What should you investigate first?**

<details><summary>Reveal answer</summary>

A route can be configured but not installed if its next hop cannot be resolved or the exit path is down. Verify both sides have return routes. Use the exact mask/prefix, not just the network’s first address.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Static Routing**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+IPv4+IPv6+static+routes+floating+default+route+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv4 and IPv6 Static Routing**.

Static routes are manually configured paths. They are predictable and useful for simple networks, defaults and backup paths.

The core idea is this: An IPv4 static route identifies a destination prefix and a next hop or exit interface. IPv6 static routing follows the same general principle with IPv6 prefixes and next hops. A network route reaches a subnet; a host route reaches one address (/32 for IPv4, /128 for IPv6); a default route matches everything else. A floating static route uses a higher administrative distance so it is installed only when the preferred route is unavailable. Use a next hop that the router can resolve.

[DEMO — show the diagram and worked example]

Let's make that practical. Router A has a primary route to a remote site through Router B. A floating static route through Router C has a higher AD. If the primary route disappears, the backup can be installed.

For the lab, I'll follow this exercise: Build two routers and two LANs. Configure a network route and a default route; then add a floating static route through a second path. Disconnect the primary lab path and verify route selection. Repeat with a simple IPv6 static route. If something fails, I'll gather evidence before making changes: A route can be configured but not installed if its next hop cannot be resolved or the exit path is down. Verify both sides have return routes. Use the exact mask/prefix, not just the network’s first address.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and troubleshoot IPv4/IPv6 default, network, host and floating static routes. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
