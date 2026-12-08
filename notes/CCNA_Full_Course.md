# PacketPath — Complete CCNA 200-301 v2.0 Course

A single-file edition of the 42-lesson course. Images are stored in the sibling `diagrams/` folder. Each lesson is also provided as an individual Markdown file in `lessons/`.

## Course index


- [Lesson 01 — Understanding How Networks Work](#lesson-01--understanding-how-networks-work)

- [Lesson 02 — IPv4 Addressing and Binary](#lesson-02--ipv4-addressing-and-binary)

- [Lesson 03 — Subnetting From Absolute Zero](#lesson-03--subnetting-from-absolute-zero)

- [Lesson 04 — Ethernet, MAC Addresses and ARP](#lesson-04--ethernet-mac-addresses-and-arp)

- [Lesson 05 — IPv6 Addressing and Prefix Sizing](#lesson-05--ipv6-addressing-and-prefix-sizing)

- [Lesson 06 — Cisco IOS CLI and Interface Basics](#lesson-06--cisco-ios-cli-and-interface-basics)

- [Lesson 07 — Copper, Fibre and Interface Health](#lesson-07--copper-fibre-and-interface-health)

- [Lesson 08 — Hypervisors, Virtual Machines and Containers](#lesson-08--hypervisors-virtual-machines-and-containers)

- [Lesson 09 — IPv4 Client Configuration and Reachability](#lesson-09--ipv4-client-configuration-and-reachability)

- [Lesson 10 — IPv6 Client Configuration Troubleshooting](#lesson-10--ipv6-client-configuration-troubleshooting)

- [Lesson 11 — Wireless Fundamentals: Bands, Channels and RF](#lesson-11--wireless-fundamentals-bands-channels-and-rf)

- [Lesson 12 — DHCPv4: Client, Server and Relay](#lesson-12--dhcpv4-client-server-and-relay)

- [Lesson 13 — Wired and Wireless Client Troubleshooting](#lesson-13--wired-and-wireless-client-troubleshooting)

- [Lesson 14 — VLANs and Edge-Port Configuration](#lesson-14--vlans-and-edge-port-configuration)

- [Lesson 15 — 802.1Q Trunking and Native VLANs](#lesson-15--802.1q-trunking-and-native-vlans)

- [Lesson 16 — Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing](#lesson-16--layer-2-and-layer-3-interfaces-svis-and-inter-vlan-routing)

- [Lesson 17 — EtherChannel and LACP](#lesson-17--etherchannel-and-lacp)

- [Lesson 18 — CDP, LLDP and Network Documentation Validation](#lesson-18--cdp-lldp-and-network-documentation-validation)

- [Lesson 19 — Spanning Tree and Rapid PVST+ Fundamentals](#lesson-19--spanning-tree-and-rapid-pvst+-fundamentals)

- [Lesson 20 — PortFast, BPDU Guard, Root Guard and Loop Guard](#lesson-20--portfast-bpdu-guard-root-guard-and-loop-guard)

- [Lesson 21 — Layer 2 and Layer 3 Troubleshooting Workflow](#lesson-21--layer-2-and-layer-3-troubleshooting-workflow)

- [Lesson 22 — Routing Tables, Longest Prefix Match and Route Selection](#lesson-22--routing-tables-longest-prefix-match-and-route-selection)

- [Lesson 23 — IPv4 and IPv6 Static Routing](#lesson-23--ipv4-and-ipv6-static-routing)

- [Lesson 24 — OSPFv2: Single-Area Routing for IPv4](#lesson-24--ospfv2-single-area-routing-for-ipv4)

- [Lesson 25 — OSPFv3: Single-Area Routing for IPv6](#lesson-25--ospfv3-single-area-routing-for-ipv6)

- [Lesson 26 — First-Hop Redundancy: HSRP and VRRP](#lesson-26--first-hop-redundancy-hsrp-and-vrrp)

- [Lesson 27 — Local Accounts, SSH and AAA with RADIUS/TACACS+](#lesson-27--local-accounts-ssh-and-aaa-with-radius/tacacs+)

- [Lesson 28 — Secure Configuration and Software File Transfer: SFTP/SCP](#lesson-28--secure-configuration-and-software-file-transfer-sftp/scp)

- [Lesson 29 — NAT and PAT on IOS XE](#lesson-29--nat-and-pat-on-ios-xe)

- [Lesson 30 — DNS Records and Name-Resolution Troubleshooting](#lesson-30--dns-records-and-name-resolution-troubleshooting)

- [Lesson 31 — IPv4 ACLs: Standard, Extended, Numbered and Named](#lesson-31--ipv4-acls-standard-extended-numbered-and-named)

- [Lesson 32 — Layer 2 Security I: Port Security and DHCP Snooping](#lesson-32--layer-2-security-i-port-security-and-dhcp-snooping)

- [Lesson 33 — Layer 2 Security II: DAI, Storm Control and RA Guard](#lesson-33--layer-2-security-ii-dai-storm-control-and-ra-guard)

- [Lesson 34 — IPsec VPNs: Remote Access and Site-to-Site](#lesson-34--ipsec-vpns-remote-access-and-site-to-site)

- [Lesson 35 — Network Management: Device, Cloud, Controller and Automation](#lesson-35--network-management-device-cloud-controller-and-automation)

- [Lesson 36 — SNMP and Network Monitoring](#lesson-36--snmp-and-network-monitoring)

- [Lesson 37 — Syslog: Facilities, Severity and Message Interpretation](#lesson-37--syslog-facilities-severity-and-message-interpretation)

- [Lesson 38 — Ansible for Network Operations](#lesson-38--ansible-for-network-operations)

- [Lesson 39 — AI and Agentic AI in Network Operations](#lesson-39--ai-and-agentic-ai-in-network-operations)

- [Lesson 40 — Integrated Lab: Small Enterprise Network](#lesson-40--integrated-lab-small-enterprise-network)

- [Lesson 41 — Exam Readiness: Blueprint Coverage and Scenario Practice](#lesson-41--exam-readiness-blueprint-coverage-and-scenario-practice)

- [Lesson 42 — Python Networking Companion: From IP Tools to Safe Automation](#lesson-42--python-networking-companion-from-ip-tools-to-safe-automation)


---


# Lesson 01 — Understanding How Networks Work

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Foundations  
> **Exam domain:** Core foundation  
> **Weight:** Prerequisite  
> **Level:** Beginner-first  
> **Tags:** network devices, packets, layers, LAN, WAN

## Where this fits

A network is a collection of connected devices that exchange information. Before learning commands, learn what the devices are doing and why traffic moves the way it does.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Understanding How Networks Work in plain language.
- Describe the core behaviour: Imagine an engineering workstation requesting a report from an industrial server. The workstation creates data, the operating system hands it to the network stack, and the network interface places it onto a physical or wireless link. A….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Imagine an engineering workstation requesting a report from an industrial server. The workstation creates data, the operating system hands it to the network stack, and the network interface places it onto a physical or wireless link. A switch forwards the local Ethernet frame. If the destination is in another IP network, the workstation sends the traffic to its default gateway, usually a router or Layer 3 switch. The router makes a forwarding decision and sends the packet toward the next network.

A **switch** primarily connects devices inside a local Layer 2 network and forwards Ethernet frames using MAC addresses. A **router** connects IP networks and forwards packets using IP addresses and a routing table. A **firewall** applies security policy to traffic. A **wireless access point (AP)** bridges wireless clients into the wired network. These roles can coexist in one physical appliance, but the jobs remain conceptually different.

Networks are commonly described using layers. The physical layer concerns signals, media and connectors. The data-link layer handles local Ethernet frames and MAC addresses. The network layer handles IP addressing and routing. Transport protocols such as TCP and UDP support communication between applications. Application protocols provide services such as DNS, HTTP and SSH. Encapsulation wraps data with the information needed by each layer; the receiver removes those wrappers in reverse order.

TCP provides connection-oriented, reliable, ordered delivery. UDP is connectionless and has less transport overhead. IP provides best-effort delivery between networks. ICMP carries network control and diagnostic messages, including the messages used by ping.

## 2. Visualise it

![Understanding How Networks Work diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A PC `192.168.10.10/24` communicates with a server `192.168.10.20/24` on the same subnet. It can send an Ethernet frame directly to the server’s MAC address. Change the server to `192.168.20.20/24`: the PC recognises a different subnet and sends the frame to its default gateway instead. The destination IP remains the server’s IP while the Ethernet destination is the router’s local interface MAC.

## 4. Cisco CLI / useful commands

Windows
```powershell
ipconfig /all
getmac /v
route print
ping 192.168.10.1
tracert 192.168.20.20
```

Cisco IOS (read-only inspection)
```text
show interfaces status
show ip interface brief
show mac address-table
show ip route
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

1. Draw a small topology with one PC, one switch, one router and one server.
2. Label the IP network on each side of the router.
3. On your own computer, collect `ipconfig /all`, `getmac /v` and `route print`.
4. Identify the active adapter, IPv4 address, mask, default gateway, DNS servers and MAC address.
5. Explain whether a destination in the same subnet uses the gateway.

Do not change settings or scan workplace devices. This first exercise is observation only.

## 6. Troubleshooting

| Symptom | First question | Useful check |
|---|---|---|
| Link light is off | Is the physical link up? | Cable, port, interface status |
| Local host unreachable | Is addressing correct? | IP, mask, VLAN, ARP |
| Local works, remote fails | Is a route/gateway available? | Default gateway, routing table |
| Name fails but IP works | Is name resolution working? | DNS server and record |

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

No project yet. In your separate Python track, the `ipaddress` module will later let you inspect an address and determine whether two hosts share a subnet. For now, understand the decision the code will automate: local destination or send to the gateway?

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What does a Layer 2 switch use to forward a normal Ethernet frame?**

<details><summary>Reveal answer</summary>

The destination MAC address and its MAC address table.

</details>

**2. What device normally forwards traffic between different IP networks?**

<details><summary>Reveal answer</summary>

A router or Layer 3 device.

</details>

**3. If a PC can ping an IP address but cannot reach its hostname, what should you investigate?**

<details><summary>Reveal answer</summary>

DNS configuration and name records.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Network Devices (Day 1)**  
[Open the recommended video/search](<https://www.youtube.com/watch?v=H8W9oMNSuwo>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

Welcome to lesson one of my CCNA journey. Today we are answering a deceptively simple question: how does a network actually work? We have switches, routers, firewalls and access points. They are not just expensive blinking furniture. Each one has a job. A switch handles local Ethernet forwarding, a router moves packets between IP networks, a firewall enforces policy, and an access point connects wireless clients. We then follow a packet through the layers, because memorising acronyms without understanding the journey is how networking becomes alphabet soup. By the end, you should be able to look at a small topology and explain what each device contributes.

## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 02 — IPv4 Addressing and Binary

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Foundations  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** IPv4, binary, bits, octets, subnet mask

## Where this fits

Before a device can participate in an IPv4 network, it needs an address and a way to understand which part identifies the network and which part identifies the host.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv4 Addressing and Binary in plain language.
- Describe the core behaviour: An IPv4 address is 32 bits long. It is written as four decimal octets separated by dots, for example 192.168.10.25. Each octet contains eight bits, so each decimal octet can represent a value from 0 to 255. The computer works with binary….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

An IPv4 address is 32 bits long. It is written as four decimal octets separated by dots, for example `192.168.10.25`. Each octet contains eight bits, so each decimal octet can represent a value from 0 to 255. The computer works with binary; dotted-decimal notation is for people.

The binary place values in one octet are `128, 64, 32, 16, 8, 4, 2, 1`. A bit set to 1 contributes its place value; a 0 contributes nothing. For example, `11000000` is `128 + 64 = 192`. Converting decimal to binary means deciding which place values add up to the target number.

An IPv4 address alone does not tell a host which destinations are local. The subnet mask or CIDR prefix supplies that boundary. A `/24` prefix means the first 24 bits are network bits and the remaining eight bits are host bits. The dotted-decimal mask for `/24` is `255.255.255.0`. Do not rush into subnet calculations before the bit boundary makes sense.

## 2. Visualise it

![IPv4 Addressing and Binary diagram](diagrams/ipv4-bits.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

`192.168.10.25` has four octets: 192, 168, 10 and 25. The first octet, 192, is `11000000` in binary. The full address is `11000000.10101000.00001010.00011001`. The dots separate octets; they are not part of the binary value.

## 4. Cisco CLI / useful commands

Windows
```powershell
ipconfig /all
```

Linux
```bash
ip -br address
ip route
```

Cisco IOS
```text
show ip interface brief
show running-config | section interface
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

1. Write down your active adapter’s IPv4 address and subnet mask.
2. Convert the first octet to binary using the eight place values.
3. Convert decimal 25 to binary.
4. State how many bits are in an IPv4 address and how many bits are in one octet.
5. Explain what `/24` tells you without calculating any host range.

## 6. Troubleshooting

Common mistakes: treating an IPv4 address as a single decimal number; forgetting that every octet must be between 0 and 255; reversing the binary place values; or treating a subnet mask as an address assigned to a host. Recheck one octet at a time and keep the eight place values visible until they become automatic.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

In the Python track, the standard-library `ipaddress` module can validate IPv4 addresses and display network information. We will connect the manual method to code after you can explain the bits by hand.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. How many bits are in an IPv4 address?**

<details><summary>Reveal answer</summary>

32 bits.

</details>

**2. What is the largest decimal value in one octet?**

<details><summary>Reveal answer</summary>

255.

</details>

**3. What does `/24` represent?**

<details><summary>Reveal answer</summary>

A prefix with 24 network bits and 8 host bits.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — IPv4 Addressing (Parts 1–2)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Jeremy%27s+IT+Lab+IPv4+Addressing+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

Today we are learning IPv4 addressing and binary. Yes, binary. The thing that looks like someone spilled a keyboard full of zeroes and ones. But it is not magic. An IPv4 address has 32 bits, split into four groups of eight. Each group is an octet, and each octet has the same eight place values: 128 down to 1. We use those values to translate between binary and decimal. Then we introduce the subnet mask, which tells us where the network portion ends and the host portion begins. No subnetting speedrun today. We are building the foundation first.

## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 03 — Subnetting From Absolute Zero

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Foundations  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** subnetting, CIDR, network address, broadcast, usable hosts

## Where this fits

Subnetting divides one IP network into smaller logical networks. It helps organise devices, control broadcast domains and use address space efficiently.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Subnetting From Absolute Zero in plain language.
- Describe the core behaviour: A subnet mask separates an IPv4 address into a **network portion** and a **host portion**. The CIDR prefix tells you how many bits belong to the network. With /24, 24 bits are network bits and 8 bits are host bits. With /26, 26 bits are….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A subnet mask separates an IPv4 address into a **network portion** and a **host portion**. The CIDR prefix tells you how many bits belong to the network. With `/24`, 24 bits are network bits and 8 bits are host bits. With `/26`, 26 bits are network bits and 6 bits are host bits.

For an ordinary IPv4 subnet, the **network address** identifies the subnet, the **broadcast address** is the directed broadcast for that subnet, and the usable host range sits between them. Host bits all zero identify the network; host bits all one identify the broadcast. The familiar usable-host formula is `2^h − 2`, where `h` is the number of host bits. (Special-purpose prefixes such as `/31` and `/32` have different operational uses; learn those after the standard pattern.)

The block-size method is a practical way to calculate subnet ranges. Find the interesting octet—the octet where the mask is neither 255 nor 0. Subtract the mask value from 256 to get the block size. For `/26`, the mask is `255.255.255.192`, so the block size is `256 − 192 = 64`. The subnets in the last octet begin at 0, 64, 128 and 192. Each block spans 64 addresses.

To decide whether two addresses are in the same subnet, compare their network portions using the same mask. Do not compare only the first three octets unless you know the prefix is `/24`.

## 2. Visualise it

![Subnetting From Absolute Zero diagram](diagrams/subnetting.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

For `192.168.10.64/26`: mask `255.255.255.192`; block size 64; network address `192.168.10.64`; broadcast address `192.168.10.127`; usable range `192.168.10.65–192.168.10.126`; usable hosts `2^6 − 2 = 62`. The next subnet starts at `.128`.

## 4. Cisco CLI / useful commands

Cisco IOS interface example
```text
configure terminal
interface gigabitEthernet 0/0
ip address 192.168.10.65 255.255.255.192
no shutdown
end
show ip interface brief
```

Python standard library (run locally)
```python
from ipaddress import ip_interface

interface = ip_interface("192.168.10.65/26")
print("Network:", interface.network)
print("Network address:", interface.network.network_address)
print("Broadcast:", interface.network.broadcast_address)
print("Usable hosts:", interface.network.num_addresses - 2)
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Calculate these by hand before using Python:
1. `192.168.1.70/26`: network, broadcast, first/last usable host and host count.
2. `10.20.30.140/27`: network, broadcast and usable range.
3. Are `172.16.4.10/24` and `172.16.5.10/24` in the same subnet? Explain.
4. Are `192.168.8.65/26` and `192.168.8.120/26` in the same subnet? Explain.

Then validate your answers with Python `ipaddress`. The code checks your reasoning; it does not replace learning the method.

## 6. Troubleshooting

When a host cannot reach its supposed neighbour, verify the IP address and prefix on both devices, calculate the actual network address, and confirm both devices are in the same subnet. A wrong mask can make a host ARP locally for something that should be reached through a gateway, or send traffic to the gateway when it should be local.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is the first direct bridge to your Python networking track: the `ipaddress` module. Learn the manual block-size method first, then use Python to validate networks and compare hosts. Keep the Python lesson as a separate, small practice session—do not turn subnetting into a giant coding project.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the network address of `192.168.10.70/26`?**

<details><summary>Reveal answer</summary>

`192.168.10.64`.

</details>

**2. What is the broadcast address of `192.168.10.70/26`?**

<details><summary>Reveal answer</summary>

`192.168.10.127`.

</details>

**3. How many usable host addresses are in a normal `/27` subnet?**

<details><summary>Reveal answer</summary>

30 usable hosts: 5 host bits, so `2^5 − 2 = 30`.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Subnetting (Parts 1–3)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Jeremy%27s+IT+Lab+Subnetting+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

Subnetting. The topic that makes perfectly nice people stare at a whiteboard like it personally betrayed them. Today we are slowing it down. A subnet is a smaller logical network. The prefix tells us how many bits belong to the network, and the remaining bits identify hosts. We need to find three important things: the network address, the broadcast address and the usable host range. We will use the block-size method, because it gives us a repeatable process instead of guessing. And yes, later we will make Python do the arithmetic—but first, you need to know what the answer actually means.

## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 04 — Ethernet, MAC Addresses and ARP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Foundations  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** Ethernet, MAC, ARP, frames, encapsulation

## Where this fits

Ethernet frames carry data across a local link. A MAC address identifies a network interface on that link; ARP resolves an IPv4 next-hop address to a MAC address.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Ethernet, MAC Addresses and ARP in plain language.
- Describe the core behaviour: A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN (except the incoming port). ARP is different: an IPv4 host broadcasts a request asking which device owns an IPv4 address, and the owner normally replies with its MAC. ARP is scoped to the local broadcast domain. For a remote destination, a host resolves the default gateway’s MAC, not the remote server’s MAC.

## 2. Visualise it

![Ethernet, MAC Addresses and ARP diagram](diagrams/arp-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

PC A `192.168.10.10/24` wants PC B `192.168.10.20`. A sends an ARP request in the VLAN. B replies with its MAC. A can now build an Ethernet frame addressed to B. If B were `192.168.20.20`, A would ARP for its gateway instead.

## 4. Cisco CLI / useful commands

```text
show mac address-table
show mac address-table dynamic
show ip arp
show interfaces switchport
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Connect two end hosts to the same Packet Tracer switch and same VLAN. Observe ARP after the first ping. Inspect the switch MAC table. Move one host to a different IP subnet (without changing VLAN) and explain why the IP decision changes.

## 6. Troubleshooting

An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use Python only to parse sample MAC/ARP text later. Focus on the distinction between Layer 2 forwarding and Layer 3 addressing.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Ethernet, MAC Addresses and ARP?**

<details><summary>Reveal answer</summary>

Know which address a switch uses, what ARP resolves, and why a remote host’s MAC is not used end-to-end.

</details>

**2. Which commands or configuration evidence help you verify Ethernet, MAC Addresses and ARP?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show mac address-table
show mac address-table dynamic
show ip arp
show interfaces switchport
```

</details>

**3. A fault occurs while working with Ethernet, MAC Addresses and ARP. What should you investigate first?**

<details><summary>Reveal answer</summary>

An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Ethernet LAN Switching**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Ethernet+and+ARP+explained+for+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Ethernet, MAC Addresses and ARP**.

Ethernet frames carry data across a local link. A MAC address identifies a network interface on that link; ARP resolves an IPv4 next-hop address to a MAC address.

The core idea is this: A switch learns source MAC addresses and associates them with ingress ports. When a frame arrives, it looks up the destination MAC. If the destination is known, it forwards out the matching port; if unknown, it floods within the VLAN (except the incoming port). ARP is different: an IPv4 host broadcasts a request asking which device owns an IPv4 address, and the owner normally replies with its MAC. ARP is scoped to the local broadcast domain. For a remote destination, a host resolves the default gateway’s MAC, not the remote server’s MAC.

[DEMO — show the diagram and worked example]

Let's make that practical. PC A 192.168.10.10/24 wants PC B 192.168.10.20. A sends an ARP request in the VLAN. B replies with its MAC. A can now build an Ethernet frame addressed to B. If B were 192.168.20.20, A would ARP for its gateway instead.

For the lab, I'll follow this exercise: Connect two end hosts to the same Packet Tracer switch and same VLAN. Observe ARP after the first ping. Inspect the switch MAC table. Move one host to a different IP subnet (without changing VLAN) and explain why the IP decision changes. If something fails, I'll gather evidence before making changes: An empty MAC table may simply mean the switch has not yet seen traffic from that host. A failed ARP can indicate VLAN mismatch, addressing error, down interface or local security filtering. Do not confuse a MAC-table entry with an ARP-table entry: one maps MAC-to-port; the other maps IPv4-to-MAC.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Know which address a switch uses, what ARP resolves, and why a remote host’s MAC is not used end-to-end. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 05 — IPv6 Addressing and Prefix Sizing

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Foundations  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** IPv6, unicast, prefix, EUI-64, link-local

## Where this fits

IPv6 uses 128-bit addresses and a colon-separated hexadecimal format. Learn the notation, address types, prefix boundaries and how to inspect an IPv6 interface.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv6 Addressing and Prefix Sizing in plain language.
- Describe the core behaviour: IPv6 addresses contain eight 16-bit hexadecimal groups. Leading zeroes in a group can be omitted, and one consecutive run of all-zero groups can be compressed with :: once. A /64 prefix is common on LANs: the first 64 bits identify the….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

IPv6 addresses contain eight 16-bit hexadecimal groups. Leading zeroes in a group can be omitted, and one consecutive run of all-zero groups can be compressed with `::` once. A `/64` prefix is common on LANs: the first 64 bits identify the subnet and the remaining 64 bits identify the interface. Global unicast addresses are globally routable; link-local addresses (`FE80::/10`) are used on the local link; loopback is `::1`; unspecified is `::`. Modified EUI-64 derives an interface identifier from a 48-bit MAC address by inserting `FFFE` and flipping the universal/local bit. Modern networks may use privacy extensions, so an interface ID is not always visibly EUI-64.

## 2. Visualise it

![IPv6 Addressing and Prefix Sizing diagram](diagrams/ipv4-bits.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A host might have `2001:DB8:10:1::25/64` and a link-local address beginning `FE80::`. The global address supports routed IPv6 communication; the link-local address supports local-link functions such as neighbor discovery. `2001:DB8::/32` is documentation space, not a public production allocation.

## 4. Cisco CLI / useful commands

```text
show ipv6 interface brief
show ipv6 interface gigabitEthernet 0/0
show ipv6 route
show running-config | section ipv6
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

On a lab router, enable IPv6 routing if needed, assign `2001:DB8:10:1::1/64` to one interface, and verify the interface state. On your own PC, inspect assigned IPv6 addresses and identify link-local versus global/unique-local addresses.

## 6. Troubleshooting

If IPv6 ping fails, check the interface state, prefix, route, and whether the destination is link-local. Link-local destinations require an interface scope on many operating systems. Do not assume a host has no IPv6 simply because no global unicast address is displayed.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python’s `ipaddress.IPv6Address` can validate addresses and compress/expand notation. Use it to compare your manual understanding, not to memorise strings.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv6 Addressing and Prefix Sizing?**

<details><summary>Reveal answer</summary>

Explain 128-bit length, /64, link-local versus global unicast, and the purpose of modified EUI-64.

</details>

**2. Which commands or configuration evidence help you verify IPv6 Addressing and Prefix Sizing?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ipv6 interface brief
show ipv6 interface gigabitEthernet 0/0
show ipv6 route
show running-config | section ipv6
```

</details>

**3. A fault occurs while working with IPv6 Addressing and Prefix Sizing. What should you investigate first?**

<details><summary>Reveal answer</summary>

If IPv6 ping fails, check the interface state, prefix, route, and whether the destination is link-local. Link-local destinations require an interface scope on many operating systems. Do not assume a host has no IPv6 simply because no global unicast address is displayed.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — IPv6 Addressing**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=IPv6+addressing+and+EUI-64+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv6 Addressing and Prefix Sizing**.

IPv6 uses 128-bit addresses and a colon-separated hexadecimal format. Learn the notation, address types, prefix boundaries and how to inspect an IPv6 interface.

The core idea is this: IPv6 addresses contain eight 16-bit hexadecimal groups. Leading zeroes in a group can be omitted, and one consecutive run of all-zero groups can be compressed with :: once. A /64 prefix is common on LANs: the first 64 bits identify the subnet and the remaining 64 bits identify the interface. Global unicast addresses are globally routable; link-local addresses (FE80::/10) are used on the local link; loopback is ::1; unspecified is ::. Modified EUI-64 derives an interface identifier from a 48-bit MAC address by inserting FFFE and flipping the universal/local bit. Modern networks may use privacy extensions, so an….

[DEMO — show the diagram and worked example]

Let's make that practical. A host might have 2001:DB8:10:1::25/64 and a link-local address beginning FE80::. The global address supports routed IPv6 communication; the link-local address supports local-link functions such as neighbor discovery. 2001:DB8::/32 is documentation space, not a public production allocation.

For the lab, I'll follow this exercise: On a lab router, enable IPv6 routing if needed, assign 2001:DB8:10:1::1/64 to one interface, and verify the interface state. On your own PC, inspect assigned IPv6 addresses and identify link-local versus global/unique-local addresses. If something fails, I'll gather evidence before making changes: If IPv6 ping fails, check the interface state, prefix, route, and whether the destination is link-local. Link-local destinations require an interface scope on many operating systems. Do not assume a host has no IPv6 simply because no global unicast address is displayed.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain 128-bit length, /64, link-local versus global unicast, and the purpose of modified EUI-64. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 06 — Cisco IOS CLI and Interface Basics

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** IOS modes, configuration, interfaces, show commands

## Where this fits

Cisco IOS has modes. Learn to move safely between them, inspect the device, and make a small change in an isolated lab.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Cisco IOS CLI and Interface Basics in plain language.
- Describe the core behaviour: User EXEC mode (>) offers limited commands. Privileged EXEC (#) provides operational commands. Global configuration ((config)#) changes device-wide settings. Interface configuration applies settings to one interface. Use show commands to….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

User EXEC mode (`>`) offers limited commands. Privileged EXEC (`#`) provides operational commands. Global configuration (`(config)#`) changes device-wide settings. Interface configuration applies settings to one interface. Use `show` commands to inspect before changing anything, and save a validated configuration deliberately. Interfaces have administrative and operational states: `shutdown` disables an interface; `no shutdown` enables it, but the link still needs a working cable, peer and compatible settings. Interface names vary by platform.

## 2. Visualise it

![Cisco IOS CLI and Interface Basics diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

`show ip interface brief` gives a quick status overview. `administratively down` usually means the interface is shut down. `down/down` commonly points to physical/link issues. `up/down` may indicate a Layer 2 or keepalive/protocol issue, depending on interface type.

## 4. Cisco CLI / useful commands

```text
enable
show version
show inventory
show ip interface brief
show interfaces status
show running-config
configure terminal
hostname LAB-SW1
end
copy running-config startup-config
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use Packet Tracer or an approved lab switch. Set a hostname, inspect interfaces, configure one unused lab port, then verify the result. Before each command, say which mode you are in and what the command will change.

## 6. Troubleshooting

If a command is rejected, check the current mode and interface identifier. If a link remains down after `no shutdown`, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is where your Python CLI work will eventually connect to network devices. For now, learn the command and expected output manually; later compare a captured output with parsed Python data.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Cisco IOS CLI and Interface Basics?**

<details><summary>Reveal answer</summary>

Move confidently between IOS modes, inspect device state, and distinguish administrative from operational interface status.

</details>

**2. Which commands or configuration evidence help you verify Cisco IOS CLI and Interface Basics?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
enable
show version
show inventory
show ip interface brief
show interfaces status
show running-config
configure terminal
hostname LAB-SW1
end
copy running-config startup-config
```

</details>

**3. A fault occurs while working with Cisco IOS CLI and Interface Basics. What should you investigate first?**

<details><summary>Reveal answer</summary>

If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Intro to the CLI**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+IOS+CLI+basics+and+interface+commands>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Cisco IOS CLI and Interface Basics**.

Cisco IOS has modes. Learn to move safely between them, inspect the device, and make a small change in an isolated lab.

The core idea is this: User EXEC mode (>) offers limited commands. Privileged EXEC (#) provides operational commands. Global configuration ((config)#) changes device-wide settings. Interface configuration applies settings to one interface. Use show commands to inspect before changing anything, and save a validated configuration deliberately. Interfaces have administrative and operational states: shutdown disables an interface; no shutdown enables it, but the link still needs a working cable, peer and compatible settings. Interface names vary by platform.

[DEMO — show the diagram and worked example]

Let's make that practical. show ip interface brief gives a quick status overview. administratively down usually means the interface is shut down. down/down commonly points to physical/link issues. up/down may indicate a Layer 2 or keepalive/protocol issue, depending on interface type.

For the lab, I'll follow this exercise: Use Packet Tracer or an approved lab switch. Set a hostname, inspect interfaces, configure one unused lab port, then verify the result. Before each command, say which mode you are in and what the command will change. If something fails, I'll gather evidence before making changes: If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Move confidently between IOS modes, inspect device state, and distinguish administrative from operational interface status. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 07 — Copper, Fibre and Interface Health

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** copper, fibre, speed, duplex, collisions, errors, signal

## Where this fits

Physical-layer faults often look like network faults. Identify media types and learn to read counters before blaming IP addressing.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Copper, Fibre and Interface Health in plain language.
- Describe the core behaviour: Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector cleanliness, polarity, optic compatibility and signal levels where supported. Speed and duplex settings must be compatible at both ends. Duplex mismatch can create late collisions and errors. Modern full-duplex switched Ethernet should not experience normal collisions. Counters such as CRC, input errors, runts, giants and drops help narrow the fault.

## 2. Visualise it

![Copper, Fibre and Interface Health diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A port is up but users report intermittent performance. `show interfaces` reveals increasing CRC/input errors. This points toward a physical issue such as a damaged cable, bad termination, dirty fibre connector or transceiver mismatch—not automatically a subnetting problem.

## 4. Cisco CLI / useful commands

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator, inspect interface settings and status. With approved physical lab equipment, compare cable/optic labels and inspect interface counters before and after a controlled test. Do not disconnect live OT/production links.

## 6. Troubleshooting

| Evidence | Possible meaning | Next check |
|---|---|---|
| CRC/input errors rising | Signal/cable/duplex issue | Cable, optic, duplex |
| Interface down/down | No physical link | Peer, patching, power |
| Late collisions | Duplex mismatch / legacy issue | Both ends settings |
| Low optical receive power | Fibre path/optic issue | Cleanliness, bends, optic budget |

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can collect and compare interface counter snapshots in an approved lab. Do not automate changes; start with read-only monitoring.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Copper, Fibre and Interface Health?**

<details><summary>Reveal answer</summary>

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing.

</details>

**2. Which commands or configuration evidence help you verify Copper, Fibre and Interface Health?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

</details>

**3. A fault occurs while working with Copper, Fibre and Interface Health. What should you investigate first?**

<details><summary>Reveal answer</summary>

Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Interfaces and Cables**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+interfaces+and+cables+copper+fiber>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Copper, Fibre and Interface Health**.

Physical-layer faults often look like network faults. Identify media types and learn to read counters before blaming IP addressing.

The core idea is this: Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector cleanliness, polarity, optic compatibility and signal levels where supported. Speed and duplex settings must be compatible at both ends. Duplex mismatch can create late collisions and errors. Modern full-duplex switched Ethernet should not experience normal collisions. Counters such as CRC, input errors, runts, giants and drops help narrow the fault.

[DEMO — show the diagram and worked example]

Let's make that practical. A port is up but users report intermittent performance. show interfaces reveals increasing CRC/input errors. This points toward a physical issue such as a damaged cable, bad termination, dirty fibre connector or transceiver mismatch—not automatically a subnetting problem.

For the lab, I'll follow this exercise: In a simulator, inspect interface settings and status. With approved physical lab equipment, compare cable/optic labels and inspect interface counters before and after a controlled test. Do not disconnect live OT/production links. If something fails, I'll gather evidence before making changes: Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 08 — Hypervisors, Virtual Machines and Containers

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** hypervisor, VM, virtual switch, container

## Where this fits

Virtualised systems create network interfaces and switches in software. Their traffic still needs the same Layer 2 and Layer 3 reasoning as physical hosts.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Hypervisors, Virtual Machines and Containers in plain language.
- Describe the core behaviour: A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks. Containers share the host operating-system kernel but have isolated processes and network namespaces; container networking may use bridges, overlays, NAT or host networking. The key CCNA skill is recognising that a VM or container is still a network endpoint, even if it has no visible physical cable.

## 2. Visualise it

![Hypervisors, Virtual Machines and Containers diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A virtualised server host may run several VMs connected through a virtual switch. The host’s physical NIC uplinks to an access or trunk port, depending on the design and VLAN needs. A misconfigured VLAN on the physical uplink can affect multiple VMs at once.

## 4. Cisco CLI / useful commands

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Draw a physical host, hypervisor, two VMs, a virtual switch and one physical uplink. Label which parts are virtual and which are physical. Inspect a local VM network setting if available; do not change a workplace hypervisor.

## 6. Troubleshooting

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can query the local host’s interfaces with standard OS tools; later, use a read-only inventory script to compare physical and virtual adapters.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Hypervisors, Virtual Machines and Containers?**

<details><summary>Reveal answer</summary>

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink.

</details>

**2. Which commands or configuration evidence help you verify Hypervisors, Virtual Machines and Containers?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

</details>

**3. A fault occurs while working with Hypervisors, Virtual Machines and Containers. What should you investigate first?**

<details><summary>Reveal answer</summary>

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Network Devices / Virtual networking supplemental**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Hypervisors+virtual+machines+containers+explained>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Hypervisors, Virtual Machines and Containers**.

Virtualised systems create network interfaces and switches in software. Their traffic still needs the same Layer 2 and Layer 3 reasoning as physical hosts.

The core idea is this: A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks. Containers share the host operating-system kernel but have isolated processes and network namespaces; container networking may use bridges, overlays, NAT or host networking. The key CCNA skill is recognising that a VM or container is still a network endpoint, even if it has no visible physical cable.

[DEMO — show the diagram and worked example]

Let's make that practical. A virtualised server host may run several VMs connected through a virtual switch. The host’s physical NIC uplinks to an access or trunk port, depending on the design and VLAN needs. A misconfigured VLAN on the physical uplink can affect multiple VMs at once.

For the lab, I'll follow this exercise: Draw a physical host, hypervisor, two VMs, a virtual switch and one physical uplink. Label which parts are virtual and which are physical. Inspect a local VM network setting if available; do not change a workplace hypervisor. If something fails, I'll gather evidence before making changes: A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 09 — IPv4 Client Configuration and Reachability

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** private/public IPv4, gateway, DNS, DHCP, troubleshooting

## Where this fits

A host needs more than an IP address. The address, prefix, default gateway and DNS settings must make sense together.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv4 Client Configuration and Reachability in plain language.
- Describe the core behaviour: Private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Private IPv4 ranges are `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is not the same as routing. DHCP can provide IP configuration automatically, but static configuration is also common for infrastructure. Check address, mask, gateway, DNS and route table as a set.

## 2. Visualise it

![IPv4 Client Configuration and Reachability diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

If a workstation has `169.254.x.x/16`, it may have assigned itself an APIPA/link-local IPv4 address after failing to receive a DHCP lease. It usually cannot reach normal routed networks until valid configuration is restored.

## 4. Cisco CLI / useful commands

Windows
```powershell
ipconfig /all
route print
nslookup example.com
ping <default-gateway>
```
Linux
```bash
ip -br address
ip route
resolvectl status
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Inspect your own computer’s active adapter. Write down IPv4 address, prefix/mask, gateway and DNS. Test gateway reachability and DNS resolution separately. Do not publish your real IP configuration.

## 6. Troubleshooting

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use `ipaddress` to validate an address/prefix and `subprocess` only to read local command output in your own machine. Keep the script read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv4 Client Configuration and Reachability?**

<details><summary>Reveal answer</summary>

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS.

</details>

**2. Which commands or configuration evidence help you verify IPv4 Client Configuration and Reachability?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
route print
nslookup example.com
ping <default-gateway>
```
Linux
```bash
ip -br address
ip route
resolvectl status
```

</details>

**3. A fault occurs while working with IPv4 Client Configuration and Reachability. What should you investigate first?**

<details><summary>Reveal answer</summary>

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — IPv4 Addressing / Life of a Packet**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=IPv4+configuration+gateway+DNS+troubleshooting>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv4 Client Configuration and Reachability**.

A host needs more than an IP address. The address, prefix, default gateway and DNS settings must make sense together.

The core idea is this: Private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is not the same as routing. DHCP can provide IP configuration automatically, but static configuration is also common for infrastructure. Check address, mask, gateway, DNS and route table as a set.

[DEMO — show the diagram and worked example]

Let's make that practical. If a workstation has 169.254.x.x/16, it may have assigned itself an APIPA/link-local IPv4 address after failing to receive a DHCP lease. It usually cannot reach normal routed networks until valid configuration is restored.

For the lab, I'll follow this exercise: Inspect your own computer’s active adapter. Write down IPv4 address, prefix/mask, gateway and DNS. Test gateway reachability and DNS resolution separately. Do not publish your real IP configuration. If something fails, I'll gather evidence before making changes: If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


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

![IPv6 Client Configuration Troubleshooting diagram](diagrams/network-map.svg)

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



---


# Lesson 11 — Wireless Fundamentals: Bands, Channels and RF

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** wireless bands, channels, RF, interference, coverage

## Where this fits

Wi-Fi is radio communication. A good wireless design balances channel use, coverage, interference and security.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Wireless Fundamentals: Bands, Channels and RF in plain language.
- Describe the core behaviour: The 2.4 GHz band often offers longer range but has fewer non-overlapping channel choices and more sources of interference. 5 GHz usually offers more channels and capacity but shorter propagation through obstacles; 6 GHz is available with….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

The 2.4 GHz band often offers longer range but has fewer non-overlapping channel choices and more sources of interference. 5 GHz usually offers more channels and capacity but shorter propagation through obstacles; 6 GHz is available with Wi-Fi 6E/7 equipment and regulatory support. Channel width affects capacity and interference exposure. RF behaviour is affected by distance, walls, materials, reflections, attenuation and competing transmitters. A high transmit power is not automatically better: clients must also transmit back to the AP.

## 2. Visualise it

![Wireless Fundamentals: Bands, Channels and RF diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two nearby APs using overlapping channels can interfere. A client may show strong signal but still perform poorly because of contention, interference, roaming or backhaul problems.

## 4. Cisco CLI / useful commands

Wireless troubleshooting checklist
- Confirm SSID and band
- Check signal strength and channel utilisation
- Check channel overlap and channel width
- Verify security settings
- Check AP uplink, VLAN and DHCP path

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a home/lab AP or a simulator. Compare 2.4 GHz and 5 GHz characteristics and draw two adjacent AP cells with a sensible channel plan. Do not reconfigure workplace wireless without approval.

## 6. Troubleshooting

Weak signal suggests coverage or attenuation; high retries or latency may suggest interference or congestion; association failures may indicate security mismatch; connected-without-IP may indicate VLAN or DHCP issues.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can analyse exported wireless survey data, but do not collect personal device data. Start with a manually prepared sample CSV and calculate channel counts.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Wireless Fundamentals: Bands, Channels and RF?**

<details><summary>Reveal answer</summary>

Explain band/channel trade-offs, common RF factors, interference and basic wireless security considerations.

</details>

**2. Which commands or configuration evidence help you verify Wireless Fundamentals: Bands, Channels and RF?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Wireless troubleshooting checklist
- Confirm SSID and band
- Check signal strength and channel utilisation
- Check channel overlap and channel width
- Verify security settings
- Check AP uplink, VLAN and DHCP path

</details>

**3. A fault occurs while working with Wireless Fundamentals: Bands, Channels and RF. What should you investigate first?**

<details><summary>Reveal answer</summary>

Weak signal suggests coverage or attenuation; high retries or latency may suggest interference or congestion; association failures may indicate security mismatch; connected-without-IP may indicate VLAN or DHCP issues.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Wireless / CCNA wireless fundamentals**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+wireless+principles+bands+channels+RF+interference>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Wireless Fundamentals: Bands, Channels and RF**.

Wi-Fi is radio communication. A good wireless design balances channel use, coverage, interference and security.

The core idea is this: The 2.4 GHz band often offers longer range but has fewer non-overlapping channel choices and more sources of interference. 5 GHz usually offers more channels and capacity but shorter propagation through obstacles; 6 GHz is available with Wi-Fi 6E/7 equipment and regulatory support. Channel width affects capacity and interference exposure. RF behaviour is affected by distance, walls, materials, reflections, attenuation and competing transmitters. A high transmit power is not automatically better: clients must also transmit back to the AP.

[DEMO — show the diagram and worked example]

Let's make that practical. Two nearby APs using overlapping channels can interfere. A client may show strong signal but still perform poorly because of contention, interference, roaming or backhaul problems.

For the lab, I'll follow this exercise: Use a home/lab AP or a simulator. Compare 2.4 GHz and 5 GHz characteristics and draw two adjacent AP cells with a sensible channel plan. Do not reconfigure workplace wireless without approval. If something fails, I'll gather evidence before making changes: Weak signal suggests coverage or attenuation; high retries or latency may suggest interference or congestion; association failures may indicate security mismatch; connected-without-IP may indicate VLAN or DHCP issues.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain band/channel trade-offs, common RF factors, interference and basic wireless security considerations. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 12 — DHCPv4: Client, Server and Relay

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** DHCP, DORA, pool, relay, IOS DHCP server

## Where this fits

DHCP automatically supplies IPv4 configuration. Learn the lease exchange, the role of a relay agent and how to diagnose a client that never receives a lease.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of DHCPv4: Client, Server and Relay in plain language.
- Describe the core behaviour: The common DHCPv4 exchange is Discover, Offer, Request, Acknowledge (DORA). A client begins without a normal lease and broadcasts a Discover. The server offers an address and options. The client requests the offer, and the server….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

The common DHCPv4 exchange is Discover, Offer, Request, Acknowledge (DORA). A client begins without a normal lease and broadcasts a Discover. The server offers an address and options. The client requests the offer, and the server acknowledges the lease. Broadcasts do not normally cross routers, so a router interface can use `ip helper-address` to relay DHCP requests to a remote server. Cisco IOS can also provide a DHCP pool in a lab. Protect networks with DHCP snooping so untrusted ports cannot act as legitimate DHCP servers.

## 2. Visualise it

![DHCPv4: Client, Server and Relay diagram](diagrams/dhcp-dora.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A client VLAN has no DHCP server locally. The router’s VLAN interface relays requests to a central DHCP server. If the helper address or return routing is wrong, the client may never complete DORA.

## 4. Cisco CLI / useful commands

```text
show ip dhcp binding
show ip dhcp pool
show ip dhcp server statistics
show running-config | include helper-address
```
Example relay config (lab only):
```text
interface vlan 20
ip helper-address 10.10.0.5
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer, configure a DHCP pool for one subnet, then move the server to a different subnet and configure a relay on the client gateway. Renew the client lease and verify the binding.

## 6. Troubleshooting

No lease: check VLAN, link, DHCP discover path, relay/helper, server pool availability, exclusions and return route. Wrong gateway/DNS: inspect pool options. Duplicate address: inspect static assignments and lease database.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can parse a DHCP lease export or validate a list of reserved addresses. Do not write a script that changes DHCP scope settings during this lesson.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of DHCPv4: Client, Server and Relay?**

<details><summary>Reveal answer</summary>

Explain DORA, configure/verify a lab DHCP relay, and troubleshoot client/server/relay issues.

</details>

**2. Which commands or configuration evidence help you verify DHCPv4: Client, Server and Relay?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip dhcp binding
show ip dhcp pool
show ip dhcp server statistics
show running-config | include helper-address
```
Example relay config (lab only):
```text
interface vlan 20
ip helper-address 10.10.0.5
```

</details>

**3. A fault occurs while working with DHCPv4: Client, Server and Relay. What should you investigate first?**

<details><summary>Reveal answer</summary>

No lease: check VLAN, link, DHCP discover path, relay/helper, server pool availability, exclusions and return route. Wrong gateway/DNS: inspect pool options. Duplicate address: inspect static assignments and lease database.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — DHCP**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=DHCP+DORA+relay+Cisco+IOS+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **DHCPv4: Client, Server and Relay**.

DHCP automatically supplies IPv4 configuration. Learn the lease exchange, the role of a relay agent and how to diagnose a client that never receives a lease.

The core idea is this: The common DHCPv4 exchange is Discover, Offer, Request, Acknowledge (DORA). A client begins without a normal lease and broadcasts a Discover. The server offers an address and options. The client requests the offer, and the server acknowledges the lease. Broadcasts do not normally cross routers, so a router interface can use ip helper-address to relay DHCP requests to a remote server. Cisco IOS can also provide a DHCP pool in a lab. Protect networks with DHCP snooping so untrusted ports cannot act as legitimate DHCP servers.

[DEMO — show the diagram and worked example]

Let's make that practical. A client VLAN has no DHCP server locally. The router’s VLAN interface relays requests to a central DHCP server. If the helper address or return routing is wrong, the client may never complete DORA.

For the lab, I'll follow this exercise: In Packet Tracer, configure a DHCP pool for one subnet, then move the server to a different subnet and configure a relay on the client gateway. Renew the client lease and verify the binding. If something fails, I'll gather evidence before making changes: No lease: check VLAN, link, DHCP discover path, relay/helper, server pool availability, exclusions and return route. Wrong gateway/DNS: inspect pool options. Duplicate address: inspect static assignments and lease database.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain DORA, configure/verify a lab DHCP relay, and troubleshoot client/server/relay issues. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 13 — Wired and Wireless Client Troubleshooting

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** Windows, macOS, Linux, ping, traceroute, packet capture

## Where this fits

A repeatable workflow prevents random troubleshooting. Gather evidence from the endpoint, gateway, DNS and packet path.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Wired and Wireless Client Troubleshooting in plain language.
- Describe the core behaviour: Start at the host and move outward: interface association/link; IP configuration; local subnet and ARP/neighbor resolution; default gateway; routed reachability; DNS; application. Windows tools include ipconfig, route print, ping, tracert….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Start at the host and move outward: interface association/link; IP configuration; local subnet and ARP/neighbor resolution; default gateway; routed reachability; DNS; application. Windows tools include `ipconfig`, `route print`, `ping`, `tracert` and `nslookup`. Linux/macOS commonly use `ip`, `ifconfig`, `route`, `ping`, `traceroute`/`tracepath` and `dig`/`nslookup`. Wireshark packet captures show what the host actually sends and receives. Understand filters and protocol layers; a capture is evidence, not a diagnosis by itself.

## 2. Visualise it

![Wired and Wireless Client Troubleshooting diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

If `ping 1.1.1.1` succeeds but `nslookup example.com` fails, IP reachability is present while DNS resolution is failing. If the gateway cannot be pinged, check local link, VLAN, addressing and ARP before looking at external routes.

## 4. Cisco CLI / useful commands

Windows
```powershell
ipconfig /all
arp -a
ping <gateway>
tracert 1.1.1.1
nslookup example.com
```
Linux/macOS
```bash
ip -br address
ip neigh
ip route
traceroute 1.1.1.1
dig example.com
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Pick a website you normally use. In a lab, test DNS lookup, gateway reachability and traceroute. Capture your own DNS query in Wireshark and identify query/response. Do not capture other users’ traffic or workplace production traffic.

## 6. Troubleshooting

Write down the first failed step. If interface is down, do not begin with DNS. If ARP fails, investigate local Layer 2. If gateway works but remote IP does not, inspect routes/ACL/firewall. If IP works but hostname fails, inspect DNS.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This lesson can become a small Python diagnostic report later: gather local IP, default route and DNS resolution, then print a human-readable summary. Keep collection local and read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Wired and Wireless Client Troubleshooting?**

<details><summary>Reveal answer</summary>

Use a layered workflow to troubleshoot wired/wireless client connectivity and interpret simple packet captures.

</details>

**2. Which commands or configuration evidence help you verify Wired and Wireless Client Troubleshooting?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
arp -a
ping <gateway>
tracert 1.1.1.1
nslookup example.com
```
Linux/macOS
```bash
ip -br address
ip neigh
ip route
traceroute 1.1.1.1
dig example.com
```

</details>

**3. A fault occurs while working with Wired and Wireless Client Troubleshooting. What should you investigate first?**

<details><summary>Reveal answer</summary>

Write down the first failed step. If interface is down, do not begin with DNS. If ARP fails, investigate local Layer 2. If gateway works but remote IP does not, inspect routes/ACL/firewall. If IP works but hostname fails, inspect DNS.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Life of a Packet / Wireshark basics**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+client+connectivity+troubleshooting+ping+traceroute+Wireshark>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Wired and Wireless Client Troubleshooting**.

A repeatable workflow prevents random troubleshooting. Gather evidence from the endpoint, gateway, DNS and packet path.

The core idea is this: Start at the host and move outward: interface association/link; IP configuration; local subnet and ARP/neighbor resolution; default gateway; routed reachability; DNS; application. Windows tools include ipconfig, route print, ping, tracert and nslookup. Linux/macOS commonly use ip, ifconfig, route, ping, traceroute/tracepath and dig/nslookup. Wireshark packet captures show what the host actually sends and receives. Understand filters and protocol layers; a capture is evidence, not a diagnosis by itself.

[DEMO — show the diagram and worked example]

Let's make that practical. If ping 1.1.1.1 succeeds but nslookup example.com fails, IP reachability is present while DNS resolution is failing. If the gateway cannot be pinged, check local link, VLAN, addressing and ARP before looking at external routes.

For the lab, I'll follow this exercise: Pick a website you normally use. In a lab, test DNS lookup, gateway reachability and traceroute. Capture your own DNS query in Wireshark and identify query/response. Do not capture other users’ traffic or workplace production traffic. If something fails, I'll gather evidence before making changes: Write down the first failed step. If interface is down, do not begin with DNS. If ARP fails, investigate local Layer 2. If gateway works but remote IP does not, inspect routes/ACL/firewall. If IP works but hostname fails, inspect DNS.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Use a layered workflow to troubleshoot wired/wireless client connectivity and interpret simple packet captures. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 14 — VLANs and Edge-Port Configuration

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** VLAN, access port, voice VLAN, PoE, IoT, endpoint types

## Where this fits

A VLAN creates a separate Layer 2 broadcast domain. Edge-port configuration places a connected endpoint into the intended network and supports the endpoint’s needs.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of VLANs and Edge-Port Configuration in plain language.
- Describe the core behaviour: Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet. Edge endpoints include desktops, printers, phones, standalone/controller-based APs, virtualised hosts and network appliances. Port settings must match the endpoint and design. A VLAN does not automatically create routing between networks; Layer 3 routing is still required.

## 2. Visualise it

![VLANs and Edge-Port Configuration diagram](diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A phone connected to a switch may tag voice traffic while the attached PC sends untagged data. The switchport can place the untagged traffic in a data VLAN and voice traffic in a voice VLAN.

## 4. Cisco CLI / useful commands

```text
show vlan brief
show interfaces switchport
show power inline
configure terminal
interface gigabitEthernet 1/0/10
switchport mode access
switchport access vlan 10
switchport voice vlan 20
spanning-tree portfast
```
Use only in a lab; verify platform syntax.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Create VLAN 10 Users and VLAN 20 Voice in Packet Tracer. Configure one PC access port and one phone-plus-PC port. Verify VLAN assignment and endpoint connectivity. For PoE, inspect status only unless you are in an approved lab.

## 6. Troubleshooting

Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can build an endpoint inventory from a CSV: hostname, MAC, switch, port, VLAN, endpoint type and PoE requirement. That is a safe documentation project.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of VLANs and Edge-Port Configuration?**

<details><summary>Reveal answer</summary>

Configure basic edge ports and explain how VLAN, voice VLAN and PoE support different endpoint types.

</details>

**2. Which commands or configuration evidence help you verify VLANs and Edge-Port Configuration?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show vlan brief
show interfaces switchport
show power inline
configure terminal
interface gigabitEthernet 1/0/10
switchport mode access
switchport access vlan 10
switchport voice vlan 20
spanning-tree portfast
```
Use only in a lab; verify platform syntax.

</details>

**3. A fault occurs while working with VLANs and Edge-Port Configuration. What should you investigate first?**

<details><summary>Reveal answer</summary>

Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — VLANs / Switch Interfaces**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=VLANs+access+ports+voice+VLAN+PoE+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **VLANs and Edge-Port Configuration**.

A VLAN creates a separate Layer 2 broadcast domain. Edge-port configuration places a connected endpoint into the intended network and supports the endpoint’s needs.

The core idea is this: Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet. Edge endpoints include desktops, printers, phones, standalone/controller-based APs, virtualised hosts and network appliances. Port settings must match the endpoint and design. A VLAN does not automatically create routing between networks; Layer 3 routing is still required.

[DEMO — show the diagram and worked example]

Let's make that practical. A phone connected to a switch may tag voice traffic while the attached PC sends untagged data. The switchport can place the untagged traffic in a data VLAN and voice traffic in a voice VLAN.

For the lab, I'll follow this exercise: Create VLAN 10 Users and VLAN 20 Voice in Packet Tracer. Configure one PC access port and one phone-plus-PC port. Verify VLAN assignment and endpoint connectivity. For PoE, inspect status only unless you are in an approved lab. If something fails, I'll gather evidence before making changes: Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure basic edge ports and explain how VLAN, voice VLAN and PoE support different endpoint types. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 15 — 802.1Q Trunking and Native VLANs

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** trunk, 802.1Q, native VLAN, allowed VLANs

## Where this fits

A trunk carries traffic for multiple VLANs between network devices. Understand tagging and verify that both ends agree.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of 802.1Q Trunking and Native VLANs in plain language.
- Describe the core behaviour: IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The native VLAN is sent untagged on a traditional 802.1Q trunk; native VLAN mismatch can cause confusing connectivity and security issues. Avoid dynamic trunk negotiation in production designs where explicit configuration is expected.

## 2. Visualise it

![802.1Q Trunking and Native VLANs diagram](diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Switch A and Switch B both have VLANs 10 and 20. Their inter-switch link is a trunk carrying both VLANs. A host in VLAN 10 on one switch can communicate with a host in VLAN 10 on the other, while VLAN 20 remains a separate broadcast domain.

## 4. Cisco CLI / useful commands

```text
show interfaces trunk
show interfaces gigabitEthernet 1/0/24 switchport
configure terminal
interface gigabitEthernet 1/0/24
switchport mode trunk
switchport trunk allowed vlan 10,20
switchport trunk native vlan 99
```
Platform support and syntax vary; use lab switches.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Connect two switches in Packet Tracer. Create VLANs 10 and 20 on both, configure a trunk, allow both VLANs, and verify that same-VLAN hosts communicate across the link. Then deliberately mismatch the allowed list in the simulator and diagnose the failure.

## 6. Troubleshooting

If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python documentation script could compare two captured `show interfaces trunk` outputs and report mismatched native/allowed VLAN settings. Start with static text files, not live connections.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of 802.1Q Trunking and Native VLANs?**

<details><summary>Reveal answer</summary>

Configure and verify an 802.1Q trunk and explain native and allowed VLAN behaviour.

</details>

**2. Which commands or configuration evidence help you verify 802.1Q Trunking and Native VLANs?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces trunk
show interfaces gigabitEthernet 1/0/24 switchport
configure terminal
interface gigabitEthernet 1/0/24
switchport mode trunk
switchport trunk allowed vlan 10,20
switchport trunk native vlan 99
```
Platform support and syntax vary; use lab switches.

</details>

**3. A fault occurs while working with 802.1Q Trunking and Native VLANs. What should you investigate first?**

<details><summary>Reveal answer</summary>

If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — VLANs / Trunking**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=802.1Q+trunk+native+VLAN+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **802.1Q Trunking and Native VLANs**.

A trunk carries traffic for multiple VLANs between network devices. Understand tagging and verify that both ends agree.

The core idea is this: IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The native VLAN is sent untagged on a traditional 802.1Q trunk; native VLAN mismatch can cause confusing connectivity and security issues. Avoid dynamic trunk negotiation in production designs where explicit configuration is expected.

[DEMO — show the diagram and worked example]

Let's make that practical. Switch A and Switch B both have VLANs 10 and 20. Their inter-switch link is a trunk carrying both VLANs. A host in VLAN 10 on one switch can communicate with a host in VLAN 10 on the other, while VLAN 20 remains a separate broadcast domain.

For the lab, I'll follow this exercise: Connect two switches in Packet Tracer. Create VLANs 10 and 20 on both, configure a trunk, allow both VLANs, and verify that same-VLAN hosts communicate across the link. Then deliberately mismatch the allowed list in the simulator and diagnose the failure. If something fails, I'll gather evidence before making changes: If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify an 802.1Q trunk and explain native and allowed VLAN behaviour. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 16 — Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** routed port, SVI, router-on-a-stick, inter-VLAN routing

## Where this fits

VLANs separate Layer 2 broadcast domains. Layer 3 interfaces provide the routing boundary between them.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing in plain language.
- Describe the core behaviour: A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses no….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses `no switchport` and behaves as a Layer 3 interface. Router-on-a-stick uses a trunk to a router with subinterfaces, each associated with a VLAN. The exam objective includes Layer 2/Layer 3 physical interfaces and SVIs, so be able to distinguish them in configuration and output.

## 2. Visualise it

![Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing diagram](diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

VLAN 10 uses `192.168.10.0/24` and VLAN 20 uses `192.168.20.0/24`. The Layer 3 switch has an SVI `192.168.10.1/24` and `192.168.20.1/24`. Hosts use the relevant SVI as their default gateway.

## 4. Cisco CLI / useful commands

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

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build two VLANs and two subnets in Packet Tracer. Configure SVI gateways on a multilayer switch (or use router-on-a-stick if your device model does not support Layer 3 switching). Test inter-VLAN reachability and inspect the routing table.

## 6. Troubleshooting

An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and `ip routing`. Verify hosts use the correct gateway.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can read a saved `show ip interface brief` output and produce a small interface inventory. Avoid automatic SVI configuration until you understand the design and rollback.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing?**

<details><summary>Reveal answer</summary>

Configure and verify Layer 2 and Layer 3 interfaces and explain the role of an SVI.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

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

</details>

**3. A fault occurs while working with Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing. What should you investigate first?**

<details><summary>Reveal answer</summary>

An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and ip routing. Verify hosts use the correct gateway.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Multilayer Switching / Inter-VLAN Routing**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=SVI+inter+VLAN+routing+routed+switch+ports+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 and Layer 3 Interfaces, SVIs and Inter-VLAN Routing**.

VLANs separate Layer 2 broadcast domains. Layer 3 interfaces provide the routing boundary between them.

The core idea is this: A switch virtual interface (SVI) is a logical Layer 3 interface associated with a VLAN. A multilayer switch can route between VLANs using SVIs when IP routing is enabled and the platform supports it. A physical routed port uses no switchport and behaves as a Layer 3 interface. Router-on-a-stick uses a trunk to a router with subinterfaces, each associated with a VLAN. The exam objective includes Layer 2/Layer 3 physical interfaces and SVIs, so be able to distinguish them in configuration and output.

[DEMO — show the diagram and worked example]

Let's make that practical. VLAN 10 uses 192.168.10.0/24 and VLAN 20 uses 192.168.20.0/24. The Layer 3 switch has an SVI 192.168.10.1/24 and 192.168.20.1/24. Hosts use the relevant SVI as their default gateway.

For the lab, I'll follow this exercise: Build two VLANs and two subnets in Packet Tracer. Configure SVI gateways on a multilayer switch (or use router-on-a-stick if your device model does not support Layer 3 switching). Test inter-VLAN reachability and inspect the routing table. If something fails, I'll gather evidence before making changes: An SVI can be down/down or up/down if its VLAN has no active Layer 2 member or the VLAN is absent. Check VLAN existence, active ports, trunk status, SVI state and ip routing. Verify hosts use the correct gateway.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify Layer 2 and Layer 3 interfaces and explain the role of an SVI. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 17 — EtherChannel and LACP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** EtherChannel, LACP, port-channel, Layer 2/3 bundle

## Where this fits

EtherChannel bundles multiple physical links into one logical port-channel. LACP negotiates compatible links and helps prevent accidental, inconsistent bundling.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of EtherChannel and LACP in plain language.
- Describe the core behaviour: EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex, access or trunk mode, allowed VLANs, native VLAN, and Layer 3 settings as applicable. The port-channel is the logical interface; verify it rather than checking only the member links.

## 2. Visualise it

![EtherChannel and LACP diagram](diagrams/vlan-trunk.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two switches have two physical links between them. LACP bundles them as `Port-channel 1`. Spanning Tree sees the logical bundle as one link rather than two independent paths. A flow is generally assigned to a member based on a hash, not split packet-by-packet.

## 4. Cisco CLI / useful commands

```text
show etherchannel summary
show lacp neighbor
show interfaces port-channel 1
configure terminal
interface range gigabitEthernet 1/0/1-2
channel-group 1 mode active
```
Check device/platform command syntax first.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer or supported lab switches, create a two-link LACP bundle. Verify both members are bundled and the logical port-channel is up. Change one member’s trunk allowed list in the simulator and observe how the bundle reacts.

## 6. Troubleshooting

A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect `show etherchannel summary`, confirm member states and make sure the port-channel configuration matches the physical interfaces.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A read-only Python script can compare port-channel summaries from two devices and flag member state differences. Keep the first version based on saved text output.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of EtherChannel and LACP?**

<details><summary>Reveal answer</summary>

Explain LACP and verify a Layer 2 or Layer 3 port-channel in a lab.

</details>

**2. Which commands or configuration evidence help you verify EtherChannel and LACP?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show etherchannel summary
show lacp neighbor
show interfaces port-channel 1
configure terminal
interface range gigabitEthernet 1/0/1-2
channel-group 1 mode active
```
Check device/platform command syntax first.

</details>

**3. A fault occurs while working with EtherChannel and LACP. What should you investigate first?**

<details><summary>Reveal answer</summary>

A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect show etherchannel summary, confirm member states and make sure the port-channel configuration matches the physical interfaces.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — EtherChannel**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=EtherChannel+LACP+CCNA+configuration>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **EtherChannel and LACP**.

EtherChannel bundles multiple physical links into one logical port-channel. LACP negotiates compatible links and helps prevent accidental, inconsistent bundling.

The core idea is this: EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex, access or trunk mode, allowed VLANs, native VLAN, and Layer 3 settings as applicable. The port-channel is the logical interface; verify it rather than checking only the member links.

[DEMO — show the diagram and worked example]

Let's make that practical. Two switches have two physical links between them. LACP bundles them as Port-channel 1. Spanning Tree sees the logical bundle as one link rather than two independent paths. A flow is generally assigned to a member based on a hash, not split packet-by-packet.

For the lab, I'll follow this exercise: In Packet Tracer or supported lab switches, create a two-link LACP bundle. Verify both members are bundled and the logical port-channel is up. Change one member’s trunk allowed list in the simulator and observe how the bundle reacts. If something fails, I'll gather evidence before making changes: A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect show etherchannel summary, confirm member states and make sure the port-channel configuration matches the physical interfaces.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain LACP and verify a Layer 2 or Layer 3 port-channel in a lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 18 — CDP, LLDP and Network Documentation Validation

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** CDP, LLDP, neighbours, ports, documentation

## Where this fits

Network diagrams become trustworthy when they are checked against live neighbour information. CDP and LLDP help validate directly connected devices.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of CDP, LLDP and Network Documentation Validation in plain language.
- Describe the core behaviour: CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link information. Compare the reported local port, remote device ID, remote port and platform with the network diagram. Investigate mismatches instead of automatically rewriting the diagram.

## 2. Visualise it

![CDP, LLDP and Network Documentation Validation diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Your diagram says Switch A Gi1/0/24 connects to Switch B Gi1/0/48. CDP/LLDP output reports the neighbour on Gi1/0/23 and remote port Gi1/0/47. That is a documentation discrepancy to investigate, not permission to move cables.

## 4. Cisco CLI / useful commands

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Choose an approved lab pair of switches. Capture CDP and LLDP output and record local device/port, neighbour/port, platform and management address. Compare this with a simple diagram.

## 6. Troubleshooting

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is an excellent safe Python use case: parse approved neighbour outputs into Markdown tables and compare with your inventory. Start from saved command output rather than scanning the production network.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of CDP, LLDP and Network Documentation Validation?**

<details><summary>Reveal answer</summary>

Use CDP/LLDP output to validate a directly connected link and improve a network diagram.

</details>

**2. Which commands or configuration evidence help you verify CDP, LLDP and Network Documentation Validation?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

</details>

**3. A fault occurs while working with CDP, LLDP and Network Documentation Validation. What should you investigate first?**

<details><summary>Reveal answer</summary>

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist (selected automation concepts)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CDP+LLDP+network+discovery+Cisco+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **CDP, LLDP and Network Documentation Validation**.

Network diagrams become trustworthy when they are checked against live neighbour information. CDP and LLDP help validate directly connected devices.

The core idea is this: CDP is Cisco-proprietary; LLDP is an open standard. Both advertise device identity and interface information to directly connected neighbours. They do not discover every device across a routed network; they provide adjacent-link information. Compare the reported local port, remote device ID, remote port and platform with the network diagram. Investigate mismatches instead of automatically rewriting the diagram.

[DEMO — show the diagram and worked example]

Let's make that practical. Your diagram says Switch A Gi1/0/24 connects to Switch B Gi1/0/48. CDP/LLDP output reports the neighbour on Gi1/0/23 and remote port Gi1/0/47. That is a documentation discrepancy to investigate, not permission to move cables.

For the lab, I'll follow this exercise: Choose an approved lab pair of switches. Capture CDP and LLDP output and record local device/port, neighbour/port, platform and management address. Compare this with a simple diagram. If something fails, I'll gather evidence before making changes: No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Use CDP/LLDP output to validate a directly connected link and improve a network diagram. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 19 — Spanning Tree and Rapid PVST+ Fundamentals

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** STP, root bridge, root port, designated port, rapid PVST+

## Where this fits

Redundant Layer 2 links can create loops. Spanning Tree keeps redundancy while preventing a forwarding loop.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Spanning Tree and Rapid PVST+ Fundamentals in plain language.
- Describe the core behaviour: A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root. Each segment has a designated port that forwards toward that segment; redundant paths can be placed into a non-forwarding/discarding role. Rapid PVST+ runs a spanning-tree instance per VLAN with faster convergence behaviour than classic STP. Know root bridge, root port, designated port and alternate port roles.

## 2. Visualise it

![Spanning Tree and Rapid PVST+ Fundamentals diagram](diagrams/stpfabric.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

In a triangle of three switches, STP elects one root bridge and selects the best forwarding paths. One redundant link is not used for normal data forwarding, but it remains available if the active path fails.

## 4. Cisco CLI / useful commands

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a triangle of three switches in Packet Tracer. Observe the root bridge and port roles. Change bridge priority in the lab and observe root election changes.

## 6. Troubleshooting

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can compare saved `show spanning-tree` snapshots and alert when the root bridge changes unexpectedly. No automated topology change is needed.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Spanning Tree and Rapid PVST+ Fundamentals?**

<details><summary>Reveal answer</summary>

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+.

</details>

**2. Which commands or configuration evidence help you verify Spanning Tree and Rapid PVST+ Fundamentals?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

</details>

**3. A fault occurs while working with Spanning Tree and Rapid PVST+ Fundamentals. What should you investigate first?**

<details><summary>Reveal answer</summary>

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Spanning Tree Protocol / Rapid STP**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Rapid+PVST+spanning+tree+root+bridge+ports+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Spanning Tree and Rapid PVST+ Fundamentals**.

Redundant Layer 2 links can create loops. Spanning Tree keeps redundancy while preventing a forwarding loop.

The core idea is this: A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root. Each segment has a designated port that forwards toward that segment; redundant paths can be placed into a non-forwarding/discarding role. Rapid PVST+ runs a spanning-tree instance per VLAN with faster convergence behaviour than classic STP. Know root bridge, root port, designated port and alternate port roles.

[DEMO — show the diagram and worked example]

Let's make that practical. In a triangle of three switches, STP elects one root bridge and selects the best forwarding paths. One redundant link is not used for normal data forwarding, but it remains available if the active path fails.

For the lab, I'll follow this exercise: Build a triangle of three switches in Packet Tracer. Observe the root bridge and port roles. Change bridge priority in the lab and observe root election changes. If something fails, I'll gather evidence before making changes: Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 20 — PortFast, BPDU Guard, Root Guard and Loop Guard

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** PortFast, BPDU Guard, root guard, loop guard

## Where this fits

STP protection features reduce the chance that an edge device or misbehaving link destabilises the Layer 2 topology.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of PortFast, BPDU Guard, Root Guard and Loop Guard in plain language.
- Describe the core behaviour: PortFast allows an edge port to transition quickly to forwarding; it belongs on suitable host-facing ports, not indiscriminately on switch-to-switch links. BPDU Guard protects an edge port by placing it into an error-disabled state if it….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

PortFast allows an edge port to transition quickly to forwarding; it belongs on suitable host-facing ports, not indiscriminately on switch-to-switch links. BPDU Guard protects an edge port by placing it into an error-disabled state if it receives a BPDU. Root Guard prevents a port from becoming a path to a superior root bridge. Loop Guard protects against a unidirectional failure that could otherwise cause an alternate/root port to become forwarding incorrectly. Use each feature for the failure mode it is designed to address.

## 2. Visualise it

![PortFast, BPDU Guard, Root Guard and Loop Guard diagram](diagrams/stpfabric.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A user-facing port should not become a path to a new root bridge. PortFast with BPDU Guard is commonly used on access edges. A switch uplink may need different protection, such as root guard or loop guard depending on the topology.

## 4. Cisco CLI / useful commands

```text
show spanning-tree interface gigabitEthernet 1/0/10 detail
show errdisable recovery
show logging
configure terminal
interface gigabitEthernet 1/0/10
spanning-tree portfast
spanning-tree bpduguard enable
```
Use only on an appropriate lab edge port.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator, configure PortFast and BPDU Guard on a host-facing port. Attach a switch to that port and observe the protective response. Restore the lab and explain why the action occurred.

## 6. Troubleshooting

BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python log parser can identify STP/BPDU Guard messages from saved syslog output and group events by device and interface.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of PortFast, BPDU Guard, Root Guard and Loop Guard?**

<details><summary>Reveal answer</summary>

Choose the correct STP protection feature for an edge port, root-inconsistent risk or unidirectional link failure.

</details>

**2. Which commands or configuration evidence help you verify PortFast, BPDU Guard, Root Guard and Loop Guard?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show spanning-tree interface gigabitEthernet 1/0/10 detail
show errdisable recovery
show logging
configure terminal
interface gigabitEthernet 1/0/10
spanning-tree portfast
spanning-tree bpduguard enable
```
Use only on an appropriate lab edge port.

</details>

**3. A fault occurs while working with PortFast, BPDU Guard, Root Guard and Loop Guard. What should you investigate first?**

<details><summary>Reveal answer</summary>

BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — BPDU Guard / Root Guard / Loop Guard**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+STP+PortFast+BPDU+guard+root+guard+loop+guard>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **PortFast, BPDU Guard, Root Guard and Loop Guard**.

STP protection features reduce the chance that an edge device or misbehaving link destabilises the Layer 2 topology.

The core idea is this: PortFast allows an edge port to transition quickly to forwarding; it belongs on suitable host-facing ports, not indiscriminately on switch-to-switch links. BPDU Guard protects an edge port by placing it into an error-disabled state if it receives a BPDU. Root Guard prevents a port from becoming a path to a superior root bridge. Loop Guard protects against a unidirectional failure that could otherwise cause an alternate/root port to become forwarding incorrectly. Use each feature for the failure mode it is designed to address.

[DEMO — show the diagram and worked example]

Let's make that practical. A user-facing port should not become a path to a new root bridge. PortFast with BPDU Guard is commonly used on access edges. A switch uplink may need different protection, such as root guard or loop guard depending on the topology.

For the lab, I'll follow this exercise: In a simulator, configure PortFast and BPDU Guard on a host-facing port. Attach a switch to that port and observe the protective response. Restore the lab and explain why the action occurred. If something fails, I'll gather evidence before making changes: BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Choose the correct STP protection feature for an edge port, root-inconsistent risk or unidirectional link failure. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 21 — Layer 2 and Layer 3 Troubleshooting Workflow

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** show commands, show logs, ping, extended ping, traceroute, capture

## Where this fits

This lesson turns isolated commands into a repeatable fault-isolation method. Start with scope, gather evidence, form a hypothesis and verify it.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 and Layer 3 Troubleshooting Workflow in plain language.
- Describe the core behaviour: Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table and logs. Use ping to test reachability, traceroute to see the path and packet captures to inspect protocol exchanges. Extended ping can vary source interface/address and packet size. A failed ping does not always prove a path is broken; ICMP may be filtered.

## 2. Visualise it

![Layer 2 and Layer 3 Troubleshooting Workflow diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A user in VLAN 10 cannot reach a server, but users in VLAN 20 can. Compare the affected port’s VLAN, trunk allowed list, SVI state, ACLs and route path. Scope helps focus the investigation.

## 4. Cisco CLI / useful commands

```text
show interfaces status
show interfaces counters errors
show vlan brief
show interfaces trunk
show mac address-table dynamic
show ip arp
show ip route
show logging
ping <destination>
traceroute <destination>
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a Packet Tracer topology and deliberately introduce one fault at a time: wrong access VLAN, shutdown interface, missing trunk VLAN or wrong gateway. Record symptom, evidence, hypothesis, fix and verification.

## 6. Troubleshooting

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can turn saved show outputs into an incident summary with interface errors, VLANs, neighbours and routes. Keep the exercise offline and read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 and Layer 3 Troubleshooting Workflow?**

<details><summary>Reveal answer</summary>

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 and Layer 3 Troubleshooting Workflow?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces status
show interfaces counters errors
show vlan brief
show interfaces trunk
show mac address-table dynamic
show ip arp
show ip route
show logging
ping <destination>
traceroute <destination>
```

</details>

**3. A fault occurs while working with Layer 2 and Layer 3 Troubleshooting Workflow. What should you investigate first?**

<details><summary>Reveal answer</summary>

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Network Troubleshooting / Mega Lab**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+network+troubleshooting+show+ping+traceroute+Wireshark>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 and Layer 3 Troubleshooting Workflow**.

This lesson turns isolated commands into a repeatable fault-isolation method. Start with scope, gather evidence, form a hypothesis and verify it.

The core idea is this: Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table and logs. Use ping to test reachability, traceroute to see the path and packet captures to inspect protocol exchanges. Extended ping can vary source interface/address and packet size. A failed ping does not always prove a path is broken; ICMP may be filtered.

[DEMO — show the diagram and worked example]

Let's make that practical. A user in VLAN 10 cannot reach a server, but users in VLAN 20 can. Compare the affected port’s VLAN, trunk allowed list, SVI state, ACLs and route path. Scope helps focus the investigation.

For the lab, I'll follow this exercise: Use a Packet Tracer topology and deliberately introduce one fault at a time: wrong access VLAN, shutdown interface, missing trunk VLAN or wrong gateway. Record symptom, evidence, hypothesis, fix and verification. If something fails, I'll gather evidence before making changes: Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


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

![Routing Tables, Longest Prefix Match and Route Selection diagram](diagrams/routing.svg)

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



---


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

![IPv4 and IPv6 Static Routing diagram](diagrams/routing.svg)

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



---


# Lesson 24 — OSPFv2: Single-Area Routing for IPv4

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** OSPFv2, area 0, router ID, neighbours, DR/BDR

## Where this fits

OSPF dynamically advertises routes and builds a topology database. For the CCNA, concentrate on single-area operation and neighbour formation.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of OSPFv2: Single-Area Routing for IPv4 in plain language.
- Describe the core behaviour: OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the OSPF router. Single-area CCNA labs commonly use area 0. On broadcast segments, OSPF elects a Designated Router and Backup Designated Router to reduce adjacency overhead. Point-to-point links do not use DR/BDR election. Neighbour formation depends on compatible area, timers, network type, authentication settings (where used), subnet and other parameters.

## 2. Visualise it

![OSPFv2: Single-Area Routing for IPv4 diagram](diagrams/ospf-neighbor.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two routers connected on a point-to-point link can become neighbours in area 0. On a shared Ethernet segment with multiple routers, DR/BDR election applies.

## 4. Cisco CLI / useful commands

```text
router ospf 1
router-id 1.1.1.1
network 10.0.12.0 0.0.0.3 area 0
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a three-router single-area topology. Configure router IDs and OSPF networks. Verify neighbours, learned routes and reachability. Compare point-to-point and broadcast network behaviour.

## 6. Troubleshooting

No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can parse `show ip ospf neighbor` text or a prepared JSON snapshot and flag missing expected neighbours. Do not automate protocol changes.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of OSPFv2: Single-Area Routing for IPv4?**

<details><summary>Reveal answer</summary>

Configure single-area OSPFv2 and troubleshoot neighbour adjacency, router ID, point-to-point and DR/BDR behaviour.

</details>

**2. Which commands or configuration evidence help you verify OSPFv2: Single-Area Routing for IPv4?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
router ospf 1
router-id 1.1.1.1
network 10.0.12.0 0.0.0.3 area 0
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
```

</details>

**3. A fault occurs while working with OSPFv2: Single-Area Routing for IPv4. What should you investigate first?**

<details><summary>Reveal answer</summary>

No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — OSPF (Parts 1–3)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=OSPF+single+area+OSPFv2+neighbors+DR+BDR+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **OSPFv2: Single-Area Routing for IPv4**.

OSPF dynamically advertises routes and builds a topology database. For the CCNA, concentrate on single-area operation and neighbour formation.

The core idea is this: OSPF is a link-state routing protocol. Routers exchange Hello packets, form neighbour relationships when required parameters match, exchange link-state information and run SPF to calculate best paths. A router ID uniquely identifies the OSPF router. Single-area CCNA labs commonly use area 0. On broadcast segments, OSPF elects a Designated Router and Backup Designated Router to reduce adjacency overhead. Point-to-point links do not use DR/BDR election. Neighbour formation depends on compatible area, timers, network type, authentication settings (where used), subnet and other parameters.

[DEMO — show the diagram and worked example]

Let's make that practical. Two routers connected on a point-to-point link can become neighbours in area 0. On a shared Ethernet segment with multiple routers, DR/BDR election applies.

For the lab, I'll follow this exercise: Build a three-router single-area topology. Configure router IDs and OSPF networks. Verify neighbours, learned routes and reachability. Compare point-to-point and broadcast network behaviour. If something fails, I'll gather evidence before making changes: No neighbour: verify interface up, matching subnet, area, timers, network type and unique router IDs. Stuck in a state: inspect adjacency requirements and logs before changing multiple settings. Missing route: check that the prefix is advertised and the receiving router installs it.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure single-area OSPFv2 and troubleshoot neighbour adjacency, router ID, point-to-point and DR/BDR behaviour. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 25 — OSPFv3: Single-Area Routing for IPv6

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** OSPFv3, IPv6, neighbours, link-local next-hop

## Where this fits

OSPFv3 brings OSPF routing to IPv6. The neighbour and topology ideas are familiar, but interface activation and address-family details differ from OSPFv2.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of OSPFv3: Single-Area Routing for IPv6 in plain language.
- Describe the core behaviour: OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in dotted-decimal form, even though the routed prefixes are IPv6. For the v2.0 objective, understand single-area OSPFv3, neighbour adjacency and how to verify learned IPv6 routes.

## 2. Visualise it

![OSPFv3: Single-Area Routing for IPv6 diagram](diagrams/ospf-neighbor.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Two routers share an IPv6 `/64` transit link. Each has a unique OSPF router ID and participates in area 0. After adjacency forms, each learns the other router’s IPv6 LAN prefix.

## 4. Cisco CLI / useful commands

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

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a supported simulator or lab image, configure two routers with IPv6 LAN and transit prefixes. Enable OSPFv3 in one area, verify neighbours and confirm the remote LAN route appears.

## 6. Troubleshooting

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python `ipaddress` can validate the IPv6 prefixes you intend to advertise and ensure they do not overlap unexpectedly.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of OSPFv3: Single-Area Routing for IPv6?**

<details><summary>Reveal answer</summary>

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning.

</details>

**2. Which commands or configuration evidence help you verify OSPFv3: Single-Area Routing for IPv6?**

<details><summary>Reveal answer</summary>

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

</details>

**3. A fault occurs while working with OSPFv3: Single-Area Routing for IPv6. What should you investigate first?**

<details><summary>Reveal answer</summary>

Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — OSPFv3 IPv6 CCNA**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=OSPFv3+IPv6+single+area+Cisco+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **OSPFv3: Single-Area Routing for IPv6**.

OSPFv3 brings OSPF routing to IPv6. The neighbour and topology ideas are familiar, but interface activation and address-family details differ from OSPFv2.

The core idea is this: OSPFv3 advertises IPv6 reachability and forms neighbours using link-local communication. Interfaces must have IPv6 enabled and OSPFv3 activated in the appropriate address family/process. A router ID is still a 32-bit value displayed in dotted-decimal form, even though the routed prefixes are IPv6. For the v2.0 objective, understand single-area OSPFv3, neighbour adjacency and how to verify learned IPv6 routes.

[DEMO — show the diagram and worked example]

Let's make that practical. Two routers share an IPv6 /64 transit link. Each has a unique OSPF router ID and participates in area 0. After adjacency forms, each learns the other router’s IPv6 LAN prefix.

For the lab, I'll follow this exercise: In a supported simulator or lab image, configure two routers with IPv6 LAN and transit prefixes. Enable OSPFv3 in one area, verify neighbours and confirm the remote LAN route appears. If something fails, I'll gather evidence before making changes: Check IPv6 interface state, link-local neighbour reachability, OSPFv3 process/area assignment, router IDs and network type. Confirm IPv6 unicast routing is enabled where required.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 26 — First-Hop Redundancy: HSRP and VRRP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** IP Routing  
> **Exam domain:** IP Routing  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** FHRP, HSRP, VRRP, virtual IP, active/standby

## Where this fits

A default gateway can become a single point of failure. First-hop redundancy protocols provide a virtual gateway shared by multiple routers.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of First-Hop Redundancy: HSRP and VRRP in plain language.
- Describe the core behaviour: HSRP is Cisco-developed; VRRP is an open standard. Multiple Layer 3 devices participate in a group and present a virtual IP address to hosts. One device forwards as the active/master router while another is ready to take over. Hosts….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

HSRP is Cisco-developed; VRRP is an open standard. Multiple Layer 3 devices participate in a group and present a virtual IP address to hosts. One device forwards as the active/master router while another is ready to take over. Hosts continue using the virtual gateway rather than changing their configured gateway when a failover occurs. The v2.0 objective asks you to interpret operational status, so recognise roles, group and virtual IP from output.

## 2. Visualise it

![First-Hop Redundancy: HSRP and VRRP diagram](diagrams/routing.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Hosts in VLAN 10 use `192.168.10.1` as their gateway. Two routers have physical addresses `.2` and `.3` and share the virtual gateway `.1`. If the active device fails, the standby can take over.

## 4. Cisco CLI / useful commands

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use Packet Tracer or a lab image that supports HSRP. Configure a simple group between two routers, verify active/standby status and simulate a controlled failure in the lab.

## 6. Troubleshooting

If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can compare FHRP snapshots against expected active/standby roles and report an unexpected role change.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of First-Hop Redundancy: HSRP and VRRP?**

<details><summary>Reveal answer</summary>

Interpret HSRP and VRRP status and explain how a virtual default gateway improves resilience.

</details>

**2. Which commands or configuration evidence help you verify First-Hop Redundancy: HSRP and VRRP?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

</details>

**3. A fault occurs while working with First-Hop Redundancy: HSRP and VRRP. What should you investigate first?**

<details><summary>Reveal answer</summary>

If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — First Hop Redundancy Protocols**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=HSRP+VRRP+first+hop+redundancy+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **First-Hop Redundancy: HSRP and VRRP**.

A default gateway can become a single point of failure. First-hop redundancy protocols provide a virtual gateway shared by multiple routers.

The core idea is this: HSRP is Cisco-developed; VRRP is an open standard. Multiple Layer 3 devices participate in a group and present a virtual IP address to hosts. One device forwards as the active/master router while another is ready to take over. Hosts continue using the virtual gateway rather than changing their configured gateway when a failover occurs. The v2.0 objective asks you to interpret operational status, so recognise roles, group and virtual IP from output.

[DEMO — show the diagram and worked example]

Let's make that practical. Hosts in VLAN 10 use 192.168.10.1 as their gateway. Two routers have physical addresses .2 and .3 and share the virtual gateway .1. If the active device fails, the standby can take over.

For the lab, I'll follow this exercise: Use Packet Tracer or a lab image that supports HSRP. Configure a simple group between two routers, verify active/standby status and simulate a controlled failure in the lab. If something fails, I'll gather evidence before making changes: If hosts lose gateway access, check group state, virtual IP, interface tracking, priorities, preemption and Layer 2 reachability. Do not confuse physical interface IPs with the virtual gateway address.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Interpret HSRP and VRRP status and explain how a virtual default gateway improves resilience. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 27 — Local Accounts, SSH and AAA with RADIUS/TACACS+

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** local username, SSH, AAA, RADIUS, TACACS+

## Where this fits

Management access must be authenticated and auditable. Learn local authentication first, then understand how a device uses a central AAA server.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Local Accounts, SSH and AAA with RADIUS/TACACS+ in plain language.
- Describe the core behaviour: Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for authentication (who are you?), authorisation (what may you do?) and accounting (what did you do?). RADIUS and TACACS+ centralise these functions. TACACS+ separates AAA components and commonly uses TCP 49; RADIUS commonly uses UDP 1812 for authentication and UDP 1813 for accounting. Understand the roles and typical use cases, not only port numbers.

## 2. Visualise it

![Local Accounts, SSH and AAA with RADIUS/TACACS+ diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A switch uses a local admin account as a fallback while authenticating normal administrators against a central TACACS+ or RADIUS service. If the server is unavailable, fallback behaviour must be considered in the design.

## 4. Cisco CLI / useful commands

```text
username netadmin secret <lab-secret>
ip domain-name lab.local
crypto key generate rsa modulus 2048
line vty 0 4
login local
transport input ssh
show ip ssh
show aaa servers
```
Use lab credentials only; never put real passwords in notes.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer, configure a local username and SSH on a lab device. Verify that SSH works and Telnet is not enabled on the VTY lines. Then describe what would change if a central AAA server were introduced.

## 6. Troubleshooting

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python audit script can inspect saved `show running-config` output for insecure VTY transport or missing local account patterns. Avoid extracting or storing secret values.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Local Accounts, SSH and AAA with RADIUS/TACACS+?**

<details><summary>Reveal answer</summary>

Configure local management access using SSH and explain authentication, authorisation and accounting with RADIUS/TACACS+.

</details>

**2. Which commands or configuration evidence help you verify Local Accounts, SSH and AAA with RADIUS/TACACS+?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
username netadmin secret <lab-secret>
ip domain-name lab.local
crypto key generate rsa modulus 2048
line vty 0 4
login local
transport input ssh
show ip ssh
show aaa servers
```
Use lab credentials only; never put real passwords in notes.

</details>

**3. A fault occurs while working with Local Accounts, SSH and AAA with RADIUS/TACACS+. What should you investigate first?**

<details><summary>Reveal answer</summary>

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Device Security / AAA supplemental**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+AAA+RADIUS+TACACS+SSH+device+management>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Local Accounts, SSH and AAA with RADIUS/TACACS+**.

Management access must be authenticated and auditable. Learn local authentication first, then understand how a device uses a central AAA server.

The core idea is this: Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for authentication (who are you?), authorisation (what may you do?) and accounting (what did you do?). RADIUS and TACACS+ centralise these functions. TACACS+ separates AAA components and commonly uses TCP 49; RADIUS commonly uses UDP 1812 for authentication and UDP 1813 for accounting. Understand the roles and typical use cases, not only port numbers.

[DEMO — show the diagram and worked example]

Let's make that practical. A switch uses a local admin account as a fallback while authenticating normal administrators against a central TACACS+ or RADIUS service. If the server is unavailable, fallback behaviour must be considered in the design.

For the lab, I'll follow this exercise: In Packet Tracer, configure a local username and SSH on a lab device. Verify that SSH works and Telnet is not enabled on the VTY lines. Then describe what would change if a central AAA server were introduced. If something fails, I'll gather evidence before making changes: SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure local management access using SSH and explain authentication, authorisation and accounting with RADIUS/TACACS+. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 28 — Secure Configuration and Software File Transfer: SFTP/SCP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** SFTP, SCP, secure backup, IOS files, configuration files

## Where this fits

Configuration and software files must be moved securely. Understand the distinction between secure transfer and legacy unencrypted file transfer.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Secure Configuration and Software File Transfer: SFTP/SCP in plain language.
- Describe the core behaviour: SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability, credentials, server permissions and enough storage. Always identify the correct device file system and confirm available space before copying. A configuration backup is sensitive because it may contain usernames, hashes, addressing and topology details.

## 2. Visualise it

![Secure Configuration and Software File Transfer: SFTP/SCP diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

An administrator copies a startup configuration from a lab switch to a controlled backup server using SCP. The backup location uses restricted permissions and is not committed to a public code repository.

## 4. Cisco CLI / useful commands

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a lab, inspect available file systems and create a backup to a local controlled server or simulator-supported location. Verify the transferred file exists and that secrets are protected.

## 6. Troubleshooting

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can checksum local backup files (`hashlib`) and compare versions. Do not upload workplace configs to a personal service or GitHub.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Secure Configuration and Software File Transfer: SFTP/SCP?**

<details><summary>Reveal answer</summary>

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy.

</details>

**2. Which commands or configuration evidence help you verify Secure Configuration and Software File Transfer: SFTP/SCP?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

</details>

**3. A fault occurs while working with Secure Configuration and Software File Transfer: SFTP/SCP. What should you investigate first?**

<details><summary>Reveal answer</summary>

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist (file/config automation concepts)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+SCP+SFTP+configuration+backup+network+devices>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Secure Configuration and Software File Transfer: SFTP/SCP**.

Configuration and software files must be moved securely. Understand the distinction between secure transfer and legacy unencrypted file transfer.

The core idea is this: SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability, credentials, server permissions and enough storage. Always identify the correct device file system and confirm available space before copying. A configuration backup is sensitive because it may contain usernames, hashes, addressing and topology details.

[DEMO — show the diagram and worked example]

Let's make that practical. An administrator copies a startup configuration from a lab switch to a controlled backup server using SCP. The backup location uses restricted permissions and is not committed to a public code repository.

For the lab, I'll follow this exercise: In a lab, inspect available file systems and create a backup to a local controlled server or simulator-supported location. Verify the transferred file exists and that secrets are protected. If something fails, I'll gather evidence before making changes: Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 29 — NAT and PAT on IOS XE

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** NAT, PAT, inside/outside, static, pool, overload

## Where this fits

NAT translates IP addressing between network realms. PAT allows many internal hosts to share an outside address by tracking transport ports.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of NAT and PAT on IOS XE in plain language.
- Describe the core behaviour: NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic from a pool or overload/PAT. NAT is not a security policy by itself: a firewall or ACL is still needed to control allowed traffic. Verify translations and statistics rather than assuming a configured rule works.

## 2. Visualise it

![NAT and PAT on IOS XE diagram](diagrams/nat.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

Inside host `10.10.10.20` connects to an internet service. The router translates its private source to an outside public address and records the transport mapping. Another host can share that public address through a different source port.

## 4. Cisco CLI / useful commands

```text
show ip nat translations
show ip nat statistics
show running-config | include ip nat
```
Example PAT pattern (lab only):
```text
access-list 1 permit 10.10.10.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a two-interface router lab with one inside private subnet and one outside test network. Configure PAT and test a connection from a client to a simulated remote host. Inspect translations.

## 6. Troubleshooting

No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can parse saved NAT translation output and summarise inside-local/inside-global mappings. Keep this read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of NAT and PAT on IOS XE?**

<details><summary>Reveal answer</summary>

Configure and verify NAT/PAT on an IOS XE lab router and explain why PAT uses transport ports.

</details>

**2. Which commands or configuration evidence help you verify NAT and PAT on IOS XE?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip nat translations
show ip nat statistics
show running-config | include ip nat
```
Example PAT pattern (lab only):
```text
access-list 1 permit 10.10.10.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
```

</details>

**3. A fault occurs while working with NAT and PAT on IOS XE. What should you investigate first?**

<details><summary>Reveal answer</summary>

No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — NAT**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+NAT+PAT+configuration+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **NAT and PAT on IOS XE**.

NAT translates IP addressing between network realms. PAT allows many internal hosts to share an outside address by tracking transport ports.

The core idea is this: NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic from a pool or overload/PAT. NAT is not a security policy by itself: a firewall or ACL is still needed to control allowed traffic. Verify translations and statistics rather than assuming a configured rule works.

[DEMO — show the diagram and worked example]

Let's make that practical. Inside host 10.10.10.20 connects to an internet service. The router translates its private source to an outside public address and records the transport mapping. Another host can share that public address through a different source port.

For the lab, I'll follow this exercise: Build a two-interface router lab with one inside private subnet and one outside test network. Configure PAT and test a connection from a client to a simulated remote host. Inspect translations. If something fails, I'll gather evidence before making changes: No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and verify NAT/PAT on an IOS XE lab router and explain why PAT uses transport ports. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 30 — DNS Records and Name-Resolution Troubleshooting

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** A, AAAA, CNAME, MX, NS, PTR, DNS diagnosis

## Where this fits

DNS lets people and applications use names instead of remembering IP addresses. Different record types answer different questions.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of DNS Records and Name-Resolution Troubleshooting in plain language.
- Describe the core behaviour: An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from an address to a name. Diagnose by asking which lookup the application needs and what response is returned. DNS failures can be caused by wrong records, stale cache, unreachable resolver, delegation problems or client configuration.

## 2. Visualise it

![DNS Records and Name-Resolution Troubleshooting diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A website loads by IPv4 address but not by hostname. Test the A/AAAA lookups and the client’s configured resolver. If the record is absent or points to an old address, fix the DNS data through the responsible administrator.

## 4. Cisco CLI / useful commands

Windows
```powershell
nslookup example.com
nslookup -type=AAAA example.com
nslookup -type=MX example.com
```
Linux/macOS
```bash
dig A example.com
dig AAAA example.com
dig MX example.com
dig -x 192.0.2.10
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a public documentation domain or a local test zone. Query A, AAAA, MX and NS records. Explain which system consumes each answer. Compare a working and deliberately incorrect local lab record.

## 6. Troubleshooting

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can call `socket.getaddrinfo()` to test name resolution and display the returned IPv4/IPv6 addresses. Keep testing to ordinary public names or a local lab.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of DNS Records and Name-Resolution Troubleshooting?**

<details><summary>Reveal answer</summary>

Identify A, AAAA, CNAME, MX, NS and PTR records and diagnose common DNS resolution failures.

</details>

**2. Which commands or configuration evidence help you verify DNS Records and Name-Resolution Troubleshooting?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Windows
```powershell
nslookup example.com
nslookup -type=AAAA example.com
nslookup -type=MX example.com
```
Linux/macOS
```bash
dig A example.com
dig AAAA example.com
dig MX example.com
dig -x 192.0.2.10
```

</details>

**3. A fault occurs while working with DNS Records and Name-Resolution Troubleshooting. What should you investigate first?**

<details><summary>Reveal answer</summary>

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — DNS / Network Services CCNA**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=DNS+record+types+A+AAAA+CNAME+MX+NS+PTR+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **DNS Records and Name-Resolution Troubleshooting**.

DNS lets people and applications use names instead of remembering IP addresses. Different record types answer different questions.

The core idea is this: An A record maps a name to an IPv4 address. AAAA maps a name to IPv6. CNAME aliases one name to another canonical name. MX identifies mail exchangers for a domain. NS identifies authoritative name servers. PTR supports reverse lookup from an address to a name. Diagnose by asking which lookup the application needs and what response is returned. DNS failures can be caused by wrong records, stale cache, unreachable resolver, delegation problems or client configuration.

[DEMO — show the diagram and worked example]

Let's make that practical. A website loads by IPv4 address but not by hostname. Test the A/AAAA lookups and the client’s configured resolver. If the record is absent or points to an old address, fix the DNS data through the responsible administrator.

For the lab, I'll follow this exercise: Use a public documentation domain or a local test zone. Query A, AAAA, MX and NS records. Explain which system consumes each answer. Compare a working and deliberately incorrect local lab record. If something fails, I'll gather evidence before making changes: If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Identify A, AAAA, CNAME, MX, NS and PTR records and diagnose common DNS resolution failures. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 31 — IPv4 ACLs: Standard, Extended, Numbered and Named

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** ACL, standard, extended, numbered, named, wildcard mask

## Where this fits

An access control list matches traffic and applies permit or deny actions. The order and placement matter.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv4 ACLs: Standard, Extended, Numbered and Named in plain language.
- Describe the core behaviour: ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and destination addresses, protocol and port numbers. ACLs may be numbered or named. Wildcard masks identify which address bits must match; they are not the same as subnet masks. Place an ACL where it filters the intended traffic without blocking unrelated flows.

## 2. Visualise it

![IPv4 ACLs: Standard, Extended, Numbered and Named diagram](diagrams/acl-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A named extended ACL can permit HTTPS from one user subnet to a server subnet, then deny other traffic to that server while allowing unrelated network traffic. Order the specific permit before broader deny statements.

## 4. Cisco CLI / useful commands

```text
show access-lists
show ip interface
show running-config | section access-list
configure terminal
ip access-list extended WEB-FILTER
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443
 deny ip any host 192.168.20.10
 permit ip any any
```
Lab example only; adapt policy deliberately.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer, create two LANs and a server. Configure an extended ACL to allow one specific application and block another. Verify permitted and denied flows and inspect ACL hit counts.

## 6. Troubleshooting

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (`in`/`out`). An ACL can be correct but applied in the wrong place or direction.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can generate ACL documentation from a structured policy file, but the first exercise is to read and explain a manually written ACL. Never push generated ACLs to production without human review.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv4 ACLs: Standard, Extended, Numbered and Named?**

<details><summary>Reveal answer</summary>

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny.

</details>

**2. Which commands or configuration evidence help you verify IPv4 ACLs: Standard, Extended, Numbered and Named?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show access-lists
show ip interface
show running-config | section access-list
configure terminal
ip access-list extended WEB-FILTER
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443
 deny ip any host 192.168.20.10
 permit ip any any
```
Lab example only; adapt policy deliberately.

</details>

**3. A fault occurs while working with IPv4 ACLs: Standard, Extended, Numbered and Named. What should you investigate first?**

<details><summary>Reveal answer</summary>

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (in/out). An ACL can be correct but applied in the wrong place or direction.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Access Control Lists**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+standard+extended+ACL+numbered+named+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv4 ACLs: Standard, Extended, Numbered and Named**.

An access control list matches traffic and applies permit or deny actions. The order and placement matter.

The core idea is this: ACL entries are processed top-to-bottom; the first matching entry decides the action. An implicit deny exists at the end if no entry matches. Standard IPv4 ACLs primarily match source IPv4 addresses. Extended ACLs can match source and destination addresses, protocol and port numbers. ACLs may be numbered or named. Wildcard masks identify which address bits must match; they are not the same as subnet masks. Place an ACL where it filters the intended traffic without blocking unrelated flows.

[DEMO — show the diagram and worked example]

Let's make that practical. A named extended ACL can permit HTTPS from one user subnet to a server subnet, then deny other traffic to that server while allowing unrelated network traffic. Order the specific permit before broader deny statements.

For the lab, I'll follow this exercise: In Packet Tracer, create two LANs and a server. Configure an extended ACL to allow one specific application and block another. Verify permitted and denied flows and inspect ACL hit counts. If something fails, I'll gather evidence before making changes: Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (in/out). An ACL can be correct but applied in the wrong place or direction.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 32 — Layer 2 Security I: Port Security and DHCP Snooping

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** port security, sticky MAC, DHCP snooping, trusted ports

## Where this fits

Layer 2 security features protect access ports and DHCP services against common local-network abuse and misconfiguration.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 Security I: Port Security and DHCP Snooping in plain language.
- Describe the core behaviour: Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP messages on untrusted ports and builds a binding table; trusted uplinks are treated differently from untrusted edge ports. A wrong trust boundary can block valid DHCP or allow rogue server responses. These controls require accurate topology knowledge.

## 2. Visualise it

![Layer 2 Security I: Port Security and DHCP Snooping diagram](diagrams/acl-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A rogue DHCP server connected to an edge port should not be allowed to send Offer/Acknowledge messages to clients. DHCP snooping marks user-facing ports untrusted and only authorised paths trusted.

## 4. Cisco CLI / useful commands

```text
show port-security
show port-security interface gigabitEthernet 1/0/10
show ip dhcp snooping
show ip dhcp snooping binding
show logging
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a lab with one client, one legitimate DHCP server and a simulated rogue server. Configure DHCP snooping and inspect the binding table. Separately configure a port-security MAC limit on one lab edge port.

## 6. Troubleshooting

A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can inspect saved port-security and DHCP-snooping outputs to produce a compliance report for a lab switch.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 Security I: Port Security and DHCP Snooping?**

<details><summary>Reveal answer</summary>

Explain and verify port security and DHCP snooping in an isolated lab.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 Security I: Port Security and DHCP Snooping?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show port-security
show port-security interface gigabitEthernet 1/0/10
show ip dhcp snooping
show ip dhcp snooping binding
show logging
```

</details>

**3. A fault occurs while working with Layer 2 Security I: Port Security and DHCP Snooping. What should you investigate first?**

<details><summary>Reveal answer</summary>

A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Port Security / DHCP Snooping**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+port+security+DHCP+snooping+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 Security I: Port Security and DHCP Snooping**.

Layer 2 security features protect access ports and DHCP services against common local-network abuse and misconfiguration.

The core idea is this: Port security limits which source MAC addresses may use a switchport. It can use static MAC addresses or sticky learning and has violation actions such as protect, restrict or shutdown (platform dependent). DHCP snooping filters DHCP messages on untrusted ports and builds a binding table; trusted uplinks are treated differently from untrusted edge ports. A wrong trust boundary can block valid DHCP or allow rogue server responses. These controls require accurate topology knowledge.

[DEMO — show the diagram and worked example]

Let's make that practical. A rogue DHCP server connected to an edge port should not be allowed to send Offer/Acknowledge messages to clients. DHCP snooping marks user-facing ports untrusted and only authorised paths trusted.

For the lab, I'll follow this exercise: Use a lab with one client, one legitimate DHCP server and a simulated rogue server. Configure DHCP snooping and inspect the binding table. Separately configure a port-security MAC limit on one lab edge port. If something fails, I'll gather evidence before making changes: A client cannot obtain a lease after snooping is enabled: verify the trusted server/uplink path, VLAN scope and snooping configuration. A port is secure-shutdown: identify the violation and offending MAC before recovery.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain and verify port security and DHCP snooping in an isolated lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 33 — Layer 2 Security II: DAI, Storm Control and RA Guard

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** Dynamic ARP Inspection, storm control, RA Guard

## Where this fits

These controls reduce risks from forged ARP information, excessive Layer 2 traffic and unauthorised IPv6 Router Advertisements.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 Security II: DAI, Storm Control and RA Guard in plain language.
- Describe the core behaviour: Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router Advertisement messages on ports where routers should not be present. Each feature depends on correct topology and trust classification. DAI often requires DHCP snooping bindings for dynamic hosts, so sequencing and exceptions matter.

## 2. Visualise it

![Layer 2 Security II: DAI, Storm Control and RA Guard diagram](diagrams/acl-flow.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A user-facing port should not advertise itself as an IPv6 router. RA Guard can block rogue Router Advertisements on that edge. DAI can reject an ARP packet whose IP-to-MAC claim does not match trusted bindings.

## 4. Cisco CLI / useful commands

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator or supported lab, draw the trust boundaries first. Configure DHCP snooping and DAI on a small VLAN, then inspect status and logs. Treat RA Guard and storm control as feature-recognition and verification exercises if the simulator does not support them.

## 6. Troubleshooting

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can group security-related syslog events by feature/interface using a prepared log file.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 Security II: DAI, Storm Control and RA Guard?**

<details><summary>Reveal answer</summary>

Explain what DAI, storm control and RA Guard protect, and diagnose their common misconfiguration symptoms.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 Security II: DAI, Storm Control and RA Guard?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

</details>

**3. A fault occurs while working with Layer 2 Security II: DAI, Storm Control and RA Guard. What should you investigate first?**

<details><summary>Reveal answer</summary>

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — DAI, Storm Control and RA Guard topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Dynamic+ARP+Inspection+storm+control+RA+Guard+Cisco>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 Security II: DAI, Storm Control and RA Guard**.

These controls reduce risks from forged ARP information, excessive Layer 2 traffic and unauthorised IPv6 Router Advertisements.

The core idea is this: Dynamic ARP Inspection (DAI) validates ARP packets using DHCP snooping bindings or configured ARP ACLs. Storm control limits broadcast, multicast or unicast traffic when a configured threshold is exceeded. RA Guard filters IPv6 Router Advertisement messages on ports where routers should not be present. Each feature depends on correct topology and trust classification. DAI often requires DHCP snooping bindings for dynamic hosts, so sequencing and exceptions matter.

[DEMO — show the diagram and worked example]

Let's make that practical. A user-facing port should not advertise itself as an IPv6 router. RA Guard can block rogue Router Advertisements on that edge. DAI can reject an ARP packet whose IP-to-MAC claim does not match trusted bindings.

For the lab, I'll follow this exercise: In a simulator or supported lab, draw the trust boundaries first. Configure DHCP snooping and DAI on a small VLAN, then inspect status and logs. Treat RA Guard and storm control as feature-recognition and verification exercises if the simulator does not support them. If something fails, I'll gather evidence before making changes: DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain what DAI, storm control and RA Guard protect, and diagnose their common misconfiguration symptoms. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 34 — IPsec VPNs: Remote Access and Site-to-Site

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** IPsec, remote access, site-to-site, tunnel/transport

## Where this fits

IPsec protects IP communication across untrusted networks. Understand the use cases and the difference between tunnel and transport modes.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPsec VPNs: Remote Access and Site-to-Site in plain language.
- Describe the core behaviour: A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay protection. Tunnel mode encapsulates an entire original IP packet inside a new IP packet; transport mode protects the payload while retaining the original IP header. Real deployments combine IKE negotiation, cryptographic policy, keys/certificates and routing. The v2.0 objective asks you to describe protocols and transport modes, not build a full enterprise VPN from scratch.

## 2. Visualise it

![IPsec VPNs: Remote Access and Site-to-Site diagram](diagrams/routing.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A branch router establishes an IPsec tunnel to headquarters so traffic between two private subnets is protected over an untrusted WAN. A remote user may instead connect through a remote-access VPN client.

## 4. Cisco CLI / useful commands

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Draw a site-to-site VPN and a remote-access VPN. Label the endpoints, protected traffic and whether the original packet is encapsulated. If a simulator supports IPsec, follow its guided lab with test networks only.

## 6. Troubleshooting

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can summarise saved VPN status output for a lab report. Do not store keys, PSKs or certificates in source control.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPsec VPNs: Remote Access and Site-to-Site?**

<details><summary>Reveal answer</summary>

Compare remote-access and site-to-site VPNs and explain IPsec tunnel versus transport mode.

</details>

**2. Which commands or configuration evidence help you verify IPsec VPNs: Remote Access and Site-to-Site?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

</details>

**3. A fault occurs while working with IPsec VPNs: Remote Access and Site-to-Site. What should you investigate first?**

<details><summary>Reveal answer</summary>

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — IPsec VPN fundamentals topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=IPsec+VPN+remote+access+site+to+site+transport+tunnel+mode>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPsec VPNs: Remote Access and Site-to-Site**.

IPsec protects IP communication across untrusted networks. Understand the use cases and the difference between tunnel and transport modes.

The core idea is this: A site-to-site VPN connects networks through secure gateways; remote-access VPN connects an individual user/device to an organisation. IPsec provides security services such as confidentiality, integrity, authentication and anti-replay protection. Tunnel mode encapsulates an entire original IP packet inside a new IP packet; transport mode protects the payload while retaining the original IP header. Real deployments combine IKE negotiation, cryptographic policy, keys/certificates and routing. The v2.0 objective asks you to describe protocols and transport modes, not build a full enterprise VPN from scratch.

[DEMO — show the diagram and worked example]

Let's make that practical. A branch router establishes an IPsec tunnel to headquarters so traffic between two private subnets is protected over an untrusted WAN. A remote user may instead connect through a remote-access VPN client.

For the lab, I'll follow this exercise: Draw a site-to-site VPN and a remote-access VPN. Label the endpoints, protected traffic and whether the original packet is encapsulated. If a simulator supports IPsec, follow its guided lab with test networks only. If something fails, I'll gather evidence before making changes: Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Compare remote-access and site-to-site VPNs and explain IPsec tunnel versus transport mode. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 35 — Network Management: Device, Cloud, Controller and Automation

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** device-based, cloud-based, controller-based, automation, IaC

## Where this fits

Modern networks can be configured and monitored in several ways. Understand where decisions and configuration logic live.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Network Management: Device, Cloud, Controller and Automation in plain language.
- Describe the core behaviour: Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to maintain network-wide intent and coordinate devices. Automation-based management uses software to perform repeatable tasks through APIs, SSH or other interfaces. Infrastructure as Code (IaC) expresses desired infrastructure state in version-controlled files so changes can be reviewed and reproduced. These approaches can coexist.

## 2. Visualise it

![Network Management: Device, Cloud, Controller and Automation diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

An administrator configures one switch using CLI (device-based), while a controller pushes consistent wireless policy to many APs (controller-based). A Python or Ansible workflow can collect facts and apply reviewed configuration changes (automation-based).

## 4. Cisco CLI / useful commands

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

For a network you know, identify one device-based task, one controller/cloud task and one task that could be safely automated. Do not connect automation to production equipment without approval.

## 6. Troubleshooting

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is the bridge between CCNA and your Python track: inventory collection, configuration templates and output parsing are stepping stones toward managed automation.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Network Management: Device, Cloud, Controller and Automation?**

<details><summary>Reveal answer</summary>

Compare device, cloud, controller and automation-based management, and explain infrastructure as code.

</details>

**2. Which commands or configuration evidence help you verify Network Management: Device, Cloud, Controller and Automation?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

</details>

**3. A fault occurs while working with Network Management: Device, Cloud, Controller and Automation. What should you investigate first?**

<details><summary>Reveal answer</summary>

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=network+management+approaches+controller+cloud+automation+IaC>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Network Management: Device, Cloud, Controller and Automation**.

Modern networks can be configured and monitored in several ways. Understand where decisions and configuration logic live.

The core idea is this: Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to maintain network-wide intent and coordinate devices. Automation-based management uses software to perform repeatable tasks through APIs, SSH or other interfaces. Infrastructure as Code (IaC) expresses desired infrastructure state in version-controlled files so changes can be reviewed and reproduced. These approaches can coexist.

[DEMO — show the diagram and worked example]

Let's make that practical. An administrator configures one switch using CLI (device-based), while a controller pushes consistent wireless policy to many APs (controller-based). A Python or Ansible workflow can collect facts and apply reviewed configuration changes (automation-based).

For the lab, I'll follow this exercise: For a network you know, identify one device-based task, one controller/cloud task and one task that could be safely automated. Do not connect automation to production equipment without approval. If something fails, I'll gather evidence before making changes: Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Compare device, cloud, controller and automation-based management, and explain infrastructure as code. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 36 — SNMP and Network Monitoring

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** SNMP manager, agent, MIB, OID, polling, traps

## Where this fits

SNMP lets a monitoring system collect structured information from network devices and receive event notifications.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of SNMP and Network Monitoring in plain language.
- Describe the core behaviour: An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use community strings and do not provide strong encryption; SNMPv3 supports authentication and privacy features. Protect management access with ACLs, secure versions and management-plane separation. The CCNA v2.0 objective focuses on SNMP’s function in operations.

## 2. Visualise it

![SNMP and Network Monitoring diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A monitoring system polls interface counters and device health data. It can track utilisation trends and detect interface errors. A trap may report an event such as an interface state change.

## 4. Cisco CLI / useful commands

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Sketch a monitoring manager and two agents. List five metrics you would monitor on a switch: interface state, errors, utilisation, CPU and memory. Explain what polling versus a trap does.

## 6. Troubleshooting

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can query a lab SNMP agent with a library later, but first learn manager/agent/MIB/OID and secure configuration principles.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of SNMP and Network Monitoring?**

<details><summary>Reveal answer</summary>

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations.

</details>

**2. Which commands or configuration evidence help you verify SNMP and Network Monitoring?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

</details>

**3. A fault occurs while working with SNMP and Network Monitoring. What should you investigate first?**

<details><summary>Reveal answer</summary>

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — SNMP network operations topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=SNMP+manager+agent+MIB+OID+network+monitoring>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **SNMP and Network Monitoring**.

SNMP lets a monitoring system collect structured information from network devices and receive event notifications.

The core idea is this: An SNMP manager communicates with an agent on a managed device. Management Information Bases (MIBs) describe managed objects; OIDs identify those objects. Polling queries values at intervals. Traps/informs report events. SNMPv1/v2c use community strings and do not provide strong encryption; SNMPv3 supports authentication and privacy features. Protect management access with ACLs, secure versions and management-plane separation. The CCNA v2.0 objective focuses on SNMP’s function in operations.

[DEMO — show the diagram and worked example]

Let's make that practical. A monitoring system polls interface counters and device health data. It can track utilisation trends and detect interface errors. A trap may report an event such as an interface state change.

For the lab, I'll follow this exercise: Sketch a monitoring manager and two agents. List five metrics you would monitor on a switch: interface state, errors, utilisation, CPU and memory. Explain what polling versus a trap does. If something fails, I'll gather evidence before making changes: Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 37 — Syslog: Facilities, Severity and Message Interpretation

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** syslog, severity 0-7, facility, timestamp, message

## Where this fits

Syslog centralises device events so administrators can detect patterns and investigate incidents across a network.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Syslog: Facilities, Severity and Message Interpretation in plain language.
- Describe the core behaviour: A syslog message typically includes a timestamp, facility, severity, mnemonic and descriptive text. Severity ranges from 0 (emergency) through 7 (debugging); a lower number indicates a more severe condition. Facility identifies the source….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A syslog message typically includes a timestamp, facility, severity, mnemonic and descriptive text. Severity ranges from 0 (emergency) through 7 (debugging); a lower number indicates a more severe condition. Facility identifies the source category that generated the message. Devices can log locally and forward messages to a central collector. Correct timestamps (for example through NTP) make correlation possible, even though NTP is not a listed v2.0 objective.

## 2. Visualise it

![Syslog: Facilities, Severity and Message Interpretation diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A switch logs an interface state change with a device ID, timestamp, severity and interface mnemonic. A central syslog collector groups events from many devices so a link flap across a topology can be investigated.

## 4. Cisco CLI / useful commands

```text
show logging
show clock
configure terminal
logging host 192.0.2.50
logging trap warnings
service timestamps log datetime msec
```
Example syntax may vary.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a prepared sample syslog file. Identify timestamp, device, facility/severity and message content. Sort events chronologically and identify which event might explain a later connectivity symptom.

## 6. Troubleshooting

No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python script can parse a sample log file, count severity, and group events by interface or device. This is a good beginner automation exercise.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Syslog: Facilities, Severity and Message Interpretation?**

<details><summary>Reveal answer</summary>

Interpret syslog message content, severity and facility, and explain how central logging supports troubleshooting.

</details>

**2. Which commands or configuration evidence help you verify Syslog: Facilities, Severity and Message Interpretation?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show logging
show clock
configure terminal
logging host 192.0.2.50
logging trap warnings
service timestamps log datetime msec
```
Example syntax may vary.

</details>

**3. A fault occurs while working with Syslog: Facilities, Severity and Message Interpretation. What should you investigate first?**

<details><summary>Reveal answer</summary>

No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist (log parsing/automation concepts)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+syslog+severity+levels+facilities+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Syslog: Facilities, Severity and Message Interpretation**.

Syslog centralises device events so administrators can detect patterns and investigate incidents across a network.

The core idea is this: A syslog message typically includes a timestamp, facility, severity, mnemonic and descriptive text. Severity ranges from 0 (emergency) through 7 (debugging); a lower number indicates a more severe condition. Facility identifies the source category that generated the message. Devices can log locally and forward messages to a central collector. Correct timestamps (for example through NTP) make correlation possible, even though NTP is not a listed v2.0 objective.

[DEMO — show the diagram and worked example]

Let's make that practical. A switch logs an interface state change with a device ID, timestamp, severity and interface mnemonic. A central syslog collector groups events from many devices so a link flap across a topology can be investigated.

For the lab, I'll follow this exercise: Use a prepared sample syslog file. Identify timestamp, device, facility/severity and message content. Sort events chronologically and identify which event might explain a later connectivity symptom. If something fails, I'll gather evidence before making changes: No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Interpret syslog message content, severity and facility, and explain how central logging supports troubleshooting. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 38 — Ansible for Network Operations

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** Ansible, inventory, playbook, modules, execute commands

## Where this fits

Ansible executes repeatable tasks against managed devices using an inventory and playbooks. The v2.0 objective specifically names using Ansible to execute commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Ansible for Network Operations in plain language.
- Describe the core behaviour: Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or apply configuration. Use variables and templates to reduce duplication. In a safe workflow, collect facts first, validate output, review proposed changes and only then execute approved changes.

## 2. Visualise it

![Ansible for Network Operations diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A playbook runs a read-only `show ip interface brief` command against a group of lab switches, saves output and produces an inventory report. This is a safe first task before configuration automation.

## 4. Cisco CLI / useful commands

Example conceptual playbook
```yaml
- name: Inspect lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Read interface summary
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
      register: result
    - name: Display result
      debug:
        var: result.stdout_lines
```
Requires a configured inventory, collection and lab connection.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a local inventory file containing only simulator/lab devices. Run a read-only command playbook. Save the output and explain what the task did. Do not point a playbook at workplace switches without explicit authorisation and change controls.

## 6. Troubleshooting

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This lesson extends your Python track. Understand the Ansible workflow first; use Python for custom parsing, validation and small tools around it.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Ansible for Network Operations?**

<details><summary>Reveal answer</summary>

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab.

</details>

**2. Which commands or configuration evidence help you verify Ansible for Network Operations?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Example conceptual playbook
```yaml
- name: Inspect lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Read interface summary
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
      register: result
    - name: Display result
      debug:
        var: result.stdout_lines
```
Requires a configured inventory, collection and lab connection.

</details>

**3. A fault occurs while working with Ansible for Network Operations. What should you investigate first?**

<details><summary>Reveal answer</summary>

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist / Ansible network automation search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Ansible+network+automation+Cisco+devices+beginner>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Ansible for Network Operations**.

Ansible executes repeatable tasks against managed devices using an inventory and playbooks. The v2.0 objective specifically names using Ansible to execute commands.

The core idea is this: Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or apply configuration. Use variables and templates to reduce duplication. In a safe workflow, collect facts first, validate output, review proposed changes and only then execute approved changes.

[DEMO — show the diagram and worked example]

Let's make that practical. A playbook runs a read-only show ip interface brief command against a group of lab switches, saves output and produces an inventory report. This is a safe first task before configuration automation.

For the lab, I'll follow this exercise: Build a local inventory file containing only simulator/lab devices. Run a read-only command playbook. Save the output and explain what the task did. Do not point a playbook at workplace switches without explicit authorisation and change controls. If something fails, I'll gather evidence before making changes: Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 39 — AI and Agentic AI in Network Operations

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** agentic AI, generative AI, prompt components, data classification

## Where this fits

AI can support network operations by summarising evidence, drafting commands and helping troubleshoot—but the engineer remains responsible for validation and change control.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of AI and Agentic AI in Network Operations in plain language.
- Describe the core behaviour: Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations, the important questions are: what data is being shared, what actions can the agent take, how is the result verified, and who approves changes? A useful prompt specifies persona, task instructions, relevant data, classification constraints and output format. Never expose secrets, personal data or sensitive topology details to an unapproved system.

## 2. Visualise it

![AI and Agentic AI in Network Operations diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A safe prompt asks an assistant to review a redacted `show interfaces` output, identify likely causes of rising CRC errors, list evidence and propose read-only verification commands. It explicitly says not to change configuration and asks for uncertainty to be stated.

## 4. Cisco CLI / useful commands

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a fictional, redacted device output. Write two prompts: one vague and one with persona, task, data classification, constraints and output format. Compare which gives more verifiable results.

## 6. Troubleshooting

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python scripts can validate structured output (for example JSON fields) from an AI-assisted workflow. Never let unvalidated generated text execute directly on network devices.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of AI and Agentic AI in Network Operations?**

<details><summary>Reveal answer</summary>

Describe agentic AI’s role and select a safe, well-structured prompt for network operations.

</details>

**2. Which commands or configuration evidence help you verify AI and Agentic AI in Network Operations?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

</details>

**3. A fault occurs while working with AI and Agentic AI in Network Operations. What should you investigate first?**

<details><summary>Reveal answer</summary>

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — AI and network operations topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=agentic+AI+network+operations+prompt+engineering+Cisco+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **AI and Agentic AI in Network Operations**.

AI can support network operations by summarising evidence, drafting commands and helping troubleshoot—but the engineer remains responsible for validation and change control.

The core idea is this: Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations, the important questions are: what data is being shared, what actions can the agent take, how is the result verified, and who approves changes? A useful prompt specifies persona, task instructions, relevant data, classification constraints and output format. Never expose secrets, personal data or sensitive topology details to an unapproved system.

[DEMO — show the diagram and worked example]

Let's make that practical. A safe prompt asks an assistant to review a redacted show interfaces output, identify likely causes of rising CRC errors, list evidence and propose read-only verification commands. It explicitly says not to change configuration and asks for uncertainty to be stated.

For the lab, I'll follow this exercise: Use a fictional, redacted device output. Write two prompts: one vague and one with persona, task, data classification, constraints and output format. Compare which gives more verifiable results. If something fails, I'll gather evidence before making changes: AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Describe agentic AI’s role and select a safe, well-structured prompt for network operations. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 40 — Integrated Lab: Small Enterprise Network

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Integrated Practice  
> **Exam domain:** Integrated Practice  
> **Weight:** Capstone  
> **Level:** Beginner-first  
> **Tags:** VLANs, trunks, SVIs, DHCP, routing, ACLs, STP, documentation

## Where this fits

This capstone combines several individual skills into one network. The goal is to explain and verify the design, not simply paste commands until the topology turns green.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Integrated Lab: Small Enterprise Network in plain language.
- Describe the core behaviour: Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments, trunks, routing and protection features. Build the design in Packet Tracer or an approved lab. Split the work into stages and verify after each one.

## 2. Visualise it

![Integrated Lab: Small Enterprise Network diagram](diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A sample design: VLAN 10 Users (`192.168.10.0/24`), VLAN 20 Servers (`192.168.20.0/24`), VLAN 99 Management (`192.168.99.0/24`), an SVI gateway for each, and a trunk between access and distribution switches. Keep this as a lab example only.

## 4. Cisco CLI / useful commands

Verification sequence
```text
show vlan brief
show interfaces trunk
show spanning-tree
show etherchannel summary
show ip interface brief
show ip route
show ip dhcp binding
show access-lists
show logging
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build the topology in phases: addressing plan; VLANs/access ports; trunks; STP; SVIs/routing; DHCP; ACL; management; documentation. After each phase, test the expected traffic and record evidence.

## 6. Troubleshooting

Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use Python to generate a VLAN/IP/port inventory from your own structured CSV. The script should produce documentation only; do not configure devices in the capstone.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Integrated Lab: Small Enterprise Network?**

<details><summary>Reveal answer</summary>

Build, document and troubleshoot an integrated small network using evidence and a staged verification process.

</details>

**2. Which commands or configuration evidence help you verify Integrated Lab: Small Enterprise Network?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Verification sequence
```text
show vlan brief
show interfaces trunk
show spanning-tree
show etherchannel summary
show ip interface brief
show ip route
show ip dhcp binding
show access-lists
show logging
```

</details>

**3. A fault occurs while working with Integrated Lab: Small Enterprise Network. What should you investigate first?**

<details><summary>Reveal answer</summary>

Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — CCNA Mega Lab**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+small+enterprise+network+mega+lab>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Integrated Lab: Small Enterprise Network**.

This capstone combines several individual skills into one network. The goal is to explain and verify the design, not simply paste commands until the topology turns green.

The core idea is this: Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments, trunks, routing and protection features. Build the design in Packet Tracer or an approved lab. Split the work into stages and verify after each one.

[DEMO — show the diagram and worked example]

Let's make that practical. A sample design: VLAN 10 Users (192.168.10.0/24), VLAN 20 Servers (192.168.20.0/24), VLAN 99 Management (192.168.99.0/24), an SVI gateway for each, and a trunk between access and distribution switches. Keep this as a lab example only.

For the lab, I'll follow this exercise: Build the topology in phases: addressing plan; VLANs/access ports; trunks; STP; SVIs/routing; DHCP; ACL; management; documentation. After each phase, test the expected traffic and record evidence. If something fails, I'll gather evidence before making changes: Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Build, document and troubleshoot an integrated small network using evidence and a staged verification process. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 41 — Exam Readiness: Blueprint Coverage and Scenario Practice

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Exam Preparation  
> **Exam domain:** All domains  
> **Weight:** All weights  
> **Level:** Beginner-first  
> **Tags:** blueprint mapping, scenario reasoning, timed review

## Where this fits

Exam readiness means demonstrating skills across the blueprint, not simply finishing lessons. Use the objective map and competency tracker to find weak areas.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Exam Readiness: Blueprint Coverage and Scenario Practice in plain language.
- Describe the core behaviour: Cisco v2.0 has five weighted domains: Network Infrastructure and Connectivity (25%), Switching and Network Access (25%), IP Routing (20%), Network Services and Security (20%), and AI, Network Operations and Management (10%). The exam is….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Cisco v2.0 has five weighted domains: Network Infrastructure and Connectivity (25%), Switching and Network Access (25%), IP Routing (20%), Network Services and Security (20%), and AI, Network Operations and Management (10%). The exam is 120 minutes. Prepare to interpret output, diagnose issues, configure relevant features and reason about operational recommendations. Build a review loop: retrieve from memory, perform a lab, explain the result, then revisit weak areas.

## 2. Visualise it

![Exam Readiness: Blueprint Coverage and Scenario Practice diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

For a scenario, identify the symptom, scope, relevant layer, evidence, likely cause, verification command and safe correction. Do not jump straight to a configuration command.

## 4. Cisco CLI / useful commands

Timed practice format
- 10 minutes: read the scenario and diagram
- 5 minutes: write a hypothesis and evidence needed
- 10 minutes: perform or interpret the lab
- 5 minutes: explain the result and alternative causes

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use the competency tracker. Every topic must be marked Not started, Learning or Competent. “Competent” means you can explain it, configure or interpret it in a lab, troubleshoot a fault and answer scenario questions without immediately looking up the solution.

## 6. Troubleshooting

If practice scores are low, classify errors: concept gap, command syntax, output interpretation, careless reading or time management. Fix the underlying category rather than repeatedly taking the same quiz.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use Python to generate a random set of subnetting or IP-prefix practice questions and check your answers locally. Keep the script small and testable.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Exam Readiness: Blueprint Coverage and Scenario Practice?**

<details><summary>Reveal answer</summary>

Use the official blueprint to plan final revision and demonstrate competence through explanation, configuration and troubleshooting.

</details>

**2. Which commands or configuration evidence help you verify Exam Readiness: Blueprint Coverage and Scenario Practice?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Timed practice format
- 10 minutes: read the scenario and diagram
- 5 minutes: write a hypothesis and evidence needed
- 10 minutes: perform or interpret the lab
- 5 minutes: explain the result and alternative causes

</details>

**3. A fault occurs while working with Exam Readiness: Blueprint Coverage and Scenario Practice. What should you investigate first?**

<details><summary>Reveal answer</summary>

If practice scores are low, classify errors: concept gap, command syntax, output interpretation, careless reading or time management. Fix the underlying category rather than repeatedly taking the same quiz.

</details>

## 9. Recommended video

**Cisco official CCNA v2.0 exam topics**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+v2.0+exam+preparation+troubleshooting+scenarios>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Exam Readiness: Blueprint Coverage and Scenario Practice**.

Exam readiness means demonstrating skills across the blueprint, not simply finishing lessons. Use the objective map and competency tracker to find weak areas.

The core idea is this: Cisco v2.0 has five weighted domains: Network Infrastructure and Connectivity (25%), Switching and Network Access (25%), IP Routing (20%), Network Services and Security (20%), and AI, Network Operations and Management (10%). The exam is 120 minutes. Prepare to interpret output, diagnose issues, configure relevant features and reason about operational recommendations. Build a review loop: retrieve from memory, perform a lab, explain the result, then revisit weak areas.

[DEMO — show the diagram and worked example]

Let's make that practical. For a scenario, identify the symptom, scope, relevant layer, evidence, likely cause, verification command and safe correction. Do not jump straight to a configuration command.

For the lab, I'll follow this exercise: Use the competency tracker. Every topic must be marked Not started, Learning or Competent. “Competent” means you can explain it, configure or interpret it in a lab, troubleshoot a fault and answer scenario questions without immediately looking up the solution. If something fails, I'll gather evidence before making changes: If practice scores are low, classify errors: concept gap, command syntax, output interpretation, careless reading or time management. Fix the underlying category rather than repeatedly taking the same quiz.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Use the official blueprint to plan final revision and demonstrate competence through explanation, configuration and troubleshooting. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---


# Lesson 42 — Python Networking Companion: From IP Tools to Safe Automation

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Companion Track  
> **Exam domain:** Companion to multiple domains  
> **Weight:** Not a separate exam weight  
> **Level:** Beginner-first  
> **Tags:** Python, ipaddress, parsing, Netmiko, testing, safe automation

## Where this fits

Python is the companion skill: it helps you validate addressing, organise network data, parse command output and later automate approved repetitive work. The CCNA concepts remain the main track.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Python Networking Companion: From IP Tools to Safe Automation in plain language.
- Describe the core behaviour: Use a progression: first the standard library (ipaddress, socket, csv, json, re, subprocess, pathlib); then tests and structured data; then device libraries such as Netmiko in an isolated lab. Build a read-only tool before a configuration….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Use a progression: first the standard library (`ipaddress`, `socket`, `csv`, `json`, `re`, `subprocess`, `pathlib`); then tests and structured data; then device libraries such as Netmiko in an isolated lab. Build a read-only tool before a configuration tool. Add timeouts, error handling, logging, input validation and tests. Never hardcode credentials or run automation against workplace OT/production networks without explicit authorisation.

## 2. Visualise it

![Python Networking Companion: From IP Tools to Safe Automation diagram](diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A small IP analyser accepts `192.168.10.25/26`, prints network, broadcast and usable range, then checks whether another host belongs to that subnet. This reinforces Lesson 03 without replacing the manual calculation.

## 4. Cisco CLI / useful commands

```python
from ipaddress import ip_interface, ip_address

interface = ip_interface("192.168.10.25/26")
network = interface.network
print(f"Network:   {network.network_address}")
print(f"Broadcast: {network.broadcast_address}")
print(f"Prefix:    /{network.prefixlen}")
print(f"Hosts:     {network.num_addresses - 2}")

other = ip_address("192.168.10.70")
print("Same subnet:", other in network)
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In your separate Python course, complete the IP Address Analyser lesson. Add tests for valid IPv4 input, invalid addresses, prefix boundaries and same/different subnet checks. Commit it to your learning repository only after removing real workplace details.

## 6. Troubleshooting

A useful script should fail clearly on invalid input, avoid leaking secrets, log enough context for troubleshooting and never assume that a successful SSH connection means a change is safe.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is the home for the Python networking connection. Keep the CCNA lesson first, then do the matching small Python task in the Python course.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Python Networking Companion: From IP Tools to Safe Automation?**

<details><summary>Reveal answer</summary>

Connect networking fundamentals to Python using small, tested, read-only tools before attempting automation.

</details>

**2. Which commands or configuration evidence help you verify Python Networking Companion: From IP Tools to Safe Automation?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```python
from ipaddress import ip_interface, ip_address

interface = ip_interface("192.168.10.25/26")
network = interface.network
print(f"Network:   {network.network_address}")
print(f"Broadcast: {network.broadcast_address}")
print(f"Prefix:    /{network.prefixlen}")
print(f"Hosts:     {network.num_addresses - 2}")

other = ip_address("192.168.10.70")
print("Same subnet:", other in network)
```

</details>

**3. A fault occurs while working with Python Networking Companion: From IP Tools to Safe Automation. What should you investigate first?**

<details><summary>Reveal answer</summary>

A useful script should fail clearly on invalid input, avoid leaking secrets, log enough context for troubleshooting and never assume that a successful SSH connection means a change is safe.

</details>

## 9. Recommended video

**David Bombal — Python Programming for Network Engineers playlist**  
[Open the recommended video/search](<https://www.youtube.com/playlist?list=PLhfrWIlLOoKPn7T9FtvbOWX8GxgsFFNwn>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Python Networking Companion: From IP Tools to Safe Automation**.

Python is the companion skill: it helps you validate addressing, organise network data, parse command output and later automate approved repetitive work. The CCNA concepts remain the main track.

The core idea is this: Use a progression: first the standard library (ipaddress, socket, csv, json, re, subprocess, pathlib); then tests and structured data; then device libraries such as Netmiko in an isolated lab. Build a read-only tool before a configuration tool. Add timeouts, error handling, logging, input validation and tests. Never hardcode credentials or run automation against workplace OT/production networks without explicit authorisation.

[DEMO — show the diagram and worked example]

Let's make that practical. A small IP analyser accepts 192.168.10.25/26, prints network, broadcast and usable range, then checks whether another host belongs to that subnet. This reinforces Lesson 03 without replacing the manual calculation.

For the lab, I'll follow this exercise: In your separate Python course, complete the IP Address Analyser lesson. Add tests for valid IPv4 input, invalid addresses, prefix boundaries and same/different subnet checks. Commit it to your learning repository only after removing real workplace details. If something fails, I'll gather evidence before making changes: A useful script should fail clearly on invalid input, avoid leaking secrets, log enough context for troubleshooting and never assume that a successful SSH connection means a change is safe.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Connect networking fundamentals to Python using small, tested, read-only tools before attempting automation. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*



---
