# CCNA 200-301 v2.0 — Lesson 9: IPv4 Client Configuration and Reachability

> **Lesson 09** · Beginner · Network Infrastructure  
> **Learning approach:** Practical learning, from beginner to exam-ready.

A host needs more than an IP address. The address, prefix, default gateway and DNS settings must make sense together.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why IPv4 Client Configuration and Reachability matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding IPv4 Client Configuration and Reachability

Private IPv4 ranges are `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is not the same as routing. DHCP can provide IP configuration automatically, but static configuration is also common for infrastructure. Check address, mask, gateway, DNS and route table as a set.

![Reachability test ladder](../diagrams/reachability-ladder.svg)

*Ping loopback, own IP, gateway, remote IP then name.*

## 2. Let's work through an example

If a workstation has `169.254.x.x/16`, it may have assigned itself an APIPA/link-local IPv4 address after failing to receive a DHCP lease. It usually cannot reach normal routed networks until valid configuration is restored.

![ARP request and reply](../diagrams/arp-flow.svg)

*Computer A broadcasts an ARP request and Computer B replies with its MAC address.*

## 3. Practical investigation on a client

Windows:

```cmd
ipconfig /all
getmac /v
arp -a
ping <approved-destination>
```

Linux:

```bash
ip link
ip address
ip neigh
ethtool <interface>
```

Do not assume a link light proves end-to-end connectivity. It only gives limited evidence about the physical link.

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 09 — IPv4 Client Configuration and Reachability

Now let's put the idea into practice.

Inspect your own computer’s active adapter. Write down IPv4 address, prefix/mask, gateway and DNS. Test gateway reachability and DNS resolution separately. Do not publish your real IP configuration.

## 6. What can go wrong?

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 9

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Why should DNS be tested separately from IP reachability?

<details><summary>Reveal answer and explanation</summary>

IP connectivity can work while name resolution is broken.

</details>

### Question 2

What is the main purpose of IPv4 Client Configuration and Reachability?

<details><summary>Reveal answer and explanation</summary>

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS.

</details>

### Question 3

Which commands or configuration evidence help you verify IPv4 Client Configuration and Reachability?

<details><summary>Reveal answer and explanation</summary>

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

### Question 4

A fault occurs while working with IPv4 Client Configuration and Reachability. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **IPv4 Client Configuration and Reachability**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Use `ipaddress` to validate an address/prefix and `subprocess` only to read local command output in your own machine. Keep the script read-only.

## Recommended video

**Jeremy’s IT Lab — IPv4 Addressing / Life of a Packet**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=IPv4+configuration+gateway+DNS+troubleshooting>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 09 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 8 and 12; DHCP context on Day 39
- **Related lecture(s):** IPv4 Addressing (Part 2); Life of a Packet; DHCP
- **Related lab(s):** Configuring IPv4 Addresses (Day 8); Life of a Packet (Day 12)
- **Alignment:** Partial match

Jeremy’s Day 8 and Day 12 support host addressing and packet flow, but the published outline does not list a dedicated client-troubleshooting lab. Use PacketPath WB-09 as the main diagnostic exercise.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
