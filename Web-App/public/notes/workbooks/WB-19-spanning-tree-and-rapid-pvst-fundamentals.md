# Lab 19 — Find the root bridge and port roles

> Companion workbook for [Spanning Tree And Rapid Pvst Fundamentals](../lessons/CCNA-19-spanning-tree-and-rapid-pvst-fundamentals.md). Read that lesson first.

## Topology

```
        [SW1]
        /    \
     [SW2]--[SW3]   (triangle; one link must block)
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| SW1 | priority 4096 (forced root) | — |
| SW2 | default priority | — |
| SW3 | default priority | — |

## Build it

- [ ] Build three switches in a triangle (each connected to both others).
- [ ] Lower SW1's bridge priority (`spanning-tree vlan 1 priority 4096`) so it wins the root election.
- [ ] Run `show spanning-tree` on all three switches.
- [ ] Identify the root bridge, each switch's root port, and the one port left in a blocking/alternate state.

## Verify it

- [ ] `show spanning-tree vlan 1` on SW1 — expect it listed as the root bridge (`This bridge is the root`).
- [ ] `show spanning-tree vlan 1` on SW2 and SW3 — expect each to show a root port toward SW1 and one port in `BLK` (blocking) or alternate/discarding state on the SW2–SW3 link.

## Troubleshooting challenge

**Symptom:** All three switches show as the root bridge in their own output.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check that the priority change actually applied with `show spanning-tree vlan 1` — a common mistake is setting the priority on the wrong VLAN or wrong switch, or not saving before testing.

</details>

## Stretch goal

Physically fail the SW1–SW2 link in the simulator and time how long it takes the blocked SW2–SW3 port to start forwarding.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 20–22
- **Related lecture(s):** Spanning Tree (Parts 1–2); Rapid STP
- **Related lab(s):** Analyzing STP (Day 20); Configuring STP (Day 21); Rapid STP (Day 22)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
