# CCNA 200-301 v2.0 — Lesson 3: Subnetting From Absolute Zero

> **Lesson 03** · Beginner · IPv4 subnetting  
> **Learning approach:** Practical learning, from beginner to exam-ready.

This is an important lesson. We're moving from understanding IP addresses to actually calculating how networks are divided.

Subnetting is one of those topics that people often try to memorise. I don't want you doing that. I want you to understand what the numbers mean, then practise until the calculations become familiar.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why networks are divided into subnets.
2. Identify the network portion and host portion of an IPv4 address.
3. Calculate a network address and broadcast address.
4. Determine the usable host range and number of usable hosts.
5. Understand CIDR notation and subnet masks.
6. Use the block-size method to calculate common subnets.
7. Determine whether two devices belong to the same subnet.

---

## 1. What problem does subnetting solve?

In Lesson 02, we learned that an IPv4 address contains 32 bits, divided into four 8-bit octets. We also introduced the subnet mask.

Now imagine a company has one large network containing engineering workstations, servers, printers, and other devices. It may be useful to divide that large network into smaller logical networks.

That is what **subnetting** does: it divides an IP network into smaller IP networks called **subnets**.

Reasons to subnet include:

- Organising devices into logical groups.
- Making better use of available IPv4 addresses.
- Separating different departments, device groups, or functions.
- Controlling communication between groups using routers, Layer 3 switches, and security policies.
- Making network design and troubleshooting more manageable.

A subnet is not automatically a security boundary. Security controls such as firewalls and access control lists may still be needed.

### A simple analogy

Think of an IP network as a suburb. The network portion identifies the suburb, while the host portion identifies an address within that suburb.

A subnet mask tells a device where the suburb part ends and the individual-address part begins.

---

![One /24 split into four /26 subnets](../diagrams/subnetting.svg)

*192.168.10.0/24 is divided into four /26 subnets of 64 addresses.*

## 2. Network portion versus host portion

An IPv4 address has 32 bits. A subnet mask divides those bits into two parts:

- **Network bits:** identify the IP network or subnet.
- **Host bits:** identify an individual interface within that subnet.

For example:

- IP address: `192.168.10.25`
- Subnet mask: `255.255.255.0`
- Prefix length: `/24`

`/24` means that the first 24 bits are network bits. The remaining 8 bits are host bits.

The dotted-decimal subnet mask `255.255.255.0` looks like this in binary:

```text
11111111.11111111.11111111.00000000
```

A `1` in the mask marks a network bit. A `0` marks a host bit.

The prefix `/24` is simply a shorter way to write a mask containing 24 consecutive `1` bits.

### Important relationship

| Prefix | Network bits | Host bits |
|---|---:|---:|
| `/24` | 24 | 8 |
| `/25` | 25 | 7 |
| `/26` | 26 | 6 |
| `/27` | 27 | 5 |
| `/28` | 28 | 4 |

The prefix gets larger as more bits are assigned to the network portion. That leaves fewer bits for host addresses.

---

![Subnet mask network and host bits](../diagrams/subnet-mask-bits.svg)

*A /24 mask has 24 network bits and 8 host bits.*

## 3. Start with the easy example: a `/24` network

Consider this configuration:

```text
IP address:  192.168.10.25
Subnet mask: 255.255.255.0
Prefix:      /24
```

With `/24`, the first three octets are the network portion and the final octet is the host portion.

The subnet is:

```text
192.168.10.0/24
```

There are three special things to identify in a subnet:

### A. Network address

The **network address** identifies the subnet itself. The host bits are all `0`.

For this example:

```text
192.168.10.0
```

You do not normally assign this address to an ordinary host.

### B. Broadcast address

The **directed broadcast address** is used to send traffic to all hosts on that IPv4 subnet. The host bits are all `1`.

For this example:

```text
192.168.10.255
```

You do not normally assign this address to an ordinary host either.

### C. Usable host addresses

The ordinary usable host addresses are between the network and broadcast addresses:

```text
192.168.10.1 through 192.168.10.254
```

That gives us:

| Item | Address |
|---|---|
| Network address | `192.168.10.0` |
| First usable host | `192.168.10.1` |
| Last usable host | `192.168.10.254` |
| Broadcast address | `192.168.10.255` |
| Total addresses | 256 |
| Traditionally usable host addresses | 254 |

Why 254 usable addresses? Because this ordinary `/24` subnet contains 256 addresses. We reserve the network address and broadcast address, leaving 254.

