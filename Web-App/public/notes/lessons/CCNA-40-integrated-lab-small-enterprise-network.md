# CCNA 200-301 v2.0 — Lesson 40: Integrated Lab: Small Enterprise Network

> **Lesson 40** · Beginner · Integrated Practice  
> **Learning approach:** Practical learning, from beginner to exam-ready.

This capstone combines several individual skills into one network. The goal is to explain and verify the design, not simply paste commands until the topology turns green.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Integrated Lab: Small Enterprise Network matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Integrated Lab: Small Enterprise Network

Design a small enterprise topology with user and server VLANs, redundant Layer 2 links, a Layer 3 gateway, DHCP, a routing path to a remote network, secure management and basic traffic policy. Document addressing, VLANs, port assignments, trunks, routing and protection features. Build the design in Packet Tracer or an approved lab. Split the work into stages and verify after each one.

![Small enterprise capstone topology](../diagrams/capstone-topology.svg)

*Core Layer 3 switch, two access switches with VLANs, router with NAT to the internet, DHCP and syslog servers.*

## 2. Let's work through an example

A sample design: VLAN 10 Users (`192.168.10.0/24`), VLAN 20 Servers (`192.168.20.0/24`), VLAN 99 Management (`192.168.99.0/24`), an SVI gateway for each, and a trunk between access and distribution switches. Keep this as a lab example only.

## 3. Integrated lab A — Switching and VLANs

**Topology:** Two switches, two VLANs, two endpoints per VLAN, one trunk between switches.

**Tasks:**

1. Create VLANs 10 and 20.
2. Assign access ports.
3. Configure an 802.1Q trunk.
4. Validate VLANs and trunk status.
5. Use CDP/LLDP to confirm the neighbour and port mapping.
6. Inspect the MAC table after generating traffic.
7. Verify STP state and root bridge.

**Useful commands:**

```text
show vlan brief
show interfaces trunk
show interfaces status
show mac address-table
show cdp neighbors detail
show lldp neighbors detail
show spanning-tree vlan 10
```

**Evidence to record:** device names, local/remote ports, VLAN IDs, trunk allowed list, native VLAN, MAC learning and STP roles.

## 4. Integrated lab B — Inter-VLAN routing and services

**Topology:** Layer 3 switch with VLAN 10 and VLAN 20, one host in each VLAN, DHCP service and DNS test record.

**Tasks:**

1. Configure SVIs as gateways.
2. Enable routing if required by the platform.
3. Confirm hosts have the intended IP, mask, gateway and DNS.
4. Test same-VLAN and inter-VLAN connectivity.
5. Test DNS resolution independently from IP reachability.
6. Review DHCP bindings and relay behaviour if the server is remote.

**Useful commands:**

```text
show ip interface brief
show ip route
show ip dhcp binding
show ip dhcp pool
show running-config | include helper-address
```

![Enterprise network overview](../diagrams/network-foundations.svg)

*Workstations, printer and AP connect to a switch; the switch connects to a router and firewall leading to the internet; a server sits beside the switch.*

## 5. Integrated lab C — Routing

**Topology:** Three routers, two LANs and a transit network.

**Tasks:**

1. Address interfaces.
2. Add static network and default routes.
3. Inspect the routing table and predict next hops.
4. Replace or supplement static routes with single-area OSPFv2.
5. Observe neighbour state and OSPF-learned routes.
6. If supported, repeat an IPv6 routing exercise using OSPFv3.
7. Interpret HSRP/VRRP output from a separate gateway redundancy lab.

**Useful commands:**

```text
show ip route
show ip ospf neighbor
show ip route ospf
show ipv6 route
show ipv6 ospf neighbor
show standby brief
show vrrp brief
```

## 6. Integrated lab D — Security and edge services

Use an isolated lab to:

1. Apply a named standard ACL and a named extended ACL.
2. Verify rule order and hit counters.
3. Configure a simple PAT example and inspect translations.
4. Review port-security and DHCP-snooping status.
5. Inspect DAI, storm-control and RA Guard purpose and state where supported.
6. Review a local AAA login configuration or a simulated RADIUS/TACACS+ flow.
7. Transfer a harmless test file using SFTP/SCP in an approved lab.

Do not test security features by disrupting or spoofing traffic on a real organisation's network.

## 7. Cisco CLI / useful commands

Verification sequence
```text
show vlan brief
show interfaces trunk
show spanning-tree
show etherchannel summary
show ip interface brief
show ip route
show ip dhcp binding
show access-lists
show logging
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 8. Practical Lab 40 — Integrated Lab: Small Enterprise Network

Now let's put the idea into practice.

Build the topology in phases: addressing plan; VLANs/access ports; trunks; STP; SVIs/routing; DHCP; ACL; management; documentation. After each phase, test the expected traffic and record evidence.

## 9. What can go wrong?

Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 10. Knowledge check — Lesson 40

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Two OSPF routers are not neighbours. Name four settings or conditions to inspect.

<details><summary>Reveal answer and explanation</summary>

Interface state, IP/subnet, area ID, timers/network type, MTU, passive setting, authentication and router ID.

</details>

### Question 2

What does longest-prefix match select?

<details><summary>Reveal answer and explanation</summary>

The most specific matching destination prefix.

</details>

### Question 3

What is the main purpose of Integrated Lab: Small Enterprise Network?

<details><summary>Reveal answer and explanation</summary>

Build, document and troubleshoot an integrated small network using evidence and a staged verification process.

</details>

### Question 4

Which commands or configuration evidence help you verify Integrated Lab: Small Enterprise Network?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Verification sequence
```text
show vlan brief
show interfaces trunk
show spanning-tree
show etherchannel summary
show ip interface brief
show ip route
show ip dhcp binding
show access-lists
show logging
```

</details>

### Question 5

A fault occurs while working with Integrated Lab: Small Enterprise Network. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Introduce one fault at a time: wrong VLAN, trunk allowed list, SVI shutdown, missing helper, ACL order or missing route. Diagnose from symptoms and show output. Restore the correct configuration and retest all intended paths.

</details>

## 11. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Integrated Lab: Small Enterprise Network**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Use Python to generate a VLAN/IP/port inventory from your own structured CSV. The script should produce documentation only; do not configure devices in the capstone.

## Recommended video

**Jeremy’s IT Lab — CCNA Mega Lab**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=CCNA+small+enterprise+network+mega+lab>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

We've reached the consolidation stage. The goal now is not to memorise a pile of commands; it's to connect the evidence.

Start with the physical layer, then check switching, VLANs, trunks and spanning tree. Move to IP addressing, gateways, routing and services. If an IP address works but a name doesn't, investigate DNS. If one VLAN fails while another works, compare the VLAN, trunk and gateway configuration.

Use show commands, logs, ping, traceroute and packet captures to support your conclusions. Record what you observed, what you suspected, what you tested and what changed.

For exam readiness, mark each blueprint topic honestly. Can you explain it? Can you interpret the output? Can you complete the lab? Can you troubleshoot it independently?

A certification is useful, but the real goal is to become someone who can understand a network and make careful decisions when it behaves unexpectedly. Review weak areas, practise again and validate everything. That's the finish line for this learning path. Good luck with the CCNA.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 40 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** CCNA Mega Lab
- **Related lecture(s):** Complete Network Configuration
- **Related lab(s):** CCNA Mega Lab
- **Alignment:** Strong capstone match, older blueprint scope

Jeremy’s Mega Lab is an excellent broad configuration capstone. PacketPath WB-40 adds the v2.0-oriented integrated small-enterprise scenario; use both, and make sure PacketPath’s newer objectives are not skipped.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
