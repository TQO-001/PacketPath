# CCNA 200-301 v2.0 — Lesson 12: DHCPv4: Client, Server and Relay

> **Lesson 12** · Beginner · Network Infrastructure  
> **Learning approach:** Practical learning, from beginner to exam-ready.

DHCP automatically supplies IPv4 configuration. Learn the lease exchange, the role of a relay agent and how to diagnose a client that never receives a lease.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why DHCPv4: Client, Server and Relay matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding DHCPv4: Client, Server and Relay

The common DHCPv4 exchange is Discover, Offer, Request, Acknowledge (DORA). A client begins without a normal lease and broadcasts a Discover. The server offers an address and options. The client requests the offer, and the server acknowledges the lease. Broadcasts do not normally cross routers, so a router interface can use `ip helper-address` to relay DHCP requests to a remote server. Cisco IOS can also provide a DHCP pool in a lab. Protect networks with DHCP snooping so untrusted ports cannot act as legitimate DHCP servers.

![DHCP DORA](../diagrams/dhcp-dora.svg)

*Discover, Offer, Request, Acknowledge between client and server.*

## 2. Let's work through an example

A client VLAN has no DHCP server locally. The router’s VLAN interface relays requests to a central DHCP server. If the helper address or return routing is wrong, the client may never complete DORA.

## 3. DHCPv4 basics

Dynamic Host Configuration Protocol for IPv4 automatically supplies host configuration such as address, subnet mask, default gateway, DNS server and lease duration.

A common DHCP exchange is remembered as DORA:

1. **Discover:** client looks for a DHCP server.
2. **Offer:** server proposes an address and options.
3. **Request:** client requests the offered address.
4. **Acknowledgement:** server confirms the lease.

DHCP uses UDP ports 67 (server) and 68 (client). A client initially broadcasts because it may not yet know its address or the server.

![DHCP relay](../diagrams/dhcp-relay.svg)

*A router with ip helper-address forwards client broadcasts to a remote DHCP server.*

## 4. DHCP server, client and relay

A DHCP server allocates addresses from a scope/pool. A client requests configuration. A DHCP relay forwards DHCP messages between a client subnet and a server on another subnet. Routers do not normally forward local broadcasts by default, so relay is needed when the server is not on the client's local subnet.

Example IOS relay on the client-facing Layer 3 interface:

```text
interface vlan 10
 ip helper-address 192.0.2.50
```

The actual server address and interface must match the approved design. `ip helper-address` forwards selected UDP broadcasts; it is not a generic “fix all DHCP” command.

## 5. DHCP troubleshooting

Check:

- Is the client port/VLAN correct and link up?
- Does the client receive an address, mask, gateway and DNS option?
- Is the scope exhausted?
- Are exclusions and reservations correct?
- Is the relay configured on the correct client-facing interface?
- Can the relay reach the server and can replies return?
- Are DHCP snooping or ACLs affecting the exchange?

Windows:

```cmd
ipconfig /all
ipconfig /release
ipconfig /renew
```

Only run release/renew on your own test endpoint or with approval; it interrupts that endpoint's current lease.

IOS:

```text
show ip dhcp binding
show ip dhcp pool
show ip interface vlan 10
show running-config | include helper-address
```

## 6. Cisco CLI / useful commands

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 7. Practical Lab 12 — DHCPv4: Client, Server and Relay

Now let's put the idea into practice.

In Packet Tracer, configure a DHCP pool for one subnet, then move the server to a different subnet and configure a relay on the client gateway. Renew the client lease and verify the binding.

## 8. What can go wrong?

No lease: check VLAN, link, DHCP discover path, relay/helper, server pool availability, exclusions and return route. Wrong gateway/DNS: inspect pool options. Duplicate address: inspect static assignments and lease database.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 9. Knowledge check — Lesson 12

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What do the letters DORA represent?

<details><summary>Reveal answer and explanation</summary>

Discover, Offer, Request, Acknowledgement.

</details>

### Question 2

Which UDP ports are commonly used by DHCPv4?

<details><summary>Reveal answer and explanation</summary>

UDP 67 server and UDP 68 client.

</details>

### Question 3

What does a DHCP relay do?

<details><summary>Reveal answer and explanation</summary>

Forwards DHCP messages between client and server subnets.

</details>

### Question 4

What is the main purpose of DHCPv4: Client, Server and Relay?

<details><summary>Reveal answer and explanation</summary>

Explain DORA, configure/verify a lab DHCP relay, and troubleshoot client/server/relay issues.

</details>

### Question 5

Which commands or configuration evidence help you verify DHCPv4: Client, Server and Relay?

<details><summary>Reveal answer and explanation</summary>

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

### Question 6

A fault occurs while working with DHCPv4: Client, Server and Relay. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

No lease: check VLAN, link, DHCP discover path, relay/helper, server pool availability, exclusions and return route. Wrong gateway/DNS: inspect pool options. Duplicate address: inspect static assignments and lease database.

</details>

## 10. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **DHCPv4: Client, Server and Relay**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can parse a DHCP lease export or validate a list of reserved addresses. Do not write a script that changes DHCP scope settings during this lesson.

## Recommended video

**Jeremy’s IT Lab — DHCP**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=DHCP+DORA+relay+Cisco+IOS+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

A network can have perfectly good switches and still fail because clients cannot get an address or resolve a name. That's why DHCP and DNS matter.

DHCP automatically gives a client its IP configuration. Remember DORA: Discover, Offer, Request, Acknowledgement. If the DHCP server is on another subnet, a router or Layer 3 switch can relay the requests using an IP helper address.

DNS translates names into useful records. A maps to IPv4, AAAA maps to IPv6, CNAME is an alias, MX identifies mail exchangers, NS identifies name servers and PTR supports reverse lookup.

HSRP and VRRP help prevent a single default-gateway failure by providing a virtual gateway across multiple routers. Learn to read which device is active or master and whether the group is healthy.

When troubleshooting, separate IP reachability from name resolution. The internet is not broken just because one DNS record is having a dramatic day. Next, NAT, PAT and VPNs.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 12 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 39
- **Related lecture(s):** DHCP
- **Related lab(s):** DHCP
- **Alignment:** Strong match

Jeremy’s DHCP lab complements PacketPath’s DORA, IOS DHCP pool and relay coverage. Complete both and practise reading the client, server and relay evidence.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