For conventional IPv4 subnets, the familiar formula is:

```text
Total addresses = 2^(number of host bits)
Usable host addresses = total addresses - 2
```

For `/24`, there are 8 host bits:

```text
2^8 = 256 total addresses
256 - 2 = 254 usable host addresses
```

There are special cases such as `/31` point-to-point links and `/32` host routes. We will cover those separately; for the normal subnet calculations in this lesson, use the minus-two rule.

---

## 4. What does `/26` mean?

Now let's make the network smaller.

Suppose we take the original `192.168.10.0/24` network and divide it into smaller subnets.

A `/26` prefix means:

- 26 network bits.
- 6 host bits.

Why 6 host bits? An IPv4 address has 32 bits, so `32 - 26 = 6`.

The `/26` subnet mask is:

```text
255.255.255.192
```

In binary:

```text
11111111.11111111.11111111.11000000
```

Notice the final octet: `11000000`.

Using the binary place values from Lesson 02:

```text
128 + 64 = 192
```

That is why the final octet of the mask is `192`.

### How many addresses fit in a `/26`?

There are 6 host bits:

```text
2^6 = 64 total addresses
64 - 2 = 62 traditionally usable host addresses
```

So a `/26` has 64 total addresses and normally 62 usable host addresses.

---

## 5. Divide a `/24` into four `/26` subnets

This is the key visual.

A `/24` contains 256 addresses in its final octet, from `0` through `255`.

Each `/26` subnet contains 64 addresses. Therefore, the subnets begin at intervals of 64:

```text
0, 64, 128, 192
```

That produces four subnets:

| Subnet | Network address | First usable | Last usable | Broadcast |
|---|---|---|---|---|
| 1 | `192.168.10.0/26` | `192.168.10.1` | `192.168.10.62` | `192.168.10.63` |
| 2 | `192.168.10.64/26` | `192.168.10.65` | `192.168.10.126` | `192.168.10.127` |
| 3 | `192.168.10.128/26` | `192.168.10.129` | `192.168.10.190` | `192.168.10.191` |
| 4 | `192.168.10.192/26` | `192.168.10.193` | `192.168.10.254` | `192.168.10.255` |

Each row is a separate subnet. The addresses do not overlap, and together they cover the original `/24` range.

### Visualise the ranges

```text
192.168.10.0      192.168.10.64     192.168.10.128    192.168.10.192
       |                  |                  |                  |
       v                  v                  v                  v
   Subnet 1           Subnet 2           Subnet 3           Subnet 4
   0–63               64–127             128–191            192–255
```

The first number in each block is the network address. The final number is the broadcast address.

---

## 6. The block-size method

You can find subnet ranges without writing out every binary bit.

For masks where the subnet boundary is in the final octet, use:

```text
Block size = 256 - the subnet-mask value in that octet
```

For `/26`, the mask is `255.255.255.192`:

```text
256 - 192 = 64
```

So the block size is 64. Count in steps of 64:

```text
0, 64, 128, 192
```

These are the network-address starting points.

![Block size method for 192.168.10.70/26](../diagrams/block-size-ruler.svg)

*Blocks of 64 in the last octet: 0, 64, 128, 192. Host .70 sits in the 64 block.*

### Worked example: `192.168.10.70/26`

We know:

- IP address: `192.168.10.70`
- Prefix: `/26`
- Subnet mask: `255.255.255.192`
- Block size: `256 - 192 = 64`

The subnet blocks are:

- `0–63`
- `64–127`
- `128–191`
- `192–255`

The host value `70` falls inside the range `64–127`.

Therefore:

| Item | Answer |
|---|---|
| Given IP | `192.168.10.70/26` |
| Network address | `192.168.10.64` |
| First usable host | `192.168.10.65` |
| Last usable host | `192.168.10.126` |
| Broadcast address | `192.168.10.127` |
| Total addresses | 64 |
| Usable host addresses | 62 |

**The process:** Find the block size, list the block boundaries, and identify which block contains the given host value.

---

## 7. Why does the block-size method work?

The block-size method is a shortcut based on binary subnet masks.

For `192.168.10.70/26`, examine the final octet:

```text
IP address: 70  = 01000110
Subnet mask: 192 = 11000000
```

A subnet mask is applied to an IP address using a bitwise AND operation.

The relevant rules are:

| First bit | Second bit | AND result |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Now apply the mask:

```text
IP address:  01000110  (70)
Subnet mask: 11000000  (192)
             --------
Result:      01000000  (64)
```

The network portion is `64`, so the complete network address is:

```text
192.168.10.64
```

You do not need to perform this binary calculation every time once you are comfortable with the block-size method. However, understanding the reason behind the method will help when subnetting becomes more complicated.

---

## 8. How do you know whether two devices are on the same subnet?

Devices with the same first three octets are not necessarily on the same subnet. You must consider the subnet mask or prefix too.

Let's use `/26` again.

![Same subnet check](../diagrams/same-subnet-check.svg)

*192.168.10.70 and .100 on /26 share the 64 block; .70 and .140 do not.*

### Example A: Same subnet

```text
Computer A: 192.168.10.70/26
Computer B: 192.168.10.100/26
```

Both addresses fall inside the `192.168.10.64–192.168.10.127` block.

They are in the same subnet: `192.168.10.64/26`.

### Example B: Different subnets

```text
Computer A: 192.168.10.70/26
Computer B: 192.168.10.130/26
```

Computer A belongs to the `64–127` block.

Computer B belongs to the `128–191` block.

They are in different subnets.

A router or Layer 3 device is needed to route traffic between those subnets, assuming routing and security policies permit it.

**Remember:** Sharing the same switch does not automatically mean two devices are in the same IP subnet. VLANs and IP addressing both matter.

---

## 9. Common prefix lengths to recognise

These are common IPv4 prefixes and their subnet masks.

| Prefix | Subnet mask | Host bits | Total addresses | Traditionally usable hosts |
|---|---|---:|---:|---:|
| `/24` | `255.255.255.0` | 8 | 256 | 254 |
| `/25` | `255.255.255.128` | 7 | 128 | 126 |
| `/26` | `255.255.255.192` | 6 | 64 | 62 |
| `/27` | `255.255.255.224` | 5 | 32 | 30 |
| `/28` | `255.255.255.240` | 4 | 16 | 14 |
| `/29` | `255.255.255.248` | 3 | 8 | 6 |
| `/30` | `255.255.255.252` | 2 | 4 | 2 |

![Common CIDR prefixes](../diagrams/cidr-table.svg)

*Prefix, mask, block size and usable hosts for /24 to /30.*

### The pattern

Every time the prefix increases by one:

- One more bit becomes part of the network portion.
- One fewer bit remains for hosts.
- The number of addresses in each subnet is cut in half.

For example:

- `/24` has 256 addresses.
- `/25` has 128 addresses.
- `/26` has 64 addresses.
- `/27` has 32 addresses.

This is why a larger prefix means a smaller subnet.

---

## 10. A repeatable subnetting checklist

When you are given an IPv4 address and prefix, use this checklist:

1. **Find the subnet mask.** Convert the prefix to its dotted-decimal mask if needed.
2. **Find the host bits.** Calculate `32 - prefix length`.
3. **Find the block size.** In the subnetted octet, calculate `256 - mask value`.
4. **Find the subnet range.** Count by the block size until you find the block containing the given IP.
5. **Identify the network address.** This is the first address in the block.
6. **Identify the broadcast address.** This is the final address in the block.
7. **Find the usable range.** Start one address after the network address and end one address before the broadcast address.
8. **Calculate host capacity.** Use `2^(host bits) - 2` for ordinary IPv4 subnets.

For a `/26`, the subnet mask is `255.255.255.192`, the block size is 64, and each ordinary subnet has 62 usable host addresses.

> **Scope note:** In this lesson, our worked block-size examples place the subnet boundary in the fourth octet. The same principle applies in other octets; we will practise that in a later lesson.

---

## 11. Practical Lab 03 — Investigate an IPv4 subnet safely

You can do this on your own Windows computer. It is a read-only investigation.

### Step 1 — Display your network configuration

Open Command Prompt and run:

```cmd
ipconfig /all
```

Find the active Ethernet or Wi-Fi adapter. Record:

| Field | Your result |
|---|---|
| IPv4 address | |
| Subnet mask | |
| Default gateway | |

### Step 2 — Identify the prefix

Compare the subnet mask with the common masks in this lesson.

For example:

- `255.255.255.0` is `/24`.
- `255.255.255.192` is `/26`.
- `255.255.255.224` is `/27`.

If your mask is not in this table, don't guess. Record it and we can work it out together.

### Step 3 — Calculate the subnet details

Using your IP address and subnet mask, try to identify:

