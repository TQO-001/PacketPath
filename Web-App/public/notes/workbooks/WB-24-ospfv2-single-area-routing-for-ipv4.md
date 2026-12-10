# Lab 24 — Form OSPFv2 neighbours and elect a DR

> Companion workbook for [Ospfv2 Single Area Routing For Ipv4](../lessons/CCNA-24-ospfv2-single-area-routing-for-ipv4.md). Read that lesson first.

## Topology

```
    Broadcast segment: [R1]--[Switch]--[R2]--[Switch]--[R3]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| R1 | priority 255 (forced DR) | — |
| R2 | priority 0 (never DR/BDR) | — |
| R3 | default priority | — |

## Build it

- [ ] Configure OSPFv2 area 0 on all three routers connected to a common switch (broadcast network).
- [ ] Set R1's priority to 255 to force it to become DR; set R2's priority to 0 so it can never become DR or BDR.
- [ ] Verify the DR/BDR election outcome.
- [ ] Break adjacency between two routers (mismatched area or hello/dead timers) and observe the neighbour state get stuck.

## Verify it

- [ ] `show ip ospf neighbor` — expect R1 as DR, R3 (not R2) as BDR, and all neighbour states reaching FULL once configuration is consistent.
- [ ] `show ip ospf interface` — confirm the configured priorities and the elected DR/BDR match your design.

## Troubleshooting challenge

**Symptom:** Two routers stay stuck in the EXSTART/EXCHANGE state and never reach FULL.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

This classic symptom is most often an MTU mismatch between the two interfaces — OSPF can exchange Hellos at a mismatched MTU but gets stuck negotiating the full database exchange.

</details>

## Stretch goal

Change one router's area ID to not match the others and observe the neighbour relationship fail to even reach 2-Way.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 26–28
- **Related lecture(s):** OSPF (Parts 1–3)
- **Related lab(s):** Configuring OSPF (Parts 1–3)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
