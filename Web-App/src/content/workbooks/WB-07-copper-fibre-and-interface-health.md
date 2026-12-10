# Lab 07 — Diagnose a duplex mismatch

> Companion workbook for [Copper Fibre And Interface Health](../lessons/CCNA-07-copper-fibre-and-interface-health.md). Read that lesson first.

## Topology

```
    [PC]---copper---[Switch]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| PC | 192.168.1.10/24 | — |
| Switch Fa0/1 | — | — |

## Build it

- [ ] Connect a PC to a switch port with a copper straight-through cable.
- [ ] On the switch interface, hard-set speed and duplex to a mismatched pair versus the PC's NIC settings (e.g. switch full/100, PC auto).
- [ ] Generate traffic between PC and another host through the switch.
- [ ] Inspect the interface counters for errors.

## Verify it

- [ ] `show interfaces fastEthernet 0/1` — look at the Duplex and Speed fields, and check the error counters (collisions, late collisions, CRC) for unusually high counts, which are the classic signature of a duplex mismatch.
- [ ] Compare the configured duplex/speed on both ends — expect them to match once fixed, and expect the error counters to stop climbing.

## Troubleshooting challenge

**Symptom:** The link is up/up but throughput is poor and `show interfaces` shows climbing late-collision counts.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Late collisions on a link that is up/up, not down, is the textbook duplex mismatch signature — set both ends to the same explicit speed/duplex, or auto/auto on both, never mixed.

</details>

## Stretch goal

Repeat the test with speed mismatched instead of duplex, and compare which counters increase.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 2
- **Related lecture(s):** Interfaces and Cables
- **Related lab(s):** Connecting Devices
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
