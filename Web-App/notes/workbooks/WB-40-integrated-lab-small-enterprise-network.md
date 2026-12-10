# Lab 40 — Integrated small-enterprise build

> Companion workbook for [Integrated Lab Small Enterprise Network](../lessons/CCNA-40-integrated-lab-small-enterprise-network.md). Read that lesson first.

## Topology

```
    [Internet]---[Edge router: NAT+default route]---[Core L3 switch: SVIs, OSPF/static]
                                                        |         |
                                                 [Access SW1: VLAN10/20] [Access SW2: VLAN30]
                                                 [DHCP/DNS server]      [Syslog/NMS server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Core SVI VLAN10 | 192.168.10.1/24 | — |
| Core SVI VLAN20 | 192.168.20.1/24 | — |
| Core SVI VLAN30 | 192.168.30.1/24 | — |
| Edge router outside | PAT to ISP | — |

## Build it

- [ ] Build the full topology: edge router with NAT and a default route, a core Layer 3 switch with SVIs for three VLANs, two access switches, a DHCP/DNS server and a syslog/NMS server.
- [ ] Configure VLANs, trunking, inter-VLAN routing (SVIs), DHCP (with relay if the server sits outside the VLAN), NAT/PAT at the edge, and basic port security on access ports.
- [ ] Verify every VLAN can reach every other VLAN, and that all VLANs can reach the internet (simulated) through NAT.
- [ ] Have a study partner (or yourself, a day later) inject one fault anywhere in the topology without telling you what or where.

## Verify it

- [ ] Full connectivity matrix — ping between a host in every VLAN and every other VLAN, plus to a simulated outside address, all succeeding before any fault is injected.
- [ ] After the fault is injected: use the Lesson 21 troubleshooting workflow to locate and fix it, then re-run the full connectivity matrix to confirm nothing else broke.

## Troubleshooting challenge

**Symptom:** Everything seems to work in testing except one specific VLAN can't reach the internet.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check NAT's source ACL — it's a common oversight to write the inside-source ACL matching only the VLANs built first, and forget to include a VLAN added later.

</details>

## Stretch goal

Add a second edge router and a floating static default route for WAN redundancy, then fail the primary edge link to prove the backup takes over.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** CCNA Mega Lab
- **Related lecture(s):** Complete Network Configuration
- **Related lab(s):** CCNA Mega Lab
- **Alignment:** Strong capstone match, older blueprint scope

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
