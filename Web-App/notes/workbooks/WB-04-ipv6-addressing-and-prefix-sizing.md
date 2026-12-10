# Lab 04 — IPv6 addressing on a point-to-point link

> Companion workbook for [Ipv6 Addressing And Prefix Sizing](../lessons/CCNA-04-ipv6-addressing-and-prefix-sizing.md). Read that lesson first.

## Topology

```
    [R1]--2001:db8:10:1::/64--[R2]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| R1 Gi0/0 | 2001:db8:10:1::1/64 | — |
| R2 Gi0/0 | 2001:db8:10:1::2/64 | — |

## Build it

- [ ] Build two routers connected directly, interfaces in the same /64.
- [ ] Enable `ipv6 unicast-routing` on both routers.
- [ ] Assign the global unicast addresses from the table to each router's interface.
- [ ] Confirm each interface also has an automatically generated link-local address (fe80::/10).

## Verify it

- [ ] `show ipv6 interface brief` on each router — expect the global and link-local addresses both listed as `[up/up]`.
- [ ] `ping 2001:db8:10:1::2` from R1 — expect replies once both sides are configured and `no shutdown`.

## Troubleshooting challenge

**Symptom:** R1 can't reach R2's global address, but `show ipv6 interface` shows both as up/up.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check the prefix length matches on both ends (/64 vs /65 is an easy typo) and that `ipv6 unicast-routing` was actually enabled — without it, IPv6 forwarding stays off even if addresses are configured.

</details>

## Stretch goal

Replace one router's address with a manually-built modified EUI-64 address derived from its MAC address, and verify it against what SLAAC would have generated.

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
