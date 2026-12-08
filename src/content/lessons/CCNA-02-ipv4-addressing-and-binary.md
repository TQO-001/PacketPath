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

![IPv4 Addressing and Binary diagram](../diagrams/ipv4-bits.svg)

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
