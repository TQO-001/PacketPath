# Lab 18 — Validate documentation with CDP/LLDP

> Companion workbook for [Cdp Lldp And Network Documentation Validation](../lessons/CCNA-18-cdp-lldp-and-network-documentation-validation.md). Read that lesson first.

## Topology

```
    [SW-A]---[SW-B]---[AP-1]
       (undocumented link to AP-1 you must discover)
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| SW-A | — | — |
| SW-B | — | — |
| AP-1 | — | — |

## Build it

- [ ] Build three devices with at least one connection not matching a pre-written (fictional) topology document you create beforehand.
- [ ] On each switch, run `show cdp neighbors detail` and `show lldp neighbors detail`.
- [ ] Record local port, remote device and remote port for every neighbour relationship found.
- [ ] Compare your recorded table against the fictional documentation and list every discrepancy.

## Verify it

- [ ] `show cdp neighbors detail` — expect device ID, platform, local/remote port and (for CDP) IP address for each directly connected neighbour.
- [ ] Cross-check: every discrepancy you listed should correspond to an actual difference between the lab topology and your fictional document, not a missed command.

## Troubleshooting challenge

**Symptom:** CDP shows no neighbours at all on a link you know is physically connected.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

CDP may be disabled globally (`no cdp run`) or on that interface (`no cdp enable`) — or the neighbour simply doesn't support CDP, in which case LLDP (if enabled on both ends) is the fallback.

</details>

## Stretch goal

Disable CDP on one link and show that LLDP alone still validates it, demonstrating why multi-vendor networks often rely on LLDP.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 36
- **Related lecture(s):** CDP & LLDP
- **Related lab(s):** CDP & LLDP
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