- Network address.
- Broadcast address.
- First usable host.
- Last usable host.
- Total addresses.
- Traditionally usable host addresses.

You do not need to share your actual internal IP details publicly. You can use a made-up example with the same prefix when discussing your work.

### Step 4 — Internship observation

When permitted by your supervisor, look at an approved network diagram or device record and identify the IP address and subnet mask for one endpoint.

Do not change production configurations or run scans for this exercise. The goal is to practise reading and understanding the addressing plan.

---

## 12. Practice exercises

Try these before looking at the answer key.

### Exercise 1

Given:

```text
IP address: 192.168.5.34/24
```

Find:

1. Subnet mask.
2. Network address.
3. Broadcast address.
4. First and last usable host.
5. Number of traditionally usable host addresses.

### Exercise 2

Given:

```text
IP address: 192.168.10.70/26
```

Find:

1. Subnet mask.
2. Block size.
3. Network address.
4. Broadcast address.
5. Usable host range.
6. Number of traditionally usable host addresses.

### Exercise 3

Given:

```text
IP address: 192.168.10.130/26
```

Find:

1. Network address.
2. Broadcast address.
3. Usable host range.

### Exercise 4 — Same subnet or different subnet?

Both addresses use `/26`.

```text
Device A: 192.168.10.70/26
Device B: 192.168.10.100/26
```

Are they in the same subnet? Explain how you know.

### Exercise 5 — Same subnet or different subnet?

Both addresses use `/26`.

```text
Device A: 192.168.10.70/26
Device B: 192.168.10.130/26
```

Are they in the same subnet? Explain how you know.

### Exercise 6 — Host capacity

A subnet uses `/27`.

1. How many host bits are available?
2. How many total addresses are in the subnet?
3. How many traditionally usable host addresses are available?
4. What is the subnet mask?

---

## 13. Practice answer key

Use this section only after attempting the exercises.

### Exercise 1 answers

For `192.168.5.34/24`:

- Subnet mask: `255.255.255.0`
- Network address: `192.168.5.0`
- Broadcast address: `192.168.5.255`
- Usable range: `192.168.5.1–192.168.5.254`
- Total addresses: 256
- Traditionally usable hosts: 254

### Exercise 2 answers

For `192.168.10.70/26`:

- Subnet mask: `255.255.255.192`
- Block size: `256 - 192 = 64`
- Network address: `192.168.10.64`
- Broadcast address: `192.168.10.127`
- Usable range: `192.168.10.65–192.168.10.126`
- Total addresses: 64
- Traditionally usable hosts: 62

### Exercise 3 answers

For `192.168.10.130/26`:

- Network address: `192.168.10.128`
- Broadcast address: `192.168.10.191`
- Usable range: `192.168.10.129–192.168.10.190`

### Exercise 4 answer

They are in the **same subnet**. Both fall inside the `192.168.10.64–192.168.10.127` range, which is `192.168.10.64/26`.

### Exercise 5 answer

They are in **different subnets**. Device A is in `192.168.10.64/26`; Device B is in `192.168.10.128/26`.

### Exercise 6 answers

For `/27`:

- Host bits: `32 - 27 = 5`
- Total addresses: `2^5 = 32`
- Traditionally usable hosts: `32 - 2 = 30`
- Subnet mask: `255.255.255.224`

---

## 14. Knowledge check — Lesson 03

Choose the best answer for each question. Try without looking at the answer key.

### Question 1

What does the `/26` prefix tell you?

- A. 26 host bits
- B. 26 network bits
- C. 26 total addresses
- D. 26 usable hosts

### Question 2

What is the dotted-decimal subnet mask for `/26`?

- A. `255.255.255.0`
- B. `255.255.255.128`
- C. `255.255.255.192`
- D. `255.255.255.224`

### Question 3

How many host bits does `/26` leave?

- A. 4
- B. 6
- C. 8
- D. 26

### Question 4

How many total IPv4 addresses are in an ordinary `/26` subnet?

- A. 16
- B. 32
- C. 62
- D. 64

### Question 5

How many traditionally usable host addresses are in an ordinary `/26` subnet?

- A. 60
- B. 62
- C. 64
- D. 126

### Question 6

What is the block size for a `/26` when the subnet boundary is in the fourth octet?

- A. 16
- B. 32
- C. 64
- D. 128

### Question 7

What is the network address for `192.168.10.70/26`?

