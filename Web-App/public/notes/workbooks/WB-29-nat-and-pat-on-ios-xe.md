# Lab 29 — Configure NAT overload (PAT)

> Companion workbook for [Nat And Pat On Ios Xe](../lessons/CCNA-29-nat-and-pat-on-ios-xe.md). Read that lesson first.

## Topology

```
    [PC1,PC2: 10.0.0.0/24]---[Router: PAT]---[Internet: 203.0.113.5]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Inside PC1 | 10.0.0.11/24 | gw 10.0.0.1 |
| Inside PC2 | 10.0.0.12/24 | gw 10.0.0.1 |
| Router outside | 203.0.113.5/30 | — |

## Build it

- [ ] Configure the router's inside interface and outside interface, marking each with `ip nat inside` / `ip nat outside`.
- [ ] Configure an access list matching the inside 10.0.0.0/24 network.
- [ ] Configure `ip nat inside source list <acl> interface <outside-if> overload`.
- [ ] From both PCs, generate traffic toward an outside destination and inspect the translation table.

## Verify it

- [ ] `show ip nat translations` — expect both inside hosts' sessions listed with the same inside global address but different port numbers.
- [ ] `show ip nat statistics` — expect the hit counter incrementing as each PC generates traffic.

## Troubleshooting challenge

**Symptom:** Inside hosts can't reach the internet at all, and `show ip nat translations` is empty.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check that the ACL used in the NAT statement actually matches the inside subnet, and that `ip nat inside`/`ip nat outside` are applied to the correct, opposite interfaces — a common mistake is applying `ip nat inside` to the outside-facing interface.

</details>

## Stretch goal

Add a static NAT entry for a server that needs a fixed, permanently reachable outside address, alongside the PAT pool for everyone else.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 44–45
- **Related lecture(s):** NAT (Parts 1–2)
- **Related lab(s):** Static NAT (Day 44); Dynamic NAT (Day 45)
- **Alignment:** Strong match for NAT; PacketPath adds PAT focus

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
