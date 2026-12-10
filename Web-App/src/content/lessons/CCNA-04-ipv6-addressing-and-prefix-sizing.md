# CCNA 200-301 v2.0 — Lesson 4: IPv6 Addressing and Prefix Sizing

> **Lesson 04** · Beginner · Foundations  
> **Learning approach:** Practical learning, from beginner to exam-ready.

IPv6 uses 128-bit addresses and a colon-separated hexadecimal format. Learn the notation, address types, prefix boundaries and how to inspect an IPv6 interface.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why IPv6 Addressing and Prefix Sizing matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding IPv6 Addressing and Prefix Sizing

IPv6 addresses contain eight 16-bit hexadecimal groups. Leading zeroes in a group can be omitted, and one consecutive run of all-zero groups can be compressed with `::` once. A `/64` prefix is common on LANs: the first 64 bits identify the subnet and the remaining 64 bits identify the interface. Global unicast addresses are globally routable; link-local addresses (`FE80::/10`) are used on the local link; loopback is `::1`; unspecified is `::`. Modified EUI-64 derives an interface identifier from a 48-bit MAC address by inserting `FFFE` and flipping the universal/local bit. Modern networks may use privacy extensions, so an interface ID is not always visibly EUI-64.

![IPv6 address anatomy](../diagrams/ipv6-anatomy.svg)

*An IPv6 address is 128 bits: a 64-bit prefix and 64-bit interface ID.*

## 2. Let's work through an example

A host might have `2001:DB8:10:1::25/64` and a link-local address beginning `FE80::`. The global address supports routed IPv6 communication; the link-local address supports local-link functions such as neighbor discovery. `2001:DB8::/32` is documentation space, not a public production allocation.

## 3. Why IPv6?

IPv4 uses 32-bit addresses. Its address space is limited, and the growth of internet-connected devices made address conservation, private addressing and NAT common. IPv6 uses 128-bit addresses, providing a vastly larger address space and a different set of mechanisms for addressing and neighbour discovery.

IPv6 is not simply IPv4 with more numbers. Its notation, address types and local-link behaviour are different. You will encounter IPv4 and IPv6 together in real networks.

| Feature | IPv4 | IPv6 |
|---|---|---|
| Address length | 32 bits | 128 bits |
| Notation | Dotted decimal | Hexadecimal groups |
| Example | `192.0.2.10` | `2001:db8:10::10` |
| Local address resolution | ARP | Neighbor Discovery (ICMPv6) |
| Broadcast | Yes | No; multicast is used instead |

## 4. Reading an IPv6 address

An IPv6 address is written as eight groups of four hexadecimal digits, separated by colons. Each hexadecimal digit represents four bits; each group is 16 bits.

```text
2001:0db8:0000:0000:0000:0000:0000:0010
```

Two shortening rules are allowed:

1. Leading zeros may be removed from any group. `0db8` becomes `db8`; `0010` becomes `10`.
2. One consecutive run of all-zero groups may be replaced by `::` once in an address.

So the example becomes:

```text
2001:db8::10
```

You may use `::` only once. Otherwise a reader would not know how many zero groups were omitted.

### Expand a shortened address

`2001:db8:4::25` has three explicit groups before `::` and one after it. IPv6 requires eight groups, so four all-zero groups are missing:

```text
2001:0db8:0004:0000:0000:0000:0000:0025
```

## 5. IPv6 address types to recognise

| Type | Typical prefix/example | Purpose |
|---|---|---|
| Global unicast | Commonly `2000::/3` | Routable unicast addressing |
| Link-local | `FE80::/10` | Communication on the local link; automatically present on IPv6-enabled interfaces |
| Unique local | `FC00::/7` | Private-style internal addressing; commonly locally assigned from `FD00::/8` |
| Multicast | `FF00::/8` | One-to-many delivery to group members |
| Loopback | `::1/128` | The local device itself |
| Unspecified | `::/128` | No address assigned yet; not a normal source for an established host session |

IPv6 has no broadcast address. Protocols that used broadcast in IPv4 use multicast or other IPv6 mechanisms.

The documentation prefix `2001:db8::/32` is reserved for examples. Do not treat it as a real public allocation.

![IPv6 address types](../diagrams/ipv6-types.svg)

*Global unicast 2000::/3, unique local fc00::/7, link-local fe80::/10, multicast ff00::/8.*

## 6. Prefix length and subnet sizing

IPv6 uses CIDR prefix lengths just like IPv4. For example, `/64` means the first 64 bits are the network prefix and the remaining 64 bits form the interface identifier portion.

A `/64` is the standard size for most IPv6 end-user LANs. Do not use IPv4's “subtract two” host calculation for IPv6. IPv6 subnetting is normally planned around prefixes, not by counting a small host range.

Example:

```text
Prefix:       2001:db8:1200:10::/64
Host address: 2001:db8:1200:10::25/64
```

