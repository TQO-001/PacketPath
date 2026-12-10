# Lab 10 — IPv6 SLAAC on a client segment

> Companion workbook for [Ipv6 Client Configuration Troubleshooting](../lessons/CCNA-10-ipv6-client-configuration-troubleshooting.md). Read that lesson first.

## Topology

```
    [PC]---[Switch]---[Router: RA source]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Router Gi0/0 | 2001:db8:10:1::1/64 | — |
| PC | SLAAC-assigned | auto via RA |

## Build it

- [ ] Build PC—Switch—Router, enable `ipv6 unicast-routing` and `ipv6 nd` behaviour defaults on the router.
- [ ] Assign the router's interface the global address from the table and ensure it is not suppressing router advertisements.
- [ ] Set the PC's IPv6 configuration to automatic (SLAAC) rather than static.
- [ ] Observe the address the PC receives.

## Verify it

- [ ] `show ipv6 interface brief` on the PC (or its IP configuration screen) — expect a 2001:db8:10:1::/64 address built from the advertised prefix plus an interface identifier.
- [ ] `ping` the router's global address from the PC and the PC's global address from the router — expect replies both directions.

## Troubleshooting challenge

**Symptom:** The PC only ever gets a link-local (fe80::) address, never a global one.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

No global address usually means the router isn't sending router advertisements for that prefix — check that the interface is `no shutdown`, has the global address configured, and `ipv6 unicast-routing` is enabled globally.

</details>

## Stretch goal

Disable router advertisements on that interface (`ipv6 nd ra suppress`) and observe what the PC falls back to.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 31–33
- **Related lecture(s):** IPv6 (Parts 1–3)
- **Related lab(s):** Configuring IPv6 (Parts 1–3)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
