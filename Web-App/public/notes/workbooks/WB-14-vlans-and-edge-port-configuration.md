# Lab 14 — VLAN segmentation and a voice VLAN port

> Companion workbook for [Vlans And Edge Port Configuration](../lessons/CCNA-14-vlans-and-edge-port-configuration.md). Read that lesson first.

## Topology

```
    [SW]--Gi0/1(access VLAN10)--[PC]
       |--Gi0/2(access VLAN20)--[PC]
       |--Gi0/3(voice VLAN20/data VLAN10)--[IP phone]--[PC]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| VLAN 10 | Data | 192.168.10.0/24 |
| VLAN 20 | Voice | 192.168.20.0/24 |

## Build it

- [ ] Create VLANs 10 (Data) and 20 (Voice) on the switch with `vlan 10` / `name Data` and `vlan 20` / `name Voice`.
- [ ] Configure Gi0/1 and Gi0/2 as access ports in VLAN 10.
- [ ] Configure Gi0/3 as an access port in VLAN 10 with `switchport voice vlan 20`, and connect an IP phone with a PC behind it.
- [ ] Verify VLAN assignment and voice VLAN tagging.

## Verify it

- [ ] `show vlan brief` — expect Gi0/1 and Gi0/2 listed under VLAN 10, and Gi0/3 listed under VLAN 10 (its data VLAN) with voice VLAN 20 confirmed separately via `show interfaces gi0/3 switchport`.
- [ ] From a PC in VLAN 10, ping another PC in VLAN 10 — expect success; ping a device in VLAN 20 — expect failure (no routing yet).

## Troubleshooting challenge

**Symptom:** A PC was plugged into Gi0/3 expecting VLAN 10 but the switch shows it in VLAN 1.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

VLAN 1 is the default — the port was never explicitly assigned with `switchport access vlan 10`; configure it explicitly rather than relying on defaults.

</details>

## Stretch goal

Add a third VLAN and move one PC into it, then try (and fail) to ping across VLANs — set that failure up as the lead-in to Lesson 16's inter-VLAN routing.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 9 and 16–18; optional Day 46
- **Related lecture(s):** Switch Interfaces; VLANs (Parts 1–3); QoS / Voice VLAN
- **Related lab(s):** Configuring Switch Interfaces (Day 9); VLANs (Parts 1–2); Multilayer Switching (Day 18); Voice VLANs (Day 46, optional supplement)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
