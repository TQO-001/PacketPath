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

![DHCPv4: Client, Server and Relay diagram](../diagrams/dhcp-dora.svg)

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