Both addresses share the same first 64 bits and therefore belong to the same `/64` prefix.

## 7. Modified EUI-64

Modified EUI-64 is one historical method for creating the 64-bit interface identifier portion of an IPv6 address from a 48-bit MAC address. The process inserts `FF:FE` in the middle and flips the universal/local bit in the first byte.

It is important to recognise the term for the exam, but do not assume every IPv6 device uses it. Many modern operating systems use privacy-oriented interface identifiers that can change over time.

## 8. Worked examples

**Example A — Shorten:** `2001:0db8:0000:0000:0000:0000:0000:00ab`

Remove leading zeros, then compress the longest zero run once: `2001:db8::ab`.

**Example B — Expand:** `2001:db8:12::5/64`

There are three groups before `::` and one after. Four groups are omitted: `2001:0db8:0012:0000:0000:0000:0000:0005/64`.

**Example C — Same prefix?** `2001:db8:10:20::1/64` and `2001:db8:10:20::99/64` share the first four groups, so they are in the same `/64`.

![IPv6 SLAAC](../diagrams/slaac.svg)

*Router advertises prefix; host builds its address.*

## 9. Cisco CLI / useful commands

```text
show ipv6 interface brief
show ipv6 interface gigabitEthernet 0/0
show ipv6 route
show running-config | section ipv6
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 10. Practical Lab 04 — IPv6 Addressing and Prefix Sizing

Now let's put the idea into practice.

On a lab router, enable IPv6 routing if needed, assign `2001:DB8:10:1::1/64` to one interface, and verify the interface state. On your own PC, inspect assigned IPv6 addresses and identify link-local versus global/unique-local addresses.

### Extended lab

1. Record the IPv6 addresses on your computer using the appropriate OS command.
2. Identify any link-local address. It normally begins with `FE80`.
3. Check whether a global unicast or unique-local address is configured.
4. Inspect the IPv6 routing table.
5. In Packet Tracer or another isolated lab, assign two devices addresses within the same documentation `/64` prefix and test local connectivity.
6. Change one device to a different `/64` and observe what changes. Do not make changes on a production network.

## 11. What can go wrong?

If IPv6 ping fails, check the interface state, prefix, route, and whether the destination is link-local. Link-local destinations require an interface scope on many operating systems. Do not assume a host has no IPv6 simply because no global unicast address is displayed.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 12. Knowledge check — Lesson 4

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

How many bits are in an IPv6 address?

<details><summary>Reveal answer and explanation</summary>

128 bits.

</details>

### Question 2

What does `::` mean, and how many times may it appear in one address?

<details><summary>Reveal answer and explanation</summary>

One or more consecutive all-zero groups; it may appear once.

</details>

### Question 3

Which prefix identifies link-local addresses?

<details><summary>Reveal answer and explanation</summary>

`FE80::/10`.

</details>

### Question 4

Does IPv6 use broadcast?

<details><summary>Reveal answer and explanation</summary>

No. IPv6 uses multicast and other mechanisms instead.

</details>

### Question 5

What does `/64` identify?

<details><summary>Reveal answer and explanation</summary>

A 64-bit network prefix.

</details>

## 13. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **IPv6 Addressing and Prefix Sizing**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python’s `ipaddress.IPv6Address` can validate addresses and compress/expand notation. Use it to compare your manual understanding, not to memorise strings.

## Recommended video

**Jeremy’s IT Lab — IPv6 Addressing**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=IPv6+addressing+and+EUI-64+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

**[INTRO]** Welcome back to the CCNA journey. Today we're looking at IPv6: the address format that decided four numbers separated by dots were not dramatic enough.

IPv4 uses 32 bits. IPv6 uses 128 bits, so it provides a much larger address space. Instead of dotted decimal, IPv6 is written in hexadecimal groups separated by colons.

There are two shortening rules. We can remove leading zeros in a group, and we can replace one consecutive run of zero groups with a double colon. Only once, because networking likes rules and apparently hates ambiguity.

You should recognise global unicast, link-local, unique-local, multicast, loopback and unspecified addresses. Link-local addresses begin with FE80. IPv6 does not use broadcast; it uses multicast and other mechanisms.

A `/64` means the first 64 bits identify the network prefix. Most end-user LANs use `/64`. IPv6 neighbour discovery uses NDP and ICMPv6 instead of IPv4 ARP.

That's the foundation of IPv6. Next time, we'll look at Ethernet frames, MAC learning and the physical media that carry the bits. See you in the next lesson.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 04 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 31–33
- **Related lecture(s):** IPv6 (Parts 1–3)
- **Related lab(s):** Configuring IPv6 (Parts 1–3)
- **Alignment:** Strong match

Pair the three IPv6 configuration labs with PacketPath’s address notation, prefix, address-type and client-troubleshooting material. The PacketPath point-to-point lab is a good first pass.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
