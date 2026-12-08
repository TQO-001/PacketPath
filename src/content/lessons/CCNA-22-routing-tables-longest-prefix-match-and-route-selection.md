# Lesson 22 — Routing Tables, Longest Prefix Match and Route Selection

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** routing table, next hop, prefix, AD, metric, default route

## Where this fits

A router does not guess where a packet should go. It consults its routing table and applies a decision process.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Routing Tables, Longest Prefix Match and Route Selection in plain language.
- Describe the core behaviour: First, the router looks for the most specific matching destination prefix: longest prefix match. If multiple routes to the same prefix are available from different sources, administrative distance helps choose which source is trusted….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

First, the router looks for the most specific matching destination prefix: longest prefix match. If multiple routes to the same prefix are available from different sources, administrative distance helps choose which source is trusted. Within a routing source, the metric helps choose a preferred path. The routing table identifies a connected interface and/or next hop. A default route (`0.0.0.0/0` or `::/0`) is used when no more specific route matches. Administrative distance is local to the router; a routing protocol metric is meaningful within that protocol.

## 2. Visualise it

![Routing Tables, Longest Prefix Match and Route Selection diagram](../diagrams/routing.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A router has `10.0.0.0/8`, `10.10.0.0/16` and `10.10.10.0/24`. A packet for `10.10.10.50` uses `/24`, because it is the longest matching prefix.

## 4. Cisco CLI / useful commands

```text
show ip route
show ip route 10.10.10.50
show ipv6 route
show ip protocols
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a routing-table worksheet with three overlapping prefixes. For each destination, identify the matching routes and select the longest prefix. Then inspect a Packet Tracer router’s route table and explain its connected/static/dynamic entries.

## 6. Troubleshooting

A route may be absent because the next hop is unreachable, the interface is down or the route was not installed. Do not confuse the route’s AD with its metric. Always confirm the actual installed route.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python script can parse a small list of route prefixes with `ipaddress` and select the most specific match. This makes a useful bridge to routing-table reasoning.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Routing Tables, Longest Prefix Match and Route Selection?**

<details><summary>Reveal answer</summary>

Interpret route source, prefix, next hop, AD, metric and default route; apply longest prefix match.

</details>

**2. Which commands or configuration evidence help you verify Routing Tables, Longest Prefix Match and Route Selection?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip route
show ip route 10.10.10.50
show ipv6 route
show ip protocols
```

</details>

**3. A fault occurs while working with Routing Tables, Longest Prefix Match and Route Selection. What should you investigate first?**

<details><summary>Reveal answer</summary>

A route may be absent because the next hop is unreachable, the interface is down or the route was not installed. Do not confuse the route’s AD with its metric. Always confirm the actual installed route.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Routing Fundamentals**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+routing+table+longest+prefix+match+AD+metric+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Routing Tables, Longest Prefix Match and Route Selection**.

A router does not guess where a packet should go. It consults its routing table and applies a decision process.

The core idea is this: First, the router looks for the most specific matching destination prefix: longest prefix match. If multiple routes to the same prefix are available from different sources, administrative distance helps choose which source is trusted. Within a routing source, the metric helps choose a preferred path. The routing table identifies a connected interface and/or next hop. A default route (0.0.0.0/0 or ::/0) is used when no more specific route matches. Administrative distance is local to the router; a routing protocol metric is meaningful within that protocol.

[DEMO — show the diagram and worked example]

Let's make that practical. A router has 10.0.0.0/8, 10.10.0.0/16 and 10.10.10.0/24. A packet for 10.10.10.50 uses /24, because it is the longest matching prefix.

For the lab, I'll follow this exercise: Use a routing-table worksheet with three overlapping prefixes. For each destination, identify the matching routes and select the longest prefix. Then inspect a Packet Tracer router’s route table and explain its connected/static/dynamic entries. If something fails, I'll gather evidence before making changes: A route may be absent because the next hop is unreachable, the interface is down or the route was not installed. Do not confuse the route’s AD with its metric. Always confirm the actual installed route.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Interpret route source, prefix, next hop, AD, metric and default route; apply longest prefix match. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
