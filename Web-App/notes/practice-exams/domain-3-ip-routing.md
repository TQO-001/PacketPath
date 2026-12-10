# Domain 20% — IP Routing

36 questions. Try each before revealing the answer.

### Question 1

What is the main purpose of First-Hop Redundancy: HSRP and VRRP?

<details><summary>Reveal answer and explanation</summary>

Interpret HSRP and VRRP status and explain how a virtual default gateway improves resilience.

*(from Lesson 26 knowledge check)*

</details>

### Question 2

What is the main purpose of OSPFv3: Single-Area Routing for IPv6?

<details><summary>Reveal answer and explanation</summary>

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning.

*(from Lesson 25 knowledge check)*

</details>

### Question 3

What must be true about the next hop?

<details><summary>Reveal answer and explanation</summary>

It must be resolvable/reachable through the routing table and correct interface.

*(from Lesson 23 knowledge check)*

</details>

### Question 4

What uniquely identifies an OSPF router?

<details><summary>Reveal answer and explanation</summary>

Router ID.

*(from Lesson 24 knowledge check)*

</details>

### Question 5

Name two settings that can prevent neighbours from forming.

<details><summary>Reveal answer and explanation</summary>

Area mismatch, subnet mismatch, timers/network-type mismatch, passive interface, MTU or authentication mismatch.

*(from Lesson 24 knowledge check)*

</details>

### Question 6

