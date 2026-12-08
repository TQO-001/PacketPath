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

![Subnetting From Absolute Zero diagram](../diagrams/subnetting.svg)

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
