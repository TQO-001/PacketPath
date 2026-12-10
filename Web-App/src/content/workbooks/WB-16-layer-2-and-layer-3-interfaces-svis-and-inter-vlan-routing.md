# Lab 16 — Inter-VLAN routing: router-on-a-stick vs SVI

> Companion workbook for [Layer 2 And Layer 3 Interfaces Svis And Inter Vlan Routing](../lessons/CCNA-16-layer-2-and-layer-3-interfaces-svis-and-inter-vlan-routing.md). Read that lesson first.

## Topology

```
    Router-on-a-stick: [Router Gi0/0.10 / .20]==trunk==[Switch]
    SVI version:        [L3 Switch with VLAN10/20 SVIs]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Gi0/0.10 | 192.168.10.1/24, dot1Q 10 | — |
| Gi0/0.20 | 192.168.20.1/24, dot1Q 20 | — |
| SVI alt: interface vlan 10 | 192.168.10.1/24 | ip routing enabled |

## Build it

- [ ] Build the router-on-a-stick topology: one trunk from a switch to a router, two subinterfaces on the router.
- [ ] Configure each subinterface with `encapsulation dot1Q <vlan>` and the matching IP address.
- [ ] Verify a PC in VLAN 10 can reach a PC in VLAN 20 through the router.
- [ ] As a second build, replace the router with a Layer 3 switch: create VLAN 10/20 SVIs with the same IPs, enable `ip routing`, and verify the same reachability without a separate router.

## Verify it

- [ ] `show ip interface brief` on the router — expect both subinterfaces `up/up` with correct IPs.
- [ ] `ping` from a VLAN 10 host to a VLAN 20 host — expect success once both builds are complete and routing is enabled.

## Troubleshooting challenge

**Symptom:** The SVI for VLAN 20 shows administratively down even though you configured an IP on it.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

An SVI only comes up if the VLAN exists on the switch and at least one port is active in it — check `vlan 20` was created and at least one access port is assigned to it.

</details>

## Stretch goal

Measure (conceptually) which design scales better as VLAN count grows, and explain why router-on-a-stick becomes a bottleneck first.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 18
- **Related lecture(s):** VLANs (Part 3) / Multilayer Switching
- **Related lab(s):** Multilayer Switching
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