Which commands or configuration evidence help you verify OSPFv3: Single-Area Routing for IPv6?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
ipv6 unicast-routing
interface gigabitEthernet 0/0
ipv6 address 2001:DB8:12::1/64
ospfv3 10 ipv6 area 0
router ospfv3 10
router-id 1.1.1.1
show ospfv3 neighbor
show ipv6 route ospf
```
Exact syntax can differ by IOS/IOS XE release.

*(from Lesson 25 knowledge check)*

</details>

### Question 7

Who creates a static route?

<details><summary>Reveal answer and explanation</summary>

An administrator.

*(from Lesson 23 knowledge check)*

</details>

### Question 8

An OSPF broadcast segment has three routers. Router A has priority 1, Router B has priority 0, Router C has default priority (1) but a higher router ID than A. Who becomes DR?

<details><summary>Reveal answer and explanation</summary>

Router C — with A and C tied on priority (both effectively default/1), the tiebreaker is the highest router ID, and C has the higher one; B can never become DR or BDR with priority 0.

*(new practice question)*

</details>

### Question 9

Which commands or configuration evidence help you verify First-Hop Redundancy: HSRP and VRRP?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

*(from Lesson 26 knowledge check)*

</details>

### Question 10

What does a routing table help a router decide?

<details><summary>Reveal answer and explanation</summary>

Where to forward an IP packet.

*(from Lesson 22 knowledge check)*

</details>

### Question 11

A network engineer wants a backup path that is only used if the primary static route is withdrawn, with no manual intervention. What should they configure?

<details><summary>Reveal answer and explanation</summary>

A floating static route: a static route to the same destination with a higher administrative distance than the primary route, so it only gets installed in the routing table once the primary route disappears.

*(new practice question)*

</details>

### Question 12

What is the purpose of HSRP/VRRP?

<details><summary>Reveal answer and explanation</summary>

Provides a resilient virtual default gateway through router redundancy.

*(from Lesson 26 knowledge check)*

</details>

### Question 13

What is the IPv6 default route?

<details><summary>Reveal answer and explanation</summary>

`::/0`.

*(from Lesson 23 knowledge check)*

</details>

### Question 14

Two OSPF routers on a point-to-point serial link never progress past the INIT state. Their areas, subnets and hello/dead timers all match. What else commonly prevents adjacency on this link type?

<details><summary>Reveal answer and explanation</summary>

Mismatched interface types/network types (one configured as point-to-point, the other as broadcast or non-broadcast) or an authentication mismatch can both block progress past INIT even when the more commonly-checked parameters all match.

*(new practice question)*

</details>

### Question 15

What makes a static route “floating”?

<details><summary>Reveal answer and explanation</summary>

It has a higher administrative distance than the preferred route and serves as a backup.

*(from Lesson 23 knowledge check)*

</details>

### Question 16

A host loses its default gateway when the active HSRP router fails, taking a full minute to recover even though a healthy standby router exists. What configuration is most likely missing?

<details><summary>Reveal answer and explanation</summary>

`standby <group> preempt` is not actually the cause of a failure to fail over at all — if failover doesn't happen within the expected hold time, check the HSRP hello/hold timers and that the standby router is genuinely healthy and reachable; preempt only affects reclaiming the active role after recovery, not the initial failover speed.

*(new practice question)*

</details>

### Question 17

Is OSPF link-state or distance-vector?

<details><summary>Reveal answer and explanation</summary>

Link-state.

*(from Lesson 24 knowledge check)*

</details>

### Question 18

A router has no IPv4 address configured on any interface and no router-id manually set under its OSPFv3 process. What happens when you try to enable the OSPFv3 process?

<details><summary>Reveal answer and explanation</summary>

The OSPFv3 process fails to fully initialise (or won't start) because it still requires a 32-bit router ID, and with no IPv4 address anywhere to derive one from automatically, you must configure the router-id manually.

*(new practice question)*

</details>

### Question 19

What is the common backbone area ID?

<details><summary>Reveal answer and explanation</summary>

Area 0.

*(from Lesson 24 knowledge check)*

</details>

### Question 20

Which command displays the IPv6 routing table on IOS?

<details><summary>Reveal answer and explanation</summary>

`show ipv6 route`.

*(from Lesson 22 knowledge check)*

</details>

### Question 21

A fault occurs while working with OSPFv3: Single-Area Routing for IPv6. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

*(from Lesson 25 knowledge check)*

</details>

### Question 22

A static IPv6 default route is required on a router with a single upstream link. Which command form achieves this?

<details><summary>Reveal answer and explanation</summary>

`ipv6 route ::/0 <next-hop-address-or-exit-interface>` — the IPv6 equivalent of an IPv4 default route, matching every destination with no more specific route.

*(new practice question)*

</details>

### Question 23

Does lower administrative distance generally win when comparing sources for the same prefix?

<details><summary>Reveal answer and explanation</summary>

Yes.

*(from Lesson 22 knowledge check)*

</details>

### Question 24

Which matching route wins: `/16` or `/24`?

<details><summary>Reveal answer and explanation</summary>

`/24`, because it is more specific.

*(from Lesson 22 knowledge check)*

</details>

### Question 25

A fault occurs while working with First-Hop Redundancy: HSRP and VRRP. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

*(from Lesson 26 knowledge check)*

</details>

### Question 26

What is the IPv4 default route?

<details><summary>Reveal answer and explanation</summary>

`0.0.0.0/0`.

*(from Lesson 22 knowledge check)*

</details>

### Question 27

What does a DR do on a broadcast network?

<details><summary>Reveal answer and explanation</summary>

Helps reduce adjacency and update overhead on a broadcast multi-access network.

*(from Lesson 24 knowledge check)*

</details>

### Question 28

Comparing HSRP and VRRP, which statement is accurate?

<details><summary>Reveal answer and explanation</summary>

HSRP is a Cisco-proprietary protocol using the terms Active/Standby, while VRRP is an IETF open standard using the terms Master/Backup — otherwise they solve the same first-hop redundancy problem in a conceptually similar way.

*(new practice question)*

</details>

### Question 29

Is a metric the same thing as administrative distance?

<details><summary>Reveal answer and explanation</summary>

No; AD compares route sources, while a metric represents path cost according to a routing method.

*(from Lesson 22 knowledge check)*

</details>

### Question 30

What mask represents an IPv4 host route?

<details><summary>Reveal answer and explanation</summary>

`255.255.255.255` (`/32`).

*(from Lesson 23 knowledge check)*

</details>

### Question 31

Name two reasons a configured route might not provide working connectivity.

<details><summary>Reveal answer and explanation</summary>

Missing return route, wrong mask/next hop, interface down, ACL/firewall block or remote host issue.

*(from Lesson 23 knowledge check)*

</details>

### Question 32

A routing table shows both a static route to 10.5.0.0/16 (AD 1) and an OSPF-learned route to 10.5.6.0/24 (AD 110) for a packet destined to 10.5.6.10. Which route is used, and why?

<details><summary>Reveal answer and explanation</summary>

The OSPF route to 10.5.6.0/24, because it is the longer (more specific) prefix match — longest prefix match always wins over administrative distance when the destination falls under both routes but the prefix lengths differ.

*(new practice question)*

</details>

### Question 33

A router's routing table shows 'S* 0.0.0.0/0 [1/0] via 203.0.113.1'. What does the asterisk and the all-zero prefix tell you?

<details><summary>Reveal answer and explanation</summary>

It's the candidate default route (the asterisk marks it as the one used for default routing) — the router will send any packet with no more specific match in the table out via 203.0.113.1.

*(new practice question)*

</details>

### Question 34

Does a point-to-point network elect a DR/BDR?

<details><summary>Reveal answer and explanation</summary>

No.

*(from Lesson 24 knowledge check)*

</details>

### Question 35

A floating static route with AD 200 is configured as a backup to a primary route with AD 1, but after the primary fails, no traffic uses the backup path. What is the most likely reason?

<details><summary>Reveal answer and explanation</summary>

The primary route's next hop may still appear technically reachable (e.g. the exit interface is still up even though the actual path beyond it is broken), so the static route is never withdrawn and the floating backup never gets a chance to install.

*(new practice question)*

</details>

### Question 36

Interpreting `O 10.2.0.0/24 [110/20] via 10.1.1.2, GigabitEthernet0/1` — what do the numbers in brackets represent?

<details><summary>Reveal answer and explanation</summary>

[110/20]: 110 is the administrative distance for OSPF-learned routes, and 20 is the OSPF cost (metric) to reach that destination via the listed next hop.

*(new practice question)*

</details>
