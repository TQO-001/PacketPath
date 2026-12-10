# CCNA 200-301 v2.0 — Lesson 5: Ethernet, MAC Addresses and ARP

> **Lesson 05** · Beginner · Foundations  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Ethernet frames carry data across a local link. A MAC address identifies a network interface on that link; ARP resolves an IPv4 next-hop address to a MAC address.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Ethernet, MAC Addresses and ARP matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Ethernet, MAC Addresses and ARP

A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN (except the incoming port). ARP is different: an IPv4 host broadcasts a request asking which device owns an IPv4 address, and the owner normally replies with its MAC. ARP is scoped to the local broadcast domain. For a remote destination, a host resolves the default gateway’s MAC, not the remote server’s MAC.

![MAC learning steps](../diagrams/mac-learning.svg)

*Switch learns source MAC, floods unknown destination, then forwards known.*

## 2. Let's work through an example

PC A `192.168.10.10/24` wants PC B `192.168.10.20`. A sends an ARP request in the VLAN. B replies with its MAC. A can now build an Ethernet frame addressed to B. If B were `192.168.20.20`, A would ARP for its gateway instead.

## 3. Ethernet in context

Ethernet is a family of wired LAN technologies. At the link layer, Ethernet carries frames between interfaces on a local network. A frame includes destination and source MAC addresses, a type/length field, payload and a frame check sequence (FCS) used to detect corruption.

A standard Ethernet MAC address is 48 bits, normally displayed as six hexadecimal octets, for example `00:1A:2B:3C:4D:5E`. It identifies a Layer 2 interface on a local network; it is not a globally reliable identity for a person or device.

![Ethernet frame fields](../diagrams/ethernet-frame.svg)

*Destination MAC, source MAC, type, payload and FCS.*

## 4. How a switch learns MAC addresses

A switch learns from the **source MAC address** of each frame it receives. It records the source MAC and the port on which it was learned, associated with a VLAN.

When forwarding a frame:

1. If the destination MAC is known in that VLAN, forward it out the learned port (unless that is the ingress port).
2. If the destination is unknown, flood the frame out eligible ports in the same VLAN, excluding the ingress port.
3. Broadcast frames are flooded within the VLAN.
4. Learned dynamic entries age out after inactivity according to the platform's timer.

The switch does not normally forward a frame back out the same port on which it arrived. Separate VLANs have separate Layer 2 forwarding domains.

Useful commands:

```text
show mac address-table
show mac address-table dynamic
show mac address-table vlan 20
show interfaces status
show interfaces gi1/0/1
```

## 5. ARP and IPv6 neighbour discovery

When an IPv4 host needs to send to another host on the same subnet, it needs the destination's MAC address. ARP maps a known IPv4 address to a MAC address on the local link. The host can broadcast an ARP request and receive a unicast reply.

If the destination is on another IPv4 network, the host resolves the MAC address of its default gateway, not the remote host's MAC address.

```cmd
arp -a
```

IPv6 does not use ARP. It uses Neighbor Discovery (NDP), which uses ICMPv6 messages. NDP also helps with router discovery and reachability detection.

![ARP request and reply](../diagrams/arp-flow.svg)

*Computer A broadcasts an ARP request and Computer B replies with its MAC address.*

## 6. Cisco CLI / useful commands

```text
show mac address-table
show mac address-table dynamic
show ip arp
show interfaces switchport
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 7. Practical Lab 05 — Ethernet, MAC Addresses and ARP

Now let's put the idea into practice.

Connect two end hosts to the same Packet Tracer switch and same VLAN. Observe ARP after the first ping. Inspect the switch MAC table. Move one host to a different IP subnet (without changing VLAN) and explain why the IP decision changes.

### Extended lab

In Packet Tracer or an isolated lab:

1. Connect two PCs to a switch.
2. Generate traffic between them.
3. Inspect the MAC address table.
4. Clear the dynamic table only in the lab, generate traffic again, and watch the switch relearn the source MACs.
5. Inspect interface status and counters.
6. Compare the ARP cache on the PC with the switch's MAC table. They contain different kinds of information.

## 8. What can go wrong?

An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 9. Knowledge check — Lesson 5

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Which MAC address does a switch learn from an incoming frame?

<details><summary>Reveal answer and explanation</summary>

The source MAC address.

</details>

### Question 2

What does a switch do with an unknown unicast destination?

<details><summary>Reveal answer and explanation</summary>

It floods the frame within the same VLAN to eligible ports, excluding the ingress port.

</details>

### Question 3

In which scope are Ethernet broadcasts flooded?

<details><summary>Reveal answer and explanation</summary>

Within the VLAN/broadcast domain.

</details>

### Question 4

What does ARP map?

<details><summary>Reveal answer and explanation</summary>

An IPv4 address to a MAC address on the local link.

</details>

### Question 5

What protocol replaces ARP in IPv6?

<details><summary>Reveal answer and explanation</summary>

IPv6 Neighbor Discovery (NDP), using ICMPv6.

</details>

## 10. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Ethernet, MAC Addresses and ARP**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Use Python only to parse sample MAC/ARP text later. Focus on the distinction between Layer 2 forwarding and Layer 3 addressing.

## Recommended video

**Jeremy’s IT Lab — Ethernet LAN Switching**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Ethernet+and+ARP+explained+for+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

Ethernet is how a huge amount of wired LAN traffic is carried. It uses frames, and frames have source and destination MAC addresses. A switch learns the source MAC address on the port where a frame arrives, then uses that table to forward future traffic.

If the destination is unknown, the switch floods the frame within that VLAN. Broadcasts also stay within the VLAN unless a Layer 3 device forwards traffic elsewhere.

For IPv4, ARP helps discover the MAC address associated with a local IPv4 address. For IPv6, that job is handled by Neighbor Discovery.

Physical media matter too. Copper and fibre have different distance, signal and transceiver requirements. CRC errors, speed mismatches, duplex problems and damaged cabling can all affect connectivity.

When troubleshooting, inspect interface state and counters instead of guessing. A green link light is encouraging, but it is not a signed affidavit from the network. Next, we'll look at VLANs and access ports.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 05 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 5–6, plus Day 12
- **Related lecture(s):** Ethernet LAN Switching (Parts 1–2); Life of a Packet
- **Related lab(s):** Ethernet LAN Switching (Day 6); Life of a Packet (Day 12)
- **Alignment:** Strong match

Use Day 6 to observe switch forwarding and MAC learning. Day 12 reinforces the end-to-end frame/packet journey. PacketPath WB-05 adds a focused ARP-cache and MAC-table exercise.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
