# CCNA 200-301 v2.0 — Lesson 22: Routing Tables, Longest Prefix Match and Route Selection

> **Lesson 22** · Beginner · IP Routing  
> **Learning approach:** Practical learning, from beginner to exam-ready.

A router does not guess where a packet should go. It consults its routing table and applies a decision process.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain what a routing table contains.
2. Read connected, local, static and dynamically learned routes.
3. Understand next hop, outgoing interface, metric and administrative distance.
4. Apply longest-prefix match.
5. Explain default routes and how a router forwards packets.

---

## 1. Understanding Routing Tables, Longest Prefix Match and Route Selection

First, the router looks for the most specific matching destination prefix: longest prefix match. If multiple routes to the same prefix are available from different sources, administrative distance helps choose which source is trusted. Within a routing source, the metric helps choose a preferred path. The routing table identifies a connected interface and/or next hop. A default route (`0.0.0.0/0` or `::/0`) is used when no more specific route matches. Administrative distance is local to the router; a routing protocol metric is meaningful within that protocol.

![Routing table lookup](../diagrams/routing.svg)

*Packet to 10.1.2.5 matches /24 over /16 and default; longest prefix wins.*

## 2. Let's work through an example

A router has `10.0.0.0/8`, `10.10.0.0/16` and `10.10.10.0/24`. A packet for `10.10.10.50` uses `/24`, because it is the longest matching prefix.

## 3. What is a routing table?

A router or Layer 3 switch consults its routing table to decide where to forward an IP packet. The table contains destination prefixes and information describing how to reach them.

Example Cisco output (simplified):

```text
C 192.0.2.0/24 is directly connected, GigabitEthernet0/0
L 192.0.2.1/32 is directly connected, GigabitEthernet0/0
S 198.51.100.0/24 [1/0] via 203.0.113.2
S* 0.0.0.0/0 [1/0] via 203.0.113.2
```

Common route codes include:

- `C`: directly connected network.
- `L`: local address assigned to the router interface.
- `S`: static route.
- `O`: OSPF-learned route.

Codes vary by platform and routing protocol.

## 4. Prefix, next hop and outgoing interface

A route identifies a destination network using a prefix and mask. It may identify a next-hop IP address, an outgoing interface, or both. The next hop is the adjacent router to which the packet should be sent on its next step.

A routing table does not normally list every remote host individually. It often contains a route for an entire network.

## 5. Longest-prefix match

When multiple routes match a destination, a router chooses the most specific matching prefix: the route with the longest prefix length.

Example routes:

```text
10.0.0.0/8
10.20.0.0/16
10.20.30.0/24
```

A packet for `10.20.30.45` matches all three, but `/24` is most specific, so that route wins.

This is separate from administrative distance. Longest-prefix match selects among routes that match the destination. Administrative distance helps choose between competing routes to the same prefix from different sources.

![Administrative distance](../diagrams/ad-table.svg)

*Default administrative distance by route source; lower is more trusted.*

## 6. Administrative distance and metric

Administrative distance (AD) is a Cisco value expressing how trustworthy a route source is relative to other sources. Lower AD is preferred when comparing routes to the same destination prefix. A metric is a routing protocol's own path-cost value; its meaning depends on the protocol.

Do not confuse them:

- Prefix length: how specific the destination match is.
- Administrative distance: preference between route sources for the same prefix.
- Metric: cost used by a routing protocol or route-selection method.

## 7. Default route

A default route is used when no more-specific route matches. In IPv4 it is `0.0.0.0/0`; in IPv6 it is `::/0`.

The default route is the network's “send it this way if no better match exists” instruction. It is not proof the destination is reachable; the next hop must itself be reachable.

## 8. Inspect routing tables

Cisco:

```text
show ip route
show ip route 10.20.30.45
show ipv6 route
show ip interface brief
```

Windows:

```cmd
route print -4
route print -6
```

Linux:

```bash
ip route
ip -6 route
```

## 9. Worked example

A router has routes to `10.0.0.0/8`, `10.20.0.0/16` and `10.20.30.0/24`. Destination `10.20.30.45` uses `/24` because it is the longest matching prefix. Destination `10.20.40.8` uses `/16`, assuming that route is present and valid.

## 10. Cisco CLI / useful commands

```text
show ip route
show ip route 10.10.10.50
show ipv6 route
show ip protocols
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 11. Practical Lab 22 — Routing Tables, Longest Prefix Match and Route Selection

Now let's put the idea into practice.

Use a routing-table worksheet with three overlapping prefixes. For each destination, identify the matching routes and select the longest prefix. Then inspect a Packet Tracer router’s route table and explain its connected/static/dynamic entries.

### Extended lab

Use a three-router topology in Packet Tracer or an isolated environment. Add a few static routes and a default route, then use `show ip route` to predict the next hop for selected destination addresses. Compare your prediction with `traceroute` or `tracert` output. Do not alter a production routing table.

## 12. What can go wrong?

A route may be absent because the next hop is unreachable, the interface is down or the route was not installed. Do not confuse the route’s AD with its metric. Always confirm the actual installed route.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 13. Knowledge check — Lesson 22

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does a routing table help a router decide?

<details><summary>Reveal answer and explanation</summary>

Where to forward an IP packet.

</details>

### Question 2

Which matching route wins: `/16` or `/24`?

<details><summary>Reveal answer and explanation</summary>

`/24`, because it is more specific.

</details>

### Question 3

What is the IPv4 default route?

<details><summary>Reveal answer and explanation</summary>

`0.0.0.0/0`.

</details>

### Question 4

Does lower administrative distance generally win when comparing sources for the same prefix?

<details><summary>Reveal answer and explanation</summary>

Yes.

</details>

### Question 5

Is a metric the same thing as administrative distance?

<details><summary>Reveal answer and explanation</summary>

No; AD compares route sources, while a metric represents path cost according to a routing method.

</details>

### Question 6

Which command displays the IPv6 routing table on IOS?

<details><summary>Reveal answer and explanation</summary>

`show ipv6 route`.

</details>

## 14. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Routing Tables, Longest Prefix Match and Route Selection**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

A Python script can parse a small list of route prefixes with `ipaddress` and select the most specific match. This makes a useful bridge to routing-table reasoning.

## Recommended video

**Jeremy’s IT Lab — Routing Fundamentals**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+routing+table+longest+prefix+match+AD+metric+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

A routing table is the router's list of known destination networks and the directions for reaching them. Routes can be connected, local, static or learned through a routing protocol.

When a packet arrives, the router looks for matching destination prefixes. If more than one route matches, the longest-prefix match wins. So a `/24` is more specific than a `/16`.

Administrative distance is a different comparison: it helps choose between competing sources for the same prefix. A metric represents the cost of a path inside a routing method.

And if nothing more specific matches, a default route may be used: `0.0.0.0/0` for IPv4 or `::/0` for IPv6.

Use `show ip route` and `show ipv6 route` to read the decisions instead of guessing. Next, we'll configure static routes.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 22 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 11 and 24
- **Related lecture(s):** Routing Fundamentals & Static Routing; Dynamic Routing
- **Related lab(s):** Configuring Static Routes (Day 11); Floating Static Routes (Day 24)
- **Alignment:** Partial match

Jeremy’s routing lessons provide context, but the published lab list does not show a dedicated longest-prefix-match interpretation exercise. Use PacketPath WB-22 to practise reading a routing table and choosing the most-specific route.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
