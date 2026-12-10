# CCNA 200-301 v2.0 — Lesson 1: Understanding How Networks Work

> **Lesson 01** · Beginner · Network fundamentals  
> **Learning approach:** Practical learning, from beginner to exam-ready.

The goal of this course is to become a competent network engineer who can also pass the CCNA—not simply memorise enough answers to pass an exam.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain what a computer network is.
2. Differentiate between switches, routers and firewalls.
3. Understand MAC addresses and IP addresses.
4. Explain how information travels between devices.
5. Understand the difference between Layer 2 and Layer 3.
6. Perform basic network investigations.

---

## 1. What is a computer network?

A computer network is simply a collection of devices that can communicate with each other.

Imagine an internship environment. You might have:

- Engineering workstations.
- Industrial PCs.
- PLCs (Programmable Logic Controllers).
- HMIs (Human-Machine Interfaces).
- Servers.
- Printers.
- Network switches.
- Routers and firewalls.

All these devices potentially need to communicate.

For example, an engineer sits at a workstation and wants to access information from an industrial server. The workstation sends information through the network, and the server receives it.

![Enterprise network overview](../diagrams/network-foundations.svg)

*Workstations, printer and AP connect to a switch; the switch connects to a router and firewall leading to the internet; a server sits beside the switch.*

That's networking. The interesting part is understanding *how* that communication happens.


## 2. The four devices you must understand

![Four common network devices](../diagrams/device-roles.svg)

*A switch connects devices in a LAN, a router connects IP networks, a firewall enforces traffic rules, and a wireless access point connects Wi-Fi clients.*


### A. Switches

**A switch connects devices within a local network.**

Imagine a switch with 24 Ethernet ports. You connect 10 computers to it. Those computers can communicate with each other through the switch, provided the relevant network configuration allows it.

But how does a switch know where to send information?

It learns **MAC addresses**.

Every network interface has a MAC address, which is a hardware-level identifier.

Example:

```text
00:1A:2B:3C:4D:5E
```

A switch learns which MAC addresses are reachable through which physical ports. It maintains something called a **MAC address table**.

For example:

| MAC address | Switch port |
|---|---|
| AA:AA:AA:AA:AA:01 | Gi1/0/1 |
| BB:BB:BB:BB:BB:02 | Gi1/0/2 |
| CC:CC:CC:CC:CC:03 | Gi1/0/3 |

When a frame arrives, the switch examines its destination MAC address and uses its table to determine where to forward it.

![Switch MAC address table](../diagrams/switch-mac-table.svg)

*Three computers on ports Gi1/0/1-3 and the MAC table the switch builds.*

### B. Routers

**A router connects different IP networks.**

Switches primarily handle communication within Layer 2 networks. Routers allow traffic to travel between different IP networks.

For example, you have two networks:

- Network A: `192.168.10.0/24`
- Network B: `192.168.20.0/24`

A computer in Network A wants to communicate with a server in Network B. A router can forward traffic between those networks.

It makes forwarding decisions using its **routing table**.

![Router connecting two networks](../diagrams/router-two-networks.svg)

*A router joins 192.168.10.0/24 and 192.168.20.0/24.*

### C. Firewalls

**A firewall controls network traffic according to security policies.**

For example, a firewall might allow an engineering workstation to access a particular server but prevent other devices from accessing it.

Think of it as a security checkpoint. It evaluates traffic against configured rules and determines whether that traffic should be allowed or denied.

![Firewall policy](../diagrams/firewall-policy.svg)

*A firewall allows the engineering workstation to reach the server but denies other devices.*

### D. Wireless Access Points (APs)

**An access point connects wireless devices to a network.**

Your laptop connects using Wi-Fi rather than an Ethernet cable. The access point bridges wireless clients into the wired infrastructure.

![Wireless access point](../diagrams/ap-bridge.svg)

*A wireless AP bridges Wi-Fi clients into the wired switch.*

---

## 3. MAC addresses versus IP addresses

This is one of the most important distinctions in networking.

Let's take a computer as an example. It has:

- A MAC address: `AA:BB:CC:DD:EE:FF`
- An IP address: `192.168.10.10`

These addresses serve different purposes.

| MAC address | IP address |
|---|---|
| Identifies a network interface at Layer 2 | Identifies an IP interface and its network location |
| Used for local Ethernet delivery | Used for IP communication between networks |
| Usually assigned to the network interface | Configured manually or assigned through DHCP |
| 48 bits for standard Ethernet MAC | 32 bits for IPv4 |

One important thing:

**MAC addresses and IP addresses are not interchangeable.**

A switch uses MAC addresses to forward Ethernet frames. A router uses IP addresses to forward packets between networks.

We'll explore why this distinction matters when we get to VLANs and routing.

## 4. What happens when one computer sends information to another?

Let's work through an example.

Imagine:

| Device | IP address |
|---|---|
| Computer A | 192.168.10.10 |
| Computer B | 192.168.10.20 |

Both computers are connected to the same switch and belong to the same IP subnet.

Computer A wants to send information to Computer B.

![Ethernet frame across a switch](../diagrams/frame-same-subnet.svg)

*Computer A sends a frame with destination MAC BBB and source MAC AAA through a switch to Computer B.*

### Step 1 — Computer A identifies the destination

It checks the destination IP address.

### Step 2 — It determines whether Computer B is on the same network

Because both computers are in `192.168.10.0/24`, they are on the same subnet.

Don't worry about understanding `/24` yet. We'll dedicate a full lesson to subnetting.

### Step 3 — Computer A discovers Computer B's MAC address

It uses a protocol called **ARP (Address Resolution Protocol)**.

ARP asks:

> Who has IP address 192.168.10.20? Tell 192.168.10.10.

Computer B responds with its MAC address.

![ARP request and reply](../diagrams/arp-flow.svg)

*Computer A broadcasts an ARP request and Computer B replies with its MAC address.*

### Step 4 — Computer A sends an Ethernet frame

The frame contains:

- Source MAC: Computer A's MAC.
- Destination MAC: Computer B's MAC.
- Payload: The information being transmitted.

### Step 5 — The switch forwards the frame

The switch checks its MAC address table and forwards the frame through the appropriate port.

### Step 6 — Computer B receives the information

Communication has occurred!

### What if Computer B is on another network?

Now let's change the destination.

| Device | IP address |
|---|---|
| Computer A | 192.168.10.10 |
| Server B | 192.168.20.20 |
| Default gateway | 192.168.10.1 |

Computer A recognises that Server B belongs to a different network.

Instead of sending the Ethernet frame directly to Server B, Computer A sends it to its **default gateway**.

The router receives the packet and determines where it needs to go next.

![Routing through a default gateway](../diagrams/routing-via-gateway.svg)

*A PC on 192.168.1.0/24 reaches a server on 172.16.1.0/24 through a router.*

Notice something important:

The destination IP remains Server B's IP address during ordinary routing, but the Ethernet frame is addressed to the router on the local network.

This distinction is essential to understanding routing.

---

## 5. Layers 2 and 3

You'll hear these terms constantly during your internship.

| Layer | Name | Main responsibility |
|---|---|---|
| Layer 1 | Physical | Transmits electrical, optical or radio signals |
| Layer 2 | Data Link | Ethernet frames and MAC addresses |
| Layer 3 | Network | IP packets and routing |

For now, remember:

![Layers 1, 2 and 3](../diagrams/osi-123-cards.svg)

*Layer 1 physical, Layer 2 data link, Layer 3 network.*

### Layer 1 — Physical

Cables, fibre, connectors, physical ports and signals.

### Layer 2 — Data Link

MAC addresses, Ethernet frames, switches and VLANs.

### Layer 3 — Network

IP addresses, packets, routers and routing tables.

We will eventually study all seven OSI layers, but first you should properly understand the first three.

---

## 6. Practical Lab 01 — Investigating your own computer

Now let's get our hands dirty.

You don't need Packet Tracer or a physical Cisco switch yet. We're going to investigate the network configuration of your own computer.

> **Read-only practical exercise**

### Step 1 — Open Command Prompt

On Windows:

1. Press `Windows + R`.
2. Type `cmd`.
3. Press Enter.

### Step 2 — Display your network configuration

Run:

```cmd
ipconfig /all
```

This displays the network configuration of your computer.

Look for these fields:

| Field | What it tells you |
|---|---|
| IPv4 Address | Your computer's IPv4 address |
| Subnet Mask | Determines the size of your IP network |
| Default Gateway | Where traffic for other networks is sent |
| Physical Address | Your network adapter's MAC address |
| DNS Servers | Servers used to resolve domain names |
| DHCP Enabled | Whether IP configuration is obtained through DHCP |

### Step 3 — Investigate your network interfaces

Run:

```cmd
getmac /v
```

This displays the MAC addresses associated with your network adapters.

You might see multiple adapters because computers can have Ethernet, Wi-Fi, Bluetooth or virtual network interfaces.

### Step 4 — Investigate your routing table

Run:

```cmd
route print -4
```

This shows your IPv4 routing table.

Don't worry if you don't understand the output yet. We will revisit it when we study routing.

### Step 5 — Investigate ARP

Run:

```cmd
arp -a
```

This displays your computer's ARP cache. It contains known mappings between IPv4 addresses and MAC addresses.

This will become especially useful when we investigate how devices communicate through switches.

> **Safety note:** These commands are for your own computer. At your internship, only investigate production equipment using commands and access methods approved by your supervisor. Don't change switch configurations or run network scans as part of this exercise.

---

## 7. Knowledge check — Lesson 1

Try answering these questions before looking at the answer key.