- A. `192.168.10.0`
- B. `192.168.10.64`
- C. `192.168.10.70`
- D. `192.168.10.128`

### Question 8

What is the broadcast address for `192.168.10.70/26`?

- A. `192.168.10.63`
- B. `192.168.10.126`
- C. `192.168.10.127`
- D. `192.168.10.255`

### Question 9

Are `192.168.10.70/26` and `192.168.10.100/26` in the same subnet?

- A. Yes, both are in `192.168.10.64/26`
- B. No, they are in different `/26` subnets
- C. Only if they use the same switch
- D. It is impossible to tell from the information given

### Question 10

Are `192.168.10.70/26` and `192.168.10.130/26` in the same subnet?

- A. Yes, because the first three octets match
- B. Yes, because both use `/26`
- C. No, they belong to different `/26` subnets
- D. No, because `/26` is an invalid prefix

### Knowledge check answer key

1. B — `/26` means the first 26 bits are network bits.
2. C — The `/26` mask is `255.255.255.192`.
3. B — `32 - 26 = 6` host bits.
4. D — `2^6 = 64` total addresses.
5. B — `64 - 2 = 62` traditionally usable host addresses.
6. C — `256 - 192 = 64`.
7. B — The address 70 falls in the 64–127 block.
8. C — The final address in the 64–127 block is 127.
9. A — Both IPs fall in the 64–127 block.
10. C — `.70` is in the 64–127 block; `.130` is in the 128–191 block.

---

## 15. Lesson summary

The important ideas from this lesson are:

- Subnetting divides a larger IP network into smaller networks.
- A subnet mask separates network bits from host bits.
- The prefix length tells you how many network bits there are.
- The network address identifies the subnet.
- The broadcast address is the final address in a conventional IPv4 subnet.
- Usable host addresses sit between the network and broadcast addresses.
- For ordinary IPv4 subnets, total addresses are `2^(host bits)` and traditionally usable hosts are `2^(host bits) - 2`.
- The block-size method helps identify subnet ranges quickly.
- Two devices can share the same first three octets and still belong to different subnets.

### The `/26` facts to remember

| Item | Value |
|---|---|
| Prefix | `/26` |
| Subnet mask | `255.255.255.192` |
| Host bits | 6 |
| Block size in the fourth octet | 64 |
| Total addresses | 64 |
| Traditionally usable hosts | 62 |

---

## 16. YouTube teaching script — Subnetting from absolute zero

**Suggested runtime:** 6–8 minutes  
**Format:** Talking head, simple diagrams, on-screen calculations, jump cuts.

### [INTRO — Camera on]

Welcome back to my CCNA 200-301 journey, where I'm teaching myself networking and sharing what I learn along the way.

Today we're tackling subnetting.

Yes, subnetting. The topic that makes perfectly reasonable adults stare at a spreadsheet like it personally betrayed them.

But we're starting from absolute zero. No magical leaps, no skipping steps, and absolutely no pretending that `255.255.255.192` is a normal thing to casually say at dinner.

Let's get into it.

### 1. What is subnetting?

Subnetting is the process of dividing a larger IP network into smaller networks called subnets.

Imagine a company network with workstations, servers, printers and other devices. Instead of keeping everything in one large network, we can divide devices into smaller logical networks.

This helps us organise addressing, use IP space more efficiently, and control communication between different groups.

Think of it like dividing a big suburb into smaller neighbourhoods. The subnet mask tells your computer where one neighbourhood ends and another begins.

And unlike your actual neighbourhood, this one has a very specific mathematical boundary.

### 2. Network bits and host bits

An IPv4 address contains 32 bits.

A subnet mask divides those bits into two sections: the network portion and the host portion.

Let's use `192.168.10.25/24`.

The `/24` means 24 bits identify the network. That leaves 8 bits for hosts.

The subnet mask is `255.255.255.0`.

The ones in the binary mask represent network bits, and the zeros represent host bits.

In other words, the mask tells your computer which part of the address is the network and which part identifies the device.

### 3. Network, broadcast and usable addresses

Let's start with a simple `/24` network: `192.168.10.0/24`.

The network address is `192.168.10.0`. It identifies the subnet itself.

The broadcast address is `192.168.10.255`. It is used to reach all hosts on that IPv4 subnet.

The usable addresses are in between: `192.168.10.1` through `192.168.10.254`.

That gives us 256 total addresses, with 254 traditionally usable for hosts.

Why subtract two? Because the network and broadcast addresses are not assigned to ordinary hosts.

