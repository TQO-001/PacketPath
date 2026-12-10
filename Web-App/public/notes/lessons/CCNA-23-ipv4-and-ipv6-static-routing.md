# CCNA 200-301 v2.0 — Lesson 23: IPv4 and IPv6 Static Routing

> **Lesson 23** · Beginner · IP Routing  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Static routes are manually configured paths. They are predictable and useful for simple networks, defaults and backup paths.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain static routing and when it is useful.
2. Configure IPv4 and IPv6 network, host and default routes.
3. Describe floating static routes.
4. Verify next-hop reachability and routing-table installation.
5. Troubleshoot common static-route mistakes.

---

## 1. Understanding IPv4 and IPv6 Static Routing

An IPv4 static route identifies a destination prefix and a next hop or exit interface. IPv6 static routing follows the same general principle with IPv6 prefixes and next hops. A network route reaches a subnet; a host route reaches one address (`/32` for IPv4, `/128` for IPv6); a default route matches everything else. A floating static route uses a higher administrative distance so it is installed only when the preferred route is unavailable. Use a next hop that the router can resolve.

![Static and floating static routes](../diagrams/static-floating.svg)

*Primary static route AD 1 and backup floating route AD 200.*

## 2. Let's work through an example

Router A has a primary route to a remote site through Router B. A floating static route through Router C has a higher AD. If the primary route disappears, the backup can be installed.

## 3. What is a static route?

A static route is manually configured by an administrator. It tells a router how to reach a destination prefix. Static routes are predictable and useful in small or controlled designs, stub networks and as backup paths. They do not automatically adapt to every topology change.

A static route requires a valid path to the next hop, either through a directly connected network or another route.

## 4. IPv4 static route types

**Network route:** reaches a whole subnet.

```text
ip route 192.0.2.0 255.255.255.0 203.0.113.2
```

**Host route:** reaches one IPv4 address, using `/32` mask `255.255.255.255`.

```text
ip route 192.0.2.25 255.255.255.255 203.0.113.2
```

**Default route:** used when no more-specific route matches.

```text
ip route 0.0.0.0 0.0.0.0 203.0.113.2
```

These are IOS-style examples for a lab. The next-hop address and interface must match the topology.

![Routing table lookup](../diagrams/routing.svg)

*Packet to 10.1.2.5 matches /24 over /16 and default; longest prefix wins.*

## 5. IPv6 static routes

Enable IPv6 routing where required:

```text
ipv6 unicast-routing
```

Example network route:

```text
ipv6 route 2001:db8:20::/64 2001:db8:12::2
```

IPv6 default route:

```text
ipv6 route ::/0 2001:db8:12::2
```

A link-local IPv6 next hop generally requires an outgoing interface to identify the link.

## 6. Floating static routes

A floating static route is a backup static route with a higher administrative distance than the preferred route. It is not installed as the best route while a lower-AD route to the same prefix is available.

Example concept:

```text
ip route 192.0.2.0 255.255.255.0 203.0.113.2 200
```

The final `200` is the configured administrative distance. Choose a value appropriate to the routing design; this example is not a universal recommendation.

A floating route is useful only if the router can detect the failure that makes the primary path unusable. A static next-hop route does not necessarily disappear just because a remote destination beyond the next hop has failed.

## 7. Verify and troubleshoot

```text
show ip route
show ip route static
show ipv6 route
show running-config | include ^ip route
show running-config | include ^ipv6 route
ping 203.0.113.2
traceroute 192.0.2.25
```

Check the destination prefix and mask, next-hop address, outgoing interface, route administrative distance, return route and ACL/firewall policy. A successful forward path does not guarantee a return path.

## 8. Cisco CLI / useful commands

```text
ip route 192.168.20.0 255.255.255.0 10.0.12.2
ip route 0.0.0.0 0.0.0.0 10.0.12.2
ip route 192.168.20.10 255.255.255.255 10.0.12.2
ip route 192.168.20.0 255.255.255.0 10.0.13.2 200
show ip route static
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 9. Practical Lab 23 — IPv4 and IPv6 Static Routing

Now let's put the idea into practice.

Build two routers and two LANs. Configure a network route and a default route; then add a floating static route through a second path. Disconnect the primary lab path and verify route selection. Repeat with a simple IPv6 static route.

### Extended lab

Build two routers and two LANs with a point-to-point link. Configure interface addressing first. Add a network route on each router to the remote LAN. Verify both routes and ping between test PCs. Add a default route in a separate branch scenario, then configure a floating backup route with a higher AD. Shut down a lab link and observe whether the backup path is selected. Do not perform route experiments in a production environment.

## 10. What can go wrong?

A route can be configured but not installed if its next hop cannot be resolved or the exit path is down. Verify both sides have return routes. Use the exact mask/prefix, not just the network’s first address.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 11. Knowledge check — Lesson 23

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Who creates a static route?

<details><summary>Reveal answer and explanation</summary>

An administrator.

</details>

### Question 2

What mask represents an IPv4 host route?

<details><summary>Reveal answer and explanation</summary>

`255.255.255.255` (`/32`).

</details>

### Question 3

What is the IPv6 default route?

<details><summary>Reveal answer and explanation</summary>

`::/0`.

</details>

### Question 4

What makes a static route “floating”?

<details><summary>Reveal answer and explanation</summary>

It has a higher administrative distance than the preferred route and serves as a backup.

</details>

### Question 5

What must be true about the next hop?

<details><summary>Reveal answer and explanation</summary>

It must be resolvable/reachable through the routing table and correct interface.

</details>

### Question 6

Name two reasons a configured route might not provide working connectivity.

<details><summary>Reveal answer and explanation</summary>

Missing return route, wrong mask/next hop, interface down, ACL/firewall block or remote host issue.

</details>

## 12. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **IPv4 and IPv6 Static Routing**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can validate a route inventory and check that next-hop IPs are syntactically valid and belong to an expected transit subnet.

## Recommended video

**Jeremy’s IT Lab — Static Routing**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+IPv4+IPv6+static+routes+floating+default+route+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

A static route is a path an administrator enters manually. It can point to a whole network, a single host or act as the default route.

For IPv4, the command uses the destination network, subnet mask and next hop. A host route uses a `/32` mask. The default route is `0.0.0.0/0`. For IPv6, a default route is `::/0`.

A floating static route has a higher administrative distance, so it can act as a backup when the preferred route is unavailable. But the router still needs a way to detect the failure.

After configuring routes, verify them in the routing table, test the next hop and check the return path. A route existing in the configuration does not guarantee end-to-end connectivity. Next up: OSPF.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 23 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 11 and 24
- **Related lecture(s):** Routing Fundamentals & Static Routing; Dynamic Routing
- **Related lab(s):** Configuring Static Routes (Day 11); Troubleshooting Static Routes (Day 11); Floating Static Routes (Day 24)
- **Alignment:** Strong match for IPv4; partial for IPv6

Use Jeremy’s static and floating-route labs for IPv4. PacketPath WB-23 remains essential for the combined IPv4/IPv6 route types, including default, network, host and floating static routes.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
