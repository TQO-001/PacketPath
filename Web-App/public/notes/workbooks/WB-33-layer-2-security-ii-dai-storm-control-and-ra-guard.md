# Lab 33 — DAI, storm control and RA Guard

> Companion workbook for [Layer 2 Security Ii Dai Storm Control And Ra Guard](../lessons/CCNA-33-layer-2-security-ii-dai-storm-control-and-ra-guard.md). Read that lesson first.

## Topology

```
    [Trusted uplink]---[Access SW, DAI+storm control+RA Guard]---[User PC / rogue IPv6 router]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Access port | DAI enabled, storm-control broadcast level 1.00 | — |
| Access port (IPv6) | ipv6 nd raguard | — |

## Build it

- [ ] With DHCP snooping already enabled (from the previous lab), enable Dynamic ARP Inspection on the VLAN.
- [ ] Simulate an ARP spoofing attempt (a host sending an ARP reply for an IP it doesn't own) and observe DAI drop it.
- [ ] Configure storm control on an access port with a broadcast threshold, then simulate a broadcast flood and observe the port's response.
- [ ] Configure IPv6 RA Guard on access ports and simulate a rogue device sending router advertisements.

## Verify it

- [ ] `show ip arp inspection` — expect dropped-packet counters incrementing for the spoofed ARP reply.
- [ ] `show storm-control` — expect the port showing an active or recently-triggered storm-control action once the threshold is crossed.
- [ ] `show ipv6 nd raguard policy` — expect the rogue RA dropped at the access port rather than reaching other hosts.

## Troubleshooting challenge

**Symptom:** DAI drops ARP traffic from a legitimate device, not just the spoofed one.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

DAI validates ARP against the DHCP snooping binding table — a legitimate device with a statically configured (non-DHCP) IP won't have a binding and will be dropped unless you add an explicit ARP ACL exception for it.

</details>

## Stretch goal

Lower the storm-control threshold until even normal broadcast traffic trips it, to see the false-positive side of being too aggressive.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 51
- **Related lecture(s):** Dynamic ARP Inspection
- **Related lab(s):** Dynamic ARP Inspection
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
