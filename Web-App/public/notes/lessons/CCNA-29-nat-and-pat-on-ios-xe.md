# CCNA 200-301 v2.0 — Lesson 29: NAT and PAT on IOS XE

> **Lesson 29** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

NAT translates IP addressing between network realms. PAT allows many internal hosts to share an outside address by tracking transport ports.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why NAT and PAT on IOS XE matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding NAT and PAT on IOS XE

NAT translates addresses; PAT (NAT overload) also uses transport-layer port numbers to distinguish many inside sessions sharing an outside IPv4 address. IOS XE uses inside and outside interface roles. A translation can be static, dynamic from a pool or overload/PAT. NAT is not a security policy by itself: a firewall or ACL is still needed to control allowed traffic. Verify translations and statistics rather than assuming a configured rule works.

![NAT overload (PAT)](../diagrams/nat.svg)

*Inside hosts share one public IP using different source ports.*

## 2. Let's work through an example

Inside host `10.10.10.20` connects to an internet service. The router translates its private source to an outside public address and records the transport mapping. Another host can share that public address through a different source port.

## 3. What is NAT?

Network Address Translation modifies IP address information as packets pass through a device. IPv4 NAT is commonly used to connect private-addressed networks to public networks and to map addresses between address spaces.

Private IPv4 ranges defined in RFC 1918 are:

- `10.0.0.0/8`
- `172.16.0.0/12`
- `192.168.0.0/16`

These addresses are not globally routed on the public internet. NAT is widely used, but private addressing does not itself provide security.

## 4. NAT types

- **Static NAT:** fixed one-to-one mapping between an inside local and inside global address.
- **Dynamic NAT:** maps addresses from a pool, usually temporarily.
- **PAT (NAT overload):** maps many inside addresses to one or a smaller number of global addresses by distinguishing sessions with transport-layer port numbers.

PAT is commonly used in home and enterprise internet edge designs.

![NAT address terms](../diagrams/nat-terms.svg)

*Inside local, inside global, outside local and outside global.*

## 5. NAT terminology

- **Inside local:** address of an inside host as seen on the inside network.
- **Inside global:** address representing that host to the outside network.
- **Outside global:** actual address of the outside destination.
- **Outside local:** address of the outside destination as represented to the inside network (often identical to outside global in simple cases).

## 6. IOS PAT lab example

This simplified example is for an isolated lab router. Interface names, addresses and ACLs must match the lab topology.

```text
access-list 1 permit 192.168.10.0 0.0.0.255
interface gigabitEthernet 0/0
 ip nat inside
interface gigabitEthernet 0/1
 ip nat outside
ip nat inside source list 1 interface gigabitEthernet 0/1 overload
```

The ACL identifies inside source addresses eligible for translation. The inside/outside interface roles tell NAT where translation applies. `overload` enables PAT.

## 7. Verification and troubleshooting

```text
show ip nat translations
show ip nat statistics
show access-lists
show ip interface brief
```

Check the ACL match, inside/outside designation, routing, interface state, translation table and return traffic. NAT does not create a route and does not automatically allow traffic through a firewall policy.

## 8. Cisco CLI / useful commands

```text
show ip nat translations
show ip nat statistics
show running-config | include ip nat
```
Example PAT pattern (lab only):
```text
access-list 1 permit 10.10.10.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 9. Practical Lab 29 — NAT and PAT on IOS XE

Now let's put the idea into practice.

Build a two-interface router lab with one inside private subnet and one outside test network. Configure PAT and test a connection from a client to a simulated remote host. Inspect translations.

### Extended lab

In Packet Tracer or an isolated IOS lab, configure a small inside network and a simulated outside link. Apply a PAT configuration using only documentation addresses. Generate permitted test traffic and inspect the NAT translation table. Then inspect an IPsec VPN diagram and identify the two tunnel endpoints and protected networks. Do not attempt to configure or test a real organisation's VPN without explicit authorisation.

## 10. What can go wrong?

No translation: verify inside/outside roles, ACL match, route, interface status and traffic direction. Translation exists but sessions fail: check return path and security policy. Do not mistake NAT for a firewall.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 11. Knowledge check — Lesson 29

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does static NAT provide?

<details><summary>Reveal answer and explanation</summary>

A fixed one-to-one address mapping.

</details>

### Question 2

What does PAT use to distinguish multiple sessions?

<details><summary>Reveal answer and explanation</summary>

Transport-layer port numbers (along with addresses/protocol context).

</details>

### Question 3

What does `overload` enable in the IOS PAT example?

<details><summary>Reveal answer and explanation</summary>

Port Address Translation, allowing multiple inside hosts to share an address.

</details>

### Question 4

Name two private IPv4 ranges.

<details><summary>Reveal answer and explanation</summary>

Any two of `10/8`, `172.16/12`, `192.168/16`.

</details>

## 12. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **NAT and PAT on IOS XE**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can parse saved NAT translation output and summarise inside-local/inside-global mappings. Keep this read-only.

## Recommended video

**Jeremy’s IT Lab — NAT**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+NAT+PAT+configuration+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

NAT changes IP addressing information as traffic passes through a router or firewall. Static NAT provides a fixed one-to-one mapping. Dynamic NAT uses a pool. PAT lets many inside devices share a smaller number of public addresses by tracking sessions with port numbers.

On IOS, a basic PAT setup identifies eligible inside addresses, marks interfaces as NAT inside or outside, and applies an overload rule. We verify translations and statistics rather than assuming it works.

IPsec protects IP traffic. A site-to-site VPN connects networks; remote access connects an individual user's device. Tunnel mode encapsulates the original packet, while transport mode protects the original packet's payload.

NAT is not a firewall, and private IP addresses are not security controls by themselves. Keep those ideas separate. Next, we'll cover ACLs, AAA and secure device management.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 29 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 44–45
- **Related lecture(s):** NAT (Parts 1–2)
- **Related lab(s):** Static NAT (Day 44); Dynamic NAT (Day 45)
- **Alignment:** Strong match for NAT; PacketPath adds PAT focus

Jeremy’s labs cover static and dynamic NAT. PacketPath WB-29 specifically reinforces PAT/NAT overload and IOS XE verification; complete it even if the JITL NAT labs feel familiar.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
