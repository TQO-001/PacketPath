# CCNA 200-301 v2.0 — Lesson 16: Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing

> **Lesson 16** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

VLANs separate Layer 2 broadcast domains. Layer 3 interfaces provide the routing boundary between them.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why different VLANs need Layer 3 routing to communicate.
2. Describe a default gateway.
3. Configure and verify an SVI on a Layer 3 switch in a lab.
4. Explain router-on-a-stick at a conceptual level.
5. Distinguish Layer 2 switchports from routed Layer 3 interfaces.

---

## 1. Understanding Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing

A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses `no switchport` and behaves as a Layer 3 interface. Router-on-a-stick uses a trunk to a router with subinterfaces, each associated with a VLAN. The exam objective includes Layer 2/Layer 3 physical interfaces and SVIs, so be able to distinguish them in configuration and output.

![SVI inter-VLAN routing](../diagrams/svi-intervlan.svg)

*A Layer 3 switch routes between VLAN 10 and 20 using SVIs.*

## 2. Let's work through an example

VLAN 10 uses `192.168.10.0/24` and VLAN 20 uses `192.168.20.0/24`. The Layer 3 switch has an SVI `192.168.10.1/24` and `192.168.20.1/24`. Hosts use the relevant SVI as their default gateway.

## 3. Why inter-VLAN routing is required

A VLAN is a separate Layer 2 broadcast domain. A host in VLAN 10 cannot send an Ethernet frame directly into VLAN 20. It sends traffic for a different IP subnet to its default gateway. A router or Layer 3 switch routes the IP packet between VLAN interfaces.

Example design:

| VLAN | Network | Gateway |
|---|---|---|
| 10 | `192.0.2.0/24` | `192.0.2.1` |
| 20 | `198.51.100.0/24` | `198.51.100.1` |

The gateway address must be configured on hosts in the relevant subnet.

## 4. SVI-based routing

A Switch Virtual Interface is a logical Layer 3 interface associated with a VLAN. On a multilayer switch, it can act as the default gateway for hosts in that VLAN.

Example lab configuration:

```text
configure terminal
ip routing
vlan 10
vlan 20
interface vlan 10
 ip address 192.0.2.1 255.255.255.0
 no shutdown
interface vlan 20
 ip address 198.51.100.1 255.255.255.0
 no shutdown
end
```

The `ip routing` command enables IPv4 routing on platforms where it is required. Exact behaviour depends on the switch model and software. For an SVI to be operational, its VLAN generally must exist and have an active eligible Layer 2 port, subject to platform rules.

Verify:

```text
show ip interface brief
show vlan brief
show ip route
show running-config interface vlan 10
```

## 5. Layer 2 versus Layer 3 physical interfaces

A Layer 2 switchport forwards Ethernet frames in a VLAN. A routed Layer 3 port has an IP address and participates in routing directly.

On supported multilayer switches, a routed port is often configured using:

```text
interface gigabitEthernet 1/0/48
 no switchport
 ip address 203.0.113.1 255.255.255.252
 no shutdown
```

This is an example for a lab; not all switch models support routed physical ports.

![Router on a stick](../diagrams/router-on-a-stick.svg)

*One trunk to a router with subinterfaces for each VLAN.*

## 6. Router-on-a-stick

Another method is to connect a router to a switch using an 802.1Q trunk. The router uses subinterfaces, one per VLAN, with each subinterface configured with an encapsulation VLAN ID and IP gateway address.

Conceptual example:

```text
interface gigabitEthernet 0/0/0.10
 encapsulation dot1Q 10
 ip address 192.0.2.1 255.255.255.0
interface gigabitEthernet 0/0/0.20
 encapsulation dot1Q 20
 ip address 198.51.100.1 255.255.255.0
```

The connected switch port must be a matching trunk. This design is useful to understand, though a Layer 3 switch with SVIs is common in campus networks.

## 7. Packet journey

