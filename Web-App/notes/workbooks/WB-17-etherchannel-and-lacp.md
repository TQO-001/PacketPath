# Lab 17 — Build and verify an EtherChannel

> Companion workbook for [Etherchannel And Lacp](../lessons/CCNA-17-etherchannel-and-lacp.md). Read that lesson first.

## Topology

```
    [SW1]==2 links==[SW2]  bundled into Port-channel1 (LACP active/active)
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| SW1 Gi0/1,Gi0/2 | channel-group 1 mode active | — |
| SW2 Gi0/1,Gi0/2 | channel-group 1 mode active | — |

## Build it

- [ ] Connect two physical links between SW1 and SW2.
- [ ] On both switches, run `channel-group 1 mode active` on both member interfaces to form an LACP bundle.
- [ ] Verify the bundle forms as Port-channel1 on both switches.
- [ ] Deliberately set one side to `mode active` and the other to `mode on` (static) and observe the bundle fail to form.

## Verify it

- [ ] `show etherchannel summary` — expect Port-channel1 listed with both member ports in state `P` (bundled) once both sides use compatible LACP modes.
- [ ] `show spanning-tree` — expect STP to see one logical link (Port-channel1), not two separate physical links competing.

## Troubleshooting challenge

**Symptom:** The bundle shows only one port in state `I` (individual) instead of both bundled.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Mismatched channel modes (e.g. active vs on, or active vs passive on both ends where neither side initiates) prevent the bundle from forming — set both ends to compatible modes, most commonly active/active.

</details>

## Stretch goal

Add a third link to the bundle and confirm `show etherchannel summary` reflects three bundled ports.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 23
- **Related lecture(s):** EtherChannel
- **Related lab(s):** EtherChannel
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
