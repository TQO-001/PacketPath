# CCNA 200-301 v2.0 — Lesson 2: IPv4 Addressing and Binary

> **Lesson 02** · Beginner · IPv4 addressing and binary  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Last lesson, we established that devices need a way to identify themselves and communicate. Today we're looking at IPv4 addresses and how computers represent them.

Don't worry. We're not jumping straight into subnetting calculations. First, we need to understand what an IPv4 address actually is.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why devices need IP addresses.
2. Understand bits, bytes and octets.
3. Explain why IPv4 addresses contain 32 bits.
4. Convert decimal numbers into binary.
5. Convert binary numbers into decimal.
6. Recognise the purpose of a subnet mask and CIDR notation.

---

## 1. Before we start: Why do we need IP addresses?

In Lesson 01, we established that devices need addresses to communicate.

Think about an internship network environment. You might have:

- Engineering workstation: `192.168.10.10`
- Industrial server: `192.168.10.20`
- Network printer: `192.168.10.30`
- Engineering laptop: `192.168.10.40`

These are examples of IPv4 addresses.

An IP address allows a device to be identified at the network layer so that information can be delivered to the appropriate destination.

Imagine trying to send information to a server without knowing its network address. How would the network know where to send it? IP addresses solve this problem.

There are two versions of IP that you need to know:

| Version | Address size | Example |
|---|---:|---|
| IPv4 | 32 bits | `192.168.10.10` |
| IPv6 | 128 bits | `2001:db8::10` |

Today, we're focusing on IPv4.

## 2. Understanding bits and bytes

Before understanding IPv4, we need to understand how computers represent numbers.

Computers use a number system called **binary**.

Unlike the decimal system we use every day, binary only uses two digits:

- `0`
- `1`

That's it.

### What is a bit?

A bit is the smallest unit of digital information. It can have one of two values:

| Bit | Meaning |
|---|---|
| `0` | Off |
| `1` | On |

For example, `1010` is a sequence of four bits.

### What is a byte?

A byte consists of eight bits.

For example, `11000000` is one byte.

**Visualising a byte:**

| Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 | Bit 6 | Bit 7 | Bit 8 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

Remember:

- 1 bit = one binary digit.
- 8 bits = 1 byte.
- 4 bytes = 32 bits.

And this brings us to IPv4.

![A byte of eight bits](../diagrams/byte-bits.svg)

*Eight bit boxes 11000000 form one byte.*

## 3. What exactly is an IPv4 address?

An IPv4 address is a **32-bit address**. It is divided into four sections, with each section containing eight bits. Each eight-bit section is called an **octet**.

Example: `192.168.10.25`

| Octet | Decimal value | Size |
|---|---:|---:|
| Octet 1 | 192 | 8 bits |
| Octet 2 | 168 | 8 bits |
| Octet 3 | 10 | 8 bits |
| Octet 4 | 25 | 8 bits |

**4 octets × 8 bits = 32 bits.**

The periods (`.`) separate the four octets. This is called **dotted-decimal notation**.

Each octet can have a decimal value from **0 to 255**.

Why 255? Because eight bits can represent 256 different combinations, starting at zero.

- Smallest possible octet: `0`
- Largest possible octet: `255`
- Number of possible values: `256`

Examples of valid IPv4 addresses:

- `192.168.1.1`
- `10.0.0.1`
- `172.16.10.20`
- `8.8.8.8`

An address such as `192.168.300.10` is invalid because 300 exceeds the maximum value of an octet.

---

![IPv4 address bits](../diagrams/ipv4-bits.svg)

*An IPv4 address is 32 bits in four octets.*

## 4. Understanding binary place values

This is the most important part of today's lesson.

We use decimal every day. For example, the number `345` means:

\[
3 \times 100 + 4 \times 10 + 5 \times 1
\]

Binary also has place values, except they are powers of two.

