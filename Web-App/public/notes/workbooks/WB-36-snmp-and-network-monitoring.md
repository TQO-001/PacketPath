# Lab 36 — Monitor a device with SNMP

> Companion workbook for [Snmp And Network Monitoring](../lessons/CCNA-36-snmp-and-network-monitoring.md). Read that lesson first.

## Topology

```
    [NMS]---SNMP (poll + trap)---[Switch/Router]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Device | SNMPv2c community strings (then upgrade to v3) | — |
| NMS | polling interface/CPU OIDs | — |

## Build it

- [ ] Configure SNMPv2c with a read-only community string on the device.
- [ ] From an NMS or SNMP tool, poll an interface counter and the device's CPU utilisation.
- [ ] Configure an SNMP trap destination and trigger a trap-worthy event (e.g. an interface flap).
- [ ] Reconfigure the device for SNMPv3 with authentication and privacy, and repeat the poll.

## Verify it

- [ ] A successful GET against an interface OID — expect a numeric value matching what `show interfaces` reports.
- [ ] A received trap at the NMS when the interface flaps — expect the trap to arrive close to real time, not on the next poll cycle.

## Troubleshooting challenge

**Symptom:** The NMS can poll the device fine but never receives any traps.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check the configured trap destination IP/port and that the device's trap community (v2c) or user (v3) actually has trap sending enabled for the event type you're testing — polling and trap configuration are separate, and one working doesn't guarantee the other is set up.

</details>

## Stretch goal

Repeat the whole exercise using only SNMPv3 from the start and compare the extra configuration steps against v2c.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 40
- **Related lecture(s):** SNMP
- **Related lab(s):** SNMP
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
