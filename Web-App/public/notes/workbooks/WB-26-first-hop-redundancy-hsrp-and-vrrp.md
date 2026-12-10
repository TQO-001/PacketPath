# Lab 26 — Interpret HSRP active/standby state

> Companion workbook for [First Hop Redundancy Hsrp And Vrrp](../lessons/CCNA-26-first-hop-redundancy-hsrp-and-vrrp.md). Read that lesson first.

## Topology

```
    [R1: HSRP active]   [R2: HSRP standby]
            \___VIP .254___/
                  |
              [Switch]---[Host, gw=.254]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| R1 | 192.168.10.1, HSRP priority 150 (active) | VIP 192.168.10.254 |
| R2 | 192.168.10.2, HSRP priority 100 (standby) | VIP 192.168.10.254 |

## Build it

- [ ] Configure HSRP group 1 on R1 and R2 with the virtual IP 192.168.10.254.
- [ ] Set R1's priority higher than R2's so R1 becomes active.
- [ ] Set the host's default gateway to the virtual IP, not either router's real IP.
- [ ] Fail R1 and observe R2 take over as active without the host needing any reconfiguration.

## Verify it

- [ ] `show standby brief` on both routers — expect R1 listed Active and R2 listed Standby before the failure, and the roles swapping after R1 fails.
- [ ] `ping 192.168.10.254` from the host throughout the failover — expect at most a brief interruption, not a sustained outage.

## Troubleshooting challenge

**Symptom:** After R1 recovers, it does not reclaim the active role even though its priority is higher.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

By default HSRP does not preempt — add `standby 1 preempt` on R1 if you want the higher-priority router to reclaim active status automatically once it returns.

</details>

## Stretch goal

Repeat the same lab using VRRP instead of HSRP and compare the show command output and terminology (master/backup vs active/standby).

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 29
- **Related lecture(s):** First Hop Redundancy Protocols
- **Related lab(s):** Configuring HSRP
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
