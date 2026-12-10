# Lab 20 — Configure PortFast, BPDU Guard and Root Guard

> Companion workbook for [Portfast Bpdu Guard Root Guard And Loop Guard](../lessons/CCNA-20-portfast-bpdu-guard-root-guard-and-loop-guard.md). Read that lesson first.

## Topology

```
    [Access SW]--Gi0/1 (PortFast+BPDU Guard)--[PC]
                 --Gi0/2 (Root Guard)--[uplink that must never be root]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Gi0/1 | PortFast + BPDU Guard, access port | — |
| Gi0/2 | Root Guard, uplink to distribution | — |

## Build it

- [ ] Configure Gi0/1 as an access port with `spanning-tree portfast` and `spanning-tree bpduguard enable`.
- [ ] Configure Gi0/2 (an uplink that should never become the root) with `spanning-tree guard root`.
- [ ] Simulate a misbehaving device sending BPDUs on Gi0/1 (e.g. connect a switch instead of a PC) and observe the result.
- [ ] Simulate a superior BPDU arriving on Gi0/2 and observe Root Guard's response.

## Verify it

- [ ] `show interfaces gi0/1 status` after the BPDU is received — expect `err-disabled`.
- [ ] `show spanning-tree inconsistentports` or the log on Gi0/2 — expect a root-inconsistent state while the superior BPDU keeps arriving, reverting automatically once it stops.

## Troubleshooting challenge

**Symptom:** Gi0/1 went err-disabled and a `shutdown`/`no shutdown` doesn't bring it back.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

BPDU Guard puts the port in err-disabled until the condition is manually cleared or `errdisable recovery` is configured for the bpduguard cause — removing the offending device and re-enabling the port (or waiting for auto-recovery if configured) is required, not just a shut/no-shut.

</details>

## Stretch goal

Compare what Loop Guard would have done in the same Gi0/2 scenario versus Root Guard, and explain which protects against which failure mode.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 21
- **Related lecture(s):** Spanning Tree (Part 2), including PortFast and guard features
- **Related lab(s):** Configuring STP
- **Alignment:** Partial-to-strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
