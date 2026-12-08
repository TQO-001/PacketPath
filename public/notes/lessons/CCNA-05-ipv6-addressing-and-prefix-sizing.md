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

![IPv6 Addressing and Prefix Sizing diagram](../diagrams/ipv4-bits.svg)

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
