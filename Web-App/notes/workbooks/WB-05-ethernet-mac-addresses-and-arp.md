# Lab 05 — Watch a switch learn and ARP resolve

> Companion workbook for [Ethernet Mac Addresses And Arp](../lessons/CCNA-05-ethernet-mac-addresses-and-arp.md). Read that lesson first.

## Topology

```
    [PC-A]---[Switch]---[PC-B]
                 |
              [PC-C]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| PC-A | 192.168.1.10/24 | — |
| PC-B | 192.168.1.20/24 | — |
| PC-C | 192.168.1.30/24 | — |

## Build it

- [ ] Build three PCs on one switch, all in the same /24.
- [ ] Clear the switch's MAC table conceptually by rebooting it (or note it starts empty).
- [ ] From PC-A, ping PC-B, then immediately check the switch's MAC address table.
- [ ] From PC-A, check its own ARP cache after the ping.

## Verify it

- [ ] `show mac address-table` on the switch — expect PC-A's and PC-B's MAC addresses now listed against the ports they're connected to (PC-C's won't appear yet, since it hasn't sent traffic).
- [ ] `arp -a` on PC-A — expect an entry mapping PC-B's IP to its MAC address.

## Troubleshooting challenge

**Symptom:** PC-A can ping PC-B by IP but the switch's MAC table only shows PC-A's address, not PC-B's.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

In Packet Tracer's Simulation mode, step through the exchange frame by frame — if PC-B never replies, the problem is before the switch (addressing/mask), not the switch's learning process.

</details>

## Stretch goal

Clear PC-A's ARP cache (`arp -d *` on Windows) and use Simulation mode to watch the ARP request/reply exchange before the ping's first ICMP packet is sent.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 5–6, plus Day 12
- **Related lecture(s):** Ethernet LAN Switching (Parts 1–2); Life of a Packet
- **Related lab(s):** Ethernet LAN Switching (Day 6); Life of a Packet (Day 12)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