| Position | Value |
|---|---:|
| 1st bit | 128 |
| 2nd bit | 64 |
| 3rd bit | 32 |
| 4th bit | 16 |
| 5th bit | 8 |
| 6th bit | 4 |
| 7th bit | 2 |
| 8th bit | 1 |

The eight binary place values, from left to right, are:

`128 | 64 | 32 | 16 | 8 | 4 | 2 | 1`

These values always remain the same for an eight-bit octet.

A binary digit determines whether its corresponding place value is included:

- `1` means include the value.
- `0` means ignore the value.

For example: `10000000`

Only the first position is switched on.

\[
128+0+0+0+0+0+0+0=128
\]

So `10000000` in binary = `128` in decimal.

Another example: `00001000`

Only the fifth position is switched on. Therefore, `00001000` = `8`.

One more example: `11000000`

The first two positions are switched on.

\[
128+64=192
\]

Therefore, `11000000` = `192`.

That's how binary works.

![Binary place values](../diagrams/place-values.svg)

*The eight place values 128 64 32 16 8 4 2 1.*

## 5. Converting decimal to binary

Now let's reverse the process.

Suppose we have the decimal number `168`. We want to determine which binary positions must be switched on to produce 168.

Our place values:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| ? | ? | ? | ? | ? | ? | ? | ? |

We'll work through it.

**Step 1:** Can 128 fit into 168? Yes.

\[
168-128=40
\]

Write `1` under 128.

**Step 2:** Can 64 fit into 40? No. Write `0` under 64.

**Step 3:** Can 32 fit into 40? Yes.

\[
40-32=8
\]

Write `1` under 32.

**Step 4:** Can 16 fit into 8? No. Write `0`.

**Step 5:** Can 8 fit into 8? Yes.

\[
8-8=0
\]

Write `1`.

The remaining positions are all zero.

### Our completed calculation

| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Binary digit | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

Therefore:

**168 in decimal = `10101000` in binary.**

![Convert 168 to binary](../diagrams/decimal-to-binary-168.svg)

*Work from 128 down: 168 uses 128, 32 and 8 giving 10101000.*

### Another example: Convert 25 into binary

| Place value | Does it fit? | Bit |
|---:|---|---:|
| 128 | No | 0 |
| 64 | No | 0 |
| 32 | No | 0 |
| 16 | Yes | 1 |
| 8 | Yes | 1 |
| 4 | No | 0 |
| 2 | No | 0 |
| 1 | Yes | 1 |

\[
16+8+1=25
\]

Therefore, `25` = `00011001`.

**Your rule:** Always work from the largest place value to the smallest.

## 6. Converting binary to decimal

This is even easier once you understand place values.

Suppose you encounter:

`11001010`

Put the binary digits underneath their respective place values.

| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Binary digit | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |

Now add the values where the binary digit is `1`.

\[
128+64+8+2=202
\]

Therefore, `11001010` = `202`.

That's all you need to do.

![Convert 11001010 to decimal](../diagrams/binary-to-decimal-202.svg)

*Add place values where the bit is 1: 128+64+8+2=202.*

## 7. Putting binary and IPv4 together

Now let's combine everything we've learned.

Consider this IPv4 address:

`192.168.10.25`

Each octet must be converted independently.

| Decimal | Binary |
|---:|---|
| 192 | `11000000` |
| 168 | `10101000` |
| 10 | `00001010` |
| 25 | `00011001` |

Our complete address in binary becomes:

```text
11000000.10101000.00001010.00011001
```

Notice that each section has exactly eight bits.

This is what an IPv4 address looks like in binary.

You don't normally need to write addresses this way when configuring a computer or Cisco switch, but understanding binary is essential for understanding subnetting.

## 8. What is a subnet mask?

We have discussed IP addresses. Now we need to introduce another important concept.

A **subnet mask** tells a device which part of an IPv4 address represents the network portion and which part represents the host portion.

For example:

| Address component | Value |
|---|---|
| IP address | `192.168.10.25` |
| Subnet mask | `255.255.255.0` |
| CIDR prefix | `/24` |