### Question 1

Which device primarily connects devices within a local Layer 2 network?

A. Router  
B. Switch  
C. Firewall  
D. DNS server

### Question 2

Which address does a traditional Layer 2 switch use to forward Ethernet frames?

A. IP address  
B. Subnet mask  
C. MAC address  
D. Default gateway

### Question 3

Which device forwards traffic between different IP networks?

A. Access point  
B. Layer 2 switch  
C. Router  
D. Hub

### Question 4

What does ARP help a computer discover?

A. A domain name  
B. The MAC address associated with an IPv4 address  
C. The default route  
D. The DNS server password

### Question 5

Computer A is `192.168.10.10/24`. Computer B is `192.168.20.10/24`. What does A normally need to reach B?

A. A different MAC address only  
B. A default gateway/router  
C. A new Ethernet cable  
D. A DNS record

### Question 6

Which command on Windows displays your IP address, subnet mask and default gateway?

A. `show vlan brief`  
B. `ipconfig /all`  
C. `arp -d`  
D. `getmac /s`

<details>
<summary><strong>Answer key and explanations</strong></summary>

1. **B — Switch.** A Layer 2 switch forwards Ethernet frames using MAC addresses.
2. **C — MAC address.** The switch learns MAC addresses and associates them with switch ports.
3. **C — Router.** A router uses its routing table to forward IP packets between networks.
4. **B — The MAC address associated with an IPv4 address.** ARP resolves IPv4 addresses to MAC addresses on the local network.
5. **B — A default gateway/router.** These addresses belong to different `/24` networks, so A needs a router to reach B.
6. **B — `ipconfig /all`.** This displays detailed Windows network adapter configuration.

</details>

---

## 8. Your first internship challenge

During your next opportunity to observe network equipment at work, try to identify:

- One switch.
- One router or Layer 3 switch.
- One firewall.
- One endpoint device.
- One example of a network connection between two devices.

Don't change anything. Just identify what each device does and how it fits into the network topology.

This is how we will approach networking: understand what the equipment is doing, not just which command configures it.

## Python networking connection

We're not turning today's lesson into a coding exercise. First, understand what a network does. Later, we'll use Python to inspect IP addresses, work with network data and automate selected tasks in a safe lab. The networking knowledge comes first; Python will help us apply it.

## Recommended video

**Jeremy's IT Lab — Network Devices and Basic Networking Concepts**  
[Find the lesson video on YouTube](https://www.youtube.com/results?search_query=Jeremy%27s+IT+Lab+CCNA+network+devices+fundamentals)

Watch this after completing the lesson. Treat the video as a second explanation, not a replacement for the practical work.

## YouTube teaching script

**[INTRO — camera on]**

Welcome to lesson one of my CCNA journey. Today we're answering a deceptively simple question: how does a network actually work? We have switches, routers, firewalls and access points. They're not just expensive blinking furniture. Each one has a job.

**[CUT — show the network diagram]**

A switch connects devices in a local network. A router moves traffic between IP networks. A firewall applies security rules. And an access point lets wireless devices join the network. Simple enough. But now we need to understand how the devices actually communicate.

**[DEMO — show the MAC and IP comparison]**

A MAC address is used for local Ethernet delivery. An IP address helps identify where a device belongs in an IP network. They're not interchangeable. This is one of those things that seems obvious until you start troubleshooting and suddenly the entire network is looking at you like you owe it money.

**[DEMO — show the two-computer example]**

When two computers are on the same subnet, the sender uses ARP to discover the destination's MAC address, then sends an Ethernet frame through the switch. When the destination is on another network, the sender uses its default gateway. That's the basic idea behind routing.

**[RECAP — camera on]**

Today we covered what a network is, the main devices, MAC addresses versus IP addresses, how local and remote communication work, and the first three OSI layers. I also investigated my own computer using `ipconfig`, `getmac`, `route print` and `arp`.

Next lesson, we're getting into IPv4 addressing and binary. Because apparently counting to 255 wasn't difficult enough, we're going to do it in ones and zeroes.

**[OUTRO]**

That's lesson one. See you in the next one.

---

## How we will study

We won't move forward just because we've finished reading a lesson. You'll need to understand the concepts and demonstrate that understanding through practical exercises.

**Next lesson:** IPv4 addressing and subnetting from absolute zero.

**Your first assignment:** Complete the six knowledge-check questions and run `ipconfig /all` on your computer. Record your IPv4 address, subnet mask, default gateway, physical address and DNS servers. You do not need to share public or sensitive network details; private addresses and redacted output are enough for discussion.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 1
- **Related lecture(s):** Network Devices
- **Related lab(s):** Intro to Packet Tracer
- **Alignment:** Strong match

Use Jeremy’s Day 1 Packet Tracer introduction to get comfortable placing devices and making links. Then complete PacketPath WB-01 as an independent network-identification exercise.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