A host in VLAN 10 sends to a host in VLAN 20. It recognises the destination is outside its local subnet, resolves the MAC address of its gateway, and sends a frame to that gateway. The Layer 3 device routes the IP packet and creates a new Layer 2 frame for VLAN 20. The destination IP remains the remote host; the Layer 2 source and destination addresses change per link.

## 8. Common faults

- Incorrect IP address or subnet mask on endpoint.
- Wrong default gateway.
- SVI shutdown or down/down.
- VLAN missing or inactive.
- `ip routing` disabled where required.
- Trunk not carrying VLANs (router-on-a-stick design).
- ACL or security policy blocks traffic.

## 9. Cisco CLI / useful commands

```text
show ip interface brief
show vlan brief
show ip route connected
configure terminal
ip routing
interface vlan 10
ip address 192.168.10.1 255.255.255.0
no shutdown
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 10. Practical Lab 16 — Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing

Now let's put the idea into practice.

Build two VLANs and two subnets in Packet Tracer. Configure SVI gateways on a multilayer switch (or use router-on-a-stick if your device model does not support Layer 3 switching). Test inter-VLAN reachability and inspect the routing table.

### Extended lab

Build two VLANs, one host per VLAN and a Layer 3 switch. Configure SVIs as the two gateways, enable routing if needed, and test with ping. Verify the connected routes in `show ip route`. Then intentionally give one host the wrong gateway and use the failure to practise troubleshooting. Keep all configuration in an isolated simulator or approved lab.

## 11. What can go wrong?

An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and `ip routing`. Verify hosts use the correct gateway.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 12. Knowledge check — Lesson 16

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Why does traffic between VLANs require Layer 3 routing?

<details><summary>Reveal answer and explanation</summary>

VLANs are separate Layer 2 broadcast domains and normally separate IP subnets.

</details>

### Question 2

What is an SVI?

<details><summary>Reveal answer and explanation</summary>

A logical Layer 3 interface associated with a VLAN.

</details>

### Question 3

What does `ip routing` enable on a multilayer switch?

<details><summary>Reveal answer and explanation</summary>

IPv4 routing between Layer 3 interfaces on supported platforms.

</details>

### Question 4

What is router-on-a-stick?

<details><summary>Reveal answer and explanation</summary>

Routing multiple VLANs using router subinterfaces over one trunk link.

</details>

### Question 5

Which command displays the routing table?

<details><summary>Reveal answer and explanation</summary>

`show ip route`.

</details>

### Question 6

Name two endpoint settings that can cause failed inter-VLAN connectivity.

<details><summary>Reveal answer and explanation</summary>

Wrong IP/mask or incorrect default gateway.

</details>

## 13. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can read a saved `show ip interface brief` output and produce a small interface inventory. Avoid automatic SVI configuration until you understand the design and rollback.

## Recommended video

**Jeremy’s IT Lab — Multilayer Switching / Inter-VLAN Routing**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=SVI+inter+VLAN+routing+routed+switch+ports+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

VLANs separate Layer 2 networks, but sometimes those networks need to communicate. That's where inter-VLAN routing comes in.

A host sends traffic for another subnet to its default gateway. On a multilayer switch, that gateway can be an SVI: a logical Layer 3 interface associated with a VLAN.

We configure an IP address on each SVI, enable routing where the platform requires it, and verify using `show ip interface brief` and `show ip route`.

Another design is router-on-a-stick, where a router uses subinterfaces over a trunk. The central idea is the same: a Layer 3 device routes between the VLAN subnets.

When it fails, check the host IP settings, VLAN, gateway, SVI state, trunk and routing table. A cable can be connected and the network can still be wrong in six different ways. Next, we'll look at how spanning tree protects Layer 2 networks from loops.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 16 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 18
- **Related lecture(s):** VLANs (Part 3) / Multilayer Switching
- **Related lab(s):** Multilayer Switching
- **Alignment:** Strong match

This is one of the closest one-to-one matches: Jeremy’s Multilayer Switching lab pairs directly with PacketPath’s SVI and inter-VLAN routing workbook. Complete both router-on-a-stick and SVI variants in PacketPath.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