For now, you only need to understand the purpose of the mask.

In binary:

```text
IP address:
11000000.10101000.00001010.00011001

Subnet mask:
11111111.11111111.11111111.00000000
```

The subnet mask uses:

- `1` bits to identify the network portion.
- `0` bits to identify the host portion.

In this example:

- The first 24 bits represent the network portion.
- The last 8 bits represent the host portion.

That's why the subnet mask is also written as `/24`.

We'll spend the next lesson learning how to use this information to calculate actual networks, broadcast addresses and usable host ranges.

**Don't try to memorise subnetting calculations just yet.** I want you to understand binary first.

---

![Subnet mask network and host bits](../diagrams/subnet-mask-bits.svg)

*A /24 mask has 24 network bits and 8 host bits.*

## 9. Quick reference sheet

These are the values I want you to remember.

| Decimal | Binary |
|---:|---|
| 0 | `00000000` |
| 1 | `00000001` |
| 2 | `00000010` |
| 4 | `00000100` |
| 8 | `00001000` |
| 16 | `00010000` |
| 32 | `00100000` |
| 64 | `01000000` |
| 128 | `10000000` |
| 192 | `11000000` |
| 224 | `11100000` |
| 240 | `11110000` |
| 248 | `11111000` |
| 252 | `11111100` |
| 254 | `11111110` |
| 255 | `11111111` |

These numbers will appear repeatedly when we study subnet masks.

## 10. Practical Lab 02 — Investigating your IPv4 configuration

Let's connect the lesson to your actual computer.

Open Windows Command Prompt.

Run:

```cmd
ipconfig
```

Find your active network adapter.

Write down the following:

| Field | Your result |
|---|---|
| IPv4 address | |
| Subnet mask | |
| Default gateway | |

Now answer these questions:

1. How many octets does your IPv4 address have?
2. How many bits does your IPv4 address contain?
3. What is your subnet mask?
4. Does your computer use a `/24` subnet mask, or something different?
5. What is the decimal value of the first octet of your IPv4 address in binary?

For question 5, convert only the first octet. You don't need to calculate the network address.

You may share the first three fields using a private or redacted example rather than posting your actual network configuration.

---

## 11. Knowledge check — Lesson 02

Try these questions before looking at the answer key. Write your answers down or cover the answer key while you work.

### Questions

**1. How many bits are in an IPv4 address?**

- A. 8 bits
- B. 16 bits
- C. 32 bits
- D. 128 bits

**2. How many bits are in one IPv4 octet?**

- A. 4 bits
- B. 8 bits
- C. 16 bits
- D. 32 bits

**3. What is the largest decimal value an octet can represent?**

- A. 128
- B. 200
- C. 254
- D. 255

**4. What is the binary place-value sequence for one octet, from left to right?**

- A. `1, 2, 4, 8, 16, 32, 64, 128`
- B. `128, 64, 32, 16, 8, 4, 2, 1`
- C. `256, 128, 64, 32, 16, 8, 4, 2`
- D. `100, 90, 80, 70, 60, 50, 40, 30`

**5. What is `11000000` in decimal?**

- A. 128
- B. 160
- C. 192
- D. 200

**6. What is 25 in eight-bit binary?**

- A. `00011001`
- B. `00100101`
- C. `00010110`
- D. `11001000`

**7. Which of these is NOT a valid dotted-decimal IPv4 address?**

- A. `192.168.1.10`
- B. `10.0.0.1`
- C. `172.16.10.20`
- D. `192.168.300.10`

**8. What does a subnet mask identify?**

- A. The device's MAC address
- B. The network and host portions of an IPv4 address
- C. The DNS server's hostname
- D. The switch port connected to a computer

