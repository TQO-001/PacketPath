# Lab 03 — Subnet a /24 into four /26s

> Companion workbook for [Subnetting From Absolute Zero](../lessons/CCNA-03-subnetting-from-absolute-zero.md). Read that lesson first.

## Topology

```
    192.168.10.0/24
     /26        /26         /26         /26
  [Eng SW]   [Servers SW]  [Printers SW] [Mgmt SW]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Engineering | 192.168.10.0/26 | host range .1–.62 |
| Servers | 192.168.10.64/26 | host range .65–.126 |
| Printers | 192.168.10.128/26 | host range .129–.190 |
| Management | 192.168.10.192/26 | host range .193–.254 |

## Build it

- [ ] Build four switches, each with one PC attached, representing the four departments.
- [ ] Using the block-size method (256 − 192 = 64), write out all four subnet ranges on paper before touching the simulator.
- [ ] Assign one PC in each switch's subnet the first usable host address; assign another the last usable host address.
- [ ] Confirm neither the network address nor the broadcast address was used on a host.

## Verify it

- [ ] Compute by hand: is 192.168.10.70 in the same subnet as 192.168.10.100 on a /26? (Both fall in the 64 block → yes.)
- [ ] Compute by hand: is 192.168.10.70 in the same subnet as 192.168.10.140 on a /26? (.64 block vs .128 block → no.)

## Troubleshooting challenge

**Symptom:** A host was configured with 192.168.10.65/26 as its own address but 192.168.10.64 as its gateway.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

192.168.10.64 is the network address of that /26, not a usable host address — no device, including the gateway, can use it. The gateway must be a usable address such as .65 or .126.

</details>

## Stretch goal

Re-subnet the same /24 into eight /27s instead of four /26s and recompute every range.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 13–15
- **Related lecture(s):** Subnetting (Parts 1–3)
- **Related lab(s):** VLSM (Day 15)
- **Alignment:** Strong match, with different lab depth

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