So, for normal IPv4 subnet calculations, remember: total addresses equals two to the power of the number of host bits, and usable hosts is total minus two.

### 4. Let's split the network into `/26` subnets

Now comes the fun part. We're taking that `/24` and dividing it into smaller `/26` networks.

A `/26` has 26 network bits. Since IPv4 has 32 bits, that leaves 6 host bits.

Six host bits give us 64 total addresses. Subtract two and we get 62 traditionally usable addresses.

The subnet mask for `/26` is `255.255.255.192`.

Now here's the shortcut: the block size is 256 minus 192, which equals 64.

So our subnet ranges start at zero, then 64, then 128, then 192.

We now have four subnets:

- Zero to 63.
- 64 to 127.
- 128 to 191.
- 192 to 255.

The first number in each range is the network address, and the last number is the broadcast address.

That's the basic pattern.

### 5. A worked example

Let's say a device has the address `192.168.10.70/26`.

Our block size is 64, so we list the ranges: zero to 63, 64 to 127, 128 to 191, and 192 to 255.

Where does 70 fit?

It fits between 64 and 127.

Therefore, the network address is `192.168.10.64`, and the broadcast address is `192.168.10.127`.

The usable range is `192.168.10.65` through `192.168.10.126`.

And there we go. We found the subnet without individually converting every bit.

Math has finally decided to cooperate.

### 6. Are two devices on the same subnet?

Let's compare two devices.

Device A is `192.168.10.70/26`.

Device B is `192.168.10.100/26`.

Both fall within the 64-to-127 range, so they're in the same subnet.

Now let's change Device B to `192.168.10.130/26`.

That address falls in the 128-to-191 range. So now they're in different subnets.

Notice that both devices still start with `192.168.10`.

This is why you cannot just look at the first three octets and assume two devices share a subnet. The subnet mask matters.

### 7. Recap

Let's recap.

Subnetting divides a larger network into smaller networks.

The subnet mask tells us which bits belong to the network and which belong to hosts.

The network address identifies the subnet.

The broadcast address is the final address in a conventional IPv4 subnet.

And the usable host range sits between those two addresses.

For a `/26`, the mask is `255.255.255.192`, the block size is 64, and there are 62 traditionally usable host addresses.

That's subnetting at its foundation.

### [OUTRO — Camera on]

And that's today's lesson!

Next, we'll keep building on subnetting and practise more prefix lengths and address ranges until calculating them becomes second nature.

Remember: don't just memorise the answer. Understand why the answer is correct.

I'll see you in the next lesson. And please, be kind to your subnet mask. It has boundaries.

**[CUT TO BLACK]**

## Python networking connection

This is our first direct connection to the Python networking track.

Python includes the `ipaddress` module, which can calculate subnet details and check whether a host belongs to a network. Once you've finished the manual exercises, try this small validation example:

```python
from ipaddress import ip_address, ip_interface

interface = ip_interface("192.168.10.70/26")
network = interface.network

print("Network:", network.network_address)
print("Broadcast:", network.broadcast_address)
print("Prefix:", network.prefixlen)
print("Total addresses:", network.num_addresses)

other_host = ip_address("192.168.10.120")
print("Same subnet:", other_host in network)
```

First calculate the result by hand. Then run the code and compare your answer.

## Recommended video

**Jeremy's IT Lab — Subnetting**  
[Find the subnetting lesson on YouTube](https://www.youtube.com/results?search_query=Jeremy%27s+IT+Lab+CCNA+subnetting+block+size)

Watch this after the practical exercises. Pause before each calculation and try to find the network and broadcast addresses yourself.

## Before you move on

- [ ] I can explain the difference between network bits and host bits.
- [ ] I can calculate the block size for `/26` and `/27`.
- [ ] I can find network, broadcast and usable host addresses.
- [ ] I can tell whether two devices share the same subnet.
- [ ] I completed the exercises before checking them with Python.

**Next lesson:** IPv6 addressing.

---

*CCNA 200-301 v2.0 · Lesson 03 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 13–15
- **Related lecture(s):** Subnetting (Parts 1–3)
- **Related lab(s):** VLSM (Day 15)
- **Alignment:** Strong match, with different lab depth

Jeremy’s VLSM lab extends beyond PacketPath WB-03’s /24-to-four-/26 exercise. Do both: first master the PacketPath fixed-size subnet exercise, then attempt Jeremy’s VLSM lab without notes.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