> [!success]- Answer key and explanations
> 1. **C — 32 bits.** IPv4 uses four octets of eight bits each: 4 × 8 = 32.
> 2. **B — 8 bits.** An octet is one group of eight bits.
> 3. **D — 255.** Eight bits provide 256 possible values, from 0 through 255.
> 4. **B — 128, 64, 32, 16, 8, 4, 2, 1.** These are the powers-of-two place values for an octet.
> 5. **C — 192.** The first two bits are on: 128 + 64 = 192.
> 6. **A — `00011001`.** The 16, 8 and 1 positions are on: 16 + 8 + 1 = 25.
> 7. **D — `192.168.300.10`.** An octet cannot exceed 255.
> 8. **B — The network and host portions.** The mask identifies which bits represent the network prefix and which are available for host addressing.

---

## Python networking connection

In the Python track, we'll use Python's built-in `ipaddress` module to validate IPv4 addresses and inspect network information. For this lesson, keep doing the binary conversions by hand. Python should verify your understanding later, not replace it.

## Recommended video

**Jeremy's IT Lab — IPv4 Addressing and Binary**  
[Find the lesson video on YouTube](https://www.youtube.com/results?search_query=Jeremy%27s+IT+Lab+CCNA+IPv4+addressing+binary)

Watch this after completing the exercises. Pause when the instructor converts a number and try the next step yourself before continuing.

## YouTube teaching script

**[INTRO — camera on]**

Welcome back. Today we're learning IPv4 addressing and binary. Yes, binary. The thing that looks like someone spilled a keyboard full of zeroes and ones. But it isn't magic. An IPv4 address is 32 bits long, split into four groups of eight. We call those groups octets.

**[ON SCREEN — show the eight place values]**

Each octet uses the same place values: 128, 64, 32, 16, 8, 4, 2 and 1. A one means we include that value. A zero means we leave it out. So `11000000` is 128 plus 64, which gives us 192.

**[DEMO — convert 168 and 25]**

We're going to convert numbers one step at a time. No guessing, no calculator panic, and definitely no pretending that binary is a personality trait.

**[ON SCREEN — show 192.168.10.25]**

An IPv4 address has four octets. Each octet must be between zero and 255. Then we introduced the subnet mask. A `/24` means 24 network bits and eight host bits. We are not doing subnetting calculations yet. We are making sure the foundation is solid first.

**[RECAP — camera on]**

That's lesson two: bits, bytes, octets, IPv4 addresses, binary place values and subnet masks. Next lesson, we're finally using this information to understand subnetting from absolute zero.

## 12. What comes next?

**Lesson 03 — Subnetting from absolute zero**

We will use the binary skills from this lesson to understand:

- Network addresses.
- Host portions.
- Broadcast addresses.
- Usable host ranges.
- Subnet masks and CIDR prefixes.
- How to tell whether two devices are on the same subnet.

We will take it slowly and work through examples before introducing faster subnetting techniques.

**Lesson 02 completion checklist**

- [ ] I can explain what an IPv4 address is.
- [ ] I understand bits, bytes and octets.
- [ ] I can recall the eight binary place values.
- [ ] I can convert decimal octets into binary.
- [ ] I can convert binary octets into decimal.
- [ ] I understand what a subnet mask is used for.
- [ ] I have completed the practical lab.
- [ ] I have attempted the knowledge check.

## Before you move on

- [ ] I can explain what an IPv4 address is.
- [ ] I know the eight binary place values without looking them up.
- [ ] I can convert at least a few octets from decimal to binary and back.
- [ ] I can explain what `/24` means.
- [ ] I completed the practical lab and knowledge check.

**Next lesson:** Subnetting from absolute zero.

---

*CCNA 200-301 v2.0 · Lesson 02 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 7–8
- **Related lecture(s):** IPv4 Addressing (Parts 1–2)
- **Related lab(s):** Configuring IPv4 Addresses (Day 8)
- **Alignment:** Strong match

Jeremy’s Day 8 lab is the closest hands-on match for addressing hosts. Keep PacketPath’s binary-conversion work: it reinforces the hand calculations used later in subnetting.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
